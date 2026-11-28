(() => {
  "use strict";

  /* ---------- Data ---------- */
  const MODULES = window.COURSE.modules;
  const modByN = new Map(MODULES.map((m) => [m.n, m]));
  const qById = new Map();
  const termById = new Map();
  for (const m of MODULES) {
    m.questions.forEach((q) => { q.module = m.n; qById.set(q.id, q); });
    m.terms.forEach((t, i) => { t.module = m.n; t.index = i; termById.set(t.id, t); });
  }
  const TOTAL_Q = qById.size;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  const BLOCKS = [[1, 6], [7, 12], [13, 18], [19, 24], [22, 27]];
  const MODES = {
    module:  { name: "Модуль",       count: 0,  feedback: "instant" },
    block:   { name: "Блок из 6",    count: 30, feedback: "instant" },
    midterm: { name: "Мидтерм",      count: 40, feedback: "end", modules: range(1, 13) },
    endterm: { name: "Эндтерм",      count: 40, feedback: "end", modules: range(14, 27) },
    final:   { name: "Файнал",       count: 60, feedback: "end", modules: range(1, 27) },
    custom:  { name: "Свой набор",   count: 20, feedback: "instant" },
  };
  const PASS = 70;

  /* ---------- Storage ---------- */
  const KEY = "cybersite:v1";
  const defaults = () => ({
    pins: [],
    attempts: [],
    qstats: {},
    session: null,
    setup: { mode: "module", module: 1, block: 0, custom: [1, 2, 3], count: 0, feedback: "instant", timer: "off", shuffle: true },
    ui: { selfcheck: false },
  });
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === "object") {
        const d = defaults();
        return { ...d, ...raw, setup: { ...d.setup, ...(raw.setup || {}) }, ui: { ...d.ui, ...(raw.ui || {}) } };
      }
    } catch (e) { /* fall through */ }
    return defaults();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast("Не удалось сохранить прогресс: хранилище браузера заполнено"); }
  }

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:)]|$)/g, "$1<em>$2</em>");
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };
  const nq = (n) => `${n} ${plural(n, "вопрос", "вопроса", "вопросов")}`;
  const nt = (n) => `${n} ${plural(n, "термин", "термина", "терминов")}`;
  const fmtTime = (sec) => {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const p = (x) => String(x).padStart(2, "0");
    return h ? `${p(h)}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
  };
  const fmtDate = (ts) => new Date(ts).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const modRange = (mods) => {
    if (!mods.length) return "";
    const s = [...mods].sort((a, b) => a - b);
    const parts = [];
    let start = s[0], prev = s[0];
    for (let i = 1; i <= s.length; i++) {
      if (s[i] === prev + 1) { prev = s[i]; continue; }
      parts.push(start === prev ? `${start}` : `${start}–${prev}`);
      start = prev = s[i];
    }
    return (s.length === 1 ? "Модуль " : "Модули ") + parts.join(", ");
  };
  const poolSize = (mods) => mods.reduce((sum, n) => sum + modByN.get(n).questions.length, 0);
  const isMulti = (q) => q.answer.length > 1;
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

  /* ---------- Icons ---------- */
  const ic = (body, size = 20, extra = "", fill = "none") =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
  const PIN_PATH = '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>';
  const I = {
    overview: (s) => ic('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>', s),
    tests: (s) => ic('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 13l2 2 4-4"/>', s),
    terms: (s) => ic('<path d="M4 19.5V5a2 2 0 0 1 2-2h14v14H6.5A2.5 2.5 0 0 0 4 19.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>', s),
    pin: (s, filled) => ic(PIN_PATH, s, 'class="pin-ic"', filled ? "currentColor" : "none"),
    left: (s) => ic('<path d="M19 12H5M12 19l-7-7 7-7"/>', s),
    right: (s) => ic('<path d="M5 12h14M12 5l7 7-7 7"/>', s),
    chev: (s) => ic('<path d="M9 6l6 6-6 6"/>', s),
    close: (s) => ic('<path d="M18 6L6 18M6 6l12 12"/>', s),
    flag: (s) => ic('<path d="M5 21V4h11l-2 4 2 4H5"/>', s),
    search: (s) => ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', s),
  };

  /* ---------- Shell ---------- */
  const view = $("#view");
  const NAV = [
    { href: "#/", key: "overview", label: "Обзор", icon: I.overview },
    { href: "#/tests", key: "tests", label: "Тесты", icon: I.tests },
    { href: "#/terms", key: "terms", label: "Термины", icon: I.terms },
  ];
  $("#pinToggle").insertAdjacentHTML("afterbegin", I.pin(20));
  $("#back").innerHTML = I.left(20);
  $('[data-action="close-pins"]').innerHTML = I.close(18);

  function setShell(section, title, backHref) {
    $("#nav").innerHTML = NAV.map((n) =>
      `<a href="${n.href}" ${n.key === section ? 'aria-current="page"' : ""}>${n.icon(20)}<span>${n.label}</span></a>`).join("");
    $("#title").textContent = title;
    document.title = `${title} · Cybersite`;
    const back = $("#back");
    back.hidden = !backHref;
    back.dataset.href = backHref || "";
  }
  $("#back").addEventListener("click", (e) => { location.hash = e.currentTarget.dataset.href; });

  let toastTimer;
  function toast(text) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function confirmBox(title, text, okLabel = "Да", danger = false) {
    const dlg = $("#modal");
    $("#modalTitle").textContent = title;
    $("#modalText").textContent = text;
    const ok = $("#modalOk");
    ok.textContent = okLabel;
    ok.className = danger ? "btn btn-danger" : "btn btn-primary";
    dlg.returnValue = "";
    dlg.showModal();
    ok.focus();
    return new Promise((resolve) => dlg.addEventListener("close", () => resolve(dlg.returnValue === "ok"), { once: true }));
  }

  /* ---------- Pins ---------- */
  const isPinned = (id) => S.pins.includes(id);
  function togglePin(id) {
    const t = termById.get(id);
    if (!t) return;
    if (isPinned(id)) { S.pins = S.pins.filter((x) => x !== id); toast(`Откреплено: ${t.name}`); }
    else { S.pins.push(id); toast(`Закреплено: ${t.name}`); }
    save();
    updatePinCount();
    document.querySelectorAll(`[data-pin="${CSS.escape(id)}"]`).forEach((b) => {
      const on = isPinned(id);
      b.setAttribute("aria-pressed", on);
      b.title = on ? "Нажмите, чтобы открепить" : "Нажмите, чтобы закрепить";
      b.querySelector(".pin-ic").outerHTML = I.pin(15, on);
    });
    if (!$("#pinPanel").hidden) renderPinPanel();
  }
  function updatePinCount() {
    const c = $("#pinCount");
    c.hidden = !S.pins.length;
    c.textContent = S.pins.length;
    $("#pinToggle").setAttribute("aria-label", `Закреплённые термины: ${S.pins.length}`);
  }
  const openPinIds = new Set();
  function renderPinPanel() {
    const list = $("#pinList");
    const ids = S.pins.filter((id) => termById.has(id));
    if (!ids.length) {
      list.innerHTML = `<div class="empty"><strong>Пока пусто</strong>Откройте раздел «Термины» и нажмите на название термина, чтобы закрепить его здесь.</div>`;
      return;
    }
    const groups = new Map();
    ids.map((id) => termById.get(id))
      .sort((a, b) => a.module - b.module || a.index - b.index)
      .forEach((t) => { if (!groups.has(t.module)) groups.set(t.module, []); groups.get(t.module).push(t); });
    list.innerHTML = [...groups].map(([n, terms]) => `
      <div class="pin-group">
        <div class="pin-group-title">Модуль ${n}. ${esc(modByN.get(n).title)}</div>
        ${terms.map((t) => {
          const open = openPinIds.has(t.id);
          return `<div class="pin-item">
            <div class="pin-item-row">
              <button class="pin-open" data-action="pin-expand" data-id="${t.id}" aria-expanded="${open}" aria-controls="pd-${t.id}">${I.chev(16)}<span>${esc(t.name)}</span></button>
            </div>
            <div class="pin-def" id="pd-${t.id}" ${open ? "" : "hidden"}>
              ${md(t.def)}
              <div class="btn-row">
                <a class="btn btn-sm" href="#/terms/${t.module}/${t.id}" data-action="close-pins">В модуле</a>
                <button class="btn btn-sm btn-ghost" data-action="pin" data-id="${t.id}">Открепить</button>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>`).join("");
  }
  function setPinPanel(open) {
    const p = $("#pinPanel");
    p.hidden = !open;
    $("#pinToggle").setAttribute("aria-expanded", open);
    if (open) { renderPinPanel(); }
  }
  $("#pinToggle").addEventListener("click", () => setPinPanel($("#pinPanel").hidden));
  document.addEventListener("click", (e) => {
    const p = $("#pinPanel");
    if (p.hidden) return;
    if (p.contains(e.target) || $("#pinToggle").contains(e.target)) return;
    if (e.target.closest("[data-pin]")) return;
    setPinPanel(false);
  });

  /* ---------- Question stats ---------- */
  function recordStat(qid, correct) {
    const s = S.qstats[qid] || { n: 0, c: 0, last: 0 };
    s.n++; if (correct) s.c++; s.last = correct ? 1 : 0;
    S.qstats[qid] = s;
  }
  const mistakes = () => Object.keys(S.qstats).filter((id) => S.qstats[id].last === 0 && qById.has(id));
  const moduleMastery = (n) => {
    const qs = modByN.get(n).questions;
    const right = qs.filter((q) => S.qstats[q.id]?.last === 1).length;
    const seen = qs.filter((q) => S.qstats[q.id]).length;
    return { right, seen, total: qs.length };
  };

  /* ---------- Test building ---------- */
  function pickQuestions(mods, count) {
    const lists = shuffle(mods).map((n) => shuffle(modByN.get(n).questions.map((q) => q.id)));
    const out = [];
    let i = 0;
    while (out.length < count && lists.some((l) => l.length)) {
      const l = lists[i % lists.length];
      if (l.length) out.push(l.pop());
      i++;
    }
    return shuffle(out);
  }
  function setupModules(st = S.setup) {
    if (st.mode === "module") return [st.module];
    if (st.mode === "block") { const [a, b] = BLOCKS[st.block] || BLOCKS[0]; return range(a, b); }
    if (st.mode === "custom") return st.custom.slice().sort((a, b) => a - b);
    return MODES[st.mode].modules;
  }
  function setupTitle(st = S.setup) {
    const mods = setupModules(st);
    if (st.mode === "module") return `Модуль ${mods[0]}`;
    if (st.mode === "block") return `Блок: ${modRange(mods).replace("Модули ", "модули ")}`;
    if (st.mode === "custom") return `Свой набор: ${modRange(mods).replace(/^Модул[ьи] /, "")}`;
    return MODES[st.mode].name;
  }
  function timerFor(st, count) {
    if (st.timer === "off") return null;
    return Math.round(count * 60 * parseFloat(st.timer));
  }

  async function startTest({ ids, title, mode, modules, feedback, timer, shuffleOpts }) {
    if (S.session) {
      const ok = await confirmBox("Начать новый тест?", `Незаконченный тест «${S.session.title}» будет удалён.`, "Начать новый");
      if (!ok) return;
    }
    S.session = {
      id: Date.now().toString(36),
      title, mode, modules, feedback, timer,
      startedAt: Date.now(), elapsed: 0,
      items: ids.map((id) => {
        const q = qById.get(id);
        const order = q.options.map((_, i) => i);
        return { id, order: shuffleOpts ? shuffle(order) : order, picked: [], checked: false, flag: false };
      }),
      cur: 0,
    };
    save();
    location.hash = "#/test";
  }

  function startFromSetup() {
    const st = S.setup;
    const mods = setupModules(st);
    if (!mods.length) { toast("Выберите хотя бы один модуль"); return; }
    const count = clampCount(st.count || MODES[st.mode].count, mods);
    startTest({
      ids: pickQuestions(mods, count),
      title: setupTitle(st), mode: st.mode, modules: mods,
      feedback: st.feedback, timer: timerFor(st, count), shuffleOpts: st.shuffle,
    });
  }
  function startMistakes(ids, title = "Работа над ошибками") {
    if (!ids.length) { toast("Ошибок нет"); return; }
    const mods = [...new Set(ids.map((id) => qById.get(id).module))].sort((a, b) => a - b);
    startTest({ ids: shuffle(ids), title, mode: "mistakes", modules: mods, feedback: "instant", timer: null, shuffleOpts: true });
  }
  function clampCount(c, mods) {
    const max = poolSize(mods);
    if (!c || c > max) return max;
    return Math.max(1, Math.min(c, max));
  }

  /* ---------- Views: Overview ---------- */
  function resumeBanner() {
    const s = S.session;
    if (!s) return "";
    const done = s.items.filter((it) => it.picked.length).length;
    return `<div class="resume">
      <div><strong>Незаконченный тест: ${esc(s.title)}</strong>
      <span class="muted small">Отвечено ${done} из ${s.items.length}${s.timer ? ` · осталось ${fmtTime(s.timer - s.elapsed)}` : ""}</span></div>
      <div class="btn-row"><button class="btn btn-ghost btn-sm" data-action="discard-session">Удалить</button><a class="btn btn-primary btn-sm" href="#/test">Продолжить</a></div>
    </div>`;
  }

  function renderOverview() {
    setShell("overview", "Обзор");
    const learned = Object.values(S.qstats).filter((s) => s.last === 1).length;
    const errs = mistakes();
    const rows = MODULES.map((m) => {
      const ms = moduleMastery(m.n);
      const p = pct(ms.right, ms.total);
      return `<tr>
        <td class="num">${m.n}</td>
        <td><a href="#/terms/${m.n}" class="row-title">${esc(m.title)}</a><div class="small muted">${nt(m.terms.length)} · ${nq(m.questions.length)}</div></td>
        <td class="hide-sm"><div class="meter"><div class="meter-bar"><div class="meter-fill${ms.seen && p < 50 ? " low" : ""}" style="width:${p}%"></div></div><span class="meter-text">${ms.right}/${ms.total}</span></div></td>
        <td class="actions"><button class="btn btn-sm" data-action="quick-module" data-n="${m.n}">Тест</button></td>
      </tr>`;
    }).join("");
    const attempts = S.attempts.slice(-8).reverse();
    view.innerHTML = `
      ${resumeBanner()}
      <div class="section">
        <div class="stats">
          <div class="stat"><div class="stat-value">${learned}<span class="muted small"> / ${TOTAL_Q}</span></div><div class="stat-label">вопросов с верным последним ответом</div></div>
          <div class="stat"><div class="stat-value">${errs.length}</div><div class="stat-label">${plural(errs.length, "вопрос ждёт", "вопроса ждут", "вопросов ждут")} повторения</div></div>
          <div class="stat"><div class="stat-value">${S.pins.length}</div><div class="stat-label">${plural(S.pins.length, "термин закреплён", "термина закреплено", "терминов закреплено")}</div></div>
        </div>
        ${errs.length ? `<div class="btn-row" style="margin-top:12px"><button class="btn btn-primary" data-action="mistakes">Повторить ошибки (${errs.length})</button><a class="btn" href="#/tests">Новый тест</a></div>`
          : `<div class="btn-row" style="margin-top:12px"><a class="btn btn-primary" href="#/tests">Начать тест</a><a class="btn" href="#/terms">Читать термины</a></div>`}
      </div>

      <div class="section">
        <div class="section-head"><h2>Последние тесты</h2>${S.attempts.length ? `<span class="small muted">всего ${S.attempts.length}</span>` : ""}</div>
        ${attempts.length ? `<ul class="list">${attempts.map((a) => {
          const p = pct(a.correct, a.total);
          return `<li><a class="list-link" href="#/result/${a.id}">
            <div class="grow"><div class="title">${esc(a.title)}</div><div class="meta">${fmtDate(a.date)} · ${nq(a.total)} · ${fmtTime(a.elapsed)}</div></div>
            <span class="score ${p >= PASS ? "good" : "bad"}">${p}%</span></a></li>`;
        }).join("")}</ul>`
          : `<div class="empty"><strong>Тестов пока нет</strong>Пройдите первый тест, и результат появится здесь.</div>`}
      </div>

      <div class="section">
        <div class="section-head"><h2>Модули</h2><span class="small muted">полоса показывает вопросы, на которые вы ответили верно в последний раз</span></div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th class="num">№</th><th>Модуль</th><th class="hide-sm">Освоено</th><th></th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
      </div>

      <div class="section">
        <div class="section-head"><h2>Данные</h2></div>
        <div class="card">
          <p class="muted small" style="margin-top:0">Прогресс, ошибки и закреплённые термины хранятся в localStorage этого браузера. Сохраните файл, чтобы перенести прогресс на другое устройство.</p>
          <div class="btn-row">
            <button class="btn btn-sm" data-action="export">Сохранить в файл</button>
            <label class="btn btn-sm">Загрузить из файла<input type="file" accept="application/json" data-action="import" class="visually-hidden"></label>
            <button class="btn btn-sm btn-ghost btn-danger" data-action="reset">Сбросить прогресс</button>
          </div>
        </div>
      </div>`;
  }

  /* ---------- Views: Test setup ---------- */
  function renderTests() {
    setShell("tests", "Тесты");
    const st = S.setup;
    const mods = setupModules(st);
    const pool = poolSize(mods);
    const count = clampCount(st.count || MODES[st.mode].count, mods);
    const errs = mistakes();

    const modeMeta = (k) => {
      if (k === "module") return `1 из 27 модулей`;
      if (k === "block") return `6 модулей подряд`;
      if (k === "custom") return `любые модули`;
      const m = MODES[k].modules;
      return `${modRange(m)} · ${nq(poolSize(m))}`;
    };

    let picker = "";
    if (st.mode === "module") {
      picker = `<div class="field"><span class="field-label" id="lbl-mod">Модуль</span>
        <div class="chips" role="group" aria-labelledby="lbl-mod">${MODULES.map((m) =>
          `<button class="chip" data-action="set-module" data-n="${m.n}" aria-pressed="${st.module === m.n}" title="${esc(m.title)}">${m.n}</button>`).join("")}</div>
        <p class="field-hint">${esc(modByN.get(st.module).title)}</p></div>`;
    } else if (st.mode === "block") {
      picker = `<div class="field"><span class="field-label" id="lbl-blk">Блок</span>
        <div class="chips" role="group" aria-labelledby="lbl-blk">${BLOCKS.map(([a, b], i) =>
          `<button class="chip" data-action="set-block" data-i="${i}" aria-pressed="${st.block === i}">${a}–${b}</button>`).join("")}</div>
        <p class="field-hint">${mods.map((n) => `${n}. ${esc(modByN.get(n).title)}`).join("<br>")}</p></div>`;
    } else if (st.mode === "custom") {
      picker = `<div class="field"><span class="field-label" id="lbl-cus">Модули</span>
        <div class="chips" role="group" aria-labelledby="lbl-cus">${MODULES.map((m) =>
          `<button class="chip" data-action="toggle-custom" data-n="${m.n}" aria-pressed="${st.custom.includes(m.n)}" title="${esc(m.title)}">${m.n}</button>`).join("")}</div>
        <div class="btn-row" style="margin-top:8px"><button class="btn btn-sm btn-ghost" data-action="custom-all">Выбрать все</button><button class="btn btn-sm btn-ghost" data-action="custom-none">Очистить</button></div></div>`;
    } else {
      picker = `<div class="field"><span class="field-label">Состав</span>
        <p class="field-hint" style="margin:0">${modRange(mods)}. Вопросы берутся из каждого модуля по очереди, поэтому тест покрывает все темы.</p></div>`;
    }

    const quick = [10, 20, 30, 50].filter((n) => n < pool);
    view.innerHTML = `
      ${resumeBanner()}
      <div class="setup">
        <div>
          <div class="field" style="margin-top:0"><span class="field-label" id="lbl-mode">Тип теста</span>
            <div class="modes" role="group" aria-labelledby="lbl-mode">${Object.keys(MODES).map((k) =>
              `<button class="mode" data-action="set-mode" data-mode="${k}" aria-pressed="${st.mode === k}"><span class="mode-name">${MODES[k].name}</span><span class="mode-meta">${modeMeta(k)}</span></button>`).join("")}
            </div>
          </div>
          ${picker}
          <div class="field"><label class="field-label" for="count">Количество вопросов</label>
            <div class="count-row">
              <div class="stepper"><button data-action="count-dec" aria-label="Меньше">−</button><input id="count" type="number" min="1" max="${pool}" value="${count}" inputmode="numeric"><button data-action="count-inc" aria-label="Больше">+</button></div>
              <div class="chips">${quick.map((n) => `<button class="chip" data-action="set-count" data-n="${n}" aria-pressed="${count === n}">${n}</button>`).join("")}<button class="chip" data-action="set-count" data-n="${pool}" aria-pressed="${count === pool}">Все ${pool}</button></div>
            </div>
          </div>
          <div class="field"><span class="field-label" id="lbl-fb">Проверка ответов</span>
            <div class="segmented" role="group" aria-labelledby="lbl-fb">
              <button data-action="set-feedback" data-v="instant" aria-pressed="${st.feedback === "instant"}">После каждого вопроса</button>
              <button data-action="set-feedback" data-v="end" aria-pressed="${st.feedback === "end"}">В конце, как на экзамене</button>
            </div>
            <p class="field-hint">${st.feedback === "instant" ? "Сразу видите верный ответ и пояснение. Подходит для изучения." : "Ответы можно менять до конца теста. Разбор откроется после завершения."}</p>
          </div>
          <div class="field"><span class="field-label" id="lbl-tm">Таймер</span>
            <div class="segmented" role="group" aria-labelledby="lbl-tm">
              <button data-action="set-timer" data-v="off" aria-pressed="${st.timer === "off"}">Без таймера</button>
              <button data-action="set-timer" data-v="1" aria-pressed="${st.timer === "1"}">1 мин на вопрос</button>
              <button data-action="set-timer" data-v="1.5" aria-pressed="${st.timer === "1.5"}">1,5 мин на вопрос</button>
            </div>
          </div>
          <div class="field"><label class="check"><input type="checkbox" data-action="set-shuffle" ${st.shuffle ? "checked" : ""}><span>Перемешивать варианты ответов<br><span class="muted small">Так вы запоминаете ответ, а не его позицию.</span></span></label></div>
        </div>

        <aside class="card summary" aria-label="Итог настроек">
          <h2 class="card-title">${esc(setupTitle(st))}</h2>
          <dl>
            <dt>Модули</dt><dd>${mods.length ? modRange(mods).replace(/^Модул[ьи] /, "") : "не выбраны"}</dd>
            <dt>Вопросов</dt><dd>${mods.length ? `${count} из ${pool}` : "0"}</dd>
            <dt>Время</dt><dd>${st.timer === "off" ? "без ограничения" : fmtTime(timerFor(st, count))}</dd>
            <dt>Проверка</dt><dd>${st.feedback === "instant" ? "сразу" : "в конце"}</dd>
          </dl>
          <button class="btn btn-primary" data-action="start" ${mods.length ? "" : "disabled"}>Начать тест</button>
          ${errs.length ? `<button class="btn" data-action="mistakes" style="margin-top:8px">Повторить ошибки (${errs.length})</button>` : ""}
        </aside>
      </div>`;
  }

  /* ---------- Views: Test runner ---------- */
  let ticker = null;
  function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }
  function renderRunner() {
    const s = S.session;
    if (!s) { location.replace("#/tests"); return; }
    setShell("tests", s.title, "#/tests");
    const it = s.items[s.cur];
    const q = qById.get(it.id);
    const instant = s.feedback === "instant";
    const locked = instant && it.checked;
    const multi = isMulti(q);
    const need = q.answer.length;
    const correct = locked && sameSet(it.picked, q.answer);
    const answeredCount = s.items.filter((x) => x.picked.length).length;

    const optionsHtml = it.order.map((orig, pos) => {
      const sel = it.picked.includes(orig);
      let cls = "option";
      let tag = "";
      if (locked) {
        cls += " locked";
        if (q.answer.includes(orig)) { cls += " is-right"; tag = "Верно"; }
        else if (sel) { cls += " is-wrong"; tag = "Ваш ответ"; }
      } else if (sel) cls += " selected";
      return `<label class="${cls}">
        <input type="${multi ? "checkbox" : "radio"}" name="opt" data-action="pick" data-o="${orig}" ${sel ? "checked" : ""} ${locked ? "disabled" : ""}>
        <span class="key" aria-hidden="true">${pos + 1}</span>
        <span>${md(q.options[orig])}</span>${tag ? `<span class="tag">${tag}</span>` : ""}
      </label>`;
    }).join("");

    const last = s.cur === s.items.length - 1;
    let primary;
    if (instant && !it.checked) primary = `<button class="btn btn-primary" data-action="check" ${it.picked.length === need ? "" : "disabled"}>Ответить</button>`;
    else if (last) primary = `<button class="btn btn-primary" data-action="finish">Завершить тест</button>`;
    else primary = `<button class="btn btn-primary" data-action="next">${instant ? "Следующий вопрос" : "Сохранить и далее"}</button>`;

    const gridBtn = (x, i) => {
      const cls = ["qbtn"];
      if (instant && x.checked) cls.push(sameSet(x.picked, qById.get(x.id).answer) ? "right" : "wrong");
      else if (x.picked.length) cls.push("answered");
      if (i === s.cur) cls.push("current");
      if (x.flag) cls.push("flagged");
      return `<button class="${cls.join(" ")}" data-action="goto" data-i="${i}" aria-label="Вопрос ${i + 1}${x.picked.length ? ", есть ответ" : ""}${x.flag ? ", отмечен" : ""}" ${i === s.cur ? 'aria-current="step"' : ""}>${i + 1}</button>`;
    };

    view.innerHTML = `
      <div class="runner">
        <div class="runner-side">
          <div class="card"><h2 class="card-title">Тест</h2><div class="small"><strong>${esc(s.title)}</strong><br><span class="muted">${modRange(s.modules)}</span></div></div>
          <div class="card"><h2 class="card-title">${s.timer ? "Осталось" : "Прошло"}</h2><div class="timer" id="timer" role="timer" aria-live="off">${fmtTime(s.timer ? s.timer - s.elapsed : s.elapsed)}</div></div>
          <div class="card qcard-grid"><h2 class="card-title">Вопросы <span class="muted small" style="font-weight:400">${answeredCount}/${s.items.length}</span></h2>
            <div class="qgrid">${s.items.map(gridBtn).join("")}</div>
            <div class="legend">${instant ? '<span><i class="r"></i>верно</span><span><i class="w"></i>ошибка</span>' : '<span><i class="a"></i>есть ответ</span>'}<span><i class="f"></i>отмечен</span></div>
            <button class="btn btn-sm" data-action="finish" style="width:100%;margin-top:12px">Завершить тест</button>
          </div>
        </div>

        <section class="card qcard" aria-labelledby="qtitle">
          <div class="qhead">
            <button class="btn btn-sm" data-action="prev" ${s.cur === 0 ? "disabled" : ""}>${I.left(16)}<span>Предыдущий</span></button>
            <div class="qhead-title" id="qtitle">Вопрос ${s.cur + 1} <span class="muted small" style="font-weight:400">из ${s.items.length}</span></div>
            <button class="btn btn-sm" data-action="next-nav" ${last ? "disabled" : ""}><span>Следующий</span>${I.right(16)}</button>
          </div>
          <div class="qbody">
            <div class="qmeta">Модуль ${q.module}. ${esc(modByN.get(q.module).title)}</div>
            <p class="qtext">${md(q.text)}</p>
            ${multi ? `<p class="qhint">Выберите ${need} ${plural(need, "ответ", "ответа", "ответов")}${it.picked.length && !locked ? ` · выбрано ${it.picked.length}` : ""}</p>` : ""}
            <div class="options" role="group" aria-label="Варианты ответа">${optionsHtml}</div>
            ${locked ? `<div class="explain ${correct ? "right" : "wrong"}" role="status"><b>${correct ? "Верно" : "Неверно"}</b>${md(q.why)}</div>` : ""}
          </div>
          <div class="qfoot">
            <button class="btn btn-sm btn-ghost flag-btn" data-action="flag" aria-pressed="${it.flag}">${I.flag(16)}${it.flag ? "Отмечен" : "Отметить"}</button>
            <span class="kbd-hint">Клавиши: 1–${q.options.length} выбор, Enter ${instant && !it.checked ? "ответить" : "далее"}, стрелки для перехода</span>
            ${primary}
          </div>
        </section>
      </div>`;

    if (!ticker) {
      let lastTs = Date.now();
      ticker = setInterval(() => {
        const ss = S.session;
        if (!ss || route().name !== "test") { stopTicker(); return; }
        const now = Date.now();
        ss.elapsed += (now - lastTs) / 1000;
        lastTs = now;
        const el = $("#timer");
        if (ss.timer) {
          const left = ss.timer - ss.elapsed;
          if (el) { el.textContent = fmtTime(left); el.classList.toggle("low", left < 60); }
          if (left <= 0) { toast("Время вышло"); finishTest(true); return; }
        } else if (el) el.textContent = fmtTime(ss.elapsed);
        save();
      }, 1000);
    }
  }

  function pick(orig) {
    const s = S.session;
    const it = s.items[s.cur];
    const q = qById.get(it.id);
    if (s.feedback === "instant" && it.checked) return;
    if (isMulti(q)) {
      if (it.picked.includes(orig)) it.picked = it.picked.filter((x) => x !== orig);
      else {
        it.picked.push(orig);
        if (it.picked.length > q.answer.length) it.picked.shift();
      }
    } else it.picked = [orig];
    save();
    renderRunner();
    view.querySelector(`[data-o="${orig}"]`)?.focus({ preventScroll: true });
  }
  function check() {
    const s = S.session;
    const it = s.items[s.cur];
    const q = qById.get(it.id);
    if (it.checked || it.picked.length !== q.answer.length) return;
    it.checked = true;
    recordStat(it.id, sameSet(it.picked, q.answer));
    save();
    renderRunner();
  }
  function go(i) {
    const s = S.session;
    if (i < 0 || i >= s.items.length) return;
    s.cur = i;
    save();
    renderRunner();
    window.scrollTo(0, 0);
  }

  async function finishTest(force = false) {
    const s = S.session;
    if (!s) return;
    if (!force) {
      const empty = s.items.filter((x) => !x.picked.length).length;
      const instantOpen = s.feedback === "instant" ? s.items.filter((x) => x.picked.length && !x.checked).length : 0;
      const text = empty
        ? `Без ответа ${nq(empty)}. Они будут засчитаны как ошибки.`
        : instantOpen ? `${instantOpen} ${plural(instantOpen, "ответ ещё не проверен", "ответа ещё не проверены", "ответов ещё не проверены")}. Они будут проверены сейчас.` : "Вы ответили на все вопросы.";
      const ok = await confirmBox("Завершить тест?", text, "Завершить");
      if (!ok) return;
    }
    stopTicker();
    let correct = 0;
    const per = {};
    const items = s.items.map((x) => {
      const q = qById.get(x.id);
      const ok = x.picked.length > 0 && sameSet(x.picked, q.answer);
      if (ok) correct++;
      if (!x.checked && x.picked.length) recordStat(x.id, ok);
      per[q.module] = per[q.module] || [0, 0];
      per[q.module][1]++;
      if (ok) per[q.module][0]++;
      return { id: x.id, order: x.order, picked: x.picked };
    });
    const attempt = { id: s.id, title: s.title, mode: s.mode, modules: s.modules, date: Date.now(), total: items.length, correct, elapsed: Math.round(s.elapsed), per, items };
    S.attempts.push(attempt);
    if (S.attempts.length > 60) S.attempts = S.attempts.slice(-60);
    S.session = null;
    save();
    location.hash = `#/result/${attempt.id}`;
  }

  /* ---------- Views: Result ---------- */
  let reviewFilter = "wrong";
  function renderResult(id) {
    const a = S.attempts.find((x) => x.id === id);
    if (!a) { setShell("tests", "Результат", "#/"); view.innerHTML = `<div class="empty"><strong>Результат не найден</strong><a href="#/">На главную</a></div>`; return; }
    setShell("tests", `Результат: ${a.title}`, "#/");
    const p = pct(a.correct, a.total);
    const wrongIds = a.items.filter((x) => !sameSet(x.picked, qById.get(x.id)?.answer || [-1])).map((x) => x.id).filter((id) => qById.has(id));
    const per = Object.entries(a.per).map(([n, [c, t]]) => ({ n: +n, c, t, p: pct(c, t) })).sort((x, y) => x.n - y.n);
    const weakest = per.filter((x) => x.p < PASS).sort((x, y) => x.p - y.p)[0];

    const items = a.items.filter((x) => qById.has(x.id)).map((x, i) => ({ ...x, i, q: qById.get(x.id) }));
    const shown = items.filter((x) => {
      const ok = sameSet(x.picked, x.q.answer);
      return reviewFilter === "all" || (reviewFilter === "wrong" ? !ok : ok);
    });

    view.innerHTML = `
      <div class="card">
        <div class="result-head">
          <div class="result-score">${a.correct}<small> / ${a.total}</small></div>
          <div>
            <div class="verdict ${p >= PASS ? "good" : "bad"}">${p}% · ${p >= PASS ? "порог 70% пройден" : "ниже порога 70%"}</div>
            <div class="muted small">${fmtDate(a.date)} · время ${fmtTime(a.elapsed)} · ${modRange(a.modules)}</div>
          </div>
        </div>
        <div class="btn-row" style="margin-top:16px">
          ${wrongIds.length ? `<button class="btn btn-primary" data-action="retry-wrong" data-id="${a.id}">Повторить ошибки (${wrongIds.length})</button>` : ""}
          ${weakest ? `<a class="btn" href="#/terms/${weakest.n}">Термины модуля ${weakest.n}</a>` : ""}
          <a class="btn" href="#/tests">Новый тест</a>
        </div>
      </div>

      ${per.length > 1 ? `<div class="section">
        <div class="section-head"><h2>По модулям</h2></div>
        <div class="table-wrap"><table class="table"><thead><tr><th class="num">№</th><th>Модуль</th><th>Результат</th></tr></thead><tbody>
        ${per.map((x) => `<tr><td class="num">${x.n}</td><td><a href="#/terms/${x.n}">${esc(modByN.get(x.n).title)}</a></td>
          <td><div class="meter"><div class="meter-bar"><div class="meter-fill${x.p < PASS ? " low" : ""}" style="width:${x.p}%"></div></div><span class="meter-text">${x.c}/${x.t}</span></div></td></tr>`).join("")}
        </tbody></table></div></div>` : ""}

      <div class="section">
        <div class="section-head"><h2>Разбор</h2>
          <div class="segmented" role="group" aria-label="Фильтр разбора">
            <button data-action="review-filter" data-v="wrong" aria-pressed="${reviewFilter === "wrong"}">Ошибки ${a.total - a.correct}</button>
            <button data-action="review-filter" data-v="right" aria-pressed="${reviewFilter === "right"}">Верные ${a.correct}</button>
            <button data-action="review-filter" data-v="all" aria-pressed="${reviewFilter === "all"}">Все</button>
          </div>
        </div>
        ${shown.length ? `<div class="review">${shown.map((x) => {
          const ok = sameSet(x.picked, x.q.answer);
          const skipped = !x.picked.length;
          return `<article class="review-item ${ok ? "" : skipped ? "skipped" : "wrong"}">
            <div class="small muted">Вопрос ${x.i + 1} · модуль ${x.q.module}${skipped ? " · без ответа" : ""}</div>
            <p class="q">${md(x.q.text)}</p>
            <ul>${x.order.map((o) => {
              const right = x.q.answer.includes(o), picked = x.picked.includes(o);
              return `<li class="${right ? "right" : picked ? "picked-wrong" : ""}">${md(x.q.options[o])}${right && picked ? " <span class='small'>(ваш ответ)</span>" : ""}</li>`;
            }).join("")}</ul>
            <div class="why">${md(x.q.why)}</div>
          </article>`;
        }).join("")}</div>` : `<div class="empty">${reviewFilter === "wrong" ? "Ошибок нет." : "Здесь пусто."}</div>`}
      </div>`;
  }

  /* ---------- Views: Terms ---------- */
  function highlight(html, query) {
    if (!query) return html;
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    return html.split(/(<[^>]+>)/).map((part) => (part.startsWith("<") ? part : part.replace(re, "<mark>$1</mark>"))).join("");
  }
  function termHtml(t, query = "", showModule = false) {
    const on = isPinned(t.id);
    return `<article class="term" id="${t.id}">
      ${showModule ? `<div class="term-mod">Модуль ${t.module}. ${esc(modByN.get(t.module).title)}</div>` : ""}
      <button class="term-name" data-action="pin" data-id="${t.id}" data-pin="${t.id}" aria-pressed="${on}" title="${on ? "Нажмите, чтобы открепить" : "Нажмите, чтобы закрепить"}">
        <span>${highlight(esc(t.name), query)}</span>${I.pin(15, on)}
      </button>
      <p class="term-def">${highlight(md(t.def), query)}</p>
    </article>`;
  }
  const termMatch = (t, q) => t.name.toLowerCase().includes(q) || t.def.toLowerCase().includes(q);

  let termsQuery = "";
  function renderTermsIndex() {
    setShell("terms", "Термины");
    view.innerHTML = `
      <p class="lead">Нажмите на модуль, чтобы читать его термины. Нажмите на название термина, чтобы закрепить его: закреплённые термины открываются кнопкой ${I.pin(14)} справа вверху.</p>
      <div class="toolbar"><div class="search">${I.search(16)}<input type="search" id="termSearch" placeholder="Поиск по всем терминам" value="${esc(termsQuery)}" aria-label="Поиск по всем терминам"></div></div>
      <div id="termsBody"></div>`;
    renderTermsIndexBody();
  }
  function renderTermsIndexBody() {
    const body = $("#termsBody");
    const q = termsQuery.trim().toLowerCase();
    if (q) {
      const found = [];
      MODULES.forEach((m) => m.terms.forEach((t) => { if (termMatch(t, q)) found.push(t); }));
      found.sort((a, b) => (b.name.toLowerCase().includes(q) - a.name.toLowerCase().includes(q)));
      body.innerHTML = found.length
        ? `<p class="small muted">Найдено: ${nt(found.length)}</p><div class="terms">${found.slice(0, 120).map((t) => termHtml(t, termsQuery.trim(), true)).join("")}</div>`
        : `<div class="empty"><strong>Ничего не найдено</strong>Попробуйте другое слово или аббревиатуру.</div>`;
      return;
    }
    body.innerHTML = `<ul class="list">${MODULES.map((m) => {
      const pinned = m.terms.filter((t) => isPinned(t.id)).length;
      return `<li><a class="list-link" href="#/terms/${m.n}">
        <span class="mod-num">${m.n}</span>
        <div class="grow"><div class="title">${esc(m.title)}</div><div class="meta">${nt(m.terms.length)}${pinned ? ` · закреплено ${pinned}` : ""}</div></div>
        ${I.chev(18)}</a></li>`;
    }).join("")}</ul>`;
  }

  let moduleQuery = "";
  function renderTermsModule(n, focusId) {
    const m = modByN.get(n);
    if (!m) { location.replace("#/terms"); return; }
    setShell("terms", `Модуль ${n}. ${m.title}`, "#/terms");
    const prev = modByN.get(n - 1), next = modByN.get(n + 1);
    view.innerHTML = `
      <div class="toolbar">
        <div class="search">${I.search(16)}<input type="search" id="moduleSearch" placeholder="Поиск в модуле" value="${esc(moduleQuery)}" aria-label="Поиск в модуле"></div>
        <label class="check"><input type="checkbox" data-action="selfcheck" ${S.ui.selfcheck ? "checked" : ""}><span>Самопроверка: скрыть определения</span></label>
        <button class="btn btn-sm" data-action="quick-module" data-n="${n}" style="margin-left:auto">Тест по модулю</button>
      </div>
      <p class="small muted" id="moduleHint">${S.ui.selfcheck ? "Вспомните определение, затем нажмите на размытый текст, чтобы проверить себя." : `${nt(m.terms.length)}. Нажмите на название, чтобы закрепить термин.`}</p>
      <div id="moduleTerms"></div>
      <nav class="pager" aria-label="Соседние модули">
        ${prev ? `<a class="btn" href="#/terms/${prev.n}">${I.left(16)} Модуль ${prev.n}</a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/terms/${next.n}">Модуль ${next.n} ${I.right(16)}</a>` : "<span></span>"}
      </nav>`;
    renderModuleTerms(n);
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) {
        el.classList.add("revealed", "focused");
        el.scrollIntoView({ block: "center" });
        el.querySelector(".term-name").focus({ preventScroll: true });
      }
    }
  }
  function renderModuleTerms(n) {
    const m = modByN.get(n);
    const q = moduleQuery.trim().toLowerCase();
    const list = q ? m.terms.filter((t) => termMatch(t, q)) : m.terms;
    $("#moduleTerms").innerHTML = list.length
      ? `<div class="terms${S.ui.selfcheck ? " selfcheck" : ""}">${list.map((t) => termHtml(t, moduleQuery.trim())).join("")}</div>`
      : `<div class="empty"><strong>Ничего не найдено</strong>В этом модуле нет такого слова.</div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [a, b, c] = parts;
    if (!a) return { name: "overview" };
    if (a === "tests") return { name: "tests" };
    if (a === "test") return { name: "test" };
    if (a === "result" && b) return { name: "result", id: b };
    if (a === "terms" && b) return { name: "module", n: +b, focus: c };
    if (a === "terms") return { name: "terms" };
    return { name: "overview" };
  }
  let lastRouteKey = "";
  function render() {
    const r = route();
    const key = location.hash;
    if (r.name !== "test") stopTicker();
    if (r.name !== "module") moduleQuery = "";
    if (r.name === "overview") renderOverview();
    else if (r.name === "tests") renderTests();
    else if (r.name === "test") renderRunner();
    else if (r.name === "result") renderResult(r.id);
    else if (r.name === "terms") renderTermsIndex();
    else if (r.name === "module") {
      if (lastRouteKey.split("/")[1] !== "terms" || lastRouteKey.split("/")[2] !== String(r.n)) moduleQuery = "";
      renderTermsModule(r.n, r.focus);
    }
    if (r.name !== "module" || !r.focus) window.scrollTo(0, 0);
    lastRouteKey = key;
    updatePinCount();
  }
  window.addEventListener("hashchange", () => { reviewFilter = "wrong"; render(); });

  /* ---------- Events ---------- */
  view.addEventListener("input", (e) => {
    if (e.target.id === "termSearch") { termsQuery = e.target.value; renderTermsIndexBody(); }
    if (e.target.id === "moduleSearch") { moduleQuery = e.target.value; renderModuleTerms(route().n); }
    if (e.target.id === "count") {
      const v = parseInt(e.target.value, 10);
      if (v > 0) { S.setup.count = v; save(); }
    }
  });
  view.addEventListener("change", (e) => {
    const a = e.target.dataset.action;
    if (e.target.id === "count") renderTests();
    if (a === "set-shuffle") { S.setup.shuffle = e.target.checked; save(); }
    if (a === "selfcheck") { S.ui.selfcheck = e.target.checked; save(); renderTermsModule(route().n); }
    if (a === "import") importData(e.target.files[0]);
  });

  document.addEventListener("click", async (e) => {
    const termDef = e.target.closest(".selfcheck .term-def");
    if (termDef) { termDef.closest(".term").classList.add("revealed"); return; }
    const el = e.target.closest("[data-action]");
    if (!el || el.tagName === "INPUT" && el.type !== "radio" && el.type !== "checkbox") return;
    const a = el.dataset.action;
    const st = S.setup;
    switch (a) {
      case "pin": togglePin(el.dataset.id); break;
      case "pin-expand": {
        const id = el.dataset.id;
        openPinIds.has(id) ? openPinIds.delete(id) : openPinIds.add(id);
        const open = openPinIds.has(id);
        el.setAttribute("aria-expanded", open);
        document.getElementById(`pd-${id}`).hidden = !open;
        break;
      }
      case "close-pins": setPinPanel(false); break;

      case "set-mode": {
        st.mode = el.dataset.mode; st.count = MODES[st.mode].count; st.feedback = MODES[st.mode].feedback;
        save(); renderTests(); break;
      }
      case "set-module": st.module = +el.dataset.n; save(); renderTests(); break;
      case "set-block": st.block = +el.dataset.i; save(); renderTests(); break;
      case "toggle-custom": {
        const n = +el.dataset.n;
        st.custom = st.custom.includes(n) ? st.custom.filter((x) => x !== n) : [...st.custom, n];
        save(); renderTests(); break;
      }
      case "custom-all": st.custom = range(1, 27); save(); renderTests(); break;
      case "custom-none": st.custom = []; save(); renderTests(); break;
      case "set-count": st.count = +el.dataset.n; save(); renderTests(); break;
      case "count-dec":
      case "count-inc": {
        const mods = setupModules();
        const cur = clampCount(st.count || MODES[st.mode].count, mods);
        st.count = clampCount(cur + (a === "count-inc" ? 1 : -1), mods);
        save(); renderTests(); break;
      }
      case "set-feedback": st.feedback = el.dataset.v; save(); renderTests(); break;
      case "set-timer": st.timer = el.dataset.v; save(); renderTests(); break;
      case "start": startFromSetup(); break;
      case "quick-module": {
        const n = +el.dataset.n;
        const mod = modByN.get(n);
        startTest({ ids: shuffle(mod.questions.map((q) => q.id)), title: `Модуль ${n}`, mode: "module", modules: [n], feedback: "instant", timer: null, shuffleOpts: true });
        break;
      }
      case "mistakes": startMistakes(mistakes()); break;
      case "retry-wrong": {
        const at = S.attempts.find((x) => x.id === el.dataset.id);
        if (at) startMistakes(at.items.filter((x) => qById.has(x.id) && !sameSet(x.picked, qById.get(x.id).answer)).map((x) => x.id), `Ошибки: ${at.title}`);
        break;
      }
      case "discard-session": {
        if (await confirmBox("Удалить незаконченный тест?", "Ответы этого теста не сохранятся.", "Удалить", true)) {
          S.session = null; save(); stopTicker(); render();
        }
        break;
      }

      case "pick": e.preventDefault(); pick(+el.dataset.o); break;
      case "check": check(); break;
      case "next": case "next-nav": go(S.session.cur + 1); break;
      case "prev": go(S.session.cur - 1); break;
      case "goto": go(+el.dataset.i); break;
      case "flag": { const it = S.session.items[S.session.cur]; it.flag = !it.flag; save(); renderRunner(); break; }
      case "finish": finishTest(); break;

      case "review-filter": reviewFilter = el.dataset.v; renderResult(route().id); break;
      case "export": exportData(); break;
      case "reset": {
        if (await confirmBox("Сбросить весь прогресс?", "Удалятся результаты тестов, статистика ответов и закреплённые термины. Отменить это нельзя.", "Сбросить", true)) {
          localStorage.removeItem(KEY); S = defaults(); save(); render(); toast("Прогресс сброшен");
        }
        break;
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#pinPanel").hidden) { setPinPanel(false); $("#pinToggle").focus(); return; }
    if (route().name !== "test" || !S.session || $("#modal").open) return;
    if (e.target.matches("input[type=text], input[type=search], input[type=number], textarea")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const s = S.session;
    const it = s.items[s.cur];
    if (/^[1-9]$/.test(e.key)) {
      const orig = it.order[+e.key - 1];
      if (orig !== undefined) { e.preventDefault(); pick(orig); }
    } else if (e.key === "Enter") {
      if (e.target.closest("button, a") && !e.target.matches("[data-action=pick]")) return;
      e.preventDefault();
      if (s.feedback === "instant" && !it.checked) check();
      else if (s.cur < s.items.length - 1) go(s.cur + 1);
      else finishTest();
    } else if (e.key === "ArrowRight") { e.preventDefault(); go(s.cur + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(s.cur - 1); }
    else if (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "а") { it.flag = !it.flag; save(); renderRunner(); }
  });

  /* ---------- Export / import ---------- */
  function exportData() {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `cybersite-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || !Array.isArray(data.pins) || !Array.isArray(data.attempts) || typeof data.qstats !== "object") throw new Error("shape");
        if (!(await confirmBox("Заменить прогресс?", "Текущий прогресс в этом браузере заменится данными из файла.", "Заменить"))) return;
        const d = defaults();
        S = { ...d, ...data, setup: { ...d.setup, ...(data.setup || {}) }, ui: { ...d.ui, ...(data.ui || {}) } };
        save(); render(); toast("Прогресс загружен");
      } catch (err) { toast("Файл не подходит: это не экспорт Cybersite"); }
    };
    reader.readAsText(file);
  }

  render();
})();

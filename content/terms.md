# Cybersecurity Essentials (Cisco Networking Academy, v3.0) — Glossary of Course Terms

All key terms from **Modules 1–27**, grouped by module. Each term is explained in several sentences, with the length matched to the complexity of the term. Explanations are based on the wording of the course pages.

Notes:
- Where a course page only showed a heading or a short fragment, the explanation was completed with the standard definition of the term (for example the AES-level details, port numbers, SIEM functions, the CVSS base metrics).
- In Module 27 the course text defines RPO as "the average lifespan of a given asset before it fails". The standard industry meaning (maximum tolerable data loss, measured in time) is given first and the course wording is flagged in the entry.
- Terms are listed in the order they appear in each module. Use Ctrl+F to find a term.

---

## Module 1: Cybersecurity Threats, Vulnerabilities, and Attacks

**Threat.** A potential danger to an asset such as data or the network itself. A cybersecurity professional must always consider the possibility that a cyber attack will occur. The course groups cyber threats into software attacks and errors, sabotage, human error, theft, hardware failures, utility interruption and natural disasters. Threats can be external (amateur or skilled attackers who exploit vulnerabilities or use social engineering) or internal (users inside the organization).

**Vulnerability.** What makes a target susceptible to an attack: a weakness in a system, application or process that a threat can exploit. Typical examples in the course are users who are unaware of security policies, outdated hardware or software, and unpatched software. A threat only becomes dangerous when a matching vulnerability exists.

**Threat domain.** An area of control, authority or protection that attackers can exploit to gain access to a system. The course walks through domains such as the user domain (no security awareness, poorly enforced policies, data theft, unauthorized downloads, VPNs and websites), devices, the local area network (LAN) and the public cloud. Each domain needs its own safeguards because attackers pick the weakest one.

**SaaS / PaaS / IaaS.** The three subscription-based cloud service models (together called XaaS, "anything as a service"). *Software as a Service* provides software that is centrally hosted and used through a browser or app. *Platform as a Service* provides a platform and tools so an organization can develop, run and manage its own applications on the provider's hardware. *Infrastructure as a Service* provides virtual computing resources such as hardware, servers, storage and other infrastructure over the Internet. The further down the stack, the more the customer must secure itself.

**Advanced persistent threat (APT).** A continuous attack that uses elaborate espionage tactics, often involving multiple actors and/or sophisticated malware, to gain access to a target's network and then analyze it over a long period. "Persistent" means the attacker stays inside rather than doing a quick hit-and-run, which makes the attack hard to detect.

**Indicator of compromise (IOC).** Evidence that a security breach has happened or is happening, such as malware signatures or malicious domain names. IOCs give details about the breach and are one of the main pieces of data that threat intelligence sources share, so that other organizations can look for the same signs on their own networks.

**Automated Indicator Sharing (AIS).** A capability of the Cybersecurity and Infrastructure Security Agency (CISA) that enables the real-time exchange of cybersecurity threat indicators in a standardized format. As soon as a threat is recognized it can be shared with the community, so other organizations can protect themselves from the same threat.

**Dark web.** Encrypted web content that is not indexed by conventional search engines and requires specific software, authorization or configurations to access. Criminals trade stolen data and tools there, so expert researchers monitor it for new threat intelligence.

**Social engineering.** A non-technical strategy that manipulates people into performing certain actions or divulging confidential information. It is very effective because people want to trust other people, and the average user guards against technical threats (botnets, malware) rather than against being talked into a mistake.

**Pretexting.** An attack in which an individual lies, building a made-up scenario, to gain access to privileged data. For example, the attacker pretends to need personal or financial information to "confirm the identity" of the victim. It is often used against organizations that keep client data such as financial or credit card details.

**Something for something (quid pro quo).** A request for personal information in exchange for something, such as a gift or service. For example, an email offers a free vacation if you provide your sensitive personal details.

**Identity fraud.** Using a person's stolen identity to obtain goods or services by deception, for example applying for a credit card in someone else's name with data that was acquired about them.

**Influence principles (why social engineering works).** Attackers exploit predictable human tendencies. *Authority*: people comply with someone they see as an authority figure. *Intimidation*: the victim is bullied into compromising security. *Consensus* (social proof): people do what others around them do. *Scarcity*: people act when they think a quantity is limited. *Urgency*: people act when they think time is limited. *Familiarity*: people do what someone they like asks. *Trust*: a relationship is built over time before the attack.

**Shoulder surfing.** A simple attack that involves watching, or literally looking over, a target's shoulder to learn PINs, access codes or credit card details. It works especially well in crowded places, and attackers do not have to be close, because they can use binoculars or security cameras.

**Dumpster diving.** Retrieving discarded information from the trash in order to attack a person or organization. It is not limited to obvious items such as passwords on sticky notes; discarded documents can reveal many details useful for other attacks.

**Tailgating / piggybacking.** The attacker follows an authorized person to gain physical entry to a secure or restricted area, where access is controlled by electronic means such as a card reader. It tricks the victim into helping the attacker, for example by holding the door because the attacker "forgot an ID card".

**Invoice scam.** Fake invoices are sent to get money from the victim or to prompt the victim to enter credentials on a fake login screen. The message may include urgent or threatening language to push the victim to act.

**Watering hole attack.** The attacker observes or guesses which websites an organization uses most often and infects one or more of them with malware. Members of the target organization are then infected when they visit the trusted site.

**Typosquatting.** Relies on typing mistakes made when entering a website address. The incorrect URL leads to a legitimate-looking site owned by the attacker, whose goal is to collect personal or financial information.

**Prepending.** Attackers remove the "external" email tag that organizations add to warn of mail from outside. This tricks recipients into believing that a malicious email was sent from inside the organization.

**Influence campaign.** Often used in cyberwarfare. Influence campaigns are very well coordinated and blend several methods such as fake news, disinformation campaigns and social media posts to shape opinions or behavior.

**Virus.** A type of computer program that, when executed, replicates and attaches itself to other files, such as a legitimate program, by inserting its own code. Some viruses are harmless, others modify or delete data. Most viruses require end-user interaction to start (opening a file or running a program) and spread via removable media, downloads and email attachments.

**Worm.** Malicious software that replicates by independently exploiting vulnerabilities in networks. Unlike a virus, a worm does not need a host program and, after the initial infection, does not need user participation, so it can spread very quickly. The Code Red worm in 2001 infected over 300,000 servers in 19 hours.

**Trojan horse.** Malware that carries out malicious operations by masking its true intent. It looks legitimate but is dangerous, and it exploits the privileges of the user who runs it.

**Logic bomb.** A malicious program that waits for a trigger, such as a specified date or database entry, before it executes. Until then it stays inactive. Once triggered it can sabotage database records, erase files and attack operating systems or applications; some have even been found to destroy hardware components such as fans, CPU, memory, hard drives and power supplies.

**Ransomware.** Malware that encrypts a victim's critical data so it cannot be accessed, and the criminals then demand a ransom for decryption, usually through an untraceable payment system. Paying gives no guarantee: many victims never regain access to their data.

**DoS / DDoS.** A denial of service attack is a network attack that is relatively simple, even for an unskilled attacker, and usually interrupts network services, causing loss of time and money. A distributed DoS attack comes from multiple coordinated sources: the attacker builds a botnet, then instructs handler systems to make the zombies attack the target at the same time.

**Botnet / zombie.** A network of infected hosts ("zombies") controlled through handler systems. The zombies constantly scan for and infect more hosts, so the botnet grows, and when ready the attacker orders them to carry out a DDoS attack.

**DNS spoofing (DNS cache poisoning).** An attack in which false data is introduced into a DNS resolver cache, the temporary database on a computer's operating system that records recent visits to websites and other Internet domains. Users are then sent to the wrong (malicious) site even though they typed the correct name.

**Domain hijacking.** The attacker wrongfully gains control of a target's DNS information and can make unauthorized changes to it, for example pointing the domain somewhere else.

**Spoofing (poisoning).** An impersonation attack that takes advantage of a trusted relationship between two systems. One system pretends to be the other (for example by forging IP, MAC or DNS data) so the victim trusts the attacker's messages.

**Man-in-the-middle (MitM).** The attacker positions himself between two parties to read or modify the data passing between them. In the wireless context a rogue access point can be set up as a MitM device to capture login information.

**Replay attack.** An attacker captures valid communication between two hosts and retransmits it (possibly delayed or modified) to trick the recipient into doing what the attacker wants, circumventing authentication mechanisms.

**Zero-day attack (zero-day threat).** Exploits software vulnerabilities before they become known or before the vendor discloses and patches them. A network is extremely vulnerable between the time an exploit is discovered (zero hour) and the time the vendor releases a patch.

**Keylogger.** Records every key struck on the keyboard, either through software installed on the system or through a hardware device attached to the computer. The log file is sent to the criminal and can reveal usernames, passwords, visited websites and other sensitive information.

**ICMP (Internet Control Message Protocol).** Used by network devices to send error and control messages, for example to report whether a device can communicate with another. Because it is so widely allowed, attackers use ICMP packets for reconnaissance and DoS attacks.

**Rogue access point.** A wireless access point installed on a secure network without explicit authorization. It may be set up by a well-intentioned employee wanting better Wi-Fi, but it also gives attackers a way into the network, and can be configured as a MitM device to capture logins.

**Evil twin.** The attacker's access point is set up to look like a better connection option (often copying a legitimate network's name). Once you connect, the attacker can analyze your traffic and run MitM attacks.

**Bluetooth, bluejacking, bluesnarfing.** Bluetooth is a short-range, low-power protocol that sends data in a personal area network (PAN) and uses pairing to link devices such as phones, laptops and printers. *Bluejacking* sends unauthorized messages or images to another Bluetooth device. *Bluesnarfing* copies information from the target device over Bluetooth.

**WEP.** Wired Equivalent Privacy, designed to give WLAN data a level of protection similar to a wired network by encrypting it. It is weak because it had no provision for key management: the number of people sharing the same key kept growing, giving criminals access to a large amount of traffic.

**Grayware.** Any unwanted application that behaves in an annoying or undesirable manner. It may not contain recognizable malware, but it can still be a risk, for example by tracking your location or delivering unwanted advertising.

**Cross-site scripting (XSS).** A common vulnerability in web applications: a script from an attacker is injected into a web page and then runs in the browser of other users who view it, with the permissions of that site. It exists when the application fails to validate or filter what is entered or displayed.

**SQL injection.** The attacker inserts a malicious SQL statement into an entry field of a website or database application. It works because the application does not correctly filter the data entered by the user for characters used in SQL statements, so the database runs the attacker's commands.

**XML, LDAP and DLL injection.** Other forms of code injection. An *XML injection* can corrupt the data in an XML database and threaten the website. A *DLL injection* tricks an application into calling a malicious dynamic link library (a Windows file with code and data), which then runs as part of the target process. An *LDAP injection* exploits input validation weaknesses by injecting queries to LDAP (directory service) servers to extract sensitive information from the directory.

**Remote code execution.** Lets an attacker take advantage of application vulnerabilities to run any command with the privileges of the user who runs the application on the target device. Any information the attacker learns about the target can help in launching such an attack.

**Cross-site request forgery (CSRF).** A malicious exploit in which unauthorized commands are submitted from a user's browser to a web application that trusts that user, so the action appears legitimate to the site.

**Race condition attack (TOC/TOU).** Also called time of check (TOC) or time of use (TOU) attack. It happens when a system designed to handle tasks in a specific sequence is forced to perform two or more operations at once, and the attacker exploits the gap between the check and the use.

**Improper input handling.** Data entered by a user that is not properly validated can change the data flow of a program and cause critical vulnerabilities, leading to attacks such as buffer overflow or SQL injection.

**Error handling attack.** Attackers use error messages to learn specific details, such as hostnames of internal systems, directories and files on a web server, and database, table and field names that help craft SQL injection attacks.

**Directory traversal.** The attacker can read files on the web server outside the web site's directory. This can expose server configuration files with sensitive information, more vulnerabilities, or even give control of the server.

**Resource exhaustion.** Exploits that crash, hang or otherwise disrupt a program or system. Unlike a DoS attack that overwhelms network bandwidth, resource exhaustion attacks overwhelm the hardware resources (for example CPU or memory) of the target server.

**Phishing / spear phishing.** Phishing is fraudulent activity, often used to steal personal information; victims are pushed to click links to malicious sites, open malware attachments or reveal sensitive data. Spear phishing is the targeted version, aimed at a specific individual or group.

**Whaling.** A phishing attack that targets high-profile individuals such as senior executives, politicians and celebrities.

**Vishing.** Voice phishing: criminals use voice communication, including spoofed VoIP calls or recorded messages, to persuade users to disclose information such as credit card details.

**Smishing (SMiShing).** Short message service phishing: fake text messages prompt the user to visit a malicious website or call a fraudulent number, which can lead to malware or the sharing of personal information.

**Pharming.** Deliberately misdirects users to a fake version of an official website. Believing they are on the legitimate site, users enter their credentials on the fraudulent one.

**Spam.** Unsolicited email, also called junk mail. It is mostly advertising, but a lot is sent in bulk by computers infected with viruses or worms and contains malicious links, malware or deceptive content. It also consumes bandwidth.

**Supply chain attack.** Organizations rely on third parties to manage systems or to buy components and software. The attacker compromises that third party (its software, hardware or services) to reach the real target.

**Adversarial artificial intelligence attack.** Machine learning lets devices analyze and perform tasks without being explicitly programmed. In an adversarial AI attack the attacker feeds crafted input to a machine learning system or poisons it so that it makes wrong decisions.

---

## Module 2: Securing Networks

**Attack vector.** A path by which a threat actor can gain access to a server, host or network. Attack vectors can originate from inside or outside the corporate network; for example, threat actors may target a network through the Internet to disrupt operations and cause a denial of service (DoS).

**Data loss vectors.** The ways in which confidential data leaves an organization. The course lists: *email and social networking* (the most common vector, including instant messaging and social media sites), *unencrypted devices* (a stolen corporate laptop often holds confidential data), *cloud storage devices* (useful, but data can be exposed), *removable media* (an employee can copy data to a USB drive without authorization), *hard copy* (printed corporate data must be disposed of thoroughly) and *improper access control* (passwords are the first line of defense).

**Threat.** A potential danger to an asset such as data or the network itself.

**Vulnerability.** A weakness in a system or its design that could be exploited by a threat.

**Attack surface.** The total sum of the vulnerabilities in a given system that are accessible to an attacker. It describes the different points where an attacker could get into a system and where data could get out. For example, an operating system and a web browser might both need security patches; each unpatched component enlarges the attack surface.

**Exploit.** The mechanism used to leverage a vulnerability to compromise an asset. A *remote exploit* works over the network without any prior access to the target, and the attacker does not need an account on the end system. A *local exploit* requires the threat actor to already have some type of user or administrative access to the end system.

**Risk.** The likelihood that a particular threat will exploit a particular vulnerability of an asset and result in an undesirable consequence. *Risk management* is the process that balances the operational costs of providing protective measures with the gains achieved by protecting the asset. The four common ways to manage risk are acceptance, avoidance, reduction and transfer.

**Countermeasure.** The actions taken to protect assets by mitigating a threat or reducing risk.

**Impact.** The potential damage to the organization that is caused by the threat.

**Risk acceptance.** Used when the cost of the risk management options outweighs the cost of the risk itself. The risk is accepted and no action is taken.

**Risk avoidance.** Avoiding any exposure to the risk by eliminating the activity or device that presents it. The drawback is that any benefits the activity could have brought are also lost.

**Risk reduction (mitigation).** Reducing exposure to the risk or reducing its impact by taking action. It is the most commonly used risk mitigation strategy and requires careful evaluation of the cost of loss, the cost of the mitigation strategy and the benefit gained from the activity that is at risk.

**Risk transfer.** Some or all of the risk is transferred to a willing third party, such as an insurance company.

**White hat, grey hat, black hat hackers.** "Hacker" is a common term for a threat actor, and hats describe intent. *White hat* hackers are ethical hackers who use their skills for legal, authorized purposes such as finding weaknesses so they can be fixed. *Grey hat* hackers do arguably unethical things, but not for personal gain or to cause damage; for example, someone who compromises a network without permission and then tells the owner. *Black hat* hackers are criminals who violate security for personal gain or malicious reasons. Hacking is an important aspect of network security either way.

**Phreaking.** Hacking started in the 1960s with phone freaking, which means using audio frequencies to manipulate phone systems. Telephone switches used tones to signal functions, so early threat actors imitated a tone with a whistle to make free calls. In the mid-1980s, dial-up modems connected computers to networks, which moved hacking onto computer networks.

**Script kiddies.** Teenagers or inexperienced threat actors (term emerged in the 1990s) who run existing scripts, tools and exploits to cause harm, typically not for profit.

**Vulnerability brokers.** Grey hat hackers who attempt to discover exploits and report them to vendors, sometimes for prizes or rewards.

**Hacktivists.** Grey hat hackers who rally and protest against political and social ideas. They publicly protest against organizations or governments by posting articles and videos, leaking sensitive information and performing DDoS attacks.

**Cybercriminals.** Black hat hackers, self-employed or working for large cybercrime organizations, who are motivated to make money by any means necessary. They steal billions of dollars from consumers and businesses each year and are often financed by criminal organizations.

**State-sponsored actors.** Threat actors who steal government secrets, gather intelligence and sabotage the networks of foreign governments, terrorist groups and corporations. They are usually highly trained and well funded, and their attacks focus on specific goals that benefit their government.

**Indicators of attack (IOA).** Focus on the motivation behind an attack and the potential means by which threat actors have compromised, or will compromise, vulnerabilities to gain access to assets. IOAs are concerned with the attackers' strategies, so rather than informing the response to a single threat they help create a proactive security posture. (Compare IOC, which is evidence that a compromise already happened.)

**PSIRT.** The Cisco Product Security Incident Response Team, responsible for investigating and mitigating potential vulnerabilities in Cisco products. Its Security Advisories page lists these vulnerabilities in real time and gives administrators information to mitigate them.

**Hyperjacking.** Taking over a virtual machine hypervisor as part of a data center attack. Because the hypervisor controls all virtual machines on a host, control of it gives the attacker control over them.

**Threat landscape.** All of the vulnerabilities that can be exploited by threat actors. Every cybersecurity incident involves the exploitation of vulnerabilities by different types of actors: some want money, some want fame, and others want to destroy information and infrastructure.

---

## Module 3: Attacking the Foundation

**IPv4 header.** IP was designed as a Layer 3 connectionless protocol. The header fields are: *Version* (4 bits, 0100), *Internet Header Length* (4 bits), *Differentiated Services (DS)* (8 bits, formerly Type of Service; used to prioritize packets; the six most significant bits are the DSCP and the last two are the ECN bits), *Total Length* (header plus data), *Identification, Flags and Fragment Offset* (used to fragment and reassemble packets that cross a route that cannot handle their size), *Time-to-Live*, *Protocol*, *Header Checksum*, *Source and Destination IPv4 Address* (32 bits each) and *Options and Padding* (0 to a multiple of 32 bits). IP does not check whether the source address really came from that source, so threat actors can spoof it and tamper with other fields.

**Time-to-Live (TTL).** An 8-bit value that limits the lifetime of a packet. The sender sets the initial value and each router that processes the packet decreases it by one. If it reaches zero, the router discards the packet and sends an ICMP Time Exceeded message to the source address.

**Protocol field / Next Header.** The IPv4 Protocol field is an 8-bit value that identifies the next-level protocol carried in the data payload (for example TCP, UDP or ICMP), so the network layer can pass the data to the right upper-layer protocol. In IPv6 the equivalent field is Next Header.

**IPv6 header.** Has fewer fields than IPv4: *Version* (4 bits, 0110), *Traffic Class* (8 bits, equivalent to DS), *Flow Label* (20 bits; suggests that packets of the same flow get the same handling), *Payload Length* (16 bits), *Next Header* (8 bits, equivalent to Protocol), *Hop Limit* (8 bits, replaces TTL) and 128-bit *Source* and *Destination* addresses.

**Extension headers (EH).** Optional IPv6 headers placed between the IPv6 header and the payload. They carry optional network-layer information, for example for fragmentation, security and mobility.

**ICMP attacks.** Threat actors use ICMP echo packets (pings) to discover subnets and hosts on a protected network, to generate DoS flood attacks and to alter host routing tables.

**ICMP message abuse.** *Echo request and echo reply* are used for host verification and DoS attacks. *Unreachable* is used for network reconnaissance and scanning. *Mask reply* is used to map an internal IP network. *Redirects* lure a target host into sending all traffic through a compromised device and create a MiTM attack. *Router discovery* is used to inject bogus route entries into a host's routing table.

**Amplification and reflection.** Techniques used to create DoS attacks. The attacker sends small requests with the victim's spoofed address to third-party hosts, whose much larger replies are reflected onto the victim, which both multiplies the traffic and hides the attacker. The classic example is the Smurf attack; newer forms use DNS and NTP.

**Address spoofing.** The threat actor creates packets with a false source IP address to hide the sender's identity or to pose as another legitimate user. In *non-blind spoofing* the attacker can see the traffic between the host and the target; in *blind spoofing* the attacker cannot see it.

**MAC address spoofing.** Used when threat actors have access to the internal network. The attacker changes the MAC address of its host to match the MAC of a target host and sends a frame with it; when the switch receives that frame it updates its CAM table and starts sending traffic for the target to the attacker.

**Man-in-the-middle (MiTM).** Threat actors position themselves between a source and destination to transparently monitor, capture and control the communication. They can simply eavesdrop by inspecting captured packets, or alter the packets before forwarding them to their original destination.

**Session hijacking.** Threat actors gain access to the physical network and then use a MiTM attack to hijack a session and capture or manipulate a legitimate user's traffic.

**TCP three-way handshake.** The process used to establish a TCP connection: the client sends a SYN, the server answers with SYN-ACK, and the client confirms with ACK. Because the server must keep a record of each half-open request, the handshake is the target of the SYN flood.

**TCP SYN flood.** The attacker keeps sending TCP SYN session requests with randomly spoofed source addresses. The target replies with SYN-ACK to those false addresses and waits for an ACK that never arrives, so its pool of half-open connections fills up and legitimate clients are denied service.

**TCP reset attack.** Used to terminate TCP communications between two hosts. A TCP connection normally closes with a four-way exchange of FIN and ACK segments, but a connection also terminates abruptly when it receives a segment with the RST bit set. The attacker forges such a segment (spoofing one endpoint) to tear the connection down.

**TCP session hijacking.** Difficult to conduct, but the threat actor takes over an already-authenticated host communicating with the target. The attacker must spoof the IP address of one host, predict the next sequence number and send an ACK to the other host. If successful, the attacker can send data to the target, but not receive replies.

**UDP flood.** UDP is called unreliable (connectionless) but that does not make it inferior. In a UDP flood, tools such as UDP Unicorn or Low Orbit Ion Cannon send a flood of UDP packets, often from a spoofed host, to a server on the subnet. The server sweeps through ports looking for closed ones and replies with ICMP unreachable messages, which consumes the resources of the network.

**Resource exhaustion.** An attack that consumes the CPU, memory or bandwidth of a device or program until it hangs, crashes or can no longer provide its service. SYN floods, UDP floods and ICMP floods are all forms of it: they use up connection tables, processing capacity or link bandwidth, so legitimate users are denied service.

---

## Module 4: Attacking What We Do

**ARP.** Hosts broadcast an ARP request to the network segment to learn the MAC address of the host with a particular IP address. The weakness is that any host can claim to be the owner of any IP/MAC pair it chooses.

**ARP cache poisoning (ARP spoofing).** The attacker sends spoofed *gratuitous ARP replies* that use the attacker's own MAC address for chosen IP addresses (for example the default gateway). Victims update their ARP cache with the false mapping and send their traffic to the attacker, which enables man-in-the-middle attacks.

**DNS.** The Domain Name Service protocol matches resource names with the numeric IP address needed to reach them. Attacks include DNS cache poisoning, amplification and reflection, resource utilization attacks, stealth techniques, domain shadowing and DNS tunneling.

**DNS cache poisoning.** Threat actors send spoofed, falsified resource record (RR) information to a DNS resolver to redirect users from legitimate sites to malicious ones, or to make the resolver use a malicious name server.

**DNS amplification and reflection.** Threat actors use DoS or DDoS against DNS open resolvers to increase the volume of the attack and hide its true source. They send DNS messages to open resolvers using the IP address of the target host, and since open resolvers answer queries from anyone, the large replies go to the victim.

**DNS resource utilization attack.** A DoS attack that consumes the resources of DNS open resolvers. It can require the resolver to be rebooted or its services stopped and restarted.

**Fast flux.** Threat actors hide phishing and malware delivery sites behind a quickly changing network of compromised DNS hosts. The DNS IP addresses are changed continuously, within minutes. Botnets often use fast flux to keep malicious servers from being detected.

**Double IP flux.** Threat actors rapidly change the hostname-to-IP address mappings and also change the authoritative name server, which makes it harder to identify the source of the attack.

**Domain Generation Algorithm (DGA).** Malware uses an algorithm to randomly generate domain names that serve as rendezvous points with its command and control (C&C) servers. Because the names change, they are hard to block in advance.

**Domain shadowing.** The threat actor first compromises a domain, then uses hijacked domain registration logins to silently create many subdomains of it. Those subdomains typically point to malicious servers without alerting the real owner.

**DNS tunneling.** Threat actors place non-DNS traffic (such as commands or stolen data) inside DNS traffic, which often circumvents security solutions. DNS records such as TXT, MX, SRV, NULL, A or CNAME are altered; for instance, a TXT record can carry commands to infected bots. To stop it, inspect DNS traffic and watch for queries that are longer than average or have suspicious domain names.

**DHCP.** Provides hosts with IP addressing information using a simple exchange of broadcast and unicast messages.

**DHCP spoofing.** A rogue DHCP server is connected to the network and gives legitimate clients false IP configuration. It can supply a wrong default gateway (the attacker's host, creating a MiTM), a wrong DNS server (pointing users to malicious sites) or a wrong IP address.

**HTTP status codes.** Response codes are grouped in classes: 1xx informational (provisional response), 2xx success, 3xx redirection, 4xx client error, 5xx server error. Server connection logs showing these codes can reveal the type of scan or attack.

**Malicious iFrames.** An iFrame is an HTML element that lets the browser load another web page from another source. Threat actors compromise a web server and modify pages to include a (often invisible) iFrame that loads malicious content, such as an exploit kit, from the attacker's site.

**HTTP 302 cushioning.** Threat actors use the 302 Found HTTP response status code, which redirects the browser to a new location given in the Location field. They abuse this legitimate redirect function to send the browser to malicious websites.

**Email spoofing.** Threat actors create email messages with a forged sender address to fool the recipient into providing money or sensitive information, for example a message with a bank's real logo asking you to update your credentials.

**Open mail relay.** An SMTP server that is misconfigured to allow anybody on the Internet to send mail through it. Spammers and worms exploit it to send large volumes of spam or malware.

**Homoglyphs.** Characters that are similar or identical to legitimate ones, for example the letter O and the digit 0, or lowercase L and the digit 1. They make phishing emails and fake domain names look convincing.

**Code injection.** Attackers execute commands on a web server's operating system through a vulnerable web application that offers input fields for malicious data. The commands run with the same permissions as the web application. SQL injection (SQL is the language used to query relational databases) is one of the most common database attacks, and any application without strict input validation is vulnerable.

**XSS (stored and reflected).** *Stored (persistent)* XSS is permanently stored on the infected server and received by all visitors to the page. *Reflected (non-persistent)* XSS only requires that the malicious script is in a link, and visitors become infected when they click it.

**Worm response phases.** Containment limits the spread of the infection to areas already affected. Inoculation runs in parallel with or after containment and patches uninfected systems. Quarantine tracks down and identifies infected machines within the contained areas and disconnects, blocks or removes them. Treatment actively disinfects the infected systems.

**Reconnaissance attack mitigation.** Implement authentication to ensure proper access, use encryption to make packet sniffing useless, use anti-sniffer tools to detect sniffers, use a switched infrastructure, and use a firewall and IPS. Other best practices: written security policy, employee education, physical access control, strong passwords. Antivirus software is the most widely deployed security product and the main way to mitigate virus and Trojan horse attacks. An early sign of a DoS attack is many complaints about unavailable resources or unusually slow performance.

**Wireshark.** An open-source packet capture and analysis tool that gives a detailed breakdown of the network protocol stack. It can filter traffic for troubleshooting, investigating security issues and analyzing protocols. Because it shows packet details, it can also be used as a reconnaissance tool by an attacker.

---

## Module 5: Wireless Network Communication

**802.11 frame.** Like all Layer 2 frames it consists of a header, payload and Frame Check Sequence (FCS), and its format is similar to Ethernet but with more fields. *Frame Control* identifies the frame type and holds subfields for protocol version, frame type, address type, power management and security settings. *Duration* usually indicates the time remaining to receive the next frame. The frame also carries the address and sequence fields used by the wireless network.

**SSID.** The name of the wireless network. Access points (APs) normally announce it in beacon frames. The SSID beacon can be disabled on APs and some wireless routers, in which case clients must configure the SSID manually. Security mode (WEP, WPA, WPA2) and channel settings are other basic parameters of a WLAN.

**Beacon frame and probe request.** A beacon frame is the AP's periodic announcement of the SSID, used by clients in *passive* discovery mode. In *active* mode the client sends a probe request, with or without a known SSID, to discover nearby WLANs. APs configured to broadcast beacons answer a probe request without an SSID with a probe response; APs with broadcast SSID disabled do not respond.

**BSSID and AID.** The BSSID is the MAC address of the AP. The association identifier (AID) is a number the AP assigns to the client when association completes.

**Association steps.** A client and an AP go through three steps: (1) *Discovery*: the client finds the WLAN passively by listening for beacons or actively with a probe request; (2) *Authentication*: the client and AP agree on Open authentication or start the shared key authentication process; (3) *Association*: the client sends its MAC address to the AP and receives the AP's MAC address (BSSID) and the association identifier (AID).

**Open authentication.** No password is required, so any client can connect. It is common in locations offering free Wi-Fi (airports, cafes, restaurants), which makes them popular places for evil twin attacks, and with WPA2 an open network sends user traffic unauthenticated and in clear text.

**Shared key authentication.** Mechanisms such as WEP, WPA, WPA2 and WPA3 authenticate the client and encrypt the data between client and AP, but the password must be pre-shared between both parties. Until WPA3 devices are common, networks should use WPA2.

**Rogue AP.** An AP or wireless router connected to a corporate network without explicit authorization and against policy. Anyone with access to the premises can install one, and it can be used to capture MAC addresses and data, gain access to network resources or launch a man-in-the-middle attack. Rogue APs can be detected with management software.

**Evil twin AP.** A popular wireless MITM attack: the attacker introduces a rogue AP configured with the same SSID as a legitimate AP, so clients connect to it and the attacker can read or modify their data.

**WLAN denial of service.** Wireless DoS attacks can result from improperly configured devices and malicious attacks. To lower the risk, harden devices, keep passwords secure, create backups and make all configuration changes off-hours.

**SSID cloaking and MAC address filtering.** Two early security features that are still available on most routers and APs. Cloaking disables the SSID beacon so clients have to enter the name manually; MAC filtering allows only listed device addresses. Both give only limited protection because SSIDs and MAC addresses can be discovered or spoofed.

**WEP.** Wired Equivalent Privacy, the original 802.11 security protocol. It is weak and easily cracked because of flaws in how it uses its RC4 keys and short initialization vectors, so it should not be used. WPA, TKIP and later WPA2 and WPA3 were created to replace it.

**WPA and TKIP.** WPA is the interim improvement over WEP. TKIP, the encryption method used by WPA, supports legacy WLAN equipment by fixing the original flaws of WEP encryption; it still uses WEP but encrypts the Layer 2 payload with TKIP and adds a message integrity check to detect tampering.

**WPA2 and AES.** WPA2 uses AES, the preferred method because it is far stronger. AES uses Counter Cipher Mode with Block Chaining Message Authentication Code Protocol (CCMP), which lets the receiver detect if encrypted or non-encrypted bits have been altered.

**WPA3.** The newest standard. *WPA3-Personal* thwarts offline brute-force guessing of the PSK from a captured handshake by using Simultaneous Authentication of Equals (SAE), so the PSK is never exposed. *WPA3-Enterprise* still uses 802.1X/EAP but requires a 192-bit cryptographic suite and does not mix security protocols with older 802.11 standards. *Open networks* are protected by Opportunistic Wireless Encryption (OWE), which encrypts traffic even without authentication. For *IoT onboarding*, WPS (vulnerable and not recommended) is replaced by a more secure provisioning method.

**PSK and WPA2-Personal.** Personal mode is meant for home and small office networks: users authenticate with a pre-shared key, the password stored in the router and typed by each client. In WPA2-Personal an attacker can capture the handshake and brute-force the PSK offline.

**WPA2-Enterprise.** Intended for enterprise networks; it requires a RADIUS authentication server and uses 802.1X. On the AP you configure the RADIUS server IP address, the UDP port number (1812 by default for authentication) and the shared key used to authenticate the AP with the RADIUS server.

**RADIUS.** An AAA protocol/server used to authenticate wireless users centrally in enterprise WLANs. The AP forwards the client's credentials to it and the server accepts or rejects them.

**Wi-Fi Protected Setup (WPS).** Included with WPA2 to onboard devices quickly without configuring them first. It is vulnerable to a variety of attacks and is not recommended, even though IoT devices (usually headless, with no GUI) need an easy way to join a network.

---

## Module 6: Network Security Infrastructure

**Firewall.** A device that is the only transit point between internal corporate networks and external networks, because all traffic flows through it. Firewall design is mostly about interfaces permitting or denying traffic by source, destination and type of traffic. *Benefits*: they prevent exposure of sensitive hosts and applications to untrusted users, sanitize protocol flow to prevent exploitation of protocol flaws, and block malicious data. *Limitations*: a misconfigured firewall can have serious consequences, some application data cannot pass securely, users may look for ways around the firewall (exposing the network), and they can slow network performance.

**Inside and outside.** The two basic sides of a firewall design. The *inside* is the private, trusted network (the corporate LAN); the *outside* is the public, untrusted network (the Internet). Traffic from inside to outside is usually permitted, while traffic from outside to inside is permitted only when it is a reply to an inside request or is explicitly allowed.

**Packet filtering (stateless) firewall.** Usually part of a router firewall. It permits or denies traffic based on Layer 3 and Layer 4 information (addresses, ports, protocols) using a simple policy table look-up. It has no memory of connections, so it cannot tell if a packet belongs to an established session.

**Stateful firewall.** The most versatile and common firewall technology. It filters using connection information kept in a *state table* and also analyzes traffic patterns and flows. It provides more log information than a packet filter and is often used as a primary means of defense.

**Application gateway (proxy) firewall.** Filters information at Layers 3, 4, 5 and 7. Most control and filtering is done in software. A client connects to the proxy server, and the proxy connects to the remote server on the client's behalf, so the internal host never talks to the outside directly.

**Next-generation firewall (NGFW).** Goes beyond a stateful firewall by adding functions such as application visibility and control, an integrated intrusion prevention system (IPS), advanced malware protection and URL filtering.

**DMZ (demilitarized zone).** A firewall design with typically one inside interface connected to the private network, one outside interface connected to the public network, and one DMZ interface. Public-facing servers (web, mail) are placed in the DMZ. Traffic from the Internet may reach the DMZ servers, but traffic that starts in the DMZ and goes to the private network is usually blocked.

**Zone-based policy firewall (ZPF).** Uses zones for additional flexibility. A zone is a group of one or more interfaces with similar functions or features, and policies are applied between zones. By default traffic between zones is denied (default deny all); the only exception is the router *self zone*.

**IDS and IPS.** Both use *signatures*, sets of rules used to detect malicious activity, and are deployed as sensors. An *IDS* is primarily focused on identifying possible incidents, logging and reporting them; it is deployed in offline (promiscuous) mode, so it does not slow traffic but cannot stop the trigger packet and is more vulnerable to evasion. An *IPS* is deployed inline, so all traffic passes through it; it can drop the trigger packet and use stream normalization to reduce evasion, but it can add latency and jitter and must not harm time-sensitive applications. Both can be deployed together.

**HIPS / NIPS.** Host-based IPS is software installed on a host to monitor and analyze suspicious activity. It combines antivirus, antimalware and a firewall and can protect the operating system and critical processes of that host, but it is operating-system dependent. A network-based IPS (NIPS) is a dedicated device or sensor on the network. Combined, they give better protection.

**Cisco AMP.** Advanced Malware Protection, an enterprise-class malware analysis and protection solution. *Before* an attack it strengthens defenses against known and emerging threats; *during* an attack it identifies and blocks policy-violating file types, exploit attempts and malicious files; *after* an attack it continuously monitors and analyzes file activity, searching for indicators of compromise.

**Cisco WSA and CWS.** The Web Security Appliance is a secure web gateway that protects the network from malware and controls web traffic, but it does not protect users who connect to the Internet directly outside the protected network (for example on public Wi-Fi). Cloud Web Security (CWS) fills that gap by giving remote workers the same level of security as onsite employees; together they give comprehensive protection.

**Cisco ESA.** The Email Security Appliance / Cloud Email Security mitigates email-based threats. It is fed by real-time feeds from Cisco Talos and offers global threat intelligence, spam blocking, advanced malware protection and outbound message control (ensuring important messages comply with standards and are protected in transit).

**Cisco Talos.** The Cisco threat intelligence group that provides a 24-hour view into global traffic activity, analyzes anomalies, uncovers new threats and monitors traffic trends.

**Access control list (ACL).** A series of commands that control whether a device forwards or drops packets based on information found in the packet header. ACLs limit network traffic, provide traffic flow control, give a basic level of network security, filter by traffic type and can prioritize classes of traffic. Standard ACLs filter only by source IPv4 address; extended ACLs can use destination, protocol and ports.

**SNMP.** Simple Network Management Protocol lets administrators manage end devices such as servers, routers, switches and security appliances on an IP network. It is an application layer protocol with a message format for communication between *managers* and *agents* (the nodes being monitored).

**MIB.** The Management Information Base, a database on the agent that stores data and operational statistics about the device, which the SNMP manager queries.

**NetFlow.** A Cisco IOS technology that provides statistics on packets flowing through a Cisco router or multilayer switch. It supports network and security monitoring, network planning, traffic analysis (finding bottlenecks) and IP accounting for billing. "Original NetFlow" distinguished flows by a combination of seven fields.

**Port mirroring (SPAN).** Switches isolate traffic, so a sniffer or IDS cannot see all traffic on a segment. Port mirroring makes the switch copy traffic passing through it and send it out a port where a network monitor is attached.

**Packet analyzer (packet sniffer).** Typically software that captures packets entering and exiting the network interface card (NIC). It is often better placed on a separate monitoring station than on the device being monitored.

**Syslog.** The most common method of accessing system messages. The syslog protocol allows routers, switches, servers, firewalls and other appliances to send their system messages across the network to syslog servers. Its three primary functions are to gather logging information for monitoring and troubleshooting, to select the type of information captured, and to specify the destinations of captured messages.

**NTP and strata.** Network Time Protocol keeps the clocks of infrastructure devices synchronized, which is essential for correlating logs. NTP uses a hierarchy of time sources; each level is a *stratum*, defined as the number of hops from the authoritative source (stratum 0). Servers are arranged in three levels (strata).

**AAA.** Authentication (users and administrators prove who they are; centralized control of access to the network), Authorization (decides which resources the user can access and which operations are allowed) and Accounting (records what the user does, what is accessed, for how long, and what was changed).

**TACACS+ vs RADIUS.** Both are authentication protocols used to communicate with AAA servers, and the choice depends on organizational needs. TACACS+ is considered the more secure protocol (it uses TCP).

**VPN.** A private network created over a public network, usually the Internet. Access is strictly controlled to permit peer connections within a defined community of interest, and confidentiality is achieved by encrypting the traffic.

**IPsec.** A suite of protocols developed with the backing of the IETF to achieve secure services over IP packet-switched networks. It provides authentication, integrity, access control and confidentiality, so information exchanged between remote sites can be encrypted and verified.

---

## Module 7: The Windows Operating System

**Windows Defender and Windows Defender Firewall.** Windows Defender is the default malware protection and provides a suite of protection tools built into the system; if it is turned off the system becomes more vulnerable. Windows Defender Firewall limits communication with devices on the network. Its rules should be reviewed periodically and rules that no longer apply removed.

**NTFS.** The most widely used Windows file system. It supports very large files and partitions, is compatible with other operating systems, is reliable and supports recovery features. Most importantly it supports many security features: data access control through permissions and encryption. NTFS stores files as a series of attributes; the data of the file is stored in the $DATA attribute (a data stream).

**exFAT and FAT.** exFAT is a simple file system supported by many different operating systems. FAT16 and FAT32 are older; FAT32 is more common because it has fewer restrictions. Other file systems include HFS+ (macOS) and EXT (Linux).

**HFS+ and EXT.** File systems used by other operating systems: HFS+ is the Mac OS X (macOS) file system, and EXT (ext2, ext3, ext4) is the family of Linux file systems. They are not natively used by Windows, which relies on NTFS, FAT32 and exFAT.

**Partition boot sector.** The first 16 sectors of an NTFS drive. It contains the location of the Master File Table (MFT); the last 16 sectors contain a copy of the boot sector.

**BIOS.** Basic Input-Output System firmware, created in the early 1980s, still works the way it did when created. As computers evolved it became difficult for BIOS to support new features.

**UEFI.** Unified Extensible Firmware Interface, designed to replace BIOS and support new features. It has much more visibility into the boot process and boots by loading EFI program files (.efi) stored in a special partition called the EFI System Partition (ESP). It enables security features such as Secure Boot.

**HAL (hardware abstraction layer).** Software that handles all communication between the hardware and the kernel. The kernel is the core of the operating system; it controls the entire computer and handles input and output requests, memory and all connected peripherals.

**Kernel mode and user mode.** Code running in kernel mode shares one address space, and kernel-mode drivers have no isolation from the operating system, so a faulty driver writing to the wrong address can harm the OS or other drivers. User-mode code gets its own restricted address space and a process created for the application, so a failing application does not damage the rest of the system.

**Services.** Services provide long-running functionality, such as wireless or access to an FTP server, and run in the background. An unknown or unmanaged service makes the computer vulnerable. They are configured with the Services control panel applet.

**Registry.** A large hierarchical database where Windows stores all information about hardware, applications, users and system settings. Keys contain a subkey or a value. Important registry items automatically start applications and services at startup (for example the Run keys).

**Registry hives (HKCU, HKU, HKCR, HKLM, HKCC).** HKEY_CURRENT_USER holds information about the currently logged-in user; HKEY_USERS holds information about all user accounts on the host; HKEY_CLASSES_ROOT holds object linking and embedding (OLE) registrations (embedding a spreadsheet into a Word document); HKEY_LOCAL_MACHINE holds system-related information; HKEY_CURRENT_CONFIG holds information about the current hardware profile.

**System Configuration (msconfig) tabs.** *General* (three startup types), *Boot* (choose which installed OS starts), *Services* (all installed services; choose which start at startup), *Startup* (applications and services configured to start automatically, managed from Task Manager), *Tools* (launch common operating system tools).

**CLI and PowerShell.** The Windows command-line interface can run programs, navigate the file system and manage files and folders. PowerShell is both a command console and a scripting language and a powerful automation tool. It runs cmdlets, scripts (.ps1 files), functions and standalone executables, and works together with the Windows Management Instrumentation.

**WMI.** Windows Management Instrumentation is used to manage remote computers: it retrieves information about computer components and hardware and software statistics and monitors the health of remote computers. The WMI Control Properties window has four tabs: General, Backup/Restore (manual backup of WMI statistics), Security and Advanced.

**net commands.** Windows command-line tools to manage the network: *net accounts* sets password and logon requirements; *net session* lists or disconnects sessions with other computers; *net share* creates, removes or manages shared resources; *net start* and *net stop* start or stop a network service; *net use* connects, disconnects and displays shared network resources; *net view* shows a list of computers and network devices. `net help` shows the list.

**Task Manager.** Shows information about the software that is running and the performance of the computer, and allows terminating processes. Tabs: Processes, Performance (CPU, memory, disk, network), App history, Startup, Users, Details (priority setting, Analyze wait chain) and Services (with a button to open the Services console).

**Resource Monitor.** A utility with five tabs: Overview (general usage of each resource), CPU (PID, threads, average CPU usage), Memory (how each process uses memory), Disk (processes using disk, read/write statistics) and Network (processes using the network).

**UNC (Universal Naming Convention).** The format \\servername\sharename\file for reaching a network resource. The servername can be a DNS name, a NetBIOS name or an IP address; the sharename is the root of the shared folder; the file may be deeper in the file system.

**RDP.** Remote Desktop Protocol lets remote users control individual hosts. For that reason it is a natural target for threat actors. Care should be taken when enabling it, especially on unpatched legacy Windows versions, and exposure should be limited.

**Patch.** Code updates that manufacturers provide to prevent a newly discovered virus or worm from making a successful attack. Manufacturers sometimes combine patches and upgrades into a service pack. Many devastating attacks could have been less severe if users had installed patches promptly. Update status lets you check for updates manually and view update history.

**Local Security Policy.** A set of objectives that ensures the security of the network, data and computer systems; on Windows the Local Security Policy applet contains security settings specific to the local computer (user rights, firewall rules, restrictions). If the policy should be identical on several stand-alone computers, use Export Policy and copy the file (for example workstation.inf) to the others.

**Windows security basics.** Common weaknesses: no malware protection, unknown or unmanaged services, no encryption, no security policy, a poorly configured firewall, wrong file and share permissions (giving "Everyone" Full Control instead of minimum necessary permissions), weak or no password, and logging in as Administrator (any program then runs with that account's privileges). Security tools cover antivirus, adware, phishing and spyware protection, and warnings about trusted or untrusted sources.

---

## Module 8: Linux Overview

**Linux.** An open-source operating system created in 1991. It is fast, reliable and small, needs very little hardware to run, and is highly customizable. It is built for network use as either a client or a server, and it is well loved by a large community of users, including cybersecurity personnel.

**Distribution (distro).** A package created by an organization that includes the Linux kernel plus customized tools and software. Some organizations charge for support (aimed at Linux-based businesses), while the distribution itself is often free. Examples used in the course are Kali Linux and Security Onion.

**Root / superuser.** The all-powerful administrative account on Linux. Services often need superuser privileges to run, so their configuration files usually need superuser privileges to edit. This is why administrators run such commands with `sudo` instead of working permanently as root.

**Security Onion.** A special Linux distribution that is an open-source suite of tools working together for network security analysis (monitoring, alert analysis and log management).

**Sguil.** The cybersecurity analyst console in Security Onion, where analysts see and pivot on alerts generated by the sensors.

**Kali Linux.** A Linux distribution that groups many penetration-testing tools in a single package. Its menu is organized in the major categories of penetration testing tools.

**Wireshark.** An open-source packet analyzer that can capture and display network traffic in detail. It is available inside Security Onion and is used to examine captured packets (pcap files) during alert analysis.

**SIEM.** Security Information and Event Management provides real-time analysis of alerts and log entries generated by network appliances such as IDSs and firewalls, and correlates them for the analyst.

**Shell.** The command interpreter in Linux, also called Terminal, command line or command prompt. The user talks to the operating system through a GUI or a command-line interface (CLI); when a GUI is running, the shell is reached through a terminal application such as xterm or gnome-terminal. Linux commands are programs that each perform a specific task.

**man.** Displays command-line help. A man page ("manual page") is built-in documentation for a Linux command and gives detailed information about it and all its options.

**Piping.** Chaining commands together by using the pipe character (`|`) so the output of one command becomes the input of the next. It lets many small single-purpose tools be combined to perform more complex tasks.

**Redirection.** The `>` operator sends command output into a file instead of the screen (for example, redirecting the output of `echo` to a text file). Using `>` again with a different output replaces the file contents, while `>>` appends to it.

**Nmap.** Network Mapper, an open-source utility for network discovery and security auditing. A common task is scanning local machines to find potential vulnerabilities, including open and unmanaged ports. Every workstation needs some open ports and services (printing, sharing), but unneeded ones enlarge the attack surface.

**Well-known ports.** Administrators can choose any port for a service, but many clients are configured to use a specific default port, and it is common to leave the service on its default. Typical examples: FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, HTTPS 443.

**Telnet.** A simple remote shell application. It is considered insecure because it provides no encryption: session data, including login credentials, is sent in clear text. Port 23 is a common target for attackers. SSH should be used instead.

**netstat.** A tool that helps identify the network servers running on a computer, by displaying network connections. Without options it returns a lot of information, so options are used to filter and format the output.

**Server vs client.** *Servers* are computers with software that provides services to clients across the network (for example web or file services). *Clients* are applications designed to communicate with a specific type of server using a well-defined protocol; a web browser is a web client that talks to web servers with HTTP.

**nginx.** (pronounced "engine x") An HTTP and reverse proxy server, as well as a mail proxy. In the course lab its configuration file is edited with nano, and the command is preceded by `sudo` because configuration needs superuser privileges.

**systemd / init.** An init system is a set of rules and conventions governing how user space is created and made available on a Linux system, including system-wide parameters. systemd is a modern init system designed to unify Linux configuration and service behavior across distributions; it has been adopted by many major distributions (Arch Linux, the CyberOps Workstation VM).

**journalctl.** A journald utility for viewing logs and monitoring them in real time. It offers page scrolling, color-coded messages and filtering.

**ext2, ext3 and ext4.** The Linux "extended" file systems. ext2 was the default file system in several major distributions until it was supplanted by ext3. ext3 is a journaled file system designed to improve ext2 and is almost fully compatible with it. ext4 was created as a series of backward-compatible extensions to ext3 and supports much larger volumes and files.

**Journaling.** A file system feature that records changes in a journal before they are written, so the file system can be recovered quickly and without corruption after a crash or power failure. ext3 added journaling to ext2.

**NFS.** Network File System, a network-based file system that allows file access over the network. It is an open standard, so anyone can implement it.

**CDFS.** Compact Disc File System, created specifically for optical disk media (CDs and DVDs). It is a read-oriented file system, so it is not used for ordinary hard drives, and Linux can mount it to read optical discs.

**Swap.** The swap file system is used by Linux when it runs out of RAM. Technically it is a swap partition without a specific file system, but it matters for the file system discussion.

**MBR.** The Master Boot Record, located in the first sector of a partitioned computer. It stores all the information about how the file system is organized.

**Mount.** The process of assigning a directory to a partition. After a successful mount, the file system on the partition is accessible through that directory, which is called the mounting point. The `mount` command lists mounted file systems, for example showing that the root file system is on the first partition of the sda block device (/dev/sda1).

**File type letters.** The first character in a long listing (`ls -l`) shows the file type: `-` regular file, `d` directory and `l` symbolic link (other types exist, such as block `b` and character `c` device files, pipes `p` and sockets `s`).

**Symbolic link.** A file that points to another file or directory, shown with an `l` at the beginning of the line and a pointer `->` to the target. A *hard link* is different: it appears to be a regular file, because it is another name for the same data. If the original is deleted, a symbolic link breaks but a hard link still works.

**X11.** The X Windows system, a basic software framework with functions for creating, controlling and configuring a windowed GUI in a point-and-click interface. Different vendors use it to build different window manager GUIs for Linux.

**apt-get update.** Retrieves the package list from the package repository and updates the local package database. `apt-get upgrade` then updates all currently installed packages to their latest versions. Both need superuser privileges (`sudo`).

**Process / fork.** Forking is the method the kernel uses to let a process create a copy of itself. Multitasking operating systems need a way to create new processes, and in Linux the fork operation is the only way of doing so.

**Rootkit and chkrootkit.** A rootkit hides malicious activity, often at the kernel level. chkrootkit is a popular Linux program that checks the computer for known rootkits. It is a shell script that uses common tools such as `strings` and `grep` to compare signatures of core programs and looks for discrepancies while traversing the /proc file system. Rootkit removal is complicated and often impossible, especially when it resides in the kernel; re-installing the operating system is usually the only real solution.

---

## Module 9: System and Endpoint Protection

**Endpoint.** A host on the network that can access, or be accessed by, other hosts. Hosts commonly are laptops, desktops, printers, servers and IP phones, all susceptible to malware-related attacks; with the IoT, other device types are now endpoints too. Each endpoint is a potential opening for malware to enter the network, and not all endpoints sit inside it: many connect remotely over VPN.

**Baseline.** A reference describing normal, expected system behavior and configuration. Establishing a baseline makes it possible to compare how a system performs against expectations and so to identify potential vulnerabilities and deviations.

**Patch management.** Keeping operating systems and applications updated. It is good practice to test a patch before deploying it throughout the organization. A patch management tool can manage patches locally instead of relying on the vendor's online update service.

**Host-based firewall.** Software installed on a host that restricts incoming and outgoing connections to those initiated by that host only. Some firewall software can also prevent a host from becoming infected and stop infected hosts from spreading malware. They may use predefined policies (profiles) to control packets entering and leaving the computer, and rules that can be modified or created directly.

**Antimalware types.** Antimalware software uses three approaches: *signature-based* (compares files with a database of known malware signatures), *heuristics-based* (looks for general characteristics and suspicious structures common to malware) and *behavior-based* (watches what a program does, such as modifying system files, to spot unknown malware).

**Fileless malware.** Uses legitimate programs to infect a computer. It goes straight into memory and does not rely on files, so it leaves no footprint on disk and is hard to detect and remove. A fileless attack ends when the system is rebooted. Fileless malware uses scripting languages such as Windows PowerShell.

**Rogue antivirus.** Malicious "security" products that appear while browsing. They display an ad or pop-up that looks like a genuine Windows warning, claim malware is infecting the computer and prompt the user to "clean" it, but do not come from legitimate sources.

**EFS and full disk encryption.** The Windows Encrypting File System (EFS) lets users encrypt files, folders or an entire hard drive. Full disk encryption (FDE) encrypts the entire contents of a drive, including temporary files and memory; Microsoft Windows uses BitLocker for FDE, which can use a TPM chip. Boot integrity ensures the system can be trusted and has not been altered.

**BitLocker To Go.** A tool that encrypts removable drives. It does not use a TPM chip but still encrypts the data and requires a password to decrypt it. A self-encrypting drive automatically encrypts all of its data so attackers cannot read it through their own operating system.

**Secure Boot.** A security standard that ensures a device boots using only trusted software. When the system boots, the firmware checks the signature of each piece of boot software (firmware drivers, EFI applications and the operating system); if the signatures are valid, the firmware gives control to the operating system. In the Apple context, the Boot ROM protects low-level hardware and only allows genuine, unaltered Apple OS software to run.

**Measured Boot.** Provides stronger validation than Secure Boot. It measures each component from the firmware through the boot-start drivers and stores the measurements in the TPM chip to create a log. The log can be tested remotely to verify the boot state of the client (remote attestation).

**Apple security features.** Apple devices combine hardware and software protections; the course's list begins with Secure Boot, in which the Boot ROM allows only genuine, unaltered Apple operating system software to run.

**Host-based security suite.** A package of security products recommended for home and business networks. It includes antivirus, anti-phishing, safe browsing, host-based intrusion prevention and firewall capabilities, which together provide layered protection.

**Telemetry.** Host-based security software usually has robust logging that is essential for cybersecurity operations. Telemetry is the function that records this activity and submits logs to a central location for analysis.

**Distributed firewall.** Combines the features of host-based firewalls with centralized management. The management function pushes rules to the hosts and may also accept log files from them.

**iptables and nftables.** *iptables* lets Linux system administrators configure network access rules that are part of the Linux kernel Netfilter modules. *nftables* is its successor: a Linux firewall application that uses a simple virtual machine in the kernel, executing code that inspects network packets.

**TCP Wrappers.** A rule-based access control and logging system for Linux. Packet filtering is based on IP addresses and network services.

**HIDS.** A host-based intrusion detection system is a comprehensive security application that combines antimalware with firewall functionality. It not only detects malware but can prevent it from executing if it reaches the host. Because the software must run on the host, it is agent-based. Most products use software on the host plus centralized security management.

**Anomaly-based vs policy-based detection.** *Anomaly-based*: host behavior is compared with a learned baseline model of normal behavior; significant deviations are interpreted as intrusions, and the HIDS can log details, alert and take action. *Policy-based*: normal behavior is described by predefined rules (or rule violations); violating the policies triggers action by the HIDS.

**Attack surface components.** The attack surface is the sum of all vulnerabilities an attacker can reach in a system, and it is usually considered across network, software and human elements. Reducing it means removing unneeded software, services, ports and accounts and patching what remains.

**Allow list and block list.** An *allow list* (whitelist) is created in accordance with the organization's security baseline, which sets an accepted amount of risk; non-allowlisted software could violate the baseline by increasing risk, so it is not permitted. A *block list* (blacklist) denies known-bad items instead; Spamhaus is a free example.

**Sandbox and Cuckoo.** A sandbox runs suspicious files in an isolated environment to observe their behavior. Cuckoo Sandbox is a popular free malware analysis sandbox that can run locally. Online sandboxes include VirusTotal, Joe Sandbox and CrowdStrike Falcon Sandbox; ANY.RUN dynamically runs malware and displays what it does in its analysis interface.

**Spamhaus.** The Spamhaus Project, an example of a free blacklist service that publishes lists of sources of spam and malicious activity.

---

## Module 10: Cybersecurity Principles, Practices, and Processes

**Cybersecurity cube.** A model for thinking about how to protect data and the task of protecting it. It has three dimensions: (1) the *goals* of protecting cyberspace (confidentiality, integrity, availability), (2) the *states of data* (at rest, in transit, in process), and (3) the *safeguards* used (technology, policy and practices, and improving education, training and awareness of people).

**Confidentiality.** Prevents the disclosure of information to unauthorized people, resources and processes. Methods include encryption, access control, authentication, rights management and tokenization.

**Integrity.** The accuracy, consistency and trustworthiness of data across its entire lifecycle. Methods include hashing, data validation checks, data consistency checks and access controls.

**Availability.** The need to maintain access to information whenever it is needed. Cyberattacks and system failures can prevent access to information, systems and services. Availability is protected with redundancy, backups, system resiliency, equipment maintenance and up-to-date software, and failure-recovery plans; all systems should be tested for vulnerabilities (port scans, vulnerability scans, penetration tests).

**Tokenization.** A substitution technique that achieves confidentiality without encryption by isolating data elements from exposure to other data systems. A random value with no mathematical relationship to the original replaces the data, so outside the system a token has no value and is meaningless.

**Data at rest.** Data in storage: the state of data when no user or process is accessing, requesting or amending it. It can be on local devices, network storage or in the cloud, and it includes backup data (when it is not being written or in transit). To boost security and decrease data loss, organizations should limit the types of data stored on direct-attached storage devices.

**DAS (direct-attached storage).** Storage connected directly to a computer, such as a hard drive or USB flash drive. By default, systems are not set up to share direct-attached storage with other computers on the network.

**RAID.** Redundant array of independent disks: a professional storage solution that combines multiple hard drives in an array so that the operating system sees them as a single disk. RAID provides improved performance and fault tolerance.

**NAS.** Network attached storage is a device connected to a network that stores data in a centralized location and allows authorized network users to store and retrieve it. NAS devices are flexible and scalable, so administrators can increase capacity as needed.

**SAN.** Storage area network, a network-based storage architecture. SAN systems connect to the network with high-speed interfaces, which gives better performance and allows many servers to connect to a centralized disk storage repository.

**Data in transit.** Data being transmitted from one device to another; it is neither at rest nor in use. Protecting it is challenging because there are numerous ways to move information between devices (wired, wireless, removable media, cloud).

**Data in process.** Data during initial input, modification, computation or output; the state data is in when it is neither in transit nor at rest, that is, data that is being processed.

**Software countermeasures.** Software-based safeguards that protect the data states, such as antivirus and antimalware software, host and network firewalls, intrusion detection and prevention software, encryption software, and access control software.

**Hardware countermeasures.** Physical or device-based safeguards such as firewall appliances, IPS devices, RAID storage, redundant power supplies and hardware tokens, locks and other physical security.

**Policy.** The safeguards of policy and practices form the second type of safeguard in the cube. One of the most common security policy components is the acceptable use policy (AUP), which defines what users can and cannot do on the various system components.

**AUP (acceptable use policy).** Defines what users can and cannot do on the various system components. It should be as explicit as possible to avoid misunderstandings; for example, an AUP lists specific websites, newsgroups or bandwidth-intensive applications that users may not access.

**Standards, guidelines and procedures.** *Standards* documents provide the technologies that specific users or programs need and specify program requirements or criteria the organization must follow, which helps IT keep consistency. *Guidelines* are a list of suggestions on how to do things more efficiently and securely; they are similar to standards but more flexible and are not usually mandatory. *Procedures* are the detailed step-by-step instructions that carry out a policy or standard.

---

## Module 11: Understanding Defense

**Defense in depth.** A layered approach to security in which several independent defenses protect the same assets, so that if one layer fails another still stands. It does not provide an impenetrable shield, but it helps an organization minimize risk by staying one step ahead of cybercriminals.

**Asset classification steps.** Assets are grouped by value and sensitivity so that protection can match importance. The steps are: (1) identify the category of each asset, (2) assign an owner (who is accountable for it), (3) set the classification criteria, and (4) implement the classification schema across the organization.

**Asset life cycle.** The stages an asset goes through from the moment it is bought to the moment it is retired: procurement, deployment, utilization, maintenance and disposal. Security has to be considered at every stage, especially at disposal, when data must be securely removed.

**Edge router.** The first line of defense in a defense-in-depth topology (R1 in the course figure). It has a set of rules specifying which traffic it allows or denies. It passes all connections intended for the internal LAN to the firewall, which is the second line of defense, and anything the firewall allows then reaches the internal router, which provides further filtering.

**Security onion.** A common analogy for defense in depth: a threat actor has to peel away a network's defenses layer by layer, like peeling an onion. Only after penetrating each layer does the actor reach the target data or system.

**Security artichoke.** The newer analogy that replaces the onion. The evolution of borderless networks changed the picture: like the leaves of an artichoke, each part of the network exposes its own surface, and a threat actor can pluck defenses one leaf at a time instead of breaking through every layer in sequence, which benefits the attacker.

**Layering, limiting, diversity, obscurity and simplicity.** The five principles of defense in depth. *Layering* creates a barrier of multiple defenses that work together (for example top-secret documents stored on a password-protected, encrypted server behind a firewall in a locked room). *Limiting* restricts access so each user has only the access needed for their job. *Diversity* uses different kinds of defenses, so that a weakness in one does not compromise all of them. *Obscurity* makes it hard for an attacker to learn what protections are in place. *Simplicity* keeps the system easy to understand and manage, because complexity creates errors that attackers can exploit.

**Configuration management.** Identifying, controlling and auditing the implementation of, and any changes made to, a system's established baseline.

**Baseline configuration.** All the settings configured for a system, which provide the foundation for all similar systems, like a template. Any deviation from the baseline can be detected and investigated.

**Logs.** Records of events used for monitoring and investigation. *Operating system logs* record events linked to actions of the operating system (system events). *Application security logs* record events linked to the security of an application, for example failed logins. A protocol analyzer captures and examines network traffic to help review what happened.

**Business policy, security policy and AUP.** A *business policy* sets standards of behavior in the organization. A *security policy* states what protection is required. The *acceptable use policy (AUP)*, also called appropriate use policy, defines what users are and are not allowed to do on the various system components, including the type of traffic allowed on the network. A comprehensive security policy demonstrates the organization's commitment to security, among other benefits.

**Physical security.** Physical measures that protect systems: fences, guards and escorts, video surveillance, RFID tracking, locks and access badges.

---

## Module 12: System and Network Defense

**Biometrics.** Physiological or behavioral characteristics of an individual used to identify the person and grant access. Measurements can include the face, fingerprint, hand geometry, iris, retina, signature and voice. Biometrics help protect confidential financial transactions and personal data privacy; a well-known example is the smartphone fingerprint reader.

**Physical security.** Barricades or fencing are the two most common types of physical security. Biometric authentication systems can be added for stronger control of access to areas and devices. IoT devices can also be used to monitor a home or site remotely.

**Development, staging and production.** The three environments of the software life cycle. Developers write code in *development*; a *staging* environment should closely match the organization's production environment, so developers can verify that the software runs with the required security settings. After security has been run and tested, the program moves to *production*, where users run it.

**Provisioning and deprovisioning.** Provisioning is the creation or updating of software; deprovisioning is its removal.

**Normalization.** Used to organize data in a database and to maintain data integrity. In input validation it converts an input string to its simplest known form so that all strings have unique binary representations and any malicious input is identified.

**Stored procedure.** A group of precompiled SQL statements stored in a database that execute a task. Using a stored procedure to accept input parameters from clients reduces network traffic and gives faster results, and it helps against injection because input is passed as parameters.

**Obfuscation and camouflage.** Techniques developers use to prevent software from being reverse engineered. Obfuscation hides original data with random characters or data. Camouflage replaces sensitive data with realistic fictional data.

**Code reuse and SDKs.** Code reuse means using existing software to build new software, saving time and development cost, but care must be taken not to introduce vulnerabilities. Third-party libraries and software development kits (SDKs) provide a repository of useful code that makes development faster and cheaper; the downside is that any vulnerability in them is inherited by the application.

**Validation rule.** Checks that data falls within the parameters defined by the database designer, which helps ensure completeness, accuracy and consistency. Criteria include *size* (number of characters), *format* (data conforms to a specified format), *consistency* (codes match across related items), *range* (within minimum and maximum values) and *check digit* (an extra calculation to detect errors).

**Check digit.** A digit calculated from the other digits of a number and appended to it, used for error detection. Example from the course: with a modulus of 11, if the weighted total is 233, you add 9 to reach 242, a multiple of 11, so the check digit is 9.

**Checksum and hash.** A checksum verifies the integrity of files or strings of characters before and after they transfer between devices across a local network or the Internet. Hash functions such as MD5, SHA-1, SHA-256 and SHA-512 use complex mathematical algorithms to compare data to a hashed value; after downloading a file, the user can verify its integrity by comparing the hash from the source with the one calculated locally.

**Version control.** Prevents authorized users from making accidental changes. Two users cannot update the same object (file, database record or transaction) at the same time: the first user to open a document has the editing rights and others are limited to read-only access until it is released.

**DHCP, ICMP, RIP and NTP.** Network services that need hardening. DHCP assigns addresses and can be abused by rogue servers. ICMP (ping) tests reachability but can be used for reconnaissance and floods. RIP calculates the best route based on hop count, but cybercriminals can target routers and RIP; attacks on routing services can affect performance and availability, and some redirect traffic, so use secure services with authentication. NTP synchronizes clocks, which matters for logs.

**Telnet vs SSH.** Secure Shell (SSH) provides a secure, encrypted remote connection to a device. Telnet is an older protocol that sends the user name, password and data in plaintext. SSH should be used instead of Telnet to manage devices, and a Wireshark capture of an SSH session shows only encrypted payload, although attackers can still track the session by the administrator's IP address.

**SNMP.** Simple Network Management Protocol collects statistics from TCP/IP devices to monitor network and computer equipment. SNMPv3 is the current standard; it uses cryptography to prevent eavesdropping and to ensure that data has not been tampered with in transit.

**HTTP, HTTPS, SSL and TLS.** HTTP provides basic web connectivity on port 80 and has limited built-in security, so traffic can be monitored. SSL/TLS encrypts communication between the client and the server; where it is used, the browser shows HTTPS in the URL instead of HTTP.

**FTP and SFTP.** File Transfer Protocol transfers files between a client and a server; the client uses a plaintext user name and password. FTPS adds support for TLS and SSL to prevent eavesdropping, tampering and forgery. SFTP transfers files over SSH.

**POP, IMAP and MIME.** Email uses Post Office Protocol (POP, port 110), Internet Message Access Protocol (IMAP, port 143) and Multipurpose Internet Mail Extensions (MIME) to attach non-text data such as images or video. To secure POP or IMAP, use SSL/TLS to encrypt mail in transmission; S/MIME provides a secure way to send MIME data (encryption and digital signatures).

**VLAN.** A way to group devices within a LAN and on individual switches. VLANs are not the same as LANs: VLANs are based on logical connections, LANs on physical connections. Individual switch ports can be assigned to a specific VLAN, so VLANs are used for network hardening through segmentation.

**Zones of risk.** Most networks have two to four zones of risk: the trusted private LAN, the DMZ, the Internet and an extranet.

**Zero trust.** A model in which no device or user is trusted by default, wherever it is located; every access request is verified. Firewalls manage east-west and north-south traffic in this model.

**East-west and north-south traffic.** East-west is traffic that goes between servers within the organization's data center; north-south is data moving into and out of the organization's network.

**WEP, WPA, WPA2 and WPA3.** WEP was the original wireless security standard and is weak (64-bit and 128-bit keys). WPA was the industry's response to WEP's weaknesses: WPA-PSK is the most common configuration, keys are 256-bit, and WPA added message integrity checks (MIC) that detect whether an attacker captured and altered data. WPA2 uses AES and WPA3 is the newest standard, with SAE for stronger password protection.

**EAP.** The Extensible Authentication Protocol is an authentication framework used in wireless networks, with several methods. For example, EAP-TLS requires a client certificate (mutual certificate-based authentication), which makes it the strongest but most demanding to deploy.

**Rogue AP.** An unauthorized access point connected to the corporate network, which can be abused to bypass security controls.

**Containerization and storage segmentation.** Allow personal and work content to be separated on a device. They provide an authenticated, encrypted area that separates sensitive company information from the user's personal data; if the device is lost, the company container can be wiped.

**MDM and content and application management.** Mobile device management lets the organization control mobile devices: applications, data sharing and allowed software. Mobile content management controls access to company documents, and mobile application management controls which apps can be installed.

**Jailbreaking, rooting and sideloading.** Ways of bypassing a device's limitations to do things it is restricted from doing. Jailbreaking (Apple devices) removes the restriction that only Apple-authorized apps may run. Rooting (Android devices) bypasses Android's security architecture to give complete administrative access. Sideloading installs apps from outside the official store. All three weaken security.

**High availability principles.** Eliminate single points of failure, provide reliable crossover (switching from a failed component to its backup), and detect failures as they occur.

**N+1 redundancy.** Helps ensure system availability if a component fails: the components needed (N) must have at least one backup component (+1).

**Clustering.** Multiple devices grouped together provide a service that appears to users as a single entity. If one device in the cluster fails, the other devices remain available and can step in.

**RAID.** Can also increase the speed of data recovery, because multiple drives retrieve requested data faster than one disk. A RAID solution can be hardware-based (with a specialized controller) or software-based, and it provides fault tolerance through mirroring or parity.

**STP.** The Spanning Tree Protocol prevents loops on a network when switches interconnect via multiple paths. It ensures that redundant physical links are loop-free and that only one logical path runs between all destinations, by blocking some links. If an active link fails, STP unblocks a blocked link; when it returns, STP blocks it again.

**First-hop redundancy (HSRP and similar).** The ability of a network to dynamically recover from the failure of the device acting as the default gateway. Protocols such as HSRP present a virtual gateway address shared by several routers.

**Replication.** Copying data to another location to keep it available. *Synchronous* replication happens in real time, *asynchronous* in near real time, and *point-in-time* replication updates the backup location periodically, at certain points in time.

**Resiliency and fault tolerance.** Resiliency is the name given to the methods and configurations used to make a system or network tolerant of failure. Fault tolerance enables a system to continue to operate if one or more of its components fail; data mirroring is one example.

**Power problems.** *Spike*: a sudden high voltage. *Sag/dip*: a drop in voltage. *Fault*: a momentary loss of power. *Blackout*: complete loss of power. *Brownout*: prolonged low voltage. UPS units and surge protectors guard against them.

**IoT and SoC.** IoT devices greatly expand the cyber attack surface; thousands of new devices need network access to submit data and be managed, and smart devices infected with malware have been used for some of the largest DDoS attacks in history. IoT lets billions of devices (cars, industrial machines, robots, appliances, locks, motors) connect. They are often built on systems on a chip (SoC).

**Shodan.** An IoT scanner that makes it easy to tell whether a home automation device is exposed to attack. IoT devices communicate over short-, medium- or long-range methods, including cellular (4G, 5G), radio and Zigbee, a wireless set of protocols for personal area networks.

**VoIP security.** Most consumer VoIP services use the Internet for calls, while many organizations use private networks for stronger security and service quality. VoIP security is only as reliable as the underlying network security, and cybercriminals target these systems.

**OWASP.** The Open Web Application Security Project, which publishes lists of attacks and vulnerabilities and accepts community contributions. OWASP defines a vulnerability as a flaw in the application that a threat actor can exploit.

---

## Module 13: Access Control

**Access control types.** Controls are grouped by how they work. *Physical* controls are tangible barriers such as locks, fences and access cards. *Logical (technical)* controls are implemented in hardware or software, such as encryption, firewalls and authentication systems. *Administrative* controls are policies, procedures and training that govern behavior.

**AAA.** A framework with three functions: *Authentication* verifies who the user is, *Authorization* determines what the user may access, and *Accounting* records what the user did. AAA authentication can be used for administrative access to devices or for remote network access, and it provides a centralized way to control access to the network.

**Identification, authentication, authorization and accountability.** Identification is the claim of identity (a username or ID). Authentication verifies the identity of each user to prevent unauthorized access; users must prove it with something they know, have or are. Authorization services determine which resources users can access and which operations they can perform. Accountability traces actions back to a specific user through logs and accounting.

**Federated identity management.** Multiple enterprises let their users use the same identification credentials to access the networks of all enterprises in the group. The goal is to share identity information automatically across organizational boundaries, which from the user's side means a single sign-on. The drawback is that it broadens the scope and increases the probability of a cascading effect if an attack occurs.

**MFA (multi-factor authentication).** Requires more than one category of proof: *knowledge* (something you know, such as a password or PIN), *possession* (something you have, such as a smart card, token or phone) and *inherence* (something you are, a biometric). Combining factors means that stealing one does not give access.

**2FA.** Two-factor authentication is a method of multi-factor authentication that uses two factors in particular, although the two terms are often used interchangeably. Two items from the same category (for example a password and a security question) are not true two-factor.

**Smart card and key fob.** A smart card is a small plastic card about the size of a credit card with an embedded microchip, which is an intelligent data carrier capable of processing, storing and safeguarding data. A key fob is a small hardware token that generates one-time codes. Both are "something you have" factors.

**Zero trust pillars.** Zero trust assumes that no user or device is trusted by default. Its three pillars in the Cisco model are *workforce* (users and their devices), *workloads* (applications and services wherever they run) and *workplace* (the network and the devices connected to it).

**DAC (discretionary access control).** The least restrictive model: users control access to their data as owners of that data. It may use ACLs or other methods to specify which users or groups have access to the information.

**MAC (mandatory access control).** Applies the strictest access control and is typically used in military or mission-critical applications. Access is determined by labels or classification levels assigned by the system, not by the data owner.

**RBAC (role-based access control).** Access decisions are based on an individual's role and responsibilities within the organization, so permissions are assigned to roles instead of to individual people.

**ABAC (attribute-based access control).** Allows access based on attributes of the object (resource) being accessed, of the subject (user) accessing it, and of the environment, such as the time of day.

**Rule-based access control.** Network security staff specify sets of rules or conditions associated with access to data or systems. It uses access control lists to help determine whether to grant access; a series of rules is contained in the ACL and each request is checked against them. Note that it is also abbreviated RBAC, so read the full name.

**TAC (time-based access control).** Allows access to network resources based on the time and day. For example, an employee account may be allowed to log in only during working hours, which reduces the window in which a stolen credential can be abused.

**Principle of least privilege.** Specifies a limited, as-needed approach to granting user and process access rights to specific information and tools. Users, systems and processes should have only the minimum access required to do their job, and only to the resources that are absolutely necessary.

**Privilege escalation.** An exploit in which vulnerabilities in servers or access control systems are used to grant an unauthorized user, or software process, higher levels of privilege than they should have. After the privilege is granted, the threat actor can reach sensitive information or take control of the system.

**NAC (network access control).** Supports access management by enforcing organizational policies on the people and devices that try to access the network. It checks, for example, that a device is patched and compliant before it is allowed on. NAC is an important component of a zero-trust architecture.

**NTFS permissions.** Windows file permissions: Full control, Modify, Read & execute, Write and Read (plus List folder contents on folders). Permissions can be allowed or denied, and an explicit deny overrides an allow.

**Password and lockout policy.** Rules for password complexity, minimum length and expiry, and an account lockout after a number of failed attempts, which slows brute-force and guessing attacks.

**SSO (single sign-on).** Lets the user use one set of login credentials to authenticate across multiple applications, so the user only needs to remember one strong password.

**OAuth.** A standard that enables a user's account information to be used by third-party services such as Facebook or Google, without sharing the password with those services.

**KBA (knowledge-based authentication).** Many organizations implement it for password resets when a user forgets the password. It is based on personal information known by the user or a series of questions. It is weak because the answers can often be guessed or found online.

**HMAC.** Hash-based Message Authentication Code uses an encryption key together with a hash function to authenticate a web user. Many web services use basic authentication that does not encrypt the username and password during transmission; with HMAC the user sends a private key identifier and an HMAC instead. VPNs using IPsec rely on HMAC functions to authenticate the origin of every packet and provide data integrity checking.

**PAP.** Password Authentication Protocol: a username and password are sent to a remote access server in plaintext. Most network operating system remote servers support PAP. It is insecure.

**CHAP.** Challenge Handshake Authentication Protocol validates the identity of remote clients using a one-way hashing function: the server sends a challenge, the client returns a hash computed with it, and the server (the authenticator) calculates the expected hash and compares the two values. If they match, the client is authenticated, and the password itself is never sent.

**EAP.** Extensible Authentication Protocol: a password from the client is sent using a hash to the authentication server, and the authentication server has a certificate (the client does not need one). It is a framework with many methods, used in wireless and 802.1X.

**RADIUS.** Use RADIUS when simple username/password authentication is needed to accept or deny access. RADIUS encrypts only the user's password between the RADIUS client and the RADIUS server; the username, accounting and authorized services are transmitted in cleartext. It uses UDP and combines authentication and authorization.

**TACACS+.** Uses TCP as its transport protocol and encrypts all of the data (username, password, accounting and authorized services) between client and server. Because network administrators can define ACLs, filters and user privileges, TACACS+ is a better choice for corporate networks and device administration.

**Kerberos.** Uses strong encryption: a client has to prove its identity to a server, and the server in turn authenticates itself to the client. The Kerberos server contains user IDs and hashed passwords for all users who will have authorizations to realm services and shares secret keys with every service.

**Local vs server-based AAA.** *Local AAA* (self-contained authentication) authenticates against locally stored usernames and passwords and is ideal for small networks. *Server-based AAA* authenticates against a central AAA server that holds the credentials for all users; it scales better and is preferred in larger networks.

**AAA accounting types.** *Network* (information about PPP sessions, such as packet and byte counts), *connection* (outbound connections such as Telnet or SSH), *EXEC* (user EXEC terminal sessions: login time, duration), *system* (system-level events such as reloads), *command* (every command a user executes at a given privilege level) and *resource* (records for calls that passed authentication, and those that failed).

---

## Module 14: Access Control Lists

**ACL and ACE.** An access control list is an ordered series of commands, each of which is an *access control entry (ACE)*, that controls whether a device forwards or drops packets based on information in the packet header. ACLs with multiple ACEs should be written in a text editor and pasted into the router, which makes planning, editing and fixing easier. They can also mitigate network threats such as IP address spoofing and DoS attacks (most DoS attacks use some form of spoofing).

**Implicit deny.** The last statement of every ACL is an implicit deny that blocks all traffic. It is automatically implied at the end of the ACL even though it is hidden and not displayed in the configuration. Therefore an ACL with only deny statements blocks everything, and at least one permit is needed.

**Standard ACL.** Filters at Layer 3 using only the source IPv4 address. Because it cannot say where the packet is going, it should be placed as close to the destination as possible; if placed at the source, the permit or deny would apply to the source address no matter where the traffic is destined.

**Extended ACL.** Filters at Layer 3 using the source and/or destination IPv4 address, and at Layer 4 using TCP or UDP ports and optional protocol type information for finer control. It can filter on many Internet protocols and ports. Because it is specific, it is placed as close to the source as possible so unwanted traffic is dropped early.

**Numbered vs named ACL.** Named ACLs are the preferred method. Both standard and extended ACLs can be named to describe their purpose; naming an extended ACL FTP-FILTER is far better than having a numbered ACL 100. Individual entries of a named ACL can be edited in place, which is harder with numbered ACLs.

**Wildcard mask.** An IPv4 ACE uses a 32-bit wildcard mask to determine which bits of the address to examine for a match. Wildcard masks are also used by OSPF. Like a subnet mask it uses ANDing, but the meaning is inverted: a 0 bit means "must match" and a 1 bit means "ignore". For example 0.0.0.255 matches the whole /24 network, and wildcard masks can also match an address range.

**host and any.** Keywords that replace common wildcard masks. `host` substitutes for the 0.0.0.0 mask, so all IPv4 address bits must match and just one host address is filtered. `any` substitutes for the 255.255.255.255 mask, which ignores the entire address and accepts any address.

**established.** An extended ACL keyword for TCP that can be used to permit only the return traffic from requested websites while denying all other traffic. A match occurs if the returning segment has the ACK or RST bits set, indicating that it belongs to a connection started from inside; it is a simple, non-stateful way of allowing replies.

**ip access-group.** The interface command that applies an ACL to an interface in a direction, for example `ip access-group 1 out`. An ACL has no effect until it is applied.

**access-class.** The command used to apply an ACL to VTY (remote access) lines, restricting who can Telnet or SSH to the device; an alternative to `ip access-group` for management traffic.

**ACL rules.** Only one ACL can be applied per interface, per protocol and per direction. Statements are processed top-down and processing stops at the first match, so order matters: place more specific statements before more general ones. A new ACE is added at the end of the list, and the last statement is always the implicit deny.

**Attack mitigation with ACLs.** ACLs can block spoofed addresses (for example private RFC 1918, loopback and multicast addresses arriving from the outside), limit ICMP to the types that are needed and disable unneeded SNMP access. They can also stop many DoS attacks that rely on spoofed source addresses. Ensure the last statement is an implicit deny, or an explicit `deny ip any any`.

**IPv6 ACLs.** IPv6 has several features that meet modern network requirements: IPsec, Mobile IP, RSVP and address scalability. In a dual-stack environment devices operate with both IP protocol stacks. IPv6 ACLs are always named and include implicit permit statements for neighbor discovery (ND) in addition to the final implicit deny, so the ND messages that replace ARP still work.

---

## Module 15: Firewall Technologies

**Firewall properties.** All firewalls share common properties: they are resistant to attack, they are the only transit point between networks (all traffic flows through the firewall), and they enforce the access control policy.

**Packet filter.** A packet filter performs almost all the tasks of a high-end firewall at a much lower cost. It is not a complete firewall solution but is an important element of a firewall security policy. Disadvantages: it is susceptible to IP spoofing, cannot reliably filter fragmented packets, can be complex to configure and maintain, has no knowledge of connection state or user authentication, and does not inspect the application layer.

**Stateful firewall.** Strengthens packet filtering by providing more stringent control: it records the state of connections in a state table and permits only return traffic that matches an existing session. Stateful firewalls are often used as a primary means of defense by filtering unwanted, unnecessary or undesirable traffic.

**Application gateway (proxy) firewall.** Filters information at Layers 3, 4, 5 and 7. Most control and filtering is done in software. A client connects to the proxy server, which connects to the remote server on its behalf, so internal hosts are never directly exposed. It gives deep inspection and user authentication but is slower and needs a proxy for each application.

**NGFW.** Next-generation firewalls go beyond stateful firewalls by adding application visibility and control, integrated intrusion prevention, advanced malware protection and URL filtering.

**Hybrid, host-based and transparent firewalls.** A *host-based* firewall (server or personal) is a PC or server with firewall software running on it. A *hybrid* firewall is a combination of the various firewall types; for example, an application inspection firewall combines a stateful firewall with an application gateway firewall. A *transparent* firewall filters IP traffic between a pair of bridged interfaces (it works at Layer 2 and is not seen as a router hop).

**DMZ.** A firewall design with typically one inside interface connected to the private network, one outside interface connected to the public network and one DMZ interface. Traffic from the Internet may reach the DMZ servers, while traffic that originates in the DMZ and goes to the private network is usually blocked.

**ZPF.** Zone-based policy firewalls use the concept of zones to provide additional flexibility. A zone is a group of one or more interfaces with similar functions or features. Zones help you specify where a Cisco IOS firewall rule or policy should be applied, and policies are defined between zones instead of per interface.

**Layered defense.** Uses different types of firewalls combined in layers to add depth to security. Policies can be enforced between the layers and inside them; these policy enforcement points determine whether traffic is forwarded or discarded. A layered defense is not all that is needed to ensure a safe internal network; an administrator must consider many factors when building a complete in-depth defense.

**Firewall limits.** A misconfigured firewall can have serious consequences. A firewall does not replace backups and cannot, on its own, protect against internal threats, malware already inside, or attacks that use allowed traffic; some application data cannot pass securely, users may find ways around it, and it can slow network performance.

---

## Module 16: Zone-Based Policy Firewalls

**ZPF overview.** The IOS zone-based policy firewall is a flexible and powerful replacement for the older Classic IOS Firewall. It introduces a configuration mode in which interfaces are assigned to security zones, and firewall policies are applied to traffic moving between the zones. User-defined policies act on specific traffic travelling from a source zone to a destination zone, and three actions can be specified: *inspect* (stateful inspection, so return traffic is automatically allowed), *drop* (discard, with optional logging) and *pass* (allow without inspection, in one direction only, so return traffic needs its own policy).

**Zone.** A group of one or more interfaces with similar functions or security requirements. Classic firewalls based security configuration on router interfaces; a ZPF lets interfaces be assigned to zones, and security policies are defined according to the zones and the relationships between them. An interface can belong to only one zone.

**Zone-pair.** A directional relationship between a source zone and a destination zone to which a policy is applied. The course example creates a zone-pair named PRIV-PUB with PRIVATE as the source zone and PUBLIC as the destination. Return traffic is not covered by the same zone-pair unless the action is inspect.

**Rules of operation.** If neither interface is in a zone, traffic passes (ZPF does not apply). If one interface is in a zone and the other is not, traffic is dropped. If both interfaces are in the same zone, traffic passes. If the interfaces are in different zones and no zone-pair/policy exists, traffic is dropped (default deny). If both are in different zones and a zone-pair with a policy exists, the resulting action (inspect, pass or drop) is defined by the policy.

**Self zone.** A special zone that is the router itself and includes all the IP addresses assigned to the router's interfaces. It covers traffic that originates at the router or is addressed to a router interface, such as device management (SSH) or traffic forwarding control (routing protocols). By default, traffic to and from the self zone is permitted until a zone-pair that includes the self zone is configured.

**Class-map.** The second step of configuration: a class-map identifies the traffic to which a policy will be applied. A class identifies a set of packets based on their contents using "match" conditions (protocol, ACL). For a ZPF the class-map uses the *inspect* keyword (`class-map type inspect`).

**Policy-map.** The third step: a policy-map defines what action is taken for traffic that is a member of a class. An action is a specific functionality such as inspect, drop or pass. In the course example, the class HTTP-TRAFFIC is associated with a new policy-map named PRIV-TO-PUB-POLICY.

**Service-policy.** Applies a policy-map to a zone-pair (`service-policy type inspect`), which activates it. In the course example, HTTP, HTTPS and DNS traffic sourced from the PRIVATE zone and destined for the PUBLIC zone is inspected, while traffic from PUBLIC to PRIVATE is only allowed if it is part of sessions initiated by PRIVATE hosts.

**Configuration steps.** (1) Create the zones. (2) Identify traffic with class-maps. (3) Define actions with policy-maps. (4) Identify zone-pairs and apply the policy-map to each with a service-policy. (5) Assign interfaces to zones.

---

## Module 17: Cloud Security

**Hypervisor.** A software or hardware program that lets you run multiple independent operating systems on one physical system. It is a key component of virtualization and creates, runs and isolates the virtual machines (VMs). There are two virtualization methods, type 1 and type 2.

**Type 1 (bare-metal) hypervisor.** Hardware virtualization: the hypervisor runs directly on the hardware platform, under the control of the host system, and the guest operating systems run on top of it. It is used in data centers and cloud environments because it is efficient and has a smaller attack surface.

**Type 2 (hosted) hypervisor.** Hosted virtualization: an application running on the host operating system is used to create virtual machines that consist entirely of software and contain no hardware components. It is typical for desktops and labs (for example VirtualBox).

**Container.** Unlike a virtual machine, a container consists of just the application and its dependencies, and it uses an engine for operating-system emulation instead of a full guest OS. Docker is an open platform that uses OS-level virtualization to deliver software in packages (containers). Containers are lightweight and easy to move between environments. Securing virtualization technology and virtual assets is a CSA domain because they are the foundation of cloud computing.

**VDI.** Virtual Desktop Infrastructure stores user desktop environments remotely on a server, using thin clients or virtual desktops. It makes it easy to quickly create, delete, copy, archive or download desktop configurations over a network, but it requires high availability and strong protection of the server.

**XaaS.** "Anything as a service": the collective name for the three main computing service models, SaaS (software), PaaS (platform) and IaaS (infrastructure).

**Cloud threats.** The main threats to cloud environments are data breaches, misconfiguration, poor security architecture, compromised credentials, insider threats, insecure user interfaces and APIs, and limited visibility into cloud usage.

**CSA domains.** The Cloud Security Alliance (CSA) guidance is organized into domains: cloud architecture, governance and risk management, legal issues, compliance and audit, information governance, management plane and business continuity, infrastructure security, virtualization and containers, incident response, application security, data security and encryption, identity, entitlement and access management (IAM), security as a service, and related technologies.

**SDN.** Software-defined networking separates the control plane from the data plane and enables new types of security controls, such as easy network isolation without the constraints of physical location. SDN firewalls (security groups in cloud computing) are applied to assets based on more flexible criteria than hardware firewalls.

**Microsegmentation.** Also called hypersegregation. It uses virtual network topologies to run multiple, smaller and more isolated networks without extra hardware costs. Because the networks are defined entirely in software, it allows more granular control of security for traffic and workflows inside the cloud.

**Flow logs.** Records used to monitor traffic that crosses individual network interfaces, useful for investigation and detecting unusual traffic patterns.

**Virtual firewall and CSP firewall.** Clients cannot configure the provider's physical firewall devices, but cloud service providers (CSPs) typically provide equivalent firewall functions, or virtual firewalls, such as allow and deny rules and host-level security groups.

**IAM.** Identity and access management services provide user credential management and user authentication and authorization management. The CSA domain describes how cloud identity differs from traditional identity management. Proper use of IAM is critical to protect cloud resources.

**Layers of cloud.** A cloud environment is built from four layers: hardware, infrastructure (virtualization), platform and application. Each layer needs its own protection.

**Cryptography.** The science of making and breaking secret codes, used to protect data in the cloud and in transit.

**Plaintext and ciphertext.** Readable data is called plaintext; the encrypted version is called encrypted text or ciphertext. Encryption converts the readable message into ciphertext, which is an unreadable, disguised message. Decryption reverses the process.

**Symmetric encryption.** Algorithms use the same pre-shared key to encrypt and decrypt data, also known as private key encryption. The Advanced Encryption Standard (AES) is a symmetric algorithm with a fixed block size of 128 bits and a key size of 128, 192 or 256 bits.

**Hash function.** One-way functions used to verify and ensure data integrity. A hash tool can also verify authentication by using a cryptographic hash to replace plaintext passwords or encryption keys. Common hash functions are MD5, SHA-1, SHA-256 and SHA-512; after downloading a file, the user can verify its integrity by comparing the published hash with the calculated one.

**VM protection.** Practices that secure virtual machines: plan subnets carefully, expose only the minimal ports, apply account policies, install antimalware, and use a host firewall and host-based IPS.

---

## Module 18: Cryptography

**Symmetric encryption.** Algorithms such as DES, 3DES and AES are based on the premise that each communicating party knows the pre-shared key. They are fast and suited to bulk data, but the key has to be exchanged securely. Symmetric algorithms are sometimes classified as block ciphers or stream ciphers.

**Block cipher.** Transforms a fixed-length block of plaintext into a block of ciphertext of 64 or 128 bits. Common block ciphers include DES with a 64-bit block size and AES with a 128-bit block size.

**Stream cipher.** Encrypts plaintext one byte or one bit at a time; it is basically a block cipher with a block size of one byte or bit. Stream ciphers are typically faster than block ciphers because data is encrypted continuously. Examples include RC4.

**Asymmetric (public key) encryption.** Uses a pair of mathematically related keys, a public key and a private key. Data confidentiality can be ensured with asymmetric algorithms such as RSA (Rivest, Shamir and Adleman). Public Key (encrypt) + Private Key (decrypt) = confidentiality. It is slower than symmetric encryption, so it is typically used for key exchange and digital signatures.

**Public key encrypts, private key decrypts.** Anyone can encrypt a message with the recipient's public key, but only the owner of the private key can decrypt it. This provides confidentiality.

**Private key encrypts, public key decrypts.** Used for digital signatures: the sender encrypts with the private key and anyone can verify with the public key. This provides authentication (proof that the sender holds the private key).

**Diffie-Hellman (DH).** An asymmetric mathematical algorithm that allows two computers to generate an identical shared secret without having communicated before. The new shared key is never actually exchanged between sender and receiver; because both parties know it, it can be used for symmetric encryption. DH uses different DH groups to determine the strength of the key in the key agreement process; the higher group numbers are more secure but need more processing time.

**IKE, SSH, PGP and SSL/TLS.** Protocols that use asymmetric methods. IKE is used in IPsec VPNs; SSH provides a secure remote access connection to network devices; PGP protects email and files; SSL/TLS secures web communication (secure web servers use X.509v3 for website authentication, and SSL is the most widely used certificate-based authentication).

**Data masking.** Secures data by replacing sensitive information with non-sensitive versions that look and act like the original, so an organizational process can use the substitute data with no change to the supporting applications or storage. It is used to protect sensitive data in non-production environments, and several techniques exist.

**Steganography.** Conceals data, such as a message, inside another file such as a graphic, audio or video file. A common technique for embedding data in a cover image uses the least significant bits (LSB) of each pixel.

**Social steganography.** Hides information in plain sight by creating output that can be read a certain way by some people to reveal the secret message, based on previously agreed rules or definitions (for example a post that looks harmless but carries a meaning for insiders).

**Steganalysis.** Follows the discovery that hidden information exists; its goal is to discover and extract that hidden information.

**Hash.** A one-way mathematical function that is relatively easy to compute but significantly harder to reverse (the course analogy is grinding coffee beans). Hashes are used to verify and ensure data integrity: they show whether data has changed accidentally or intentionally, for example in a money transfer message.

**MD5.** Developed by Ron Rivest, a one-way function that produces a 128-bit hashed message. MD5 is a legacy algorithm and should be avoided, used only when no better alternatives are available.

**SHA-1, SHA-2 and SHA-3.** SHA-1 was developed by the NSA in 1995, is similar to MD5, creates a 160-bit hash and is slightly slower; it has known flaws and is a legacy algorithm. SHA-2 is the family (SHA-224, SHA-256, SHA-384, SHA-512) recommended instead. SHA-3 is the newest hashing algorithm, introduced by NIST as an alternative and eventual replacement for the SHA-2 family.

**HMAC.** A hash-based message authentication code, calculated with any cryptographic algorithm that combines a cryptographic hash function with a secret key. Hash functions are the basis of its protection. If two parties share a secret key and use HMAC, a properly constructed HMAC digest of a received message shows that the other party sent it and that it was not altered.

**Salt.** If two users have the same password they will have the same password hash. A salt is a random string of characters added as additional input to the password before hashing, so identical passwords produce different hashes and precomputed tables become useless.

**Key stretching.** A technique that makes attempts to work out passwords very slow, so that high-end attacker hardware that can try billions of hashes per second is much less effective.

**Lookup, reverse lookup and rainbow tables.** A *lookup table* stores the pre-computed hashes of passwords in a password dictionary with the corresponding password, and processes hundreds of hash lookups per second. A *reverse lookup table* lets the attacker run a dictionary or brute-force attack on many hashes at once without a pre-computed table, by building a table from the guessed passwords and matching it against stolen hashes. A *rainbow table* trades computing time for space: it stores pre-computed hash chains and is much smaller than a lookup table. Salting defeats all three.

**Digital signature.** A mathematical technique that provides authenticity, integrity and nonrepudiation. Properties: authentic, unalterable, not reusable and non-repudiated (the signer cannot deny having signed). Digital signatures enable entity authentication and data integrity. The Digital Signature Algorithm (DSA) is the original standard for generating public and private key pairs and for generating and verifying digital signatures.

**Digital certificate.** Similar to a virtual ID card; used to authenticate the identity of a system with a vendor website and establish an encrypted connection to exchange confidential data. Like a physical certificate it identifies who it belongs to and who issued it.

**PKI.** Public key infrastructure: the framework of policies, services and certificates that supports the use of public key cryptography. A PKI certificate contains an entity's or individual's public key, its purpose, the certificate authority (CA) that validated and issued it, the date range during which it is valid and the algorithm used to create the signature. PKIs can form different topologies of trust; the simplest is the single-root PKI.

**CA (certificate authority).** A trusted third party that issues, signs and manages certificates after validating the identity of the requester.

**Root CA, hierarchical and cross-certified topologies.** In a *hierarchical* topology the highest-level CA is the root CA; it can issue certificates to end users and to subordinate CAs, which in turn issue certificates. A *cross-certified* topology is a peer-to-peer model in which individual CAs establish trust relationships with other CAs by cross-certifying their certificates, so users in either CA domain can trust each other; this provides redundancy. The simplest is the single-root topology.

**X.509v3.** The standard format for digital certificates. Certificates specify "not before" and "not after" dates (validity range); if the current date is outside the range, the web browser displays a message. Expired certificates may be an administrator oversight but may also indicate more serious conditions.

**CRL.** Certificate Revocation List: a list of revoked certificate serial numbers that are no longer valid. PKI entities regularly poll the CRL repository to receive the current list and check whether a certificate can still be trusted.

**S/MIME.** Secure/Multipurpose Internet Mail Extensions: a protocol for protecting email with signatures and encryption. User mail agents that support it use X.509 certificates.

**SSL certificate.** A digital certificate that confirms the identity of a website domain. To implement SSL on a website you buy a certificate for your domain from a certificate provider; the trusted third party carries out an in-depth investigation before issuing the credentials.

---

## Module 19: Technologies and Protocols

**Syslog.** The standard for logging event messages from network devices and endpoints; it gives a system-neutral means of transmitting, storing and analyzing messages. Syslog messages are usually timestamped, which lets messages from different sources be organized by time into a view of network communication processes. Because messages come from many devices, the devices must share a consistent clock, typically via NTP. Syslog servers are attractive targets for attackers.

**NTP monitoring.** Correct time is essential for correlating logs from different sources, so devices synchronize with NTP. Attackers can abuse NTP (for example for amplification DoS), and NTP traffic should be monitored for unexpected servers or requests.

**DNS exfiltration.** Stealing data by hiding it in DNS traffic, for example in long or unusual query names, because DNS is almost always allowed out of a network. Monitoring for oversized queries, odd domain names and high query volumes can reveal it.

**HTTP iFrame injection.** Attackers compromise a web server or site so that pages include a hidden inline frame (iFrame) which loads malicious content from the attacker's site into the visitor's browser without the visitor noticing.

**HTTPS.** Adds a layer of encryption to HTTP using SSL/TLS, which makes the HTTP data unreadable between the source computer and the server. HTTPS only secures HTTP data in transit; it is not a mechanism for web server security. Encryption can also challenge security monitoring by making packet details unreadable, which also applies to VPN traffic.

**SMTP, POP3 and IMAP.** SMTP sends data from a host to a mail server and between mail servers. Like DNS and HTTP it is a common protocol leaving the network, and because there is so much SMTP traffic it is not always monitored, yet malware has used it to exfiltrate data. IMAP and POP3 download email messages from a mail server to the host computer, so they are the application protocols that bring malware to the host.

**ICMP abuse.** ICMP can be abused for reconnaissance (ping sweeps, unreachable messages), DoS floods and covert channels or tunneling to move data. The risk is limited by allowing only the necessary ICMP message types with ACLs.

**NAT and PAT.** Network Address Translation and Port Address Translation complicate security monitoring: multiple internal IP addresses are mapped to one or more public addresses visible on the Internet, which hides the individual inside addresses. This makes it harder to trace an internal host from external logs, so NAT logs must be correlated with the other logs.

**P2P.** In peer-to-peer networking hosts can operate in both client and server roles. Three types of P2P applications exist: file sharing, processor sharing and instant messaging. In file sharing, files on a participating machine are shared with members of the network. P2P is a security concern because it can spread malware, leak data and bypass controls.

**Tor.** A software platform and network of P2P hosts that function as Internet routers. It lets users browse the Internet anonymously through a special browser, which builds a layered end-to-end encrypted path (onion routing). Tor is a challenge for analysts because it is widely used by criminal organizations on the dark net and has been used as a communication channel for malware.

**Load balancing with DNS delegation.** DNS delegation is used to distribute client requests across multiple servers, so one domain name can resolve to different servers. It improves availability and performance, but it complicates security monitoring because traffic for the same service goes to many addresses.

---

## Module 20: Network Security Data

**Alert data.** Messages generated by intrusion prevention systems (IPS) or intrusion detection systems (IDS) in response to traffic that violates a rule or matches the signature of a known exploit. A network IDS (NIDS) such as Snort comes configured with rules for known exploits.

**Session data.** A record of a conversation between two network endpoints, often a client and a server (which may be inside the enterprise or reached over the Internet). It is data *about* the session, not the data retrieved and used by the client. Typically it includes the source and destination addresses and ports, protocol, and the time and amount of data transferred (the "five-tuple" plus duration and byte counts). Zeek connection logs are an example.

**Transaction data.** The messages that are exchanged during network sessions. Transactions can be viewed in packet capture transcripts, and device logs kept by servers also contain information about the transactions between clients and servers (for example a web request and its response).

**Full-packet capture.** The most detailed network data that is generally collected: it contains the headers and the full payload, so it includes not only data about network conversations, like session data, but also the actual contents of those conversations (web pages, email, files). Because of this detail it is also the most storage- and retrieval-intensive type of data used in network security monitoring (NSM).

**Statistical data.** Created through the analysis of other forms of network data, so like session data it is about network traffic. Statistical characteristics of normal network behavior can be compared with current traffic to detect anomalies, for example characterizing normal amounts of variation, and conclusions can be drawn from the metrics.

**Extracted content.** Files or other data pulled out of captured traffic (documents, executables, images, web content) so they can be analyzed, for example by a sandbox or hash lookup.

**Zeek (Bro).** Formerly Bro, a network security monitoring tool. It produces logs such as the connection log that holds session data (for example for HTTP sessions) and rather than using signatures it uses policy scripts to decide what to log and alert on.

**Snort.** An open-source IDS/IPS that uses rules and signatures. A simple test that Snort is working is the tesmyids web page, which displays only the text "uid=0(root) gid=0(root) groups=0(root)"; if Snort is operating correctly and a host visits the page, an alert is generated.

**NBA and NBAD.** Network Behavior Analysis and Network Behavior Anomaly Detection are approaches to network security monitoring that use advanced analytical techniques (such as predictive analysis) on NetFlow or IPFIX (IP Flow Information Export) telemetry data to detect unusual behavior against a baseline.

**Syslog format.** A syslog message has a priority value in angle brackets (calculated from facility and severity, with severity 0 Emergency to 7 Debug), a timestamp, the hostname and the message text. Syslog works as a client/server protocol, with devices sending messages to a syslog server.

**Apache and IIS logs.** Two important web server access logs are the Apache web server access logs and Microsoft Internet Information Server (IIS) access logs. They record each request (client IP, time, request, status code, bytes), which is essential for investigating web attacks.

**HIDS.** Host-based intrusion detection systems can use agents to submit logs to management servers. OSSEC, a popular open-source HIDS, includes robust log collection and analysis functionality. Microsoft Windows also includes several methods for automated host log collection and analysis.

**SIEM.** Combines the essential functions of security event management (SEM) and security information management (SIM) to provide a comprehensive view of the enterprise network. Its functions include log collection (event records from sources throughout the organization), normalization (converting them to a common format), correlation (linking events from different systems), aggregation, reporting and compliance support.

**tcpdump.** A very popular command-line packet analyzer. It can display packet captures in real time or write them to a file, and it captures detailed packet protocol and content data. Wireshark is a GUI built on tcpdump functionality.

**NetFlow.** A protocol developed by Cisco as a tool for network troubleshooting and session-based accounting. It efficiently provides services for IP applications, including network traffic accounting, usage-based network billing, network planning, security, denial-of-service detection capabilities and network monitoring. NetFlow data can be viewed with tools such as nfdump, which, like tcpdump, is a command-line utility that reads NetFlow data from the nfcapd capture files.

**Cisco AVC and NBAR2.** The Cisco Application Visibility and Control (AVC) system combines multiple technologies to recognize, analyze and control over 1000 applications, including voice and video, email, file sharing, gaming, peer-to-peer and cloud-based applications. NBAR2 is the next-generation deep packet inspection engine that does the application recognition.

**ESA and WSA logs.** The Cisco Email Security Appliance has more than 30 logs that monitor most aspects of email delivery, system functioning, antivirus and antispam operations, and block list and allow list decisions. Most are stored in text files and can be collected on syslog servers. The Web Security Appliance keeps similar logs for web traffic.

**Proxy logs.** Server logs are an essential source of data for network security monitoring. Application servers such as email and web servers keep access and error logs. DNS proxy server logs, which document all the DNS queries and responses on the network, are especially important because DNS is used for command and control and data exfiltration.

**NGFW services.** Next-generation firewalls provide application filtering, intrusion prevention and malware protection, and their logs show which applications and threats were seen and acted on.

---

## Module 21: Evaluating Alerts

**Security Onion.** An open-source suite of Network Security Monitoring (NSM) tools that runs on an Ubuntu Linux distribution. It gives the cybersecurity analyst three core functions: full packet capture and data types, network-based and host-based intrusion detection systems, and alert analysis tools. It is an integrated environment designed to simplify the deployment of a comprehensive NSM solution.

**Snort.** A network intrusion detection system (NIDS) and an important source of alert data indexed in Sguil. It uses rules and signatures to generate alerts and can download new rules automatically with PulledPork. A Snort rule has two sections: the *rule header* (action, protocol, source and destination IP addresses and netmasks, and source and destination port information) and the *rule options* (the alert message, and the content or other criteria to match).

**Suricata.** A signature-based NIDS that can also be used for inline intrusion prevention. It is similar to Zeek, but Suricata uses native multithreading, which distributes packet stream processing across multiple processor cores.

**Zeek.** Formerly known as Bro. A NIDS and network traffic analyzer that uses a behavior-based approach: instead of signatures or rules it uses policies, in the form of scripts, that determine what data to log and when to issue alert notifications. It inspects all traffic on a network segment and enables in-depth analysis.

**OSSEC and Wazuh.** *OSSEC* is a host-based intrusion detection system (HIDS) integrated into Security Onion; it monitors host operations, including file integrity monitoring, local log monitoring, system process monitoring and rootkit detection, and alerts. *Wazuh* is a HIDS that will replace OSSEC in Security Onion, with a broader set of endpoint protection mechanisms.

**Sguil.** A high-level console for investigating security alerts from a wide variety of sources. It integrates alerts from multiple sources into a timestamped queue, and is the starting point of an investigation: the analyst works through the queue and pivots directly to other data sources.

**Kibana.** An interactive dashboard interface to Elasticsearch data. It allows querying of NSM data and provides flexible visualizations, data exploration and machine learning data analysis. Analysts can pivot from Sguil directly into it.

**CapME.** A web application that allows viewing of pcap transcripts rendered with the tcpflow or Zeek tools. It can be accessed from the Enterprise Log Search and Archive (ELSA) tool and gives the analyst an easy-to-read view of an entire network conversation.

**Wireshark.** A packet capture application integrated into the Security Onion suite. It can be opened directly from other tools and displays the full packet captures relevant to an analysis.

**Sguil columns.** The alert queue shows: ST (status of the alert), CNT (count of the same event), Sensor (the agent that reported it), Alert ID, Date/Time, source IP and port, destination IP and port, Pr (protocol) and the Event Message.

**Snort rule.** The rule that fired and generated the alert. Snort rule messages may include the source of the rule; common sources include the community and commercial Snort rule sets and the Emerging Threats (ET) rules, and local custom rules.

**True positive.** The alert has been verified to be an actual security incident. True positives are the desired type of alert, meaning that the rules that generate alerts worked correctly.

**True negative.** No security incident has occurred and the activity is benign. True negatives are desirable: benign normal traffic is correctly ignored and erroneous alerts are not issued.

**False positive.** The alert does not indicate an actual security incident; benign activity that triggers one is sometimes called a *benign trigger*. False positives are not desirable: they do not mean an undetected exploit, but they are costly because analysts must investigate them, and they waste time that could be spent on real incidents.

**False negative.** An exploit occurs but no alert is raised, so the activity is not detected. False negatives are dangerous because incidents can go undetected for a long time, with ongoing data loss and damage. They may be discovered well after the exploit through retrospective security analysis (RSA), for example when newly obtained rules or intelligence are applied to stored data.

**Deterministic analysis.** For an exploit to be successful, all prior steps in the exploit must also be successful; the analyst knows the steps of a successful exploit. All the information needed to accomplish the exploit is assumed to be known, including characteristics such as the specific ports and protocols used.

**Probabilistic analysis.** Statistical techniques are used to determine the probability that an exploit will succeed, based on the likelihood that each step in the exploit will succeed; it estimates the chance of success of the later steps if an earlier step has been completed.

**Tier 1 analyst.** The first-line responder in a security operations center. A Tier 1 analyst monitors the alert queue, triages alerts, verifies whether an alert is a true incident, and escalates it to a higher tier when it is confirmed or needs deeper analysis.

---

## Module 22: Governance and Compliance

**Governance.** Describes the policies and processes in place within an organization that define the enforcement and accountability responsibilities for mitigating cyber risk; these must also align with key regulations. IT security governance determines who is authorized to make decisions about cybersecurity risks and demonstrates accountability.

**Data owner.** A person who ensures compliance with policies and procedures, assigns the proper classification to information assets and determines the criteria for accessing them.

**Data controller.** A person who determines the purposes for which, and the way in which, personal data is processed.

**Data processor.** A person or organization who processes personal data on behalf of the data controller.

**Data custodian.** A person who implements the classification and security controls for the data in accordance with the rules set out by the data owner. Custodians are responsible for the technical control of the data.

**Data steward.** A person who ensures that data supports the organization's business needs and meets regulatory requirements.

**Data protection officer (DPO).** A person who oversees an organization's data protection strategy. The DPO makes sure the organization complies with data protection and privacy laws and acts as the contact point for regulators and for individuals whose data is processed.

**Master, system-specific and issue-specific policy.** The *master cybersecurity policy* is the blueprint for the organization's cybersecurity program and the strategic plan for implementing controls. A *system-specific policy* is developed for specific devices or computer systems, to standardize approved applications, software and settings. An *issue-specific policy* addresses a particular operational issue or behavior (for example email or social media use).

**Policy types.** Common security policies cover identification and authentication, passwords, acceptable use, remote access, network maintenance, incident handling, data and credential management, and organizational policies.

**Ethics.** The "little voice in your head" that tells you what is right and what is wrong and guides decisions. A cybersecurity specialist needs to understand both the law and the organization's interests in order to make such decisions. Ethics can be viewed from many perspectives.

**Computer Ethics Institute.** A Washington, DC-based resource for identifying, assessing and responding to ethical issues throughout the information technology industry.

**Crime categories.** Computer crimes are grouped as *computer-targeted* (the computer is the target, for example hacking or DoS), *computer-assisted* (the computer is a tool to commit a traditional crime such as fraud) and *computer-incidental* (the computer plays only an incidental role, for example storing evidence).

**Administrative law and common law.** *Administrative law* is the legal framework that governs the activities of administrative agencies of government, ensuring public bodies act in accordance with the law. *Common law* cases work their way through the judicial system, providing precedents and constitutional bases for lawmaking.

**GLBA.** The Gramm-Leach-Bliley Act mainly affects the financial industry, but part of it gives individuals opt-out provisions, putting them in control of how the information they share with an organization is used.

**PCI DSS.** The Payment Card Industry Data Security Standard is a set of contractual rules that protect payment cardholder data during a transaction and reduce fraud. In theory it is voluntary, but in practice any organization that stores, processes or transmits cardholder data is bound by it to be able to accept card payments.

**Privacy Act of 1974.** Establishes a code of fair information practices that governs the collection, maintenance, use and dissemination of personally identifiable information about individuals that is maintained in systems of records by federal agencies.

**FERPA.** The Family Educational Rights and Privacy Act is a federal law that governs access to education records.

**VPPA.** The Video Privacy Protection Act was originally enacted to prevent the sharing of videotape, DVD and video game rental information with another party.

**HIPAA.** The Health Insurance Portability and Accountability Act protects the privacy and security of health information. Its Security Rule requires administrative, physical and technical safeguards for electronic protected health information; the technical security specifications suggest security measures that enhance or fulfill compliance with each requirement.

**Privacy policy.** A document that describes how an organization collects, uses, shares and protects personal data, so that individuals know how their information is handled.

**PIA.** A privacy impact assessment is a process that helps ensure personally identifiable information (PII) is properly handled throughout an organization. It generally follows a simple process of identifying what PII is collected, how it is used and protected, and what risks and mitigations exist.

**ISO/IEC 27000.** A series of information security standards or best practices to help organizations improve their information security, published by the International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC). It is a universal framework applicable to every type of organization; to use it effectively an organization must identify which domains, control objectives and controls apply to it.

**12 ISO domains.** Risk assessment, security policy, organization of information security, asset management, human resources security, physical and environmental security, communications and operations management, information systems acquisition, development and maintenance, access control, information security incident management, business continuity management and compliance.

**Control objectives and controls.** *Control objectives* define the high-level requirements for implementing a comprehensive information security management system (ISMS) and usually provide a checklist for an ISMS audit. *Controls* set out how to accomplish the control objectives and establish guidelines for implementing, maintaining and improving the management of information security.

**SOA.** A statement of applicability lets an organization tailor the available control objectives and controls to best meet its priorities around confidentiality, integrity and availability, documenting which are applied and why.

**NICE categories.** The NICE cybersecurity workforce framework groups work into seven categories: securely provision, operate and maintain, oversee and govern, protect and defend, analyze, collect and operate, and investigate.

**CIS controls tiers.** The Center for Internet Security controls are grouped into three tiers: basic, foundational and organizational.

**CSA and CCM.** The Cloud Security Alliance provides security guidance for any organization that uses cloud computing or wants to assess the overall security risk of a cloud provider. Its Cloud Controls Matrix (CCM) is a cybersecurity control framework that maps cloud-specific security controls to leading standards, best practices and regulations.

---

## Module 23: Network Security Testing

**Vulnerability scanner.** Assesses computers, computer systems, networks or applications for weaknesses. It automates security auditing by scanning the network for security risks and producing a prioritized list of vulnerabilities to address. Commonly used scanners include Nessus, Retina, Core Impact and GFI LanGuard.

**Intrusive scan.** Tries to exploit vulnerabilities and may even crash the target, so it must be used carefully in production.

**Non-intrusive scan.** Tries not to cause harm to the target; it identifies vulnerabilities without exploiting them.

**Credentialed scan.** The scanner is given usernames and passwords that provide authorized access to the system, so it can harvest more information (installed software, configuration, patch levels) and give more accurate results. Non-credentialed scans are less intrusive and show what an outsider could see.

**SIEM.** Security Information and Event Management is a technology used in enterprise organizations to provide real-time reporting and long-term analysis of security events. It provides details on the source of suspicious activity, including user information (name, authentication status, location, authorization group, quarantine status), device information and posture.

**SOAR.** Security Orchestration, Automation and Response tools let an organization collect data about security threats from various sources and respond to low-level events without human intervention. Its three important capabilities are threat and vulnerability management, security incident response and security operations automation.

**Operations security.** Concerned with the day-to-day practices necessary to first deploy and later maintain a secure system. All networks are vulnerable if planning, implementation, operations and maintenance do not follow operational security practices. It starts with planning and implementation, when the operations team analyzes designs and identifies risks and vulnerabilities.

**Password cracking.** Software used to test and detect weak passwords that should be changed. Password policies must include guidelines to prevent weak passwords.

**Nmap and Zenmap.** Nmap is a commonly used, low-level scanner available to the public, with an array of features for network mapping and reconnaissance. It has no application layer features and runs on UNIX, Linux, Windows and OS X. Both console (Nmap) and graphical (Zenmap) versions are available.

**SuperScan.** A Microsoft Windows port-scanning tool that runs on most versions of Windows and requires administrator privileges. It detects open TCP and UDP ports, determines what services run on them, and can run queries such as whois, ping and traceroute.

**GFI LANguard.** A network and security scanner that detects vulnerabilities. It scans hosts for missing patches, open ports and misconfigurations, and reports them so they can be fixed.

**Nessus.** Vulnerability scanning software that focuses on remote access, misconfigurations and DoS against the TCP/IP stack.

**L0phtCrack.** A password auditing and recovery application. It tests how strong user passwords are by running dictionary and brute-force attacks on password hashes, so weak passwords can be found and changed, and it can also recover lost passwords.

**Metasploit.** A tool that provides information about vulnerabilities and aids in penetration testing and IDS signature development.

**Tripwire.** A tool that assesses and validates IT configurations against internal policies, compliance standards and security best practices, and detects changes to files.

**Penetration testing phases.** Planning (scope, rules of engagement), discovery (information gathering and scanning), attack (attempting to exploit weaknesses) and reporting (documenting findings and recommendations).

**Red, blue and white teams.** In an exercise, the *red team* is the adversary, trying to attack the system while remaining unnoticed. The *blue team* members are the defenders and try to thwart the red team's efforts. The *white team* acts as referee and sets the rules of the exercise.

**Sniffing.** Like eavesdropping on someone: capturing network traffic. Sniffing can view all network traffic or target a specific protocol, service or even a string of characters such as a login or password. Network sniffers are used for troubleshooting but also by attackers.

---

## Module 24: Threat Intelligence

**Cisco Annual and Mid-Year Cybersecurity Reports.** Resources that help security professionals stay abreast of the latest threats. They give an update on the state of security preparedness, expert analysis of top vulnerabilities and factors behind the threats, and trends and recommendations.

**Cisco Talos.** The Cisco Talos Threat Intelligence Group is one of the largest commercial threat intelligence teams in the world, made up of researchers, analysts and engineers. Its goal is to help protect enterprise users, data and infrastructure from active adversaries. Talos feeds Cisco products with real-time intelligence and publishes tools such as a file reputation lookup.

**FireEye, Mandiant and Helix.** FireEye is a security company that helps enterprises secure their networks using a three-pronged approach that combines security intelligence, security expertise and technology. It offers SIEM and SOAR in the Helix Security Platform, which uses behavioral analysis and advanced threat detection and is supported by the Mandiant incident response and threat intelligence experts.

**Threat intelligence service.** Allows the exchange of threat information such as vulnerabilities, indicators of compromise (IOC) and mitigation techniques. The information is shared not only with personnel but also with security systems, so that as threats emerge, intelligence products can build and distribute firewall rules and IOC lists to detect them.

**AIS (Automated Indicator Sharing).** A free U.S. Department of Homeland Security (CISA) service for real-time exchange of cyber threat indicators. It creates an ecosystem where, as soon as a threat is recognized, it is immediately shared with the community to help others protect their networks from that threat.

**CVE.** Common Vulnerabilities and Exposures: unique identifiers (CVE IDs) for publicly known information-security vulnerabilities, defined by the MITRE Corporation to make it easier to share data. Many security sites and software refer to CVEs; for example, cisco.com publishes Cisco Security Advisories that identify vulnerabilities in Cisco products with their CVE IDs.

**STIX.** Structured Threat Information Expression: a set of specifications for exchanging cyber threat information between organizations. It defines the format of the data. The CybOX standard has been incorporated into STIX.

**TAXII.** Trusted Automated Exchange of Indicator Information: the specification for an application-layer protocol that allows the communication of cyber threat intelligence over HTTPS. TAXII is designed to support STIX (STIX is the content, TAXII the transport).

**CybOX.** Cyber Observable Expression: a set of standardized schemas for specifying, capturing, characterizing and communicating events and properties of network operations that supports many cybersecurity functions. It is now part of STIX.

**MISP.** The Malware Information Sharing Platform is an open-source platform for sharing indicators of compromise for newly discovered threats. It is supported by the European Union, is used by over 6,000 organizations globally and enables automated sharing of IOCs between people and machines using STIX and other formats.

**Threat intelligence platform (TIP).** Centralizes the collection of threat data from numerous sources and formats. Three major types of threat intelligence data are indicators of compromise (IOC), tools, techniques and procedures (TTP), and reputation information about Internet entities such as IP addresses, files, URLs and domains.

**MITRE ATT&CK.** The MITRE Adversarial Tactics, Techniques & Common Knowledge framework enables the detection of attacker tactics, techniques and procedures (TTP) as part of threat defense and attack attribution. It is a matrix of how attackers operate at each stage of an attack.

**File reputation sites.** Services that evaluate whether a file is malicious by looking up its hash against known data; examples are Cisco's Talos website and virustotal.com.

---

## Module 25: Endpoint Vulnerability Assessment

**Network profiling.** Network and device profiling provide statistical baseline information that serves as a reference point for normal network and device performance. Important elements of the network profile include session duration, total throughput, ports used and critical asset address space. Deviations from the profile are potential signs of an incident.

**Total throughput.** The amount of data passing from a given source to a given destination in a given period of time. It is one of the key elements of the network profile.

**Server profiling.** Establishes the accepted operating state of servers. A server profile is a security baseline for a given server: it establishes the network, user and application parameters that are accepted for that server (for example listening ports, accounts and the software environment).

**CVSS.** The Common Vulnerability Scoring System is a risk assessment tool designed to convey the common attributes and severity of vulnerabilities in computer hardware and software systems. The third revision, CVSS 3.0, is a vendor-neutral, industry-standard, open framework for weighting the risks of a vulnerability. It has three metric groups: base, temporal and environmental. Many metrics address the role of an *authority*, a computer entity such as a database, operating system or virtual sandbox that grants and manages access and privileges.

**CVSS base factors.** The base metric group describes the characteristics of a vulnerability that do not change over time: attack vector, attack complexity, privileges required, user interaction and scope, together with the impact on confidentiality, integrity and availability.

**CVE and NVD.** The National Vulnerability Database uses CVE identifiers and supplies additional information on vulnerabilities, such as CVSS threat scores, technical details, affected entities and resources for further investigation. The database was created and is maintained by the U.S. National Institute of Standards and Technology (NIST).

**Risk management cycle.** The ongoing cycle of identifying risks, assessing them, treating them and monitoring the results, repeated as the environment changes.

**Threat-vulnerability (T-V) pairing.** A mandatory activity in risk assessment: identifying threats and vulnerabilities and matching threats with vulnerabilities. The T-V pairs can then be used as a baseline to indicate risk before security controls are implemented.

**Vulnerability management life cycle.** A repeating process: discover (find all assets), prioritize assets, assess (scan for vulnerabilities), report, remediate and verify that the fix worked.

**MDM.** Mobile device management systems, such as Cisco Meraki Systems Manager, let security personnel configure, monitor and update a very diverse set of mobile clients from the cloud. MDM, especially in the age of BYOD, presents special challenges to asset management because mobile devices cannot be physically controlled on the premises.

**Agent-based, agentless and passive patch management.** *Agent-based* patching requires a software agent running on each host; the agent reports whether vulnerable software is installed, communicates with the patch management server, determines whether patches that require installation exist, and installs them. *Agentless* scanning has the patch management servers scan the network for devices that require patching, determine which patches are required and install them. *Passive* patch management monitors network traffic to identify which software versions are in use and so what is missing.

---

## Module 26: Risk Management and Security Controls

**Risk.** The probability of loss due to a threat (a malicious act or unexpected event) that damages information systems or organizational assets.

**Risk impact.** The damage incurred by an event that causes loss of assets or disruption of services. It can be measured quantitatively or qualitatively. The goal of risk management is to reduce these threats to an acceptable level and to implement controls that maintain that level.

**Negligence.** A situation in which no actions or controls are taken to lower risk, although the threat is very high and the cost of an incident could be catastrophic.

**Risk management.** A formal process that measures the impact of a threat and the cost of implementing controls or countermeasures to mitigate that threat. It weighs the cost of a control against the loss it prevents.

**Threat assessment.** The foundation for risk assessment. A threat is the potential that a vulnerability will be identified and exploited; a threat vector is the path that an attacker uses to impact the target. Threat sources can be internal or external.

**Quantitative analysis.** The process of objectively determining the impact of an event using metrics and models; it relies on historical information and trends to predict future performance, and the result is a value (money). Formulas: *asset value (AV)*; *exposure factor (EF)*, the share of the asset lost in an incident; *single loss expectancy (SLE) = AV × EF*; *annualized rate of occurrence (ARO)*, how often per year; *annualized loss expectancy (ALE) = SLE × ARO*.

**Qualitative analysis.** Compares the impact of a threat with the probability of its occurrence and uses labels such as low, medium or high. The impact of an event is the measure of the loss when a threat exploits a vulnerability; the probability is the chance that the threat will occur.

**Risk matrix.** A tool that helps prioritize risks to determine which ones the organization needs to develop a response for. The results can be ranked and used as a guide on whether to take action. When the matrix is color-coded it is called a risk heat map.

**Risk responses.** The four ways to respond to risk: *accept* (take no action because the risk is within tolerance), *reduce or mitigate* (apply controls to lower likelihood or impact), *avoid* (stop the activity that causes the risk) and *transfer* (share the risk, for example through insurance).

**Inherent risk.** The risk that a system poses inherently, without any people, process or technology controls in place.

**Residual risk.** The risk that remains after controls have been applied; it must be within the organization's risk appetite.

**Control categories.** Controls are grouped as *administrative* (policies, procedures, training), *technical* (firewalls, encryption, access controls) and *physical* (locks, guards, cameras).

**Control functions.** What a control does: *preventive* (stops an incident), *deterrent* (discourages an attacker), *detective* (identifies an incident), *corrective* (limits damage and fixes the cause), *recovery* (restores normal operations) and *compensative* (substitutes for another control that cannot be used).

**CIS controls.** Prioritized security control guidance from the Center for Internet Security. The CIS provides guidance mapping the controls to compliance frameworks such as PCI DSS, the NIST Cybersecurity Framework, FISMA, HIPAA and GDPR, and the CIS-CAT Pro tool assesses systems against them.

---

## Module 27: Digital Forensics and Incident Analysis and Response

**Digital forensics.** The recovery and investigation of information found on digital devices as it relates to criminal activity. Indicators of compromise are evidence that a cybersecurity incident has occurred, and the information can be data on storage devices, in volatile memory or in network traffic.

**NIST SP 800-86.** The NIST guide to integrating forensic techniques into incident response. It describes how to collect, examine, analyze and report on digital evidence in a way that preserves its integrity, and it is the source of the four-phase forensic process.

**Forensic process.** Four basic phases: *collection* (identify, label, record and acquire data from the sources while preserving integrity), *examination* (assess and extract relevant data using automated and manual methods), *analysis* (draw conclusions from the extracted data) and *reporting* (present the findings).

**Best, corroborating and indirect evidence.** *Best evidence* is evidence in its original state, such as storage devices used by an accused or archives of files that can be proven unchanged. *Corroborating evidence* supports a proposition already supported by the best evidence. *Indirect evidence* (circumstantial) is evidence that, in combination with other facts, establishes a hypothesis; for example, evidence that an individual has committed similar crimes can support the assertion that the person committed the crime in question.

**RFC 3227.** IETF guidelines for the collection of digital evidence. They describe an order of collection based on the volatility of the data: data in RAM is the most volatile and is lost when the device is turned off, so the most volatile data (registers and cache, then routing and ARP tables, processes and memory) is collected first, followed by temporary file systems, disks, remote logs and finally archival media.

**Chain of custody.** The collection, handling and secure storage of evidence. Detailed records should be kept of who discovered and collected the evidence, all handling of it, the time it was handled, and where it was stored, so that it is accepted as valid in court.

**Threat attribution.** Determining the individual, organization or nation responsible for a successful intrusion or attack.

**Cyber Kill Chain.** Developed by Lockheed Martin to identify and prevent cyber intrusions; focusing on its steps helps analysts understand the resources and tactics of an attack and stop it earlier. It has seven steps: *reconnaissance*, *weaponization*, *delivery*, *exploitation*, *installation*, *command and control* and *actions on objectives*. The final step is the threat actor achieving the original objective, such as data theft, a DDoS attack, or using the compromised network to send spam or mine cryptocurrency.

**Diamond Model.** The Diamond Model of Intrusion Analysis represents a security incident or event with four core parts: *adversary*, *capability*, *infrastructure* and *victim*. An event is a time-bound activity restricted to a specific step in which an adversary uses a capability over infrastructure against a victim. Meta-features include timestamp, phase, result, direction, methodology and resources.

**NIST SP 800-61r2.** The NIST Computer Security Incident Handling Guide, which defines the incident response life cycle and how to organize a response capability.

**CSIRT.** A computer security incident response team: the group responsible for handling incidents. Its members are trained in how to respond and should continually develop knowledge of emerging threats. The CSIRT may keep a *jump kit*, a portable box with a laptop and software, backup media and other hardware and software, to establish a swift response.

**IR life cycle.** Four phases: (1) *preparation* (build the team, tools and policies), (2) *detection and analysis*, (3) *containment, eradication and recovery*, and (4) *post-incident activity* (lessons learned). The phases loop back, because lessons learned improve preparation.

**Attack vectors (IR).** The main categories of incident attack vectors are web, email, loss or theft of equipment, attrition (brute-force methods), and media (removable media).

**Precursor and indicator.** A *precursor* is a sign that an incident might occur in the future; when precursors are detected, an attack might be avoided by altering security measures to address the type of attack detected (for example log entries that show a response to a vulnerability scan). An *indicator* is a sign that an incident might already have occurred or is currently occurring (for example a host infected with malware).

**Lessons learned.** A post-incident review meeting. The collected data can determine the cost of the incident for budgeting, the effectiveness of the CSIRT, and possible security weaknesses throughout the system.

**Evidence retention.** Each organization should have a policy that outlines how long evidence of an incident is retained. Evidence is often retained for many months or years; compliance regulations may mandate retention. Retention depends on prosecution needs, the type of data and the cost of storage.

**DRP.** A disaster recovery plan is put into action while the disaster is ongoing and employees are scrambling to get critical systems online. It must identify which processes are most critical, and the organization should prioritize restoring those mission-critical systems during recovery.

**BCP.** A business continuity plan is broader than a DRP because it can include getting critical systems to another location while the original facility is repaired, so that personnel keep performing all business processes.

**RTO.** Recovery time objective: the maximum tolerable length of time that a system, network or application can be unavailable after a failure or disaster.

**RPO.** Recovery point objective: in standard usage, the maximum tolerable amount of data loss measured in time (how far back the last good backup or replica may be). Note: the course text words it as "the average lifespan of a given asset before it fails", which is really the idea behind MTBF, so be careful if an exam question follows the course wording.

**MTBF and MTTR.** Mean time between failures is the average time that elapses between one failure and the next. Mean time to repair is the average time required to repair a failed component.

**Exercises.** Plans are tested with exercises of increasing realism. A *tabletop exercise* is the simplest: participants sit around a table with a facilitator who supplies information about a scenario and the processes being examined; no actual processes are invoked. A *functional exercise* tests specific functions or procedures in a more realistic way. *Operational exercises* are the most extreme: full simulations designed to interrupt services to verify that every aspect of the plan works.

# Cybersecurity Essentials (Cisco Networking Academy, v3.0) — Exam Question Bank

Exam preparation questions for **Modules 1–27**, written from the course pages (text, accordions, tabs and the in-course quizzes).

- **333 questions** in total, grouped by module, with an **answer key and a one-line reason** at the end of each module.
- Difficulty is modeled on the module **summary tests**: single-concept recall, short scenarios, "choose two/three" items.
- The correct option is **not** made the longest on purpose: option lengths are balanced.
- Tip: cover the answer key, answer a module in one sitting, then check.

---

## Module 1: Cybersecurity Threats, Vulnerabilities, and Attacks

**Q1.** A caller claims to be from the IT help desk, invents a story about a locked account and persuades an employee to reveal a password. Which social engineering attack is this?
- A. Shoulder surfing
- B. Prepending
- C. Pretexting
- D. Something for something (quid pro quo)

**Q2.** A company rents virtual servers, storage and networking over the Internet, but installs and manages its own operating systems and applications. Which cloud service model is it using?
- A. Software as a Service
- B. Infrastructure as a Service
- C. Dedicated private cloud hosting
- D. Platform as a Service

**Q3.** An attacker studies which websites a company's employees visit most often and infects one of them with malware. What is this attack called?
- A. Watering hole attack
- B. Typosquatting
- C. Pharming
- D. Invoice scam

**Q4.** A malicious program stays dormant until a specified date arrives and then deletes database records. Which malware type is this?
- A. Keylogger
- B. Logic bomb
- C. Worm
- D. Trojan horse

**Q5.** Several workstations run slowly, show pop-up ads, and a network monitor shows abnormal traffic leaving the LAN toward one target. Infected hosts are controlled by handler systems. What are the infected hosts called, and what is the attack?
- A. Zombies; a DNS spoofing attack
- B. Handlers; a replay attack
- C. Zombies; a DDoS attack
- D. Handlers; a Layer 2 attack

**Q6.** An attacker introduces false data into a DNS resolver's temporary database so that users are redirected to a malicious site. Which attack is this?
- A. DNS spoofing (DNS cache poisoning)
- B. Replay attack
- C. Domain hijacking
- D. Typosquatting

**Q7.** An attacker sets up a wireless access point with the same name as the café's Wi-Fi so that victims connect to it instead of the real one. What is this?
- A. An evil twin attack
- B. A Bluetooth bluejacking attack
- C. A rogue access point installed without authorization on a corporate LAN
- D. A WEP cracking attack

**Q8.** A web form does not filter user input, and an attacker types a malicious SQL statement into a field to read the database. Which attack is this and what is the root cause?
- A. XSS; the browser stores cookies insecurely
- B. CSRF; the user is not authenticated
- C. SQL injection; the application does not correctly filter the data entered by users
- D. LDAP injection; the directory server is offline

**Q9.** Which phishing variant specifically targets senior executives, politicians and celebrities?
- A. Vishing
- B. Whaling
- C. Pharming
- D. Spear spam

**Q10.** Which statement best describes a zero-day attack?
- A. An attack that exploits a software vulnerability before the vendor knows about it or has released a patch
- B. An attack launched against a system that was patched yesterday
- C. An attack that deletes all data exactly 24 hours after infection
- D. An attack that lasts one day only

**Q11.** A colleague reports that a stranger asked them to hold the door because he "forgot his ID card." Which type of attack is this?
- A. Influence campaign
- B. Tailgating (piggybacking)
- C. Dumpster diving
- D. Quishing

**Q12.** An attacker captures valid communication between two hosts and later retransmits it to trick the receiver. Which attack is this?
- A. Resource exhaustion
- B. Replay attack
- C. Race condition attack
- D. Directory traversal

**Q13.** Which two statements describe an advanced persistent threat (APT)? (Choose two.)
- A. It is a continuous attack using elaborate espionage tactics.
- B. It is a single short-lived worm outbreak.
- C. It always targets only one personal computer.
- D. It may involve multiple actors and sophisticated malware.

**Q14.** An email looks like it comes from the HR department and demands bank details by end of day, but the sender's domain has a slight spelling variation. Which principle of persuasion is the attacker mainly exploiting, besides impersonation?
- A. Scarcity
- B. Urgency
- C. Consensus
- D. Familiarity

### Answer key — Module 1
1. **C** – Lying to obtain privileged data is pretexting.
2. **B** – IaaS provides virtual infrastructure; customer manages OS/apps.
3. **A** – Watering hole: infect sites the target group frequents.
4. **B** – Logic bombs wait for a trigger (date, database entry).
5. **C** – Botnet of zombies + handlers = DDoS.
6. **A** – Poisoning the DNS resolver cache is DNS spoofing.
7. **A** – Evil twin looks like a better/legitimate connection; a rogue AP is simply unauthorized on a secure network.
8. **C** – SQL injection; caused by poor input filtering.
9. **B** – Whaling targets high-profile people.
10. **A** – Zero-day exploits a vulnerability before disclosure/patch.
11. **B** – Tailgating.
12. **B** – Replay attack.
13. **A, D** – APT = continuous, espionage-style, multiple actors, sophisticated malware.
14. **B** – The deadline "by end of day" is urgency (people act when time is limited).

---

## Module 2: Securing Networks

**Q1.** Which term describes a path by which a threat actor can gain access to a server, host or network?
- A. Exploit kit
- B. Risk
- C. Countermeasure
- D. Attack vector

**Q2.** Which term describes the total sum of the vulnerabilities in a given system that are accessible to an attacker?
- A. Threat landscape of the organization
- B. Attack surface
- C. Impact
- D. Indicator of attack

**Q3.** A company buys cyber insurance so that an insurer pays most of the cost if a breach occurs. Which risk management strategy is this?
- A. Risk acceptance
- B. Risk avoidance
- C. Risk reduction
- D. Risk transfer

**Q4.** A bank decides to stop offering a service because the cost of protecting it exceeds the benefit, and removes the service entirely. Which risk strategy is this?
- A. Risk acceptance
- B. Risk reduction
- C. Risk transfer
- D. Risk avoidance

**Q5.** Which statement correctly defines "risk" in network security?
- A. An action taken to mitigate a threat or reduce its impact on assets
- B. The likelihood that a threat exploits a vulnerability and causes harm
- C. A weakness in a system or its design that threats can use to gain unauthorized access
- D. The mechanism used by a threat actor to leverage a weakness in a system

**Q6.** A threat actor who rallies and protests against political and social ideas is best described as which type?
- A. State-sponsored hacker
- B. Script kiddie
- C. Vulnerability broker
- D. Hacktivist

**Q7.** A grey hat hacker discovers exploits in a vendor's product and reports them to the vendor, sometimes for a reward. Which type of threat actor is this?
- A. Cybercriminal
- B. Script kiddie
- C. Vulnerability broker
- D. Insider

**Q8.** Which threat actors steal government secrets, gather intelligence and sabotage networks of foreign governments?
- A. Hacktivists
- B. State-sponsored hackers
- C. Script kiddies
- D. Vulnerability brokers

**Q9.** Which of the following is the most common vector for data loss?
- A. Hard copy documents that are not disposed of thoroughly
- B. Cloud storage left without encryption
- C. Stolen unencrypted corporate laptops and phones
- D. Email, instant messaging and social media

**Q10.** What is hyperjacking?
- A. Overclocking the mesh network that connects data center servers
- B. Taking over a VM hypervisor in a data center attack
- C. Using processors from several computers to increase data processing power
- D. Installing outdated security software on a VM to reach a server

**Q11.** Which statement accurately characterizes the evolution of threats to network security?
- A. Internal threats can cause even greater damage than external threats.
- B. Internet architects planned for network security from the beginning.
- C. Threats have become less sophisticated while attacker skill needs have grown.
- D. Early Internet users never engaged in activity that would harm others.

**Q12.** Which team at Cisco is responsible for investigating and mitigating potential vulnerabilities in Cisco products?
- A. PSIRT
- B. Cisco Talos
- C. CERT/CC
- D. The SOC

### Answer key — Module 2
1. **D** – Attack vector = path to gain access.
2. **B** – Attack surface = sum of accessible vulnerabilities.
3. **D** – Transferring risk to a third party (insurer).
4. **D** – Eliminating the activity that creates the risk is avoidance.
5. **B** – Risk = likelihood of threat exploiting vulnerability + consequence.
6. **D** – Hacktivists protest political/social ideas.
7. **C** – Vulnerability brokers report exploits to vendors.
8. **B** – State-sponsored actors.
9. **D** – Email/social networking/IM is the most common vector.
10. **B** – Hyperjacking = hypervisor takeover.
11. **A** – Internal threats can be worse than external ones.
12. **A** – Cisco PSIRT.

---

## Module 3: Attacking the Foundation

**Q1.** Which IPv4 header field limits the lifetime of a packet, and what happens when it reaches zero?
- A. Time-to-Live; the router discards the packet and sends ICMP Time Exceeded to the source
- B. Header checksum; the router recalculates the value and forwards the packet anyway
- C. Total length; the packet is fragmented until the length reaches zero and is dropped
- D. Protocol; the packet is queued for the next-layer protocol until a response arrives

**Q2.** Which IPv6 header field replaces the IPv4 TTL field?
- A. Traffic Class
- B. Hop Limit
- C. Next Header
- D. Flow Label

**Q3.** Which IPv6 field is equivalent to the IPv4 Protocol field?
- A. Payload Length
- B. Flow Label
- C. Next Header
- D. Traffic Class

**Q4.** In the IPv4 DiffServ (DS) field, how many bits make up the DSCP, and what are the last two bits for?
- A. 6 bits; Explicit Congestion Notification (ECN)
- B. 4 bits; the fragmentation flags used to rebuild packets
- C. 8 bits; the priority marking for the entire header
- D. 3 bits; routing metrics used to select the best path

**Q5.** Which IPv4 header fields are used to fragment and reassemble packets that cross a link with a smaller MTU?
- A. Identification, Flags, and Fragment Offset
- B. Version, Header Length, and Protocol fields together
- C. Source and Destination IPv4 addresses and Options
- D. TTL, Header Checksum and Differentiated Services

**Q6.** Threat actors position themselves between a source and destination to transparently monitor, capture and control communication. Which attack is this?
- A. Address spoofing attack
- B. Man-in-the-middle attack
- C. ICMP flood attack
- D. Session hijacking attack

**Q7.** Which ICMP message type is used by threat actors to lure a target host into sending all traffic through a compromised device, creating a MiTM attack?
- A. ICMP echo reply
- B. ICMP unreachable
- C. ICMP mask reply
- D. ICMP redirects

**Q8.** Which ICMP message type is used to map an internal IP network?
- A. ICMP echo request
- B. ICMP mask reply
- C. ICMP router discovery
- D. ICMP redirect

**Q9.** In which type of IP spoofing can the threat actor see the traffic being sent between the host and the target?
- A. Non-blind spoofing
- B. MAC spoofing
- C. Blind spoofing
- D. Reflection spoofing

**Q10.** A threat actor with access to the internal network sends frames with a server's MAC address so the switch updates its CAM table. Which attack is this?
- A. DHCP starvation
- B. ARP cache overflow
- C. MAC address spoofing
- D. Port scanning

**Q11.** Which attack exploits the TCP three-way handshake by sending many SYN requests with spoofed sources and never completing the connection?
- A. TCP reset attack
- B. TCP SYN flood
- C. TCP session hijacking
- D. UDP flood

**Q12.** Which attack terminates an established TCP connection between two hosts?
- A. Amplification attack
- B. TCP reset attack
- C. ICMP flood
- D. SYN flood

**Q13.** Which technique do threat actors use to make a DoS attack bigger and hide the true source, for example with DNS or NTP?
- A. Amplification and reflection
- B. Session hijacking after a MiTM attack
- C. Address spoofing with forged source IPs
- D. Resource exhaustion of the target's memory

### Answer key — Module 3
1. **A** – TTL decrements at each hop; at 0 the router discards and sends ICMP Time Exceeded.
2. **B** – Hop Limit (8 bits) replaces TTL.
3. **C** – Next Header ≈ IPv4 Protocol.
4. **A** – DSCP = 6 most significant bits; last 2 = ECN.
5. **A** – Identification, Flags, Fragment Offset.
6. **B** – MiTM.
7. **D** – ICMP redirects.
8. **B** – ICMP mask reply maps the internal network.
9. **A** – Non-blind spoofing.
10. **C** – MAC spoofing to poison the CAM table.
11. **B** – SYN flood.
12. **B** – TCP reset attack.
13. **A** – Amplification and reflection.

---

## Module 4: Attacking What We Do

**Q1.** What enables a threat actor to impersonate the default gateway and receive all traffic sent to hosts outside the local LAN segment?
- A. ARP cache poisoning
- B. iFrame injection
- C. Cross-site scripting
- D. DNS tunneling

**Q2.** What should a cybersecurity analyst look for to detect DNS tunneling?
- A. Longer-than-average DNS queries
- B. Incorrect MAC-to-IP mappings
- C. Gratuitous ARP replies
- D. Rogue DHCP servers

**Q3.** Which DNS stealth technique uses an algorithm in malware to randomly generate domain names that serve as rendezvous points to command and control (C&C) servers?
- A. Fast flux hosting networks
- B. Domain Generation Algorithm
- C. Domain shadowing of subdomains
- D. Double IP flux rotation

**Q4.** Which technique hides phishing and malware delivery sites behind a quickly changing network of compromised DNS hosts?
- A. Fast flux
- B. DNS amplification
- C. Domain shadowing
- D. DGA

**Q5.** A threat actor gathers a domain owner's credentials and silently creates multiple sub-domains to be used in attacks. What is this called?
- A. Typosquatting
- B. Domain shadowing
- C. DNS cache poisoning
- D. Fast flux

**Q6.** A rogue DHCP server gives clients the threat actor's IP address as their default gateway. What kind of attack does this enable?
- A. ARP storm
- B. DNS amplification
- C. Man-in-the-middle
- D. SYN flood

**Q7.** A threat actor accesses a list of user email addresses by sending database commands through an insecure login page. Which attack is this?
- A. HTTP 302 cushioning
- B. SQL injection
- C. Cross-site scripting
- D. iFrame attack

**Q8.** Which email-based threat takes advantage of an enterprise server that is misconfigured to forward mail from anyone?
- A. Open mail relay abuse
- B. Email spoofing
- C. Homoglyph attack
- D. Attachment-based attack

**Q9.** Threat actors use characters that look identical to legitimate ones (for example, a Cyrillic "а" in a Latin domain). What is this technique?
- A. Prepending
- B. Typosquatting
- C. Homoglyph attack
- D. Pharming

**Q10.** Which are the four phases of responding to a worm attack, in the correct order?
- A. Inoculation, treatment, containment, quarantine
- B. Quarantine, containment, treatment, inoculation
- C. Treatment, quarantine, inoculation, containment
- D. Containment, inoculation, quarantine, treatment

**Q11.** Which two measures help mitigate reconnaissance attacks (such as packet sniffing)? (Choose two.)
- A. Implementing authentication to ensure proper access
- B. Allowing all ICMP messages through the firewall
- C. Disabling the antivirus agent on hosts
- D. Using encryption to make captured packets useless

**Q12.** What is the primary means of mitigating virus and Trojan horse attacks?
- A. Port security on switches
- B. Network address translation
- C. Encryption of data at rest
- D. Antivirus software

**Q13.** One of the first signs of a DoS attack is:
- A. An increase in successful logins from remote locations at night
- B. User complaints about unavailable resources or slow network speed
- C. A decrease in the number of DNS queries seen on the resolver
- D. A sudden drop in the number of DHCP leases issued by the server

### Answer key — Module 4
1. **A** – ARP cache poisoning (spoofed gratuitous ARP replies).
2. **A** – DNS tunneling shows unusually long DNS queries.
3. **B** – DGA.
4. **A** – Fast flux.
5. **B** – Domain shadowing.
6. **C** – Wrong default gateway → MiTM.
7. **B** – SQL injection.
8. **A** – Open mail relay.
9. **C** – Homoglyphs.
10. **D** – Containment → Inoculation → Quarantine → Treatment.
11. **A, D** – Encryption and authentication.
12. **D** – Antivirus software.
13. **B** – User complaints / slow performance.

---

## Module 5: Wireless Network Communication

**Q1.** What are two events that can occur in Step 1 (Discovery) of the client–AP association process? (Choose two.)
- A. Listen for beacon frames to find WLAN SSIDs (passive mode)
- B. Send the client's MAC address to the AP
- C. Send a probe request to the AP with or without a known SSID (active mode)
- D. Agree with the AP to use Open authentication

**Q2.** What are two events that can occur in Step 2 (Authentication) of the association process? (Choose two.)
- A. Initiate the shared key authentication process
- B. Agree with the AP to share Open authentication
- C. Receive the AP's association identifier (AID)
- D. Listen for beacon frames

**Q3.** Which three events belong to Step 3 (Association)? (Choose three.)
- A. Send the client's MAC address to the AP
- B. Receive the AP's MAC address (BSSID)
- C. Receive the AP's association identifier (AID)
- D. Agree on Open authentication
- E. Send a probe request

**Q4.** An attacker connects an unauthorized AP to the corporate network so that users associate with it and the attacker can capture traffic. What is this device?
- A. A honeypot controller
- B. An evil twin
- C. A rogue access point
- D. A bridge-mode repeater

**Q5.** The attacker's AP uses the same SSID as the legitimate AP in order to be a man-in-the-middle. What is this attack called?
- A. Evil twin AP attack
- B. SSID cloaking
- C. MAC filtering bypass
- D. Wireless DoS

**Q6.** Which two early WLAN security features are still available on most routers and APs but offer only limited protection? (Choose two.)
- A. WPA3-SAE
- B. SSID cloaking
- C. MAC address filtering
- D. 802.1X with EAP-TLS

**Q7.** Which encryption method is used by WPA, and which by WPA2?
- A. WPA uses TKIP; WPA2 uses AES
- B. WPA uses RC4 only; WPA2 uses WEP
- C. Both use TKIP
- D. WPA uses AES; WPA2 uses TKIP

**Q8.** Which three pieces of information must be configured on an AP to use WPA2-Enterprise authentication with a RADIUS server? (Choose three.)
- A. The SSID of the neighbor's network
- B. DHCP lease time
- C. Shared key used to authenticate the AP with the RADIUS server
- D. UDP port number (default 1812 for authentication)
- E. RADIUS server IP address

**Q9.** In WPA2-Personal, why can attackers brute-force the pre-shared key (PSK)?
- A. They capture the handshake and guess the PSK offline
- B. WPA2 leaves management frames completely unencrypted and unsigned
- C. WPA2 does not allow passwords longer than eight characters
- D. The PSK is broadcast in clear text inside every beacon frame

**Q10.** Which WPA3 feature addresses open (public) networks that send traffic in unauthenticated clear text in WPA2?
- A. Opportunistic Wireless Encryption (OWE)
- B. WPA3-Personal using SAE handshakes
- C. Wi-Fi Protected Setup push-button mode
- D. TKIP with a longer pre-shared key

**Q11.** Why is WPS (Wi-Fi Protected Setup) not recommended for IoT onboarding?
- A. It cannot operate on 5 GHz wireless networks
- B. It is vulnerable to a variety of attacks
- C. It requires a client certificate on every device
- D. It disables encryption on the access point entirely

**Q12.** Which 802.11 frame field holds the protocol version, frame type and security settings?
- A. Sequence Control
- B. Duration
- C. FCS
- D. Frame Control

### Answer key — Module 5
1. **A, C** – Passive (beacons) or active (probe request).
2. **A, B** – Open authentication or shared-key.
3. **A, B, C** – Association exchanges MACs/BSSID and the AID.
4. **C** – Rogue AP.
5. **A** – Evil twin.
6. **B, C** – SSID cloaking, MAC filtering.
7. **A** – WPA = TKIP; WPA2 = AES.
8. **C, D, E** – RADIUS IP, port, shared key.
9. **A** – Handshake capture + offline brute force.
10. **A** – WPA3 Enhanced Open (OWE) encrypts open networks.
11. **B** – WPS is vulnerable.
12. **D** – Frame Control.

---

## Module 6: Network Security Infrastructure

**Q1.** Which type of firewall filters information at Layers 3, 4, 5 and 7 of the OSI model?
- A. Host-based software firewall
- B. Application gateway firewall
- C. Packet filtering (stateless) firewall
- D. Stateful inspection firewall

**Q2.** Which firewall type is part of a router and permits or denies traffic based only on Layer 3 and Layer 4 information?
- A. Packet filtering firewall
- B. Transparent (Layer 2) firewall
- C. Next-generation firewall
- D. Hybrid combination firewall

**Q3.** Which firewall type is the most versatile and common, tracking the state of connections in a state table?
- A. Stateful firewall
- B. Proxy firewall
- C. Stateless firewall
- D. Host-based firewall

**Q4.** In a DMZ design, which statement is correct?
- A. The DMZ has no firewall interface and is connected straight to the ISP
- B. The DMZ is the most trusted zone because it holds the internal users
- C. Public-facing servers such as web servers are placed in the DMZ
- D. All internal user PCs are placed in the DMZ behind the inside interface

**Q5.** In a zone-based policy firewall (ZPF), what is the default policy between zones, and what is the only exception?
- A. Default permit; the DMZ zone
- B. Default deny; the router self zone
- C. Default deny; the inside zone
- D. Default permit; the outside zone

**Q6.** Which statement describes an IPS but not an IDS?
- A. It is deployed inline and can drop the trigger packet
- B. It only logs and reports incidents without ever blocking traffic
- C. It is deployed in offline mode and receives only a copy of traffic
- D. It cannot affect network performance because it never sees traffic

**Q7.** Which statement is true about an IDS?
- A. It uses stream normalization to stop evasion techniques
- B. It is deployed offline and cannot stop the trigger packet
- C. It introduces latency and jitter in the traffic path
- D. It must sit inline so that all traffic passes through it

**Q8.** Which Cisco solution continuously monitors and analyzes file activity before, during and after an attack to detect malware?
- A. WSA
- B. ESA
- C. NetFlow
- D. AMP

**Q9.** Which Cisco appliance filters spam and malicious email before it reaches users?
- A. ESA
- B. NGFW
- C. WSA
- D. AMP

**Q10.** In SNMP, which component is a database on the agent that stores data and operational statistics about the device?
- A. Syslog message buffer on the agent
- B. NMS trap notification list
- C. MIB (Management Information Base)
- D. SNMP manager's polling table

**Q11.** Which technology provides statistics on packets flowing through a Cisco router, used for traffic analysis and security monitoring?
- A. Syslog
- B. NTP
- C. NetFlow
- D. SPAN only

**Q12.** NTP servers are arranged in levels. What are those levels called, and which is the most authoritative?
- A. Zones; zone 1 is the closest to the user
- B. Strata; stratum 0 is the reference clock
- C. Tiers; tier 3 holds the authoritative clock
- D. Layers; layer 7 is the time source layer

**Q13.** Which AAA component records what a user does, including resources accessed, time spent and changes made?
- A. Authorization
- B. Accessibility
- C. Accounting
- D. Authentication

**Q14.** Which statement correctly compares TACACS+ and RADIUS?
- A. Both always use UDP.
- B. RADIUS is Cisco-proprietary and encrypts the whole packet.
- C. TACACS+ cannot separate authentication and authorization.
- D. TACACS+ is considered the more secure protocol and uses TCP.

**Q15.** Which suite of protocols is used to provide authentication, integrity, access control and confidentiality for VPNs over IP?
- A. NetFlow
- B. SNMP
- C. NTP
- D. IPsec

### Answer key — Module 6
1. **B** – Application gateway.
2. **A** – Packet filtering.
3. **A** – Stateful.
4. **C** – Public-facing servers go in the DMZ.
5. **B** – Default deny; self zone exception.
6. **A** – IPS is inline and can drop trigger packet.
7. **B** – IDS is offline/promiscuous.
8. **D** – Cisco AMP.
9. **A** – ESA.
10. **C** – MIB.
11. **C** – NetFlow.
12. **B** – Strata; stratum 0.
13. **C** – Accounting.
14. **D** – TACACS+ is more secure, uses TCP.
15. **D** – IPsec.

---

## Module 7: The Windows Operating System

**Q1.** Which Windows registry hive stores information about object linking and embedding (OLE) registrations?
- A. HKEY_CURRENT_USER
- B. HKEY_USERS
- C. HKEY_CLASSES_ROOT
- D. HKEY_LOCAL_MACHINE

**Q2.** Which registry hive stores information about the current hardware profile?
- A. HKEY_CURRENT_USER
- B. HKEY_CURRENT_CONFIG
- C. HKEY_LOCAL_MACHINE
- D. HKEY_CLASSES_ROOT

**Q3.** Which registry hive holds information about all user accounts on the host?
- A. HKEY_LOCAL_MACHINE
- B. HKEY_CURRENT_CONFIG
- C. HKEY_USERS
- D. HKEY_CURRENT_USER

**Q4.** Which registry hive holds system-related information such as installed hardware and software settings?
- A. HKEY_CURRENT_USER
- B. HKEY_CLASSES_ROOT
- C. HKEY_LOCAL_MACHINE
- D. HKEY_USERS

**Q5.** Which file system is the most commonly used when installing Windows and supports file-level permissions and encryption?
- A. HFS+
- B. EXT4
- C. NTFS
- D. exFAT

**Q6.** Which firmware interface was designed to replace BIOS and supports newer features such as Secure Boot?
- A. CMOS
- B. MBR
- C. HAL
- D. UEFI

**Q7.** Which Windows component handles all communication between the hardware and the kernel?
- A. The hardware abstraction layer
- B. The Windows registry database
- C. The service host process
- D. The Win32 application interface

**Q8.** Which `net` command connects, disconnects and displays information about shared network resources?
- A. net session
- B. net view
- C. net share
- D. net use

**Q9.** Which `net` command lists or disconnects sessions between a computer and other computers on the network?
- A. net stop
- B. net session
- C. net accounts
- D. net start

**Q10.** Which Task Manager tab shows all applications and services configured to start when the computer boots?
- A. App history
- B. Details
- C. Startup
- D. Processes

**Q11.** Which Windows tool is used to manage remote computers and has four tabs in its Control Properties window (General, Backup/Restore, Security, Advanced)?
- A. Windows Management Instrumentation
- B. Resource Monitor performance console
- C. PowerShell command-line scripting shell
- D. Group Policy Editor management console

**Q12.** Why is Remote Desktop Protocol (RDP) a natural target for threat actors?
- A. It sends all of its data in clear text over TCP port 21
- B. It cannot be disabled once the operating system is installed
- C. It runs only on Windows Server editions of the operating system
- D. It lets remote users take control of individual hosts

**Q13.** Why should users not log on to Windows as Administrator for daily work?
- A. Programs run inherit the administrator's privileges
- B. Windows limits administrators to a single logon session
- C. Administrator accounts are blocked from browsing the web
- D. Administrator accounts are never allowed to have passwords

### Answer key — Module 7
1. **C** – HKCR.
2. **B** – HKCC.
3. **C** – HKU.
4. **C** – HKLM.
5. **C** – NTFS.
6. **D** – UEFI.
7. **A** – HAL.
8. **D** – net use.
9. **B** – net session.
10. **C** – Startup tab.
11. **A** – WMI.
12. **D** – RDP gives remote control, so it is attractive.
13. **A** – Programs inherit admin privileges.

---

## Module 8: Linux Overview

**Q1.** An author uploads a chapter from a personal computer to a publisher's file server. What role does the personal computer play?
- A. Server
- B. Slave
- C. Master
- D. Client

**Q2.** Which Linux command displays the syntax and parameters of a specific command?
- A. crontab
- B. man
- C. grep
- D. cat

**Q3.** Which Linux user has absolute power over the computer?
- A. The wheel user
- B. The guest user
- C. The adm user
- D. The root (superuser)

**Q4.** Which Linux distribution groups many penetration-testing tools together?
- A. Security Onion
- B. Kali Linux
- C. Ubuntu Server
- D. Slackware

**Q5.** What is Sguil in Security Onion?
- A. A firewall rule editor for Linux
- B. A cybersecurity analyst console
- C. A log rotation utility
- D. A package manager for Debian

**Q6.** What is the main feature that ext3 added to ext2?
- A. Journaling
- B. Network access
- C. Encryption
- D. Compression

**Q7.** Which Linux file system is a network-based file system that allows file access over the network?
- A. NFS
- B. CDFS
- C. swap
- D. ext4

**Q8.** In a long listing (`ls -l`), what does a leading `d` indicate?
- A. A data pipe
- B. A directory
- C. A deleted file
- D. A device file

**Q9.** Which file type letter in a long listing represents a symbolic link?
- A. l
- B. s
- C. b
- D. p

**Q10.** What is the difference between hard links and symbolic (soft) links?
- A. A symlink points to a path name and breaks if the original is deleted
- B. Hard links are only permitted for directories, never for ordinary files
- C. A hard link can span file systems, but a symlink cannot cross them
- D. Symbolic links are always encrypted while hard links are stored in plain text

**Q11.** Which command updates the local package database with the package list from the repository?
- A. make install
- B. apt-get update
- C. dpkg -r
- D. apt-get upgrade

**Q12.** What is "forking" in Linux?
- A. Restarting a service automatically after it crashes
- B. Splitting a disk into two logical partitions for dual boot
- C. A method the kernel uses to let a process copy itself
- D. Copying a file to a remote server using a secure channel

**Q13.** Which tool checks a Linux system for known rootkits?
- A. Nmap
- B. journalctl
- C. mount
- D. chkrootkit

**Q14.** What is piping in Linux?
- A. Opening an encrypted remote shell on another host
- B. Mounting a network share on a local directory
- C. Sending one command's output to another command
- D. Redirecting the output of a command to a file

**Q15.** Which TCP port does Telnet use by default?
- A. 22
- B. 21
- C. 25
- D. 23

### Answer key — Module 8
1. **D** – Client.
2. **B** – man.
3. **D** – root.
4. **B** – Kali Linux.
5. **B** – Sguil is the analyst console in Security Onion.
6. **A** – Journaling.
7. **A** – NFS.
8. **B** – directory.
9. **A** – `l` = symbolic link.
10. **A** – Symlink is a pointer to a path; breaks if original removed.
11. **B** – apt-get update.
12. **C** – Forking.
13. **D** – chkrootkit.
14. **C** – Piping uses `|`.
15. **D** – Port 23.

---

## Module 9: System and Endpoint Protection

**Q1.** True or False? Endpoints are hosts on the network that can access or be accessed by other hosts on the network.
- A. False
- B. True

**Q2.** Which type of antimalware software recognizes characteristics of known malware files?
- A. Behavior-based
- B. Cloud-based only
- C. Signature-based
- D. Heuristics-based

**Q3.** An administrator wants to be told when a host starts to behave differently from a learned model of normal behavior. Which HIDS detection method fits?
- A. Policy-based
- B. Rule-based
- C. Signature-based
- D. Anomaly-based

**Q4.** Which Windows feature allows users to encrypt files, folders or an entire drive, and which tool encrypts removable drives?
- A. NTFS; ReadyBoost
- B. BitLocker; EFS To Go
- C. EFS; BitLocker To Go
- D. UEFI; Secure Boot

**Q5.** Which boot feature ensures that a device boots using only trusted software, while a stronger feature validates the boot process and reports it for measurement?
- A. Quick Boot; Trusted Boot
- B. Fast Boot; Safe Boot
- C. Measured Boot; Secure Boot
- D. Secure Boot; Measured Boot

**Q6.** Which macOS feature allows only digitally signed software from Apple-notarized developers to be installed?
- A. Gatekeeper
- B. Malware Removal Tool
- C. FileVault
- D. XProtect

**Q7.** Which macOS technology prevents execution of malware through signature-based detection?
- A. Find My Mac
- B. FileVault
- C. XProtect
- D. Gatekeeper

**Q8.** What are the three components of the attack surface described by SANS?
- A. Preventive, detective, corrective
- B. Network, software, human
- C. Hardware, firmware, driver
- D. Physical, logical, administrative

**Q9.** Which approach reduces the attack surface by permitting only applications on an approved list, built from a security baseline?
- A. Block list (blacklist)
- B. Allow list (whitelist)
- C. Sandboxing
- D. Patch cycle

**Q10.** What is sandboxing used for?
- A. Encrypting backups before sending them to the cloud
- B. Running suspicious files safely in an isolated environment
- C. Compressing log files to save space on the disk array
- D. Blocking all outbound traffic from the infected machine

**Q11.** Which Linux tools are used to configure host-based firewall rules in the kernel? (Choose two.)
- A. chkrootkit
- B. iptables
- C. journalctl
- D. nftables

**Q12.** Why are fileless attacks hard to detect?
- A. They use legitimate tools already present on the system
- B. They only affect network printers and similar devices
- C. They are always encrypted with AES before they run
- D. They can only run on systems that still use legacy BIOS

**Q13.** What should be done with a security patch before deploying it throughout an organization?
- A. Test it first
- B. Remove the antivirus
- C. Wait one year
- D. Deploy it immediately to everyone

### Answer key — Module 9
1. **B** – True.
2. **C** – Signature-based.
3. **D** – Anomaly-based compares to a learned baseline.
4. **C** – EFS; BitLocker To Go.
5. **D** – Secure Boot = trusted software; Measured Boot = stronger validation.
6. **A** – Gatekeeper.
7. **C** – XProtect.
8. **B** – Network, software, human.
9. **B** – Allow list.
10. **B** – Sandbox.
11. **B, D** – iptables, nftables.
12. **A** – Fileless malware uses legitimate programs.
13. **A** – Test patches first.

---

## Module 10: Cybersecurity Principles, Practices, and Processes

**Q1.** What is identified by the first dimension of the cybersecurity cube?
- A. Rules
- B. Safeguards
- C. Knowledge
- D. Goals

**Q2.** Customer information is modified in transit. No equipment failed and there was no manual error, but accounting files containing bank transactions are corrupted. Which principle was violated, and what is the likely cause?
- A. Authenticity; expired certificates
- B. Confidentiality; weak passwords
- C. Integrity; malicious code
- D. Availability; power failure

**Q3.** Which technique substitutes data elements with non-sensitive values to protect confidentiality without encryption?
- A. Hashing
- B. Tokenization
- C. Checksum
- D. Obfuscation of code

**Q4.** Which three methods are used to ensure integrity? (Choose three.)
- A. System redundancy
- B. Hashing
- C. Tokenization
- D. Data consistency checks
- E. Data validation checks

**Q5.** Which two are methods to ensure high availability? (Choose two.)
- A. System redundancy
- B. Hashing
- C. Data validation checks
- D. System backups

**Q6.** Which state of data refers to data in storage, such as on a hard drive or SAN?
- A. Data in transit
- B. Data in process
- C. Data in use by input devices
- D. Data at rest

**Q7.** Which storage option connects directly to a computer, and which one is a network-based storage system?
- A. NAS is direct; RAID is network-based
- B. Cloud is direct; DAS is network-based
- C. SAN is direct; DAS is network-based
- D. DAS is direct; SAN is network-based

**Q8.** A "sneaker net" moves data by:
- A. Cloud synchronization between data centers
- B. Wireless broadcasts across a campus network
- C. An encrypted VPN tunnel between two sites
- D. Carrying removable media between computers

**Q9.** Data in process refers to data during which activities?
- A. Archival to offline tape storage
- B. Transmission over copper or fiber links
- C. Input, modification, computation or output
- D. Backup, restore and archive operations only

**Q10.** Which software countermeasure discovers and monitors open ports on a host or server?
- A. Software-based firewall
- B. Protocol analyzer (sniffer)
- C. Vulnerability scanner tool
- D. Network and port scanner

**Q11.** Which policy type identifies network resources and usage that are acceptable to the organization?
- A. Acceptable use policy
- B. Incident handling policy
- C. Password policy
- D. Remote access policy

**Q12.** Which security document is a list of suggestions on how to do things more efficiently and securely, but is not mandatory?
- A. Policy
- B. Procedure
- C. Standard
- D. Guideline

### Answer key — Module 10
1. **D** – The first dimension = goals (CIA).
2. **C** – Integrity; malicious code.
3. **B** – Tokenization.
4. **B, D, E** – Hashing, validation, consistency checks.
5. **A, D** – Redundancy, backups.
6. **D** – Data at rest.
7. **D** – DAS direct; SAN network-based.
8. **D** – Physically moving media.
9. **C** – Input, modification, computation, output.
10. **D** – Network and port scanners.
11. **A** – AUP.
12. **D** – Guidelines are suggestions.

---

## Module 11: Understanding Defense

**Q1.** In a defense-in-depth approach, which three options must be identified to effectively defend a network? (Choose three.)
- A. Vulnerabilities in the system
- B. Total number of devices on the network
- C. Threats to assets
- D. Location of attackers
- E. Assets that need protection

**Q2.** Which device is usually the first line of defense in a layered defense-in-depth approach?
- A. Edge router
- B. Firewall
- C. Internal router
- D. Access layer switch

**Q3.** Which analogy describes defense-in-depth where a threat actor must peel away layers one at a time?
- A. Security chain
- B. Security onion
- C. Security castle
- D. Security artichoke

**Q4.** Why does the "security artichoke" model fit modern borderless networks better than the onion?
- A. It removes the requirement for any authentication on internal hosts
- B. Attackers can skip layers by targeting exposed devices such as phones
- C. It eliminates the need for patching because layers are hidden
- D. It relies on fewer firewalls and therefore costs much less to operate

**Q5.** Which defense-in-depth principle means that if all defense layers are the same, one successful technique could defeat them all?
- A. Layering
- B. Limiting
- C. Diversity
- D. Obscurity

**Q6.** Which principle states that complexity does not necessarily guarantee security?
- A. Simplicity
- B. Layering
- C. Limiting
- D. Diversity

**Q7.** In asset classification, what is the first step?
- A. Identify the asset category
- B. Determine the classification criteria
- C. Establish asset accountability by naming owners
- D. Implement a classification schema

**Q8.** Which stage of the asset management life cycle is the longest?
- A. Disposal
- B. Procurement
- C. Deployment
- D. Utilization

**Q9.** Which activity belongs to the Maintenance stage of the asset life cycle?
- A. Rolling out software patches
- B. Adding barcodes to new equipment
- C. Buying laptops based on gathered needs
- D. Taking broken equipment out of commission

**Q10.** What does configuration management control?
- A. Identifying, controlling and auditing changes to a system's baseline
- B. Employee work schedules and shift assignments across the SOC
- C. Only the purchase of new hardware for the data center and branch sites
- D. Firewall log retention settings and nothing else on the network

**Q11.** Which log records events such as failed OS logins?
- A. Spam log
- B. Application security log
- C. Operating system log
- D. Packet capture

### Answer key — Module 11
1. **A, C, E** – Assets, threats, vulnerabilities.
2. **A** – Edge router.
3. **B** – Onion.
4. **B** – Artichoke: attackers pick off leaves (e.g., mobile devices).
5. **C** – Diversity.
6. **A** – Simplicity.
7. **A** – Determine asset identification category.
8. **D** – Utilization.
9. **A** – Patching = maintenance.
10. **A** – Baseline control.
11. **C** – OS log.

---

## Module 12: System and Network Defense

**Q1.** Criminals plan to enter the server room while the cameras are down. Which three physical measures would help prevent this? (Choose three.)
- A. RFID tags on the main entrance
- B. A perimeter fence around the offices
- C. Security guards
- D. Swipe-card access to the server room
- E. A fingerprint reader on the server room door

**Q2.** In biometrics, a false acceptance (an unauthorized person is let in) is which error type?
- A. Type III
- B. Crossover error
- C. Type I
- D. Type II

**Q3.** Which stage of secure application development should closely match the production environment?
- A. Staging
- B. Provisioning
- C. Debugging
- D. Developing

**Q4.** What is a stored procedure?
- A. A version control commit that records a change to the schema
- B. A scheduled backup job that runs on the database server
- C. Precompiled SQL statements stored in a database to run a task
- D. A tool that obfuscates source code to stop reverse engineering

**Q5.** Which technique helps prevent software from being reverse engineered?
- A. Provisioning of accounts
- B. Normalization of tables
- C. Obfuscation and camouflage
- D. Code reuse from libraries

**Q6.** Which data integrity control adds an extra calculated digit for error detection?
- A. Version control
- B. Backup
- C. Check digit
- D. Validation rule

**Q7.** Which are common hash functions? (Choose two.)
- A. AES
- B. SHA-256
- C. MD5
- D. RSA

**Q8.** Why is SSH preferred over Telnet?
- A. SSH uses UDP, which is more reliable than TCP for remote logins
- B. SSH uses TCP port 23, which is the same as Telnet does
- C. SSH is only preferred because it is slightly faster than Telnet
- D. SSH encrypts the session, including login credentials

**Q9.** Which protocol replaced SSL as an updated, more secure way to encrypt web traffic?
- A. HTTP
- B. SNMP
- C. FTP
- D. TLS

**Q10.** Which technology groups devices on a LAN and limits broadcast traffic by segmenting a network based on function, team or application?
- A. VLAN
- B. NAT
- C. DMZ
- D. VPN

**Q11.** In a zero trust model, what is east-west traffic?
- A. Traffic between servers inside the data center
- B. Traffic that enters or leaves the organization network
- C. Wireless guest traffic that is routed through the DMZ
- D. Internet browsing traffic generated by employees

**Q12.** Which EAP method requires a client certificate?
- A. EAP-TTLS
- B. EAP-TLS
- C. PEAP
- D. EAP-FAST

**Q13.** Which technique separates personal and work content on a mobile device?
- A. Rooting the device to gain administrator access
- B. Storage segmentation and containers
- C. Sideloading apps from third-party stores
- D. Jailbreaking the device operating system

**Q14.** What are the three principles of high availability systems?
- A. Encrypt all stored data, sign every message and hash each file in transit
- B. Remove single points of failure, provide reliable crossover, detect failures
- C. Identify assets, protect them, detect incidents, respond and then recover
- D. Authenticate each user, authorize their actions and account for every session

**Q15.** Which term describes a momentary low voltage?
- A. Spike
- B. Blackout
- C. Sag (dip)
- D. Fault

**Q16.** Which replication type synchronizes both locations in real time?
- A. Asynchronous replication
- B. Incremental replication
- C. Point-in-time replication
- D. Synchronous replication

**Q17.** Which protocol prevents Layer 2 loops while keeping redundant links?
- A. RIP hop-count routing
- B. HSRP gateway redundancy
- C. Spanning Tree Protocol
- D. NTP time synchronization

**Q18.** Which IoT scanner helps determine whether a home automation device is exposed to attack?
- A. Shodan
- B. Wireshark
- C. Cuckoo
- D. Nmap

### Answer key — Module 12
1. **C, D, E** – Fingerprint, swipe card, guards.
2. **D** – False acceptance = Type II.
3. **A** – Staging mirrors production.
4. **C** – Precompiled SQL statements.
5. **C** – Obfuscation/camouflage.
6. **C** – Check digit.
7. **B, C** – MD5, SHA-256.
8. **D** – SSH is encrypted.
9. **D** – TLS.
10. **A** – VLAN.
11. **A** – East-west = within data center.
12. **B** – EAP-TLS.
13. **B** – Segmentation/containerization.
14. **B** – The three design principles.
15. **C** – Sag/dip.
16. **D** – Synchronous.
17. **C** – STP.
18. **A** – Shodan.

---

## Module 13: Access Control

**Q1.** Which access control type includes policies and procedures defined by an organization to control unauthorized access?
- A. Logical
- B. Technical
- C. Physical
- D. Administrative

**Q2.** An accountant left a security key fob on the train. Which authentication combination best prevents a breach if it happens again?
- A. Smart card, PIN and key fob
- B. Fingerprint, PIN and key fob
- C. Password and PIN
- D. Key fob and smart card

**Q3.** Which three factors do multi-factor authentication categories cover?
- A. What you see, what you hear, what you type
- B. What you know, what you have, who you are
- C. Username, domain, group
- D. Role, rule, time

**Q4.** Which access control model is the least restrictive and lets owners decide who can access their data?
- A. DAC
- B. RBAC
- C. MAC
- D. ABAC

**Q5.** Which model is typically used in military settings and applies the strictest access control with security labels?
- A. Time-based
- B. Mandatory
- C. Role-based
- D. Discretionary

**Q6.** Which model bases access decisions on the job function of the user?
- A. DAC
- B. MAC
- C. RBAC (role-based)
- D. TAC

**Q7.** Which model uses attributes of the subject, object and environment?
- A. Rule-based
- B. DAC
- C. ABAC
- D. MAC

**Q8.** What is privilege escalation?
- A. Moving a user to another VLAN after a failed login
- B. Giving users only the minimum privilege they need
- C. Gaining higher access rights than were intended
- D. Removing an account's password to speed up logon

**Q9.** Which NTFS permission lets users change and delete existing files but not create new ones?
- A. Write
- B. Full control
- C. Modify
- D. Read and execute

**Q10.** What does an account lockout policy do?
- A. Deletes accounts that have been inactive for 30 days
- B. Locks an account after too many failed logins
- C. Forces every user to change their password each day
- D. Permanently disables the guest account on all hosts

**Q11.** Which technology allows a user to use one set of credentials across multiple applications?
- A. OAuth only for web
- B. Kerberos tickets only
- C. PAP
- D. Single sign-on (SSO)

**Q12.** Which authentication protocol sends a username and password in plaintext?
- A. Kerberos
- B. PAP
- C. CHAP
- D. EAP

**Q13.** Which protocol uses tickets and strong encryption so a client and a server authenticate each other?
- A. RADIUS
- B. Kerberos
- C. CHAP
- D. TACACS+

**Q14.** Which AAA implementation is more scalable and the preferred method?
- A. Manual access lists
- B. Server-based AAA
- C. Local AAA
- D. Self-contained AAA

**Q15.** Which AAA accounting type captures information about user shell sessions, including username, date, and start and stop times?
- A. EXEC accounting
- B. Command accounting
- C. Network accounting
- D. Connection accounting

### Answer key — Module 13
1. **D** – Administrative controls.
2. **B** – Fingerprint + PIN + fob = 3 different factors.
3. **B** – Know / have / are.
4. **A** – DAC.
5. **B** – MAC.
6. **C** – RBAC.
7. **C** – ABAC.
8. **C** – Privilege escalation.
9. **C** – Modify.
10. **B** – Lockout after failed attempts.
11. **D** – SSO.
12. **B** – PAP.
13. **B** – Kerberos.
14. **B** – Server-based.
15. **A** – EXEC accounting.

---

## Module 14: Access Control Lists

**Q1.** What is an ACL?
- A. A table of MAC addresses learned on each port of a Layer 2 switch
- B. A database stored on the switch that maps every port to a VLAN broadcast domain
- C. A series of IOS commands made of permit/deny entries that filter packets
- D. A list of routing protocols that a router is allowed to run on its interfaces

**Q2.** What happens to a packet that does not match any ACE in an ACL?
- A. It is forwarded to the next hop
- B. It is logged and then forwarded
- C. It is dropped by the implicit deny
- D. It is sent to the default gateway

**Q3.** Which wildcard mask permits only host 10.10.10.1?
- A. 0.0.255.255
- B. 0.0.0.0
- C. 0.0.0.255
- D. 255.255.255.255

**Q4.** Which wildcard mask matches the 192.168.1.0/24 subnet?
- A. 0.0.255.255
- B. 0.0.0.255
- C. 255.255.255.0
- D. 0.0.0.0

**Q5.** Which statement about ACL application is correct?
- A. ACLs apply globally.
- B. Several ACLs may be applied per interface in the same direction and protocol.
- C. One ACL is allowed per interface, per protocol, per direction.
- D. ACLs only filter outbound traffic.

**Q6.** Where should a standard ACL generally be placed, and where an extended ACL?
- A. Standard near the source; extended near the destination
- B. Both near the source
- C. Standard near the destination; extended near the source
- D. Both near the destination

**Q7.** Which ACL type is preferred in modern IOS configurations?
- A. Named ACLs
- B. Time-based ACLs only
- C. Numbered ACLs
- D. Reflexive ACLs only

**Q8.** Which keyword can be used to permit only return traffic from established TCP sessions?
- A. log
- B. established
- C. remark
- D. reflect

**Q9.** Which command applies an ACL to restrict Telnet/SSH access on VTY lines?
- A. permit vty
- B. access-class
- C. ip access-group
- D. ip access-list

**Q10.** Which ICMP messages should typically be allowed through a firewall for troubleshooting from inside users? (Choose two.)
- A. Mask reply
- B. Echo (to send ping)
- C. Redirect
- D. Echo reply (to receive replies)

**Q11.** In IPv6, which feature of threat actors makes stealth attacks possible by trust exploitation?
- A. NAT overload on dual-stacked edge routers and firewalls
- B. Wildcard masks applied incorrectly on IPv6 interfaces
- C. Dual-stacked hosts, rogue NDP messages and tunneling
- D. TTL manipulation of router advertisements and hop counts

### Answer key — Module 14
1. **C** – ACL definition.
2. **C** – Implicit deny.
3. **B** – 0.0.0.0 = exact host match.
4. **B** – 0.0.0.255.
5. **C** – One ACL per interface/protocol/direction.
6. **C** – Standard near destination; extended near source.
7. **A** – Named ACLs.
8. **B** – established.
9. **B** – access-class applies ACL to VTY lines.
10. **B, D** – Echo and echo reply.
11. **C** – Dual-stack hosts, rogue NDP, tunneling.

---

## Module 15: Firewall Technologies

**Q1.** Which property is shared by all firewalls?
- A. They completely block insider attacks that start from inside the network
- B. They encrypt every packet that passes between internal hosts and servers
- C. They are the single transit point between internal and external networks
- D. They replace backup and disaster recovery solutions in the organization

**Q2.** Which is a firewall limitation?
- A. They cannot filter traffic by port number or protocol type
- B. They cannot enforce any policy on traffic passing through them
- C. Misconfiguration is possible and users may try to bypass them
- D. They cannot log traffic that passes through the device

**Q3.** Which firewall type is combination of various firewall types?
- A. Transparent
- B. Host-based
- C. Packet filtering
- D. Hybrid

**Q4.** Which feature do next-generation firewalls (NGFW) add beyond stateful firewalls?
- A. Only NAT support on the outside interface and static routing
- B. Application awareness, integrated IPS and malware protection
- C. Only VLAN support and trunking on the inside interface
- D. Static routing and dynamic routing protocol support

**Q5.** In a DMZ design, how many interfaces does the firewall typically have?
- A. One for the private, one for the public and one for the DMZ
- B. Four outside interfaces connected to different ISPs
- C. Only a single interface shared by the inside, outside and DMZ
- D. Two inside interfaces and no outside interface at all

**Q6.** What is the default policy of a zone-based policy firewall between zones with no policy configured?
- A. Permit all
- B. Permit established only
- C. Deny all
- D. Log only

**Q7.** Which statement about layered defense and firewalls is correct?
- A. A firewall alone ensures that the internal network is completely safe
- B. Firewalls eliminate the need for backups and disaster recovery
- C. Physical access to the firewall does not matter if rules are strict
- D. Firewalls do not replace backups, and physical access must be controlled

**Q8.** Which firewall type provides more log information than a packet filtering firewall?
- A. Router ACL
- B. Hub
- C. Stateful firewall
- D. Stateless filter

### Answer key — Module 15
1. **C** – Only transit point.
2. **C** – Misconfiguration / users circumventing.
3. **D** – Hybrid.
4. **B** – App awareness, IPS, AMP.
5. **A** – Private, public, DMZ interfaces.
6. **C** – Default deny.
7. **D** – Firewalls do not replace backup/DR; control physical access.
8. **C** – Stateful.

---

## Module 16: Zone-Based Policy Firewalls

**Q1.** Which statement describes a feature of a zone-based policy firewall?
- A. All traffic through a given interface is subject to the same inspection.
- B. It does not depend on ACLs.
- C. The router security posture is to allow traffic unless explicitly blocked.
- D. It uses a flat, non-hierarchical structure that is easier to configure.

**Q2.** If neither interface is a member of a zone, what does a ZPF router do with the traffic?
- A. Logs and drops it
- B. Inspects it
- C. Drops it
- D. Passes it

**Q3.** If only one of the two interfaces is a zone member, what is the result?
- A. It is passed because one interface has no zone
- B. It is dropped regardless of any zone-pair
- C. It is forwarded to the self zone for processing
- D. It is inspected using the default policy-map

**Q4.** What is the self zone?
- A. Any zone that contains only a single trusted host or server
- B. The management VLAN used by administrators to reach the switches
- C. The router itself, including all of its interface IP addresses
- D. The DMZ zone that holds the public-facing web and mail servers

**Q5.** In ZPF configuration, which component defines what action to take for traffic belonging to a class?
- A. Policy-map
- B. Zone-pair
- C. Class-map
- D. Service-policy

**Q6.** What is the default action of a policy-map for traffic that matches no explicit action?
- A. Drop
- B. Pass
- C. Inspect
- D. Log

**Q7.** Which ZPF action allows the router to forward traffic from one zone to another but does not track connection state?
- A. Pass
- B. Police
- C. Inspect
- D. Drop

### Answer key — Module 16
1. **B** – ZPF is not ACL-dependent.
2. **D** – No zone membership → pass.
3. **B** – One member only → drop.
4. **C** – Router itself and all its interface IPs.
5. **A** – Policy-map.
6. **A** – Default action is drop.
7. **A** – Pass is one-direction, no state.

---

## Module 17: Cloud Security

**Q1.** Which method of virtualization requires an application on the host OS to create multiple VMs?
- A. Hosted virtualization (Type II)
- B. Hardware-assisted virtualization
- C. Server consolidation virtualization
- D. Software-defined virtualization

**Q2.** What is a container, compared with a virtual machine?
- A. Only the application and its dependencies on a shared kernel
- B. A type of hypervisor that runs directly on the hardware layer
- C. A physical hardware appliance that runs only security software
- D. A complete operating system image with its own separate kernel

**Q3.** What does XaaS stand for and include?
- A. Anything as a Service (SaaS, PaaS, IaaS)
- B. Extra as a Service, covering only managed firewalls
- C. Xen as a Service, covering only hypervisor hosting
- D. XML as a Service, covering only web APIs and schemas

**Q4.** Which cloud risk occurs when a cloud resource is set up incorrectly, leaving it open to attack?
- A. Data breach by outsiders
- B. Limited cloud visibility
- C. Cloud misconfiguration
- D. Insider threat activity

**Q5.** Which cloud threat occurs when an employee or contractor compromises the cloud service, maliciously or unintentionally?
- A. DDoS
- B. Insecure API
- C. Account hijacking
- D. Insider threat

**Q6.** Who is responsible for security in a private cloud?
- A. A third-party auditor
- B. The cloud provider only
- C. The government
- D. The organization

**Q7.** Which cloud security measure uses virtual networks to create multiple smaller isolated networks for granular control?
- A. Microsegmentation
- B. Tokenization
- C. Ballooning
- D. Flow logging

**Q8.** What are flow logs used for in the cloud?
- A. Encrypting stored data at rest with customer keys
- B. Managing the digital certificates for load balancers
- C. Backing up virtual machines to another region
- D. Monitoring traffic that crosses network interfaces

**Q9.** Which statement describes symmetric encryption?
- A. It uses a public key and a private key pair
- B. It uses one shared key to encrypt and decrypt
- C. It cannot be used to encrypt large amounts of data
- D. It is only used to create digital signatures

**Q10.** Which two steps protect a cloud VM? (Choose two.)
- A. Place all instances in one public subnet
- B. Keep default user accounts unchanged
- C. Enable only needed ports and services
- D. Install a host-based firewall and IDS/IPS

### Answer key — Module 17
1. **A** – Hosted virtualization (Type II).
2. **A** – App + dependencies only.
3. **A** – Anything as a Service.
4. **C** – Misconfiguration.
5. **D** – Insider threat.
6. **D** – The organization.
7. **A** – Microsegmentation.
8. **D** – Monitor interface traffic.
9. **B** – Same shared key.
10. **C, D** – Minimize exposure; firewall/IDS.

---

## Module 18: Cryptography

**Q1.** True or False? In asymmetric encryption, encryption and decryption use the same key.
- A. True
- B. False

**Q2.** Which type of cipher transforms a fixed-length block of plaintext (64 or 128 bits) into ciphertext?
- A. One-time pad
- B. Caesar cipher
- C. Stream cipher
- D. Block cipher

**Q3.** Alice wants to send Bob a confidential message using asymmetric encryption. Which key does she use to encrypt it?
- A. Alice's public key
- B. Bob's public key
- C. Bob's private key
- D. Alice's private key

**Q4.** Which key must be used to decrypt data that was encrypted with a private key (for authentication)?
- A. A pre-shared secret key
- B. A temporary session key
- C. The matching public key
- D. The same private key

**Q5.** Which algorithm lets two computers generate an identical shared secret without having communicated before?
- A. HMAC
- B. MD5
- C. AES
- D. Diffie-Hellman

**Q6.** Which technique hides data in the least significant bits of an image's pixels?
- A. Tokenization
- B. Obfuscation
- C. Data masking
- D. Steganography

**Q7.** What does a hash function produce?
- A. A fixed-length digest of any input
- B. A reversible block of ciphertext
- C. A signed digital certificate
- D. A public and private key pair

**Q8.** Which statement about hashing is true?
- A. It detects accidental changes but not deliberate ones
- B. It encrypts the data so that only the receiver can read it
- C. It is reversible, so the original data can be recovered from it
- D. It authenticates the sender without needing any shared secret

**Q9.** How does HMAC improve on a simple hash?
- A. It compresses data so that the digest is much smaller than before
- B. It removes hash collisions completely for all input messages
- C. It adds a secret key so only key holders can create the digest
- D. It makes the hash reversible so data can be recovered later

**Q10.** What is the purpose of salt when storing passwords?
- A. It encrypts the stored hashes so that only the server can read them
- B. It shortens the stored hashes so that they use less database space
- C. It speeds up logins by letting the server skip the hash comparison
- D. It makes identical passwords hash differently and defeats lookup tables

**Q11.** Which attack uses precomputed hash tables that trade cracking speed for smaller storage?
- A. Reverse lookup table
- B. Brute force
- C. Dictionary
- D. Rainbow table

**Q12.** Which three services do digital signatures provide? (Choose three.)
- A. Availability
- B. Confidentiality
- C. Authenticity
- D. Non-repudiation
- E. Integrity

**Q13.** Which algorithm is commonly used for generating and verifying digital signatures with an asymmetric key pair?
- A. AES
- B. SHA-256
- C. RSA
- D. RC4

**Q14.** What is a Certificate Authority (CA)?
- A. A VPN gateway that authenticates remote clients with passwords only
- B. A hashing algorithm that produces a fixed-length message digest value
- C. A trusted third party that issues certificates after verifying identity
- D. A hardware firewall that terminates encrypted tunnels at the edge

**Q15.** Which PKI topology has a single root CA issuing all certificates?
- A. Hierarchical
- B. Bridge
- C. Cross-certified
- D. Single-root

**Q16.** What does a Certificate Revocation List (CRL) contain?
- A. A list of trusted root certificate authorities
- B. Passwords stored for certificate holders
- C. Public keys of every user in the organization
- D. Serial numbers of revoked certificates

**Q17.** Why is the growth of SSL/TLS traffic a security risk to enterprises?
- A. It slows down every network because of constant encryption overhead on routers
- B. It is sent unencrypted, so attackers can easily read all of the data
- C. Encrypted traffic cannot be monitored normally, so malware can hide in it
- D. It needs no digital certificates, so server identities are never verified

### Answer key — Module 18
1. **B** – Different keys.
2. **D** – Block cipher.
3. **B** – Bob's public key.
4. **C** – The corresponding public key.
5. **D** – Diffie-Hellman.
6. **D** – Steganography.
7. **A** – Fixed-length digest.
8. **A** – Hashing alone doesn't stop deliberate tampering.
9. **C** – Secret key added.
10. **D** – Salt defeats lookup/rainbow tables.
11. **D** – Rainbow tables.
12. **C, D, E** – Authenticity, integrity, non-repudiation.
13. **C** – RSA (also DSA/ECDSA).
14. **C** – Trusted third party.
15. **D** – Single-root.
16. **D** – Revoked serial numbers.
17. **C** – Encrypted traffic hides threats.

---

## Module 19: Technologies and Protocols

**Q1.** Which of the following can carry malware payloads into the network?
- A. IMAP
- B. Syslog
- C. DNS
- D. HTTPS

**Q2.** Why are syslog servers a target for threat actors?
- A. They hand out IP addresses to all clients on the network
- B. They store logs that are important for security monitoring
- C. They encrypt all traffic that passes between hosts and servers
- D. They are the main firewalls that filter traffic at the edge

**Q3.** What is DNS exfiltration?
- A. Blocking DNS responses so clients can no longer resolve names
- B. Updating a DNS zone file on the authoritative name server
- C. Using DNS queries and responses to move data out of the network
- D. Load balancing client requests across several DNS servers

**Q4.** What is an iFrame injection exploit?
- A. A DNS technique that redirects clients to a malicious name server
- B. A DoS technique that floods web servers with many HTTP requests
- C. A hidden inline frame that loads malicious content from another site
- D. A Layer 2 attack that poisons the CAM table of the access switch

**Q5.** What does HTTPS add to HTTP?
- A. Faster page loading speed
- B. A layer of encryption (SSL/TLS)
- C. IP addressing for web servers
- D. Compression of page content

**Q6.** Which protocols are used to download email from a mail server to a host? (Choose two.)
- A. POP3
- B. SMTP
- C. IMAP
- D. SNMP

**Q7.** Which technology is a network of P2P hosts acting as routers to anonymize traffic?
- A. Load balancer
- B. VPN concentrator
- C. Tor
- D. NAT

**Q8.** Why can over-reliance on ACLs give a false sense of security?
- A. They filter only header fields and can be misconfigured or bypassed
- B. They are no longer supported on routers running modern IOS images
- C. They encrypt all traffic passing through the interface they guard
- D. They are always stateful, so every attack is stopped automatically

### Answer key — Module 19
1. **A** – IMAP (also SMTP/POP3).
2. **B** – Logs are critical.
3. **C** – Data leaves inside DNS traffic.
4. **C** – Hidden iFrame.
5. **B** – Encryption.
6. **A, C** – IMAP, POP3.
7. **C** – Tor.
8. **A** – ACL limits.

---

## Module 20: Network Security Data

**Q1.** Which type of network monitoring data includes detailed protocol and payload information for all traffic on a network segment?
- A. Session data
- B. Statistical data
- C. Full-packet capture
- D. Alert data

**Q2.** What is session data?
- A. IDS-generated messages about rule matches on the segment
- B. The payload content of every single packet in the capture
- C. A record of a conversation between two network endpoints
- D. Summary statistics about CPU usage on the monitoring server

**Q3.** What is alert data?
- A. Messages from an IPS or IDS when traffic matches a rule or signature
- B. DNS zone data synchronized between authoritative name servers
- C. Records of all events that are stored on the central syslog servers
- D. Complete packet captures of every conversation on the network segment

**Q4.** Which tool, formerly known as Bro, is a network security monitoring tool that generates session data (conn logs)?
- A. Snort
- B. Kibana
- C. Zeek
- D. Sguil

**Q5.** Which command-line packet analyzer is very popular on Linux and UNIX?
- A. nslookup
- B. netstat
- C. tcpdump
- D. ifconfig

**Q6.** What does NetFlow group into a "flow"?
- A. Packets with the same IPs, ports, protocol, interface and class of service
- B. All packets that are sent to one MAC address within five minutes
- C. All packets that are captured during one hour of monitoring on a link
- D. All encrypted packets that pass through the VPN concentrator

**Q7.** What does SIEM combine?
- A. Event management (SEM) and information management (SIM)
- B. SNMP trap handling and syslog message collection services
- C. Intrusion detection (IDS) and intrusion prevention (IPS)
- D. NetFlow records and NBAR application classification

**Q8.** In a syslog packet, where does the Priority value appear?
- A. Inside the hostname field
- B. At the very end of the message
- C. First, between angle brackets
- D. Inside the timestamp field

**Q9.** Which Cisco technology uses NBAR2 to discover and classify applications?
- A. Cisco Application Visibility and Control
- B. Cisco Umbrella DNS-layer security cloud
- C. Cisco Advanced Malware Protection suite
- D. Cisco Identity Services Engine platform

**Q10.** Why are proxy server logs valuable for monitoring?
- A. They list every open port found on each of the proxied web servers
- B. They help show whether web responses were real replies to valid requests
- C. They contain the private encryption keys used by every browsing user
- D. They list only the DHCP leases that the server handed out to clients

### Answer key — Module 20
1. **C** – Full-packet capture.
2. **C** – Session = conversation record.
3. **A** – IDS/IPS alerts.
4. **C** – Zeek.
5. **C** – tcpdump.
6. **A** – Flow definition.
7. **A** – SEM + SIM.
8. **C** – Priority first in <>.
9. **A** – AVC with NBAR2.
10. **B** – Verify web responses.

---

## Module 21: Evaluating Alerts

**Q1.** Which type of alert indicates that no incident has occurred and none was reported?
- A. True negative
- B. False negative
- C. False positive
- D. True positive

**Q2.** An IDS raises an alert for traffic that is actually legitimate. What is this?
- A. True positive
- B. False negative
- C. True negative
- D. False positive

**Q3.** An attack occurs but no alert is generated. What is this?
- A. True positive
- B. True negative
- C. False positive
- D. False negative

**Q4.** Which Security Onion tool is a network intrusion detection system based on rules?
- A. Wazuh
- B. Snort
- C. Zeek
- D. Kibana

**Q5.** Which Security Onion component is a host-based IDS that is replacing OSSEC?
- A. Sguil
- B. Suricata
- C. CapME
- D. Wazuh

**Q6.** Which tool provides a high-level console that integrates alerts from multiple sources into a timestamped queue?
- A. Elasticsearch
- B. Sguil
- C. Zeek
- D. Wireshark

**Q7.** In a Snort rule, which part is contained in the rule header?
- A. The reference ID and classtype
- B. The message text and rule revision
- C. Metadata options and content strings
- D. Action, protocol, addresses and ports

**Q8.** Which two approaches are used to evaluate the risk that an exploit will succeed? (Choose two.)
- A. Random analysis
- B. Deterministic analysis
- C. Ambient analysis
- D. Probabilistic analysis

**Q9.** In Sguil, what does CNT represent?
- A. The case number assigned to the incident ticket by the analyst
- B. The total number of sensors that have reported the event so far
- C. The name of the cookie saved by the web console after login
- D. Times the event was seen for the same source and destination

**Q10.** What does Kibana provide?
- A. A rule writing editor used for Snort signatures
- B. An interactive dashboard for Elasticsearch data
- C. A host-based IDS rule manager for the endpoints
- D. A packet capture engine that runs on each sensor

### Answer key — Module 21
1. **A** – True negative.
2. **D** – False positive.
3. **D** – False negative.
4. **B** – Snort.
5. **D** – Wazuh.
6. **B** – Sguil.
7. **D** – Action, protocol, address and port info.
8. **B, D** – Deterministic and probabilistic.
9. **D** – Number of identical events.
10. **B** – Dashboard for Elasticsearch.

---

## Module 22: Governance and Compliance

**Q1.** Which role ensures compliance with policies, assigns proper classification to information assets, and determines access criteria?
- A. Data processor
- B. Data steward
- C. Data owner
- D. Data custodian

**Q2.** Which role implements classification and security controls for data in accordance with rules set out by the data owner?
- A. Data owner
- B. Data controller
- C. Data protection officer
- D. Data custodian

**Q3.** Which role determines the purposes and means of processing personal data?
- A. Data processor
- B. Data custodian
- C. Data steward
- D. Data controller

**Q4.** Which role processes personal data on behalf of the data controller?
- A. Data protection officer
- B. Data processor
- C. Data steward
- D. Data owner

**Q5.** Which policy is the blueprint for an organization's cybersecurity program?
- A. System-specific policy
- B. Issue-specific policy
- C. Acceptable use policy
- D. Master security policy

**Q6.** Which policy type defines minimum password requirements such as character types and change frequency?
- A. Incident handling policy
- B. Remote access policy
- C. Password policy
- D. Data policy

**Q7.** Which type of crime is it when a computer is used to commit a crime, such as theft or fraud?
- A. Computer-assisted
- B. Computer-incidental
- C. Computer-targeted
- D. Computer-passive

**Q8.** Which U.S. law mainly affects the financial industry?
- A. HIPAA
- B. VPPA
- C. FERPA
- D. GLBA

**Q9.** Which law governs access to education records?
- A. FERPA
- B. HIPAA
- C. GLBA
- D. COPPA only

**Q10.** Which standard is a set of contractual rules protecting cardholder data during transactions?
- A. PCI DSS
- B. ISO 27001
- C. NIST 800-53
- D. SOX

**Q11.** What is a privacy impact assessment (PIA)?
- A. A penetration test run against the organization's public web servers
- B. A process to ensure PII is handled properly across the organization
- C. A password audit across all privileged accounts in the organization
- D. A firewall rule review across all internal network segments

**Q12.** What does ISO/IEC 27000 provide?
- A. A symmetric encryption algorithm used to protect data at rest
- B. A routing protocol standard used inside large enterprise networks only
- C. A wireless LAN standard for 2.4 GHz and 5 GHz radio bands only
- D. A series of information security standards that fits any organization

**Q13.** What is the first step in the risk management process among the 12 ISO domains?
- A. Asset management
- B. Security policy
- C. Risk assessment
- D. Compliance

**Q14.** Which document lets an organization tailor ISO control objectives and controls to its priorities?
- A. Statement of applicability
- B. Service level agreement (SLA)
- C. Acceptable use policy document
- D. Business impact analysis report

**Q15.** What is the function of the Cloud Security Alliance (CSA)?
- A. It provides security guidance to organizations that use cloud computing
- B. It produces statements of applicability that list control objectives and audits
- C. It guarantees that every member organization is fully ISO 27000 compliant
- D. It audits whether the CIA triad objectives are met by cloud providers

**Q16.** Which NICE framework category identifies, analyzes and mitigates threats to internal systems and networks?
- A. Analyze
- B. Protect and defend
- C. Securely provision
- D. Investigate

### Answer key — Module 22
1. **C** – Data owner.
2. **D** – Data custodian.
3. **D** – Data controller.
4. **B** – Data processor.
5. **D** – Master policy.
6. **C** – Password policy.
7. **A** – Computer-assisted.
8. **D** – GLBA.
9. **A** – FERPA.
10. **A** – PCI DSS.
11. **B** – PIA.
12. **D** – ISO 27000 series.
13. **C** – Risk assessment.
14. **A** – SOA.
15. **A** – CSA guidance for cloud.
16. **B** – Protect and defend.

---

## Module 23: Network Security Testing

**Q1.** Which tool provides information about vulnerabilities and aids in penetration testing and IDS signature development?
- A. Tripwire
- B. SuperScan
- C. SIEM
- D. Metasploit

**Q2.** Which scan type tries to exploit vulnerabilities and may crash the target?
- A. Non-intrusive scan
- B. Intrusive scan
- C. Passive scan
- D. Credentialed scan

**Q3.** What is the advantage of a credentialed scan?
- A. It runs completely offline without any access to the target network
- B. It crashes target systems less often than an anonymous scan does
- C. It uses accounts to gain authorized access and harvest more detail
- D. It is always non-intrusive and never causes harm to the target

**Q4.** Which tool is a password auditing and recovery application?
- A. L0phtCrack
- B. Nmap
- C. Nessus
- D. GFI LANguard

**Q5.** Which tool discovers hosts and services, can do OS fingerprinting, and creates a map of the network?
- A. Tripwire
- B. Wireshark
- C. Nmap
- D. Nessus

**Q6.** Which SIEM function examines logs and events from different systems to speed detection?
- A. Retention
- B. Normalization
- C. Aggregation
- D. Correlation

**Q7.** What does SOAR do?
- A. Replaces SIEM completely in every security operations center
- B. Blocks all unused ports on every access switch in the whole network
- C. Encrypts the data stored on remote file servers automatically
- D. Gathers threat data and automates responses to routine events

**Q8.** What are the four phases of penetration testing in order?
- A. Reporting, planning, attack, discovery
- B. Attack, discovery, planning, reporting
- C. Planning, discovery, attack, reporting
- D. Discovery, planning, reporting, attack

**Q9.** In a red/blue/white team exercise, what does the white team do?
- A. Writes exploits for the vulnerabilities it finds
- B. Sets goals and rules and oversees the exercise
- C. Defends the system and tries to stop the attackers
- D. Attacks the system while trying to stay unnoticed

**Q10.** What does the red team do?
- A. Defends the network and tries to block every attacker
- B. Acts as the adversary and attacks without being noticed
- C. Manages the security operations center analysts and shifts
- D. Audits compliance against the organization's written policies

### Answer key — Module 23
1. **D** – Metasploit.
2. **B** – Intrusive scan.
3. **C** – Credentials give deeper data.
4. **A** – L0phtCrack.
5. **C** – Nmap.
6. **D** – Correlation.
7. **D** – SOAR automation.
8. **C** – Planning, discovery, attack, reporting.
9. **B** – Neutral overseer.
10. **B** – Red team = attackers.

---

## Module 24: Threat Intelligence

**Q1.** What is the free service offered by the U.S. Department of Homeland Security (CISA) for real-time sharing of threat indicators?
- A. FireEye Helix
- B. AIS
- C. Talos
- D. CVE

**Q2.** Which organization maintains the Common Vulnerabilities and Exposures (CVE) catalog?
- A. CISA
- B. MITRE Corporation
- C. FireEye
- D. Cisco Talos

**Q3.** Which standard is a set of specifications for exchanging cyber threat information between organizations?
- A. MISP
- B. STIX
- C. CybOX
- D. TAXII

**Q4.** Which standard is an application layer protocol that transports cyber threat intelligence over HTTPS?
- A. CVE
- B. AIS
- C. STIX
- D. TAXII

**Q5.** What is MISP?
- A. An open-source platform for sharing IOCs
- B. A malware family used by state-sponsored actors
- C. A type of IDS rule used for payload matching
- D. A firewall brand sold for small branch offices

**Q6.** What is the MITRE ATT&CK framework used for?
- A. Describing attacker tactics, techniques and procedures
- B. Scoring the severity of vulnerabilities on a numeric scale
- C. Encrypting traffic between sensors and the analyst console
- D. Managing the deployment of patches to remote endpoints

**Q7.** What does a threat intelligence platform do?
- A. Stores the passwords of all of the network administrators
- B. Replaces the perimeter firewall that sits at the network edge
- C. Scans the open ports on every host inside the network
- D. Centralizes threat data from many sources and formats

### Answer key — Module 24
1. **B** – AIS.
2. **B** – MITRE (US-government sponsored).
3. **B** – STIX.
4. **D** – TAXII.
5. **A** – MISP.
6. **A** – TTP matrix.
7. **D** – Centralization.

---

## Module 25: Endpoint Vulnerability Assessment

**Q1.** What refers to the amount of data passing from a given source to a given destination in a given period of time?
- A. Session duration
- B. Total throughput
- C. Asset value
- D. Ports used

**Q2.** What is server profiling used for?
- A. To define the accepted operating state of servers
- B. To encrypt the disks of every server in the data center
- C. To create user accounts for new server administrators
- D. To install the latest patches on the servers automatically

**Q3.** What does CVSS convey?
- A. How many days ago the vulnerability was first published
- B. Attributes and severity of vulnerabilities
- C. The financial cost of deploying a patch to all hosts
- D. The real identity of the attacker behind the exploit

**Q4.** Which are CVSS base metric considerations? (Choose three.)
- A. Vendor name
- B. Privileges required
- C. Attack complexity
- D. Release date
- E. Attack vector

**Q5.** What is the first stage in the vulnerability management life cycle described in the course?
- A. Discover
- B. Report
- C. Verify
- D. Remediate

**Q6.** Which stage determines a baseline risk profile based on asset criticality, vulnerability, threats and classification?
- A. Prioritize assets
- B. Verify
- C. Assess
- D. Report

**Q7.** Which patching approach requires software running on each host?
- A. Agentless scanning
- B. Manual rollout
- C. Agent-based
- D. Passive network monitoring

**Q8.** Which patch management method identifies devices needing patches by monitoring traffic?
- A. Agentless network scanning
- B. Passive network monitoring
- C. Agent-based patch software
- D. Cloud-based host scanning

**Q9.** What is MDM used for?
- A. Managing and updating many mobile clients
- B. Routing traffic between the branch office networks
- C. Managing network printers and print queues
- D. Filtering inbound email for spam and malware threats

### Answer key — Module 25
1. **B** – Total throughput.
2. **A** – Accepted operating state.
3. **B** – Attributes and severity.
4. **B, C, E** – Attack vector, complexity, privileges required (also user interaction and scope).
5. **A** – Discover.
6. **C** – Assess.
7. **C** – Agent-based.
8. **B** – Passive monitoring.
9. **A** – MDM manages mobile devices.

---

## Module 26: Risk Management and Security Controls

**Q1.** Which statements highlight why risk management is important? (Choose two.)
- A. Risk can be internal, external or both, and its impact can ripple through the whole organization.
- B. It is the damage caused by an event.
- C. It reduces the threat of damage to an acceptable level and implements controls to maintain it.
- D. It leads to negligence.

**Q2.** What is negligence in the context of risk?
- A. No controls are taken to lower the risk
- B. Taking active steps to lower the risk of loss
- C. Accepting the risk with a documented plan
- D. Transferring the risk to an insurance provider

**Q3.** What is the exposure factor (EF)?
- A. The number of vulnerabilities found on the asset by scanners
- B. A subjective percent of an asset lost to a threat
- C. The yearly probability that a loss will occur to the asset
- D. The total cost needed to replace the asset after a loss

**Q4.** What is the annualized rate of occurrence (ARO)?
- A. The total value of the asset in US dollars per year
- B. The yearly cost of the control being implemented
- C. The percentage of the asset that is lost in one event
- D. Probability that a loss occurs during the year

**Q5.** A server worth $100,000 has an EF of 30% for flood damage. What is the single loss expectancy (SLE)?
- A. $70,000
- B. $300,000
- C. $3,000
- D. $30,000

**Q6.** If the SLE is $30,000 and the ARO is 0.5, what is the annualized loss expectancy (ALE)?
- A. $60,000
- B. $30,000
- C. $15,000
- D. $0.50

**Q7.** Which type of analysis uses opinions, scenarios and labels such as low, medium and high?
- A. Qualitative analysis
- B. Forensic analysis
- C. Quantitative analysis
- D. Statistical analysis

**Q8.** Which risk response is outsourcing a service or buying insurance?
- A. Avoid
- B. Transfer
- C. Accept
- D. Reduce

**Q9.** Which control type consists of procedures and policies?
- A. Administrative
- B. Physical
- C. Technical
- D. Compensative

**Q10.** A fence and locks are examples of which control category?
- A. Technical controls
- B. Physical controls
- C. Detective controls
- D. Administrative controls

**Q11.** Which control function stops unwanted activity before it happens?
- A. Corrective
- B. Recovery
- C. Preventive
- D. Detective

**Q12.** Which control function discourages an action?
- A. Corrective
- B. Deterrent
- C. Detective
- D. Compensative

**Q13.** Which control function restores resources to normal after a violation?
- A. Preventive
- B. Detective
- C. Recovery
- D. Deterrent

**Q14.** What is the inherent risk of a system?
- A. Risk that remains after every one of the controls has been applied
- B. Residual risk measured after the annual control audit is finished
- C. Risk that comes only from insiders and from trusted contractors
- D. Risk a system poses with no people, process or technology controls

### Answer key — Module 26
1. **A, C** – The other two options describe damage and negligence, not the purpose of risk management.
2. **A** – Negligence = no actions taken.
3. **B** – EF = percentage of asset lost.
4. **D** – ARO.
5. **D** – SLE = AV × EF = $100,000 × 0.30 = $30,000.
6. **C** – ALE = SLE × ARO = $30,000 × 0.5 = $15,000.
7. **A** – Qualitative.
8. **B** – Transfer.
9. **A** – Administrative.
10. **B** – Physical.
11. **C** – Preventive.
12. **B** – Deterrent.
13. **C** – Recovery.
14. **D** – Inherent risk.

---

## Module 27: Digital Forensics and Incident Analysis and Response

**Q1.** Which technique involves assessment and extraction of relevant information from collected data?
- A. Analysis
- B. Collection
- C. Examination
- D. Reporting

**Q2.** Which type of evidence is in its original state?
- A. Circumstantial evidence
- B. Corroborating evidence
- C. Indirect evidence
- D. Best evidence

**Q3.** Which evidence supports an assertion developed from best evidence?
- A. Circumstantial evidence
- B. Corroborating evidence
- C. Demonstrative evidence
- D. Best evidence

**Q4.** Which type of data should be collected first because it is lost when a device is powered off?
- A. Printed copies of log files
- B. Volatile memory (RAM) data
- C. Archival backup media
- D. Hard disk drive contents

**Q5.** Which RFC provides guidelines for collection of digital evidence?
- A. RFC 791
- B. RFC 1918
- C. RFC 2616
- D. RFC 3227

**Q6.** What is threat attribution?
- A. Assigning numeric risk scores to the vulnerabilities that were found
- B. Determining who is responsible for an intrusion or attack
- C. Patching every one of the vulnerabilities that the scanner found
- D. Classifying all of the data held on the compromised systems

**Q7.** What are the seven steps of the Cyber Kill Chain, in order?
- A. Weaponization, reconnaissance, delivery, exploitation, installation, actions, command and control
- B. Delivery, reconnaissance, weaponization, installation, exploitation, command and control, actions
- C. Reconnaissance, delivery, weaponization, exploitation, command and control, installation, actions
- D. Reconnaissance, weaponization, delivery, exploitation, installation, command and control, objectives

**Q8.** In the Cyber Kill Chain, in which step does the attacker establish a back door for continued access?
- A. Delivery
- B. Installation
- C. Exploitation
- D. Weaponization

**Q9.** In the Diamond Model, what are the four core features?
- A. Adversary, capability, infrastructure, victim
- B. Source, destination, protocol, payload, timestamp
- C. Attacker, exploit tool, open port, target host
- D. Phase, result, direction, methodology, timestamp

**Q10.** Which Diamond Model meta-feature indicates what the adversary gained from the event?
- A. Direction
- B. Result
- C. Phase
- D. Methodology

**Q11.** Which NIST document provides guidelines for incident handling?
- A. NIST SP 800-86
- B. NIST SP 800-61 r2
- C. NIST SP 800-53
- D. NIST SP 800-37

**Q12.** What are the phases of the NIST incident response life cycle?
- A. Identify; protect; detect; respond; recover; and finally learn from the incident
- B. Detect; delete; disclose; deny; and then restore the original data from backups
- C. Preparation; detection and analysis; containment and recovery; post-incident activity
- D. Plan; do; check; act; then repeat the cycle until all incidents are closed

**Q13.** In incident analysis, what is a precursor?
- A. A sign that an incident is currently occurring
- B. A completed attack
- C. A false positive
- D. A sign that an incident might occur in the future

**Q14.** What is an indicator?
- A. A sign that an incident has occurred or is occurring now
- B. A forecast that an incident might occur in the future
- C. The patch identifier published by the software vendor
- D. A numeric risk metric that is assigned to every asset by CVSS

**Q15.** Which attack vector category includes brute-force attacks on devices, networks or services?
- A. Web
- B. Media
- C. Attrition
- D. Email

**Q16.** What is the purpose of the post-incident lessons-learned meeting?
- A. To review the handling and costs and improve future response
- B. To delete the collected evidence so it cannot be misused later
- C. To close the incident ticket and archive the evidence files
- D. To assign blame and punish the team members who made errors

**Q17.** Which statement correctly differentiates a business continuity plan (BCP) from a disaster recovery plan (DRP)?
- A. They are identical plans that simply use two different names in practice
- B. A DRP is broader than a BCP because it covers every business function
- C. A BCP is broader and can include moving critical systems to another site
- D. A BCP only applies to IT systems, while a DRP covers people too

**Q18.** Which term describes the maximum tolerable length of time a system can be unavailable after a failure?
- A. RPO
- B. RTO
- C. MTBF
- D. MTTR

**Q19.** What does MTBF measure?
- A. Average time between one failure and the next
- B. The average time needed to repair a failed component
- C. The time needed to recover lost data from backups
- D. The financial cost of one failure to the business

**Q20.** Which disaster-recovery exercise is the simplest, with participants discussing a scenario around a table?
- A. Full simulation
- B. Functional test
- C. Operational exercise
- D. Tabletop exercise

### Answer key — Module 27
1. **C** – Examination.
2. **D** – Best evidence.
3. **B** – Corroborating evidence.
4. **B** – Volatile data first (RFC 3227 order of volatility).
5. **D** – RFC 3227.
6. **B** – Attribution.
7. **D** – Correct kill chain order.
8. **B** – Installation (back door).
9. **A** – Adversary, capability, infrastructure, victim.
10. **B** – Result.
11. **B** – NIST SP 800-61r2.
12. **C** – Four-phase life cycle.
13. **D** – Precursor = future.
14. **A** – Indicator = present/past.
15. **C** – Attrition.
16. **A** – Lessons learned.
17. **C** – BCP broader.
18. **B** – RTO.
19. **A** – MTBF.
20. **D** – Tabletop.


const week6Questions = [
  // Cloud Security I: Basics & Network Security
  {
    "question": "Security ke teen basic components kya hain? (What are the three basic components of security?)",
    "options": [
      "Speed, Cost, Usability",
      "Confidentiality, Integrity, Availability (CIA)",
      "Hardware, Software, Network",
      "Read, Write, Execute"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Security ke 3 main stambh (pillars) hain: Confidentiality (data secret rahe), Integrity (data badla na jaaye), aur Availability (data/service zaroorat padne par mile)."
  },
  {
    "question": "Jab koi attacker data ko chhip kar sunta hai (eavesdropping), toh yeh kis component par attack hai?",
    "options": [
      "Availability",
      "Integrity",
      "Confidentiality",
      "Authenticity"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Chhip kar sunne (eavesdropping/interception) se data ki guptata (Confidentiality) bhang hoti hai."
  },
  {
    "question": "Jab data ko raaste mein badal (modify) diya jaata hai, toh yeh kis component par attack hai?",
    "options": [
      "Availability",
      "Integrity",
      "Confidentiality",
      "Authenticity"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Data ko badalne (Modification) se uski shuddhta (Integrity) khatam ho jaati hai. Data waisa nahi rehta jaisa bheja gaya tha."
  },
  {
    "question": "Jab koi service ko use karne se roka jaata hai (jaise server down karna), toh yeh kis type ka attack hai?",
    "options": [
      "Interception",
      "Fabrication",
      "Modification",
      "Interruption"
    ],
    "correctAnswerIndex": 3,
    "week": 6,
    "explanation": "Service ko rokna (Denial of Service) ek Interruption hai, jo Availability par attack hota hai."
  },
  {
    "question": "Jab koi attacker jhoothi identity (nakli pehchaan) banakar data bhejta hai, toh yeh kis component par attack hai?",
    "options": [
      "Availability",
      "Integrity",
      "Confidentiality",
      "Authenticity (Fabrication)"
    ],
    "correctAnswerIndex": 3,
    "week": 6,
    "explanation": "Jhoothi identity se data bhejna (Fabrication) Authenticity (vastavikta) par hamla hai, kyunki data asli source se nahi aa raha hai."
  },
  {
    "question": "Snooping (chhup kar dekhna) kis class of threat mein aata hai?",
    "options": [
      "Deception",
      "Disruption",
      "Usurpation",
      "Disclosure"
    ],
    "correctAnswerIndex": 3,
    "week": 6,
    "explanation": "Snooping ka matlab hai unauthorized tareeke se information dekhna, jo ki Disclosure (khulasa) threat hai."
  },
  {
    "question": "Denial of Service (DoS) kis class of threat ka example hai?",
    "options": [
      "Disclosure",
      "Deception",
      "Disruption",
      "Usurpation"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "DoS service ko disrupt (baadhit) karta hai, isliye yeh Disruption ka hissa hai. Usurpation mein DoS bhi shamil ho sakta hai, lekin DoS ka primary nature disruption hai."
  },
  {
    "question": "Security Policy kya define karti hai?",
    "options": [
      "Network ki speed",
      "Kya allowed hai aur kya nahi.",
      "Hardware ka brand",
      "Software ka version"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Security Policy woh niyam (rules) banati hai jo batate hain ki system mein kya karna allowed hai aur kya nahi."
  },
  {
    "question": "Security Mechanisms ka kya kaam hai?",
    "options": [
      "Policies banana",
      "Policies ko enforce (lagu) karna.",
      "Network ko monitor karna",
      "Users ko train karna"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Mechanisms woh tools ya techniques hote hain jo banayi gayi Policies ko lagu karte hain."
  },
  {
    "question": "Security ke 3 goals kya hain? (What are the 3 goals of security?)",
    "options": [
      "Speed, Cost, Storage",
      "Prevention, Detection, Recovery",
      "Read, Write, Delete",
      "Encrypt, Decrypt, Authenticate"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Security ka maqsad hai attacks ko Rokna (Prevention), agar ho jaaye toh Pata Lagana (Detection), aur phir usse Ubarana (Recovery)."
  },
  {
    "question": "Kaun sa attack Passive hai (jisme attacker system se interact nahi karta)?",
    "options": [
      "Masquerading",
      "Modification",
      "Eavesdropping (Snooping / Traffic Analysis)",
      "Denial of Service"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Passive attack mein attacker sirf chhip kar dekhta ya sunta hai (eavesdropping, traffic analysis), system ko badalta nahi hai. Masquerading active hai kyunki attacker system se interact karta hai."
  },
  {
    "question": "Kaun sa attack Active hai (jisme attacker system ko modify karta hai)?",
    "options": [
      "Eavesdropping",
      "Traffic Analysis",
      "Masquerading (impersonation)",
      "Release of message contents"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Active attacks mein system ko badla jaata hai ya usse interact kiya jaata hai. Masquerading (kisi aur ki identity use karna) ek active attack hai."
  },
  {
    "question": "Authentication ka kya matlab hai?",
    "options": [
      "Data ko encrypt karna.",
      "User ya system ki identity ko verify karna.",
      "Service ko available rakhna.",
      "Bhejne wale ko message bhejne se inkaar karne se rokna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Authentication yeh confirm karne ka process hai ki user wahi hai jo woh hone ka dawa kar raha hai."
  },
  {
    "question": "Non-repudiation kya ensure karta hai?",
    "options": [
      "Data confidential rahega.",
      "Service hamesha available rahegi.",
      "Bhejne wala (sender) message bhejne se inkaar nahi kar sakta.",
      "Data ko modify nahi kiya gaya hai."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Non-repudiation yeh pakka karta hai ki sender baad mein yeh nahi keh sakta ki \"maine yeh message nahi bheja tha\"."
  },
  {
    "question": "Social engineering/phishing kis tarah ka attack hai?",
    "options": [
      "Hardware attack",
      "Network attack",
      "Logon ko dhokha dekar sensitive information nikalwane ka attack.",
      "Software bug exploitation"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Phishing mein logon ko jhoothe email ya website ke zariye bewakoof banakar unke password ya credit card details maange jaate hain. Yeh Authenticity par attack hai."
  },
  {
    "question": "Network security ka pehla step kya hota hai? (What is the first step in network security?)",
    "options": [
      "Penetration testing karna.",
      "Network security policy ko determine (nirdharit) karna.",
      "Firewall install karna.",
      "Vulnerability scanning karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Sabse pehle aapko yeh tay karna hota hai ki aapki security policy kya hogi - kya protect karna hai, kisko access dena hai, etc.."
  },
  {
    "question": "Reconnaissance phase mein kya kiya jaata hai?",
    "options": [
      "System par attack kiya jaata hai.",
      "Target system ke baare mein information collect ki jaati hai.",
      "Security policy banayi jaati hai.",
      "Attack ke baad investigation ki jaati hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Reconnaissance jaankari ikattha karne ka phase hai, jisme attacker target system ke IP addresses, open ports, services etc. ka pata lagata hai."
  },
  {
    "question": "Vulnerability Scanning ka kya purpose hai?",
    "options": [
      "Network ka map banana.",
      "System mein jaani maani kamzoriyon (vulnerabilities) ko dhundhna.",
      "Security policy likhna.",
      "Users ko train karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Vulnerability scanners automatic tools hote hain jo system ko scan karke pata lagate hain ki usmein kaun si known security weaknesses maujood hain."
  },
  {
    "question": "Penetration Testing mein kya hota hai?",
    "options": [
      "Sirf information collect ki jaati hai.",
      "Security policy banayi jaati hai.",
      "System par real attack simulate karke kamzoriyon ko exploit karne ki koshish ki jaati hai.",
      "Network traffic ko monitor kiya jaata hai."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Penetration testing (Pen testing) mein asli attacker ki tarah system mein ghusne (penetrate) ki koshish ki jaati hai, taaki pata chale ki security kitni strong hai."
  },
  {
    "question": "Firewall ka kaun sa type ongoing TCP sessions ki information record karta hai?",
    "options": [
      "Packet filter",
      "Stateful firewall",
      "Application proxy",
      "Intrusion Detection System"
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Stateful firewall connections ki state (jaankari) ko track karta hai, taaki woh sirf valid sessions ke packets ko hi allow kare."
  },
  // Cloud Security II: Cloud-Specific Risks & Issues
  {
    "question": "Cloud computing traditional security ke alawa naye threats kyun laata hai? (Why does cloud bring new threats?)",
    "options": [
      "Kyunki cloud sasta hai.",
      "Kyunki cloud mein Co-tenancy hoti hai (attackers same physical machine par ho sakte hain) aur customer ka control kam hota hai.",
      "Kyunki cloud providers security nahi dete.",
      "Kyunki cloud sirf internet par chalta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Cloud mein sabse bada badlav hai Multi-tenancy - alag-alag customers ka data/VMs ek hi hardware par chalte hain. Isse ek malicious customer dusre ko target kar sakta hai. Customer ka apne data par direct control bhi kam ho jaata hai."
  },
  {
    "question": "IaaS model mein security ki responsibility kiske paas zyada hoti hai?",
    "options": [
      "Sirf Provider ke paas",
      "Sirf Customer ke paas",
      "Provider (infrastructure tak) aur Customer (OS, application, data) dono ke paas",
      "Kisi ke paas nahi"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "IaaS mein Provider niche ke infrastructure (hardware, network, hypervisor) ki security dekhta hai, lekin uske upar OS, applications, aur data ki security Customer ki zimmedari hoti hai."
  },
  {
    "question": "SaaS model mein security ki responsibility kiske paas zyada hoti hai?",
    "options": [
      "Sirf Provider ke paas",
      "Sirf Customer ke paas",
      "Dono ke paas barabar",
      "Kisi ke paas nahi"
    ],
    "correctAnswerIndex": 0,
    "week": 6,
    "explanation": "SaaS mein lagbhag saari security Provider hi manage karta hai, customer ke paas bahut kam control hota hai."
  },
  {
    "question": "Gartner ke 7 Cloud Security Risks mein se ek kya hai jo data ko physically kahan store kiya gaya hai, usse related hai?",
    "options": [
      "Privileged User Access",
      "Recovery",
      "Data Location",
      "Long-term Viability"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Data Location is baat se related hai ki aapka data kis desh mein store ho raha hai, kyunki wahan ke kaanoon (jurisdiction) aap par laagu (apply) ho sakte hain."
  },
  {
    "question": "Regulatory Compliance & Audit risk ka kya matlab hai?",
    "options": [
      "Provider ke paas latest hardware nahi hai.",
      "Customer ko industry/government ke regulations (jaise HIPAA, SOX) follow karne hote hain aur provider ko audit ke liye taiyaar rehna padta hai.",
      "Service ka price fix nahi hai.",
      "Data ko encrypt nahi kiya gaya hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Agar aap kisi regulated industry (jaise healthcare - HIPAA) mein hain, toh aapko aur aapke cloud provider ko unn niyamon ka paalan (compliance) karna hoga aur iska proof (audit) dena hoga."
  },
  {
    "question": "Data Segregation risk kis wajah se aata hai cloud mein?",
    "options": [
      "Data alag-alag locations par store hota hai.",
      "Data ko encrypt karna mushkil hota hai.",
      "Cloud mein data shared environment mein rehta hai (dusre customers ke data ke saath).",
      "Data backup nahi hota hai."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Kyunki cloud mein multi-tenancy hoti hai, aapka data usi hardware par ho sakta hai jahan kisi aur ka data hai. Yeh ensure karna ki data theek se alag (segregated) rahe, ek challenge hai."
  },
  {
    "question": "Cloud mein Recovery risk ka kya matlab hai?",
    "options": [
      "Provider data recover nahi kar sakta.",
      "Customer ko pata hona chahiye ki disaster (jaise data center mein aag) ke case mein data/service kaise aur kitni der mein recover hogi.",
      "Data ko encrypt karna.",
      "User password bhool gaya hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Cloud user ko provider se puchna chahiye ki disaster recovery plan kya hai, data kitni der mein wapas milega (RTO), aur kitna data loss ho sakta hai (RPO)."
  },
  {
    "question": "Long-term Viability risk kis chinta se juda hai?",
    "options": [
      "Cloud provider ka future mein business band ho jaane ya service band kar dene se.",
      "Hardware ka purana ho jaane se.",
      "Software updates na milne se.",
      "Network speed kam ho jaane se."
    ],
    "correctAnswerIndex": 0,
    "week": 6,
    "explanation": "Customer ko yeh sochna chahiye ki agar provider company band kar de (bankruptcy) ya service band kar de, toh unke data ka kya hoga."
  },
  {
    "question": "Vendor Lock-in kya hai?",
    "options": [
      "Provider ka data center lock ho jaana.",
      "Ek provider se dusre provider par migrate karna mushkil ho jaana (proprietary formats/APIs ke kaaran).",
      "User ka account lock ho jaana.",
      "Data ka permanently lock ho jaana."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Vendor lock-in tab hota hai jab aap kisi provider ki service is tarah use karte hain (jaise unke special APIs), ki baad mein kisi dusre provider ke paas jaana bahut mushkil ya mehenga ho jaata hai."
  },
  {
    "question": "Hypervisor mein vulnerability hone se kya ho sakta hai?",
    "options": [
      "Network speed badh sakti hai.",
      "Malicious VM host system ko access kar sakti hai (VM escape) ya dusre VMs ko affect kar sakti hai.",
      "Storage capacity badh sakti hai.",
      "Billing kam ho sakti hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Hypervisor hi VMs ko isolate karta hai. Agar hypervisor mein hi koi kamzori (vulnerability) hai, toh ek VM us isolation ko tod kar host ya dusre VMs par attack kar sakti hai."
  },
  {
    "question": "Cloud applications mein Injection attacks kya hote hain?",
    "options": [
      "Network mein extra packets inject karna.",
      "Application mein malicious code inject karke execution ka course badalna.",
      "Hardware mein voltage inject karna.",
      "User ko physical injection dena."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Injection attack mein attacker application ke input mein galt data ya code daalta hai (jaise SQL injection), jisse application ka behaviour badal jaata hai ya data leak ho jaata hai."
  },
  {
    "question": "Cross-Site Scripting (XSS) attack kaise kaam karta hai?",
    "options": [
      "Server ko crash karke.",
      "Attacker client-side script (jaise JavaScript) ko web pages mein inject karta hai jo dusre users dekhte hain.",
      "Network traffic ko encrypt karke.",
      "Database ko delete karke."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "XSS mein attacker malicious script ko website mein is tarah daal deta hai ki jab koi dusra user woh page dekhta hai, toh woh script us user ke browser mein run ho jaati hai aur attacker us user ki information chura sakta hai."
  },
  {
    "question": "Data Life Cycle Management mein Confidentiality ka kya concern hai cloud mein?",
    "options": [
      "Data available rahega ya nahi.",
      "Kya cloud provider data ko peek (jhaank) karega ya data leak ho jaayega?",
      "Data aasaani se modify ho jaayega.",
      "Data ka backup hoga ya nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Cloud mein data store karne par yeh chinta rehti hai ki kya provider (ya uska employee) aapka sensitive data dekhega toh nahi, ya kisi attack se data leak toh nahi ho jaayega."
  },
  {
    "question": "Data Life Cycle Management mein Integrity ka kya concern hai cloud mein?",
    "options": [
      "Data delete ho jaayega.",
      "Data ki location badal jaayegi.",
      "Kya provider computation sahi se kar raha hai ya data ko tamper (badal) toh nahi raha hai?",
      "Data ka backup nahi hoga."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Cloud par computation ya storage outsource karne par yeh shaq rehta hai ki kya provider calculation sahi kar raha hai ya aapka data bina bataye badal toh nahi raha."
  },
  // Cloud Security III: Co-residence Attacks
  {
    "question": "\"Hey, You, Get Off of My Cloud!\" paper ka mukhya focus kya tha?",
    "options": [
      "Cloud ki cost kam karna.",
      "Third-party compute clouds (jaise Amazon EC2) mein cross-VM information leakage ko explore karna.",
      "Naya cloud platform banana.",
      "Mobile cloud security par."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Is paper ne pehli baar practical tareeke se explore kiya ki kaise ek attacker usi physical machine par apna VM place karke dusre customer (victim) ke VM se information leak kar sakta hai."
  },
  {
    "question": "Cloud mein Multi-tenancy ka security risk kya hai?",
    "options": [
      "Server overheat ho jaate hain.",
      "Attacker ka VM victim ke VM ke saath same physical machine par ho sakta hai (co-resident).",
      "Network bandwidth kam ho jaati hai.",
      "Data backup nahi hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Multi-tenancy ka matlab hi hai shared hardware. Iska risk yeh hai ki aapka padosi (co-resident VM) hi attacker ho sakta hai."
  },
  {
    "question": "Side-channel attack cloud mein kaise possible hai?",
    "options": [
      "Network cable cut karke.",
      "Shared physical resources (jaise CPU cache) ke usage ko observe karke information leak karna.",
      "Password guess karke.",
      "Phishing email bhej kar."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Jab VMs ek hi hardware ke resources (jaise CPU cache, memory bus) share karte hain, toh ek VM dusre VM ke resource usage pattern ko indirectly observe karke sensitive information (jaise encryption keys) nikal sakta hai."
  },
  {
    "question": "Cross-VM attack ke do steps kya hain? (What are the two steps of the attack?)",
    "options": [
      "Encryption aur Decryption",
      "Installation aur Configuration",
      "Placement (co-residence achieve karna) aur Extraction (information nikalna).",
      "Backup aur Restore"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Pehla step hai Placement - attacker ko apna VM victim ke saath ek hi machine par lana hota hai. Dusra step hai Extraction - co-resident hone ke baad side-channel use karke information nikalna."
  },
  {
    "question": "Amazon EC2 mein Availability Zones kya represent karte hain?",
    "options": [
      "Alag-alag countries.",
      "Ek hi region mein separate physical infrastructure (power, network) waale locations.",
      "Different billing plans.",
      "Virtual networks."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Availability Zones ek hi geographical region ke andar alag-alag buildings ya data centers hote hain, taaki agar ek fail ho toh dusra chalta rahe."
  },
  {
    "question": "Amazon EC2 mein Dom0 (Domain0) kya hai?",
    "options": [
      "Customer ka VM.",
      "Ek privileged VM jo Xen hypervisor mein guest VMs ko manage karti hai.",
      "Physical server ka naam.",
      "Network router."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Xen hypervisor mein Dom0 ek special, powerful VM hoti hai jiske paas hardware ka control hota hai aur woh baaki normal VMs (DomU) ko manage karti hai."
  },
  {
    "question": "Cloud Cartography ka kya matlab hai is paper ke context mein?",
    "options": [
      "Cloud ka geographical map banana.",
      "Cloud infrastructure (jaise EC2) ko map karna taaki pata chale instances kahan locate ho sakti hain.",
      "Weather patterns ko map karna.",
      "Network topology ko draw karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Cloud Cartography ka matlab hai cloud ke andar ki structure ko samajhna - jaise kaun se IP ranges kis zone ya instance type ke hain - taaki placement attacks plan kiye jaa sakein."
  },
  {
    "question": "Co-residence check karne ka ek network-based tareeka kya hai?",
    "options": [
      "Dono VMs ke CPU usage ko compare karna.",
      "Dono VMs ke Dom0 IP address ko match karna (traceroute se) ya unke beech packet round-trip time (RTT) measure karna.",
      "Dono VMs ki RAM size check karna.",
      "Dono VMs ke OS version check karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Agar do VMs ka last network hop (Dom0 ka IP) same hai ya unke beech network communication bahut fast (low RTT) hai, toh woh likely co-resident hain."
  },
  {
    "question": "Paper mein co-residence ko verify karne ke liye kaun sa channel use kiya gaya?",
    "options": [
      "Network packet timing",
      "CPU temperature variations",
      "Hard-disk-based covert channel.",
      "Power consumption fluctuations"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Researchers ne yeh confirm karne ke liye ki do VMs sach mein co-resident hain, unke beech hard disk ke read/write timing ka istemaal karke ek secret communication channel (covert channel) banaya."
  },
  {
    "question": "Co-residence achieve karne ki Brute-force strategy kya hai?",
    "options": [
      "Sirf ek probe instance launch karna.",
      "Lambe time tak bahut saare probe instances launch karte rehna aur check karna ki kitne targets ke saath co-residence achieve hua.",
      "Target ke network ko flood karna.",
      "Provider ke system ko hack karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Brute-force ka matlab hai randomly bahut saare attempts karna. Yahan, attacker bahut saare VMs launch karta hai ummeed mein ki koi na koi VM target ke saath co-resident ho jaayega."
  },
  {
    "question": "Placement Locality ka kya fayda attacker utha sakta hai?",
    "options": [
      "Hamesha alag machine par VM launch karna.",
      "Yeh tendency ki ek hi time par launch ki gayi instances (alag accounts se bhi) aksar same machine par aa sakti hain (Parallel placement locality).",
      "VMs ko alag-alag zones mein place karna.",
      "Instances ko launch hi na karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Cloud providers aksar nayi VMs ko kuch hi machines par place karte hain. Agar attacker target ke launch time ke aas paas hi apne VMs launch kare (instance flooding), toh co-residence ke chance badh jaate hain."
  },
  {
    "question": "Co-residence exploit karne ka ek tareeka cache usage measure karna kyun hai?",
    "options": [
      "Cache hamesha khali rehta hai.",
      "Kyunki time-shared cache (jo VMs share karte hain) ke access time ko measure karke dusre VM ke computational load ka anumaan lagaya jaa sakta hai.",
      "Cache size badhaane ke liye.",
      "Cache ko delete karne ke liye."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Jab co-resident victim VM heavy computation karta hai, toh woh shared cache ko use karta hai. Attacker VM apne cache access time mein badlav (latency) ko dekhkar victim ke activity level ka pata laga sakta hai."
  },
  {
    "question": "Keystroke timing attack co-residence mein kaise kaam kar sakta hai?",
    "options": [
      "Keyboard ko physically access karke.",
      "Victim ke type kiye gaye keystrokes ke beech ke time gaps ko cache load variations se measure karke.",
      "Screen ko record karke.",
      "Network traffic sniff karke."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Jab victim type karta hai, toh har keystroke CPU/cache par ek chhota sa load spike create karta hai. Agar attacker VM in spikes ke beech ka time accurately measure kar le, toh woh password recover karne ki koshish kar sakta hai."
  },
  // Cloud Security IV: Collaborative SaaS & Broker
  {
    "question": "SaaS cloud mein collaboration ke dauraan ek common security concern kya hai?",
    "options": [
      "Storage space ka kam hona.",
      "Multiple users dwara share kiye gaye data ki integrity compromise ho sakti hai.",
      "Network ka slow hona.",
      "Software ka purana version hona."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Jab bahut se log ek hi data par collaborate karte hain, toh yeh risk rehta hai ki koi unauthorized user data ko galat tareeke se badal na de (integrity compromise)."
  },
  {
    "question": "Loosely-coupled collaboration kya hoti hai?",
    "options": [
      "Sabhi collaborators ek hi team mein hote hain.",
      "Collaborators ke beech dynamic data/information sharing hoti hai, jahan trust relationship pehle se established nahi hota.",
      "Sirf file sharing hoti hai.",
      "Collaboration hamesha real-time mein hoti hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Loosely-coupled collaboration mein partners flexibly judte hain aur data share karte hain, unke beech pehle se koi strong connection ya common security domain hona zaroori nahi hai. Ise secure karna zyada challenging hota hai."
  },
  {
    "question": "SeICSP framework ka kya objective hai?",
    "options": [
      "Cloud ki speed badhana.",
      "Ek trustworthy aur competent SaaS cloud provider ko select karna.",
      "Naya SaaS application banana.",
      "Data ko encrypt karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "SeICSP framework ka maqsad customer ko sahi (trustworthy - bharosemand) aur kaabil (competent) provider chunne mein madad karna hai."
  },
  {
    "question": "SeICSP framework provider ko evaluate karne ke liye kin do cheezon ko compute karta hai?",
    "options": [
      "Cost aur Speed",
      "Storage aur Bandwidth",
      "Trustworthiness aur Competence",
      "Location aur Language"
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Framework provider ke bharose (Trustworthiness) aur uski kshamata (Competence) ko alag-alag factors (jaise past interactions, SLA transparency) ke basis par calculate karta hai."
  },
  {
    "question": "Risk-based Access Control (RAC) ka kya goal hai?",
    "options": [
      "Sabhi access requests ko deny karna.",
      "Access risk aur security uncertainty (information sharing se) ke beech balance banana.",
      "Sirf administrators ko access dena.",
      "Password ki zaroorat khatam karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "RAC ka maqsad hai risk ko manage karna. Yeh zaroori nahi ki har request jisme thoda risk ho, use reject kar diya jaaye. Access dene se hone waale fayde (information sharing) aur nuksaan (risk) ko balance kiya jaata hai."
  },
  {
    "question": "Inter-Domain Role Mapping (IDRM) problem kya hai?",
    "options": [
      "User ko naya role assign karna.",
      "Ek domain ke authorized permissions ko dusre domain ke minimal set of roles mein map karna.",
      "Roles ko delete karna.",
      "Permissions ko list karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Jab ek user dusre domain ke resources access karta hai, toh use wahan ke local roles assign karne hote hain. IDRM yeh koshish karta hai ki user ko kam se kam roles (minimal set) assign kiye jaayein jo uske zaroori permissions ko cover karein, taaki use faltu ke adhikaar (excess privilege) na milein."
  },
  {
    "question": "Collaboration mein Cyclic Inheritance Conflict kab hota hai?",
    "options": [
      "Jab user ka password expire ho jaata hai.",
      "Jab roles ki inheritance hierarchy mein ek cycle ban jaata hai (jaise Role A inherits Role B, Role B inherits Role A).",
      "Jab do users ek hi file ko edit karte hain.",
      "Jab network connection toot jaata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Agar roles ki seniority/inheritance mein ek loop (cycle) ban jaaye, jisse ek role apne se senior (ya junior) role ko inherit karne lage, toh yeh ek conflict hai."
  },
  {
    "question": "Separation of Duty (SoD) constraint violation kab hota hai?",
    "options": [
      "Jab user ko bahut kam permission mile.",
      "Jab ek hi user ko aise do roles mil jaayein jo conflict mein hain (jaise payment initiate karne wala aur approve karne wala).",
      "Jab roles delete ho jaayein.",
      "Jab permissions change ho jaayein."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "SoD rules kehte hain ki kuch khaas roles ek hi vyakti ko nahi milne chahiye taaki fraud na ho. Agar collaboration ke dauraan user ko aise conflicting roles mil jaate hain, toh SoD violate hota hai."
  },
  {
    "question": "Cloud Marketplace mein Broker ki kya zaroorat hai?",
    "options": [
      "Cloud providers ko manage karne ke liye.",
      "Ek \"middle man\" ki tarah kaam karne ke liye jo customer ko best provider select karne mein madad kare aur customer ke interests ko protect kare.",
      "Naye cloud services banane ke liye.",
      "Hardware bechne ke liye."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Kyunki bahut saare cloud providers hain, har ek alag QoS deta hai. Ek intelligent broker customer ki zaroorat samajhkar use sabse suitable provider suggest kar sakta hai."
  },
  {
    "question": "Broker ka ek objective kya hai?",
    "options": [
      "Sabse mehenga provider suggest karna.",
      "Provider ki trustworthiness (bharosa) aur SLA satisfaction ko calculate karna.",
      "Customer ko lock-in karna.",
      "Sirf IaaS providers ko consider karna."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Broker sirf provider suggest hi nahi karta, balki yeh bhi monitor karta hai ki provider apna vaada (SLA) nibha raha hai ya nahi aur kitna bharosemand hai."
  },
  {
    "question": "Broker provider selection ke liye kaun si technique use kar sakta hai?",
    "options": [
      "Random selection",
      "Alphabetical order",
      "Fuzzy inference engine (jo QoS aur trustworthiness ko input le).",
      "Sirf cost ke basis par."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Notes mein Fuzzy Inference ka zikr hai, jo multiple factors (jaise cost, speed, reliability, trust) ko ek saath consider karke \"Suitability\" score nikal sakta hai."
  },
  {
    "question": "Broker Migration ka decision kab leta hai?",
    "options": [
      "Jab customer request karta hai.",
      "Jab provider ka naam badal jaata hai.",
      "Jab monitor karne par pata chalta hai ki current provider ka Degree of SLA Satisfaction threshold se kam ho gaya hai.",
      "Har mahine ke aakhir mein."
    ],
    "correctAnswerIndex": 2,
    "week": 6,
    "explanation": "Broker lagatar service ko monitor karta hai. Agar performance (SLA satisfaction) ek level se neeche gir jaati hai, toh broker service ko dusre, behtar provider par move (migrate) karne ka decision le sakta hai."
  },
  {
    "question": "(Assignment Q10) Vendor lock-in kis challenge se sabse zyada directly juda hai?",
    "options": [
      "Unauthorized data disclosure.",
      "Ek provider se dusre par data/application migrate karne mein difficulty.",
      "Regulatory audits ka badhna.",
      "Privileged user ka misuse."
    ],
    "correctAnswerIndex": 1,
    "week": 6,
    "explanation": "Lock-in ka seedha matlab hai phans jaana. Aap ek provider ke system mein itne integrate ho jaate hain ki dusre par jaana mushkil ho jaata hai."
  }
];
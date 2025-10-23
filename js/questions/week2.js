const week2Questions = [
  // Deployment Models (Lecture: Architecture - Deployment Models)
  {
    "question": "Which deployment model involves cloud infrastructure provisioned for open use by the general public?",
    "options": [
      "Private Cloud",
      "Public Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Yeh Public Cloud hai. Yeh general public (aam janta) ke liye available hota hai aur provider ke premises (data center) par rehta hai. Koi bhi ise rent par le sakta hai (jaise AWS, Google Cloud)."
  },
  {
    "question": "According to the slides, where does the infrastructure for a Public Cloud exist?",
    "options": [
      "On the premises of the subscriber",
      "On the premises of the cloud provider",
      "Exclusively off premises, managed by a third party",
      "Across multiple distinct clouds"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Public Cloud ka infrastructure hamesha cloud provider ke premises (unke apne data centers) par hota hai, na ki customer (subscriber) ke paas."
  },
  {
    "question": "Which of the following is listed as an example of a Public Cloud?",
    "options": [
      "Eucalyptus",
      "Ubuntu Enterprise Cloud - UEC",
      "Google App Engine",
      "VMware Cloud Infrastructure Suite"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Google App Engine ek PaaS (Platform as a Service) hai jo Google ke Public Cloud par chalta hai. Baaki options (Eucalyptus, UEC, VMware) Private Cloud banane ke software hain."
  },
  {
    "question": "The potential for a subscriber's workload to be co-resident with competitors or adversaries on the same machine introduces what kind of risk in a public cloud?",
    "options": [
      "Network dependency risk",
      "Reliability and security risk (multi-tenancy)",
      "Data import/export limitation risk",
      "High up-front cost risk"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Yeh multi-tenancy ka risk hai. Public cloud mein aapka VM (workload) usi physical machine par ho sakta hai jahan aapke competitor ka VM ho (co-resident). Agar isolation fail hua, toh security risk hai."
  },
  {
    "question": "Which deployment model has infrastructure provisioned for exclusive use by a single organization?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Yeh Private Cloud hai. Yeh cloud infrastructure sirf ek organization (exclusive use by a single organization) ke liye operate hota hai. Yeh zyada secure maana jaata hai."
  },
  {
    "question": "Which of the following is explicitly listed as an example of a Private Cloud technology?",
    "options": [
      "Google App Engine",
      "Microsoft Windows Azure",
      "Ubuntu Enterprise Cloud - UEC",
      "IBM Smart Cloud"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Ubuntu Enterprise Cloud (UEC) ek software stack tha (Eucalyptus par based) jisse companies apna khud ka Private Cloud bana sakti thi. Google App Engine aur Azure public clouds hain."
  },
  {
    "question": "Which scenario applies to private clouds implemented at a customer's premises?",
    "options": [
      "Outsourced Private Cloud",
      "On-site Private Cloud",
      "Public Cloud",
      "Community Cloud"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Jab private cloud customer ke apne data center (customer's premises) par implement hota hai, toh use On-site Private Cloud kehte hain. 'Outsourced' ka matlab hai provider ke paas host hai, par hai private."
  },
  {
    "question": "For an Outsourced Private Cloud, which two factors are mentioned as considerations for organizations?",
    "options": [
      "Low up-front costs and Unlimited resources",
      "Network Dependency and Risks from multi-tenancy",
      "Hidden workload locations and High IT skill requirements",
      "Restrictive SLAs and Data import limits"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Ek 'Outsourced' private cloud mein bhi aapko Network Dependency (internet par nirbhar) rehna padta hai. Multi-tenancy ka risk public cloud se kam hota hai, par network dependency ek bada factor hai."
  },
  {
    "question": "A cloud infrastructure provisioned for exclusive use by a specific community of organizations with shared concerns is a:",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Yeh Community Cloud hai. Yeh infrastructure 'several organizations' (kuch group of organizations) share karte hain jinka koi specific goal ya 'shared concerns' (jaise security ya compliance) hota hai."
  },
  {
    "question": "Which deployment model is a composition of two or more distinct clouds bound together?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correctAnswerIndex": 3,
    "week": 2,
    "explanation": "Yeh Hybrid Cloud hai. Yeh do ya do se zyaada clouds (private, community, ya public) ka 'composition' (mixture) hota hai, jo 'bound together' (aapas mein jude) hote hain."
  },
  // Virtualization (Lecture: Virtualization)
  {
    "question": "In the IaaS model, what fundamental resource does a subscriber get access to?",
    "options": [
      "Complete applications like email",
      "A platform for creating software",
      "Virtual computers and network-accessible storage",
      "XML parsing APIs"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "IaaS (Infrastructure as a Service) mein, subscriber (customer) ko sabse fundamental resources milte hain: virtual computers (VMs) aur network-accessible storage (jaise S3 ya EBS)."
  },
  {
    "question": "In the IaaS Component Stack, which layer sits directly above the Hardware?",
    "options": [
      "Guest Operating System",
      "Middleware",
      "Hypervisor",
      "Application"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Cloud stack mein, sabse neeche physical 'Hardware' hota hai. Uske theek upar Hypervisor (ya VMM) chalta hai, jo hardware ko virtualize karta hai."
  },
  {
    "question": "In IaaS, who controls the Guest OS, Middleware, and Applications layers?",
    "options": [
      "Cloud Provider",
      "Cloud Subscriber",
      "Hypervisor",
      "Cloud Manager"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "IaaS mein, provider sirf Hypervisor tak manage karta hai. Uske upar sab kuch—Guest OS (Windows/Linux), Middleware, aur Applications—customer yaani Cloud Subscriber control karta hai."
  },
  {
    "question": "What component uses hardware to synthesize one or more Virtual Machines (VMs)?",
    "options": [
      "Guest Operating System",
      "Cluster Manager",
      "Hypervisor",
      "Data Object Storage (DOS)"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Hypervisor (jise VMM bhi kehte hain) woh software hai jo physical hardware ka istemaal karke ek ya ek se zyaada Virtual Machines (VMs) banata (synthesize) hai."
  },
  {
    "question": "What component uses the hypervisor's command interface to start, stop, suspend, and reconfigure virtual machines?",
    "options": [
      "Cloud Manager",
      "Cluster Manager",
      "Computer Manager",
      "Persistent Local Storage (PLS)"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Computer Manager (jo poore Cloud Manager ka hissa hai) Hypervisor ke command interface ko use karke VMs ko start, stop, suspend, ya reconfigure karta hai."
  },
  {
    "question": "Virtualization allows one computer to do the job of multiple computers by sharing resources across multiple:",
    "options": [
      "Users",
      "Networks",
      "Environments",
      "Applications"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Virtualization ek physical computer ko multiple, isolated 'environments' (yaani VMs) mein baant deta hai, jisse ek computer kai computer ka kaam karta hai."
  },
  {
    "question": "What is the key difference between virtualization and dual-boot regarding how operating systems run?",
    "options": [
      "Dual-boot runs OSes simultaneously, virtualization does not.",
      "Virtualization runs OSes simultaneously, dual-boot does not.",
      "Both run OSes simultaneously.",
      "Neither runs OSes simultaneously."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Dual-boot mein aap ek samay par ek hi OS chala sakte hain (ya Windows ya Linux). Virtualization mein aap multiple OSes (jaise ek Windows VM aur ek Linux VM) ek saath (simultaneously) chala sakte hain."
  },
  {
    "question": "In virtualization, how are the simultaneously running operating systems related to each other?",
    "options": [
      "They share the same kernel.",
      "They are completely isolated from each other.",
      "One OS manages the other OS.",
      "They communicate via message passing."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Virtualization ka ek bada fayda isolation hai. Har VM (aur uska OS) doosre VM se completely isolated (bilkul alag-thalag) hota hai, bhale hi woh ek hi hardware par chal rahe hon."
  },
  {
    "question": "What is another name for the Hypervisor, as mentioned on slide 52?",
    "options": [
      "Virtual Machine Manager",
      "Virtual Machine Monitor",
      "Cluster Manager",
      "Guest Operating System"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Hypervisor ka doosra naam Virtual Machine Monitor (VMM) hai. Yeh dono terms interchangeable (ek doosre ki jagah) use hote hain."
  },
  {
    "question": "According to Popek and Goldberg's requirements, a VM should be indistinguishable from the underlying hardware. This property is called:",
    "options": [
      "Equivalence",
      "Resource control",
      "Efficiency",
      "Isolation"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "Popek aur Goldberg ke 3 requirements mein se ek Equivalence (ya Fidelity) hai. Iska matlab hai ki ek program ko VM ke andar chalne par waisa hi feel hona chahiye jaisa woh asli (bare-metal) hardware par chalta hai."
  },
  {
    "question": "Popek and Goldberg's \"Efficiency\" requirement states that most VM instructions should be executed:",
    "options": [
      "By the hypervisor through emulation",
      "Directly on the underlying CPU",
      "Only in privileged mode",
      "After binary translation"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "'Efficiency' requirement kehta hai ki acchi performance ke liye, zyadatar (non-privileged) instructions ko Hypervisor ke paas jaane ki zaroorat nahi honi chahiye; woh seedhe CPU par execute (directly on the underlying CPU) hone chahiye."
  },
  {
    "question": "Popek and Goldberg showed that virtualization works efficiently if the set of sensitive instructions is a subset of the set of:",
    "options": [
      "User-mode instructions",
      "Emulated instructions",
      "Privileged instructions",
      "Translated instructions"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Yeh unka main theorem hai. Virtualization tabhi efficient hota hai jab har 'sensitive' instruction (jo hardware se baat kare) ek 'privileged' instruction (jo OS ke paas rehta hai aur trap hota hai) bhi ho."
  },
  {
    "question": "Which generation of virtualization used dynamic binary rewriting and an emulation layer?",
    "options": [
      "1st Generation (Full virtualization)",
      "2nd Generation (Para-virtualization)",
      "3rd Generation (Hardware-assisted)",
      "Network Virtualization"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "1st Generation (Full Virtualization), jaise shuruwaati VMware, 'dynamic binary rewriting' (translation) ka istemaal karti thi. Yeh un-modified Guest OS ko chalaane ke liye zaroori tha."
  },
  {
    "question": "In Full Virtualization, does the Guest OS know it is being virtualized?",
    "options": [
      "Yes, it uses a specialized API.",
      "No, it runs in an emulated environment.",
      "Only if it has para-virtualized drivers.",
      "Yes, it runs directly on the hardware."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Nahi. Full Virtualization mein Guest OS ko modify nahi kiya jaata. Use lagta hai ki woh asli hardware par chal raha hai, kyunki Hypervisor uske liye poora hardware 'emulate' (nakal) karta hai."
  },
  {
    "question": "What is a primary drawback of Full Virtualization mentioned in the slides?",
    "options": [
      "Requires modified Guest OS",
      "Performance hit due to trapping/emulating instructions",
      "Limited OS compatibility",
      "High memory usage"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Full Virtualization ka drawback performance hai. Har sensitive instruction ko 'trap' (pakadna) aur 'emulate' (nakal karke chalana) karne mein time lagta hai, jisse performance hit hota hai."
  },
  {
    "question": "Which virtualization approach requires the Guest OS to be modified to use a specialized API?",
    "options": [
      "Full Virtualization",
      "Para-Virtualization",
      "Hardware-assisted Virtualization",
      "Emulation"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Para-Virtualization (jaise shuruwaati Xen) mein, Guest OS ko 'modify' (badla) jaata hai. OS ko pata hota hai ki woh virtualized hai aur woh seedhe Hypervisor se 'hypercalls' ke through baat karta hai."
  },
  {
    "question": "In Para-Virtualization, why is privileged instruction translation by the VMM no longer necessary?",
    "options": [
      "Hardware extensions handle it.",
      "The Guest OS uses an API to execute privileged instructions via the VMM.",
      "Instructions are emulated instead.",
      "The Guest OS runs in Ring 0."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Para-virtualization mein translation zaroori nahi hai kyunki Guest OS (jo modified hai) VMM (Hypervisor) se API (hypercalls) ke zariye baat karta hai. Woh sensitive instructions chalaane ki koshish hi nahi karta."
  },
  {
    "question": "Which virtualization approach uses processor extensions like Intel VT or AMD-V?",
    "options": [
      "Full Virtualization",
      "Para-Virtualization",
      "Hardware-assisted Virtualization",
      "Software Emulation"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Hardware-assisted Virtualization (3rd Gen) CPU mein khaas extensions (jaise Intel VT ya AMD-V) ka upyog karta hai. Ismein CPU khud virtualization ko support karta hai."
  },
  {
    "question": "In Hardware-assisted virtualization, what is a key advantage regarding the Guest OS?",
    "options": [
      "It must be heavily modified.",
      "It can run unmodified.",
      "It requires special drivers to boot.",
      "It runs faster than on bare metal."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Hardware support (Intel VT/AMD-V) ka sabse bada fayda yeh hai ki Guest OS ko unmodified (bina badlaav kiye) chalaya jaa sakta hai, aur performance bhi acchi milti hai."
  },
  {
    "question": "According to slide 63, what are listed as \"Pros\" of Hardware-assisted virtualization?",
    "options": [
      "Requires OS modification, High cost",
      "Speed and Flexibility",
      "Limited hardware support, Complexity",
      "Low efficiency, Poor resource control"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Iske 'Pros' (fayde) hain: Speed (kyunki hardware kaam kar raha hai) aur Flexibility (kyunki koi bhi unmodified OS chal jaata hai)."
  },
  {
    "question": "What is listed as a \"Con\" of Hardware-assisted virtualization on slide 63?",
    "options": [
      "Poor performance",
      "Guest OS must be modified",
      "Unmodified OS can't take advantage of virtualization features",
      "Lack of flexibility"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Iska 'Con' (nuksaan) yeh hai ki ek unmodified OS ko pata nahi hota ki woh virtualized hai, isliye woh khaas virtualization features (jaise paravirtual drivers) ka fayda nahi utha paata."
  },
  {
    "question": "What is the goal of Network Virtualization, as shown on slide 64?",
    "options": [
      "To speed up network connections",
      "To make a physical network appear as multiple logical ones",
      "To eliminate the need for physical network hardware",
      "To provide network access via XML"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Network Virtualization (jaise VLANs) ka goal ek single physical network (jaise ek switch) ko multiple logical networks (kai alag-alag networks) jaisa dikhaana hai, jo aapas mein isolated hote hain."
  },
  {
    "question": "Which concept is mentioned as related to Network Virtualization but \"Not customizable enough\"?",
    "options": [
      "Virtual Private Networks (VPN)",
      "Active and Programmable Networks",
      "Overlay Networks",
      "Infrastructure Providers (InPs)"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "VPNs (Virtual Private Networks) bhi ek tarah ki network virtualization hain, lekin slides ke mutabik yeh 'Not customizable enough' (zyada flexible nahi) hain, Active Networks ki tulna mein."
  },
  // XML (Lectures: Introduction to XML & XML Processing)
  {
    "question": "XML is described as a syntax for encoding what type of data?",
    "options": [
      "Binary data",
      "Text-based data",
      "Encrypted data",
      "Image data"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "XML (eXtensible Markup Language) ek text-based data format hai. Yeh human-readable (insaan padh sakta hai) hota hai aur data ko structure (dhaancha) dene ke kaam aata hai."
  },
  {
    "question": "Is the vocabulary (set of tags/elements) in XML fixed or extensible?",
    "options": [
      "Fixed, like HTML",
      "Extensible, user-defined elements allowed",
      "Fixed by the DTD",
      "Extensible only via Schemas"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "XML 'eXtensible' (badhaaya jaa sakne wala) hai. Iska matlab hai ki aap apne khud ke tags (user-defined elements) bana sakte hain. HTML ki tarah iske tags 'fixed' nahi hote."
  },
  {
    "question": "What is the minimal requirement for data to \"be\" XML, meaning it is syntactically correct?",
    "options": [
      "Valid",
      "Well-formed",
      "Parsed",
      "Encoded"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "XML hone ke liye minimal requirement hai ki woh 'Well-formed' (syntax ke hisaab se sahi) ho. Yaani, har tag close ho, nesting sahi ho, aur ek root element ho. 'Valid' hona zaroori nahi hai."
  },
  {
    "question": "What must an XML parser do if it encounters data that isn't well-formed?",
    "options": [
      "Try to correct the error",
      "Ignore the incorrect part",
      "Stop processing",
      "Ask the user for input"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "XML ka rule sakht (strict) hai. Agar ek parser ko 'not well-formed' data milta hai, toh use processing rok kar error report karna zaroori hai. Woh HTML browser ki tarah error theek karne ki koshish nahi karta."
  },
  {
    "question": "What is the purpose of an Internal Entity declaration (e.g., <!ENTITY name \"value\">) within a DTD?",
    "options": [
      "To define data types",
      "To specify validation rules",
      "To encode markup for later reference and substitution",
      "To link to external files"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Entities (jaise '&copy;') DTD mein define kiye jaate hain. Yeh shortcuts (macros) ki tarah kaam karte hain. Inka kaam markup (jaise 'Copyright') ko encode karna hai taaki use baad mein substitute (replace) kiya jaa sake."
  },
  {
    "question": "What type of XML parser must retrieve all external entities and process all DTD content?",
    "options": [
      "Validating parser",
      "Non-validating parser",
      "SAX parser",
      "DOM parser"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "Ek 'Validating' parser ka kaam sirf well-formedness check karna nahi hai, balki DTD ke hisaab se validity bhi check karna hai. Iske liye use saare external entities ko laana (retrieve) zaroori hai."
  },
  {
    "question": "What does a Non-validating parser do if it cannot find an external entity?",
    "options": [
      "Stops processing and reports an error",
      "Tries to find a replacement online",
      "Ceases processing DTD content at that point, but continues parsing the document",
      "Ignores the entity reference completely"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Ek 'Non-validating' parser ko external entities laana zaroori nahi hai. Agar use woh nahi milta, toh woh DTD ko process karna band kar deta hai, lekin baaki document ko parse karna jaari (continue) rakhta hai."
  },
  {
    "question": "An XML document that is well-formed AND consistent with a specific DTD or Schema is called:",
    "options": [
      "Well-formed",
      "Valid",
      "Parsed",
      "Extensible"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Ek document 'Valid' tab kehlata hai jab woh do cheezein poori karta hai: 1. Woh 'Well-formed' (syntax sahi) ho, aur 2. Woh DTD ya Schema (rules) ke saath 'consistent' (milta julta) ho."
  },
  {
    "question": "Compared to DTDs, XML Schemas are generally:",
    "options": [
      "Less powerful, simpler syntax",
      "More powerful, can specify data types like integers/dates",
      "Older, part of the core XML spec",
      "Unable to define element nesting rules"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "XML Schemas (XSD) DTDs se zyada naye aur 'more powerful' hain. Inka bada fayda hai ki yeh data types (jaise 'integer', 'string', 'date') define kar sakte hain. DTDs yeh nahi kar sakte."
  },
  {
    "question": "Can XML Schemas declare entities?",
    "options": [
      "Yes, more easily than DTDs",
      "Yes, but only internal entities",
      "No, entities can only be declared in DTDs",
      "No, schemas only define data types"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Nahi. Entities (jaise '&copy;' ya '&lt;') define karna DTDs ka feature hai. XML Schemas entities declare nahi kar sakte."
  },
  {
    "question": "What mechanism is used in XML to identify different \"spaces\" or dialects for element/attribute names, often using a URL string?",
    "options": [
      "DTDs",
      "XML Schemas",
      "XML Namespaces (xmlns attribute)",
      "Internal Entities"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "XML Namespaces ('xmlns' attribute ka istemaal karke) tag names ke 'collision' (takraav) ko rokte hain. Isse aap do alag-alag XML vocabularies (jaise HTML aur SVG) ko ek hi document mein mix kar sakte hain."
  },
  {
    "question": "Which XML parser API is described as event-based?",
    "options": [
      "SAX (Simple API to XML)",
      "DOM (Document Object Model)",
      "JDOM (Java Document Object Model)",
      "XSLT"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "SAX ek 'event-based' parser hai. Yeh file ko shuru se aakhir tak ek baar mein padhta hai aur 'events' fire karta hai (jaise 'start element', 'end element'). Yeh fast hota hai aur kam memory leta hai."
  },
  {
    "question": "Which XML parser API generates an in-memory tree corresponding to the document?",
    "options": [
      "SAX",
      "DOM",
      "XML-RPC",
      "SOAP"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "DOM parser poori XML file ko memory mein load karke ek tree structure banata hai. Isse navigation (aage-peeche jaana) aasan hota hai, lekin yeh zyada memory (RAM) use karta hai."
  },
  {
    "question": "Which parser API is generally faster and has a lower memory footprint?",
    "options": [
      "DOM",
      "JDOM",
      "SAX",
      "XSLT"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "SAX parser file ko memory mein store nahi karta, bas event fire karta hai. Isliye yeh DOM se faster (tez) aur lower memory footprint (kam RAM use) wala hota hai. Yeh badi files ke liye accha hai."
  },
  {
    "question": "Which Java-specific framework integrates SAX, DOM, JDOM, XSLT, etc.?",
    "options": [
      "Xerces",
      "XML4j",
      "dom4j",
      "XMLBooster"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "dom4j ek popular Java library hai jo XML ke saath kaam karne ke liye ek flexible API deti hai, jismein DOM, SAX, aur XSLT sabke features integrated hain."
  },
  // Web Services & SOA (Lecture: Web Services, Service Oriented Architecture)
  {
    "question": "Before Web Services, technologies like CORBA, DCOM, and RMI suffered from a lack of:",
    "options": [
      "Speed",
      "Security",
      "Interoperability",
      "Scalability"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "CORBA, DCOM (Microsoft), RMI (Java) jaisi purani technologies ki sabse badi kami 'Interoperability' (aapas mein baat na kar paana) thi. Ek Java object DCOM object se aasani se baat nahi kar paata tha."
  },
  {
    "question": "What is one of the three main problems Web Services were intended to solve, related to network security devices?",
    "options": [
      "High latency",
      "Firewall traversal",
      "Lack of encryption",
      "Data corruption"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Web Services (SOAP) XML ko HTTP (Port 80) par bhejte hain. Purane protocols (jaise CORBA/DCOM) alag-alag ports use karte the jo firewalls block kar dete the. HTTP ko koi firewall nahi rokta, isliye yeh 'firewall traversal' (firewall ke paar jaana) problem solve karta hai."
  },
  {
    "question": "Besides Interoperability and Firewall traversal, what other problem did Web Services address by using open, text-based standards?",
    "options": [
      "Complexity",
      "Speed",
      "Scalability",
      "Resource control"
    ],
    "correctAnswerIndex": 0,
    "week": 2,
    "explanation": "CORBA/DCOM bahut 'Complex' (jatin) the. Web Services (XML, HTTP) open standards par based the, jo unki tulna mein kaafi 'simple' (saral) the."
  },
  {
    "question": "What XML-based messaging format is typically processed by Web Services?",
    "options": [
      "WSDL",
      "UDDI",
      "SOAP",
      "XML Schema"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "SOAP (Simple Object Access Protocol) woh XML format hai jismein Web Service ko bheje jaane wale messages (requests aur responses) pack kiye jaate hain."
  },
  {
    "question": "What language is used to provide an endpoint description for a Web Service?",
    "options": [
      "XML Schema",
      "WSDL",
      "SOAP",
      "UDDI"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "WSDL (Web Services Description Language) ek XML file hoti hai jo 'describe' (batati) karti hai ki ek web service kya-kya kaam karti hai, use kaun se functions hain, aur use kahan (kis address par) call karna hai. Yeh service ka 'manual' hai."
  },
  {
    "question": "What mechanism can be used to discover Web Services?",
    "options": [
      "WSDL",
      "SOAP",
      "XML Schema",
      "UDDI"
    ],
    "correctAnswerIndex": 3,
    "week": 2,
    "explanation": "UDDI (Universal Description, Discovery and Integration) ek directory (jaise 'Yellow Pages' phone book) thi jahaan companies apni services (WSDLs) ko register karti thi, taaki doosre log unhe 'discover' (khoj) sakein."
  },
  {
    "question": "IBM's Service-Oriented Architecture (SOA) model consists of relationships between which three entities?",
    "options": [
      "Service provider, service requestor, and hypervisor",
      "Service provider, service requestor, and service broker",
      "Service provider, hypervisor, and service broker",
      "Service requestor, hypervisor, and service broker"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "SOA (Service-Oriented Architecture) triangle mein 3 cheezein hoti hain: 1. Service Provider (jo service banata hai), 2. Service Requestor (jo service use karta hai), aur 3. Service Broker (jaise UDDI, jo service ko list karta hai)."
  },
  {
    "question": "In the Web Service Model, what operation involves the service provider making its service description available?",
    "options": [
      "Find",
      "Bind",
      "Publish",
      "Request"
    ],
    "correctAnswerIndex": 2,
    "week": 2,
    "explanation": "Jab service provider apni WSDL file ko service broker (UDDI) par daalta hai taaki log use khoj sakein, is process ko 'Publish' (prakaashit karna) kehte hain."
  },
  {
    "question": "What is the primary function of WSDL?",
    "options": [
      "To format messages exchanged between services",
      "To describe the services offered (meta language)",
      "To register and locate services",
      "To parse XML data"
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "WSDL ka primary function service ko 'describe' (varnan) karna hai. Yeh ek 'meta language' (language ke baare mein batane wali language) hai, jo batati hai ki service mein kaun se functions aur data types hain."
  },
  {
    "question": "Which component acts like \"telephone yellow pages\" for Web Services?",
    "options": [
      "SOAP",
      "WSDL",
      "UDDI",
      "XML Schema"
    ],
    "correctAnswerIndex": 3,
    "week": 2,
    "explanation": "UDDI ko hi Web Services ki 'telephone yellow pages' (phone directory) kaha jaata tha, jahaan aap services ko dhoondh sakte the."
  },
  {
    "question": "What is the required top-level element in a SOAP message that identifies it as such?",
    "options": [
      "Header",
      "Body",
      "Fault",
      "Envelope"
    ],
    "correctAnswerIndex": 3,
    "week": 2,
    "explanation": "Har SOAP message ek lifaafe (envelope) jaisa hota hai. Iska sabse top-level (root) element hamesha '<Envelope>' hota hai, jiske andar '<Header>' aur '<Body>' hote hain."
  },
  {
    "question": "Can SOAP be used over transport protocols other than HTTP, such as SMTP?",
    "options": [
      "No, SOAP only works with HTTP.",
      "Yes, SOAP is neutral regarding the transport protocol.",
      "Only if the WS-Security extension is used.",
      "Yes, but only for RPC-style messages."
    ],
    "correctAnswerIndex": 1,
    "week": 2,
    "explanation": "Haan. Halaanki SOAP sabse zyada HTTP par use hota hai, protocol khud transport-neutral hai. Ise SMTP (email), FTP, ya kisi aur protocol par bhi bheja jaa sakta hai."
  }
];
const week9Questions = [
  // Cloud-Fog-Edge Computing Concepts
  {
    "question": "Fog Computing aur Edge Computing mein kya difference hai? (What is the difference between Fog and Edge computing?)",
    "options": [
      "Dono bilkul same hain.",
      "Fog cloud ko edge ke paas laata hai, jabki Edge processing strictly device/gateway par karta hai.",
      "Edge sab kuch cloud mein centralize karta hai.",
      "Fog sirf storage deta hai, Edge sirf analytics."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Edge bilkul kinare par (device/sensor) hota hai. Fog ek beech ki layer hai (edge devices aur cloud ke beech) jismein routers, gateways, ya local servers ho sakte hain jo processing karte hain. Fog, cloud ko user ke zyada paas laata hai."
  },
  {
    "question": "Latency (delay) ke hisaab se kaun sa order sahi hai (sabse kam se sabse zyada)?",
    "options": [
      "Cloud < Fog < Edge",
      "Fog < Cloud < Edge",
      "Edge < Fog < Cloud",
      "Edge < Cloud < Fog"
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Edge (device par) mein sabse kam delay hota hai (milliseconds). Fog (local network mein) mein thoda zyada. Cloud (door data center mein) mein sabse zyada delay hota hai."
  },
  {
    "question": "Cloud-Fog-Edge architecture mein, intelligence (processing power) ko kahan laaya jaata hai?",
    "options": [
      "Sirf Cloud mein rakha jaata hai.",
      "Cloud se neeche/paas end-user ke laaya jaata hai.",
      "Sirf Edge devices par rakha jaata hai.",
      "Network cables mein rakha jaata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Is paradigm ka idea hi hai intelligence ko central cloud se user ke nazdeek (Fog/Edge layers) laana."
  },
  {
    "question": "Fog layer ke devices ke examples kya hain? (What are examples of Fog layer devices?)",
    "options": [
      "Sirf bade cloud servers.",
      "Sirf sensors aur mobile phones.",
      "Cellular base stations, Network routers, WiFi Gateways.",
      "Sirf laptops."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Fog layer mein network ke beech ke devices aate hain jaise routers, gateways, base stations, jo thodi processing kar sakte hain."
  },
  {
    "question": "Processing ko Edge/Fog par karne ka ek mukhya fayda kya hai? (What is a main benefit of processing at Edge/Fog?)",
    "options": [
      "Zyada storage milta hai.",
      "Cost hamesha kam hoti hai.",
      "Response time kam hota hai (low latency), jo real-time applications ke liye zaroori hai.",
      "Security hamesha behtar hoti hai."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Jab processing device ke paas hoti hai, toh data ko door cloud tak bhejne ka time bach jaata hai, jisse response jaldi milta hai. Yeh real-time apps ke liye critical hai."
  },
  {
    "question": "Fog computing bandwidth ki zaroorat ko kaise kam karta hai?",
    "options": [
      "Data ko compress karke.",
      "Saara data cloud na bhejkar, use locally (edge/fog par) aggregate ya process karke.",
      "Network speed badha kar.",
      "WiFi ki jagah 5G use karke."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Fog nodes raw data ko pehle hi process kar lete hain aur sirf zaroori ya summarized information hi cloud ko bhejte hain, jisse network par load kam hota hai."
  },
  {
    "question": "Kya Fog Computing, Cloud Computing ka substitute (replacement) hai?",
    "options": [
      "Haan, Fog cloud ko replace kar dega.",
      "Nahi, dono milkar kaam karte hain; Fog real-time tasks handle karta hai, Cloud large-scale processing/storage.",
      "Haan, lekin sirf IoT ke liye.",
      "Pata nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Fog, cloud ka replacement nahi hai. Woh cloud ko complement karta hai. Fog quick, local tasks ke liye hai, jabki Cloud bade, complex tasks aur long-term storage ke liye hai."
  },
  {
    "question": "Cloud-Fog-Edge hierarchy mein hierarchical control ka kya matlab hai? (Assignment Q5)",
    "options": [
      "Edge devices sab kuch control karte hain.",
      "Fog nodes intermediate decisions lete hain, Cloud global policies manage karta hai.",
      "Cloud seedhe IoT devices ko control karta hai bina Fog ke.",
      "Koi hierarchy nahi hoti."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Ek hierarchy hoti hai: Edge quick actions leta hai, Fog local/intermediate decisions leta hai, aur Cloud poore system ki global policies, updates, aur optimization ko manage karta hai."
  },
  {
    "question": "Smart traffic light system jo live video process karta hai, uske liye Fog computing kyun best hai? (Assignment Q2)",
    "options": [
      "Kyunki Cloud mein sabse zyada power hoti hai.",
      "Kyunki Edge device video process nahi kar sakta aur Cloud mein latency zyada hogi. Fog low latency aur sufficient compute power ka balance deta hai.",
      "Kyunki Fog sabse sasta hai.",
      "Kyunki Fog mein storage zyada hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Real-time video analysis ke liye turant response (low latency) chahiye, jo Cloud nahi de sakta. Edge device shayad itna powerful na ho. Fog node (jo nazdeek hai aur thoda powerful hai) iske liye best balance hai."
  },
  {
    "question": "Jab hazaron IoT devices ek Fog node se connect hote hain, toh kaun si scalability important hoti hai? (Assignment Q4)",
    "options": [
      "Sirf ek Fog node ko upgrade karna (Vertical).",
      "Aur Fog nodes add karke load distribute karna (Horizontal).",
      "Sirf Cloud layer mein elasticity.",
      "Storage ki scalability."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Itne saare devices ka load ek akela Fog node nahi le sakta. Zaroorat padne par aur Fog nodes add karna (Horizontal scalability) aur unke beech load baantna zaroori hai."
  },
  // Resource Management & Service Placement in Cloud-Fog-Edge
  {
    "question": "Cloud-Fog-Edge environment mein Resource Management kyun zaroori hai?",
    "options": [
      "Sirf billing ke liye.",
      "Resource allocation, workload balance, provisioning, scheduling, aur QoS ko optimize karne ke liye.",
      "Devices ko count karne ke liye.",
      "Network cables manage karne ke liye."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Is complex environment mein resources (CPU, network, etc.) ko aache se manage karna zaroori hai taaki applications aache se chalein (QoS mile) aur resources waste na hon."
  },
  {
    "question": "Resource Management Approaches mein Architectures ko kin basis par classify kiya gaya hai?",
    "options": [
      "Sirf Hardware ke type par.",
      "Sirf Software ke version par.",
      "Data Flow, Control (Centralized/Distributed), aur Tenancy (Single/Multi).",
      "Sirf Cost ke basis par."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Architectures ko is basis par categorise kiya gaya hai ki data kaise move karta hai (Data Flow), control kiske paas hai (Control), aur ek resource kitne users/apps use karte hain (Tenancy)."
  },
  {
    "question": "Resource Management Approaches mein Infrastructure kya include karta hai?",
    "options": [
      "Sirf Algorithms.",
      "Sirf Applications.",
      "Hardware (devices), System Software (OS, Virtualization), aur Middleware.",
      "Sirf User Interface."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Infrastructure mein woh sabhi physical aur software layers aati hain jo Fog/Edge environment ko banati hain - hardware (jaise gateways, routers), system software (OS, hypervisor), aur middleware (jo coordination mein help karta hai)."
  },
  {
    "question": "Resource Management Approaches mein Algorithms kis liye use hote hain?",
    "options": [
      "Hardware design karne ke liye.",
      "Applications likhne ke liye.",
      "Resource Discovery, Benchmarking, Load Balancing, aur Placement jaise tasks ke liye.",
      "Billing karne ke liye."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Alag-alag algorithms use hote hain resources ko dhoondhne (Discovery), unki performance naapne (Benchmarking), kaam ko baantne (Load Balancing), aur tasks ko sahi jagah place karne (Placement) ke liye."
  },
  {
    "question": "Service Placement Problem ka primary goal kya hai? (Assignment Q6)",
    "options": [
      "Sabhi services ko Cloud par place karna.",
      "Available resources (Cloud/Fog/Edge) ko dhundhna jo application requirements ko satisfy karein, constraints ko respect karein, aur objective (jaise energy consumption minimize karna) ko optimize karein.",
      "Sabhi services ko Edge par place karna.",
      "Sirf network constraints ko dekhna."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Service Placement ka matlab hai application ke alag-alag hisson (services) ko Cloud, Fog, ya Edge nodes par is tarah se rakhna (map karna) ki saari zarooratein (requirements) poori hon, niyam (constraints) na tootein, aur koi goal (jaise kam energy use karna) achieve ho."
  },
  {
    "question": "Application Placement mein Resource constraints kya hote hain?",
    "options": [
      "Application ki programming language.",
      "Infrastructure node ki limited capabilities (CPU, RAM, storage, bandwidth).",
      "User ka location.",
      "Service ka price."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Har device (Cloud server, Fog node, Edge device) ki apni shamta (capacity) hoti hai - kitna CPU hai, kitni RAM hai. Placement karte waqt in limits ka dhyaan rakhna padta hai."
  },
  {
    "question": "Application Placement mein Network constraints kya ho sakte hain?",
    "options": [
      "Device ka color.",
      "Latency (delay), Bandwidth (speed).",
      "Operating system version.",
      "Number of users."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Jab application ke hisse alag-alag devices par hote hain, toh unke beech communication ki speed (Bandwidth) aur time lag (Latency) important constraints ban jaate hain."
  },
  {
    "question": "Application Placement mein Application constraints ka example kya hai?",
    "options": [
      "Server ka brand.",
      "Locality requirement (kuch services ko specific location par hi run karna) ya Delay sensitivity (deadline).",
      "Power consumption.",
      "Number of CPU cores."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Kuch applications ke apne niyam hote hain, jaise koi service kisi khaas jagah (locality) par hi chalni chahiye, ya koi operation ek nishchit time (deadline) mein poora hona chahiye."
  },
  {
    "question": "Service Placement Taxonomy mein Control plan design kya batata hai?",
    "options": [
      "Placement online hota hai ya offline.",
      "Placement decision Centralized (ek jagah se) hota hai ya Distributed (alag-alag jagah se).",
      "System static hai ya dynamic.",
      "Mobility support hai ya nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Yeh batata hai ki placement ka faisla kaun aur kaise le raha hai - kya koi ek central controller hai ya har node/device khud bhi decision le sakta hai."
  },
  {
    "question": "Service Placement Taxonomy mein System dynamicity kya differentiate karti hai?",
    "options": [
      "Control centralized hai ya distributed.",
      "Placement Static (ek baar ho gaya) hai ya Dynamic (badalta rehta hai).",
      "Online hai ya Offline.",
      "Mobility hai ya nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Agar placement ek baar kar diya jaata hai aur badalta nahi, toh woh Static hai. Agar woh runtime conditions ke hisaab se badalta rehta hai, toh woh Dynamic hai."
  },
  {
    "question": "Service Placement mein Optimization Objective kya ho sakta hai?",
    "options": [
      "Complexity badhana.",
      "Latency kam karna, Resource utilization badhana, Cost kam karna, Energy consumption kam karna.",
      "Number of users kam karna.",
      "Network traffic badhana."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Placement karte waqt hum kisi cheez ko optimize (sabse achha karna) chahte hain, jaise delay kam karna, ya kharcha kam karna, ya bijli bachana."
  },
  {
    "question": "Offloading technique kya karti hai?",
    "options": [
      "Server ko band kar deti hai.",
      "Server, application, ya data ko network ke edge par move karti hai.",
      "Network speed kam karti hai.",
      "Data ko delete karti hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Offloading ka matlab hai kaam (computation) ya data ko ek device se dusre par (jaise mobile se edge par, ya cloud se edge par) move karna, aksar performance ya efficiency badhane ke liye."
  },
  {
    "question": "Offloading 'From Device to Edge' kyun ki jaati hai?",
    "options": [
      "Edge devices ki capabilities badhane ke liye.",
      "User devices ki computing requirements ko augment (madad) karne ke liye edge nodes ka use karke.",
      "Cloud ki cost kam karne ke liye.",
      "Network latency badhane ke liye."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Mobile jaise devices kam powerful hote hain. Heavy kaam ko paas ke edge node par bhejkar device ki performance aur battery life improve ki jaa sakti hai."
  },
  {
    "question": "Offloading 'From Cloud to Edge' kyun ki jaati hai?",
    "options": [
      "Cloud ki storage badhane ke liye.",
      "User devices ko slow karne ke liye.",
      "Cloud mein chal rahe services ko user ke paas (edge par) laana taaki latency kam ho.",
      "Edge devices ko busy rakhne ke liye."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Agar koi cloud service (jaise video streaming ya real-time analytics) ko user ke nazdeek edge par move kar diya jaaye, toh response time (latency) kam ho jaata hai."
  },
  {
    "question": "Task offloading (Mobile Edge Computing) mein sabse bada challenge kya hai jo efficiency ko impact karta hai? (Assignment Q7)",
    "options": [
      "Unlimited bandwidth.",
      "Edge par virtualization ka na hona.",
      "Cloud mein infinite power.",
      "Wireless network conditions ka dynamic hona aur device mobility."
    ],
    "correctAnswerIndex": 3,
    "week": 9,
    "explanation": "Offloading ka fayda is baat par depend karta hai ki wireless connection kitna achha hai. Agar network baar-baar badalta hai (jaise user move kar raha hai) ya slow ho jaata hai, toh offloading ka fayda khatam ho sakta hai."
  },
  {
    "question": "Offloading mein Application Partitioning ka kya matlab hai?",
    "options": [
      "Application ko delete karna.",
      "Application ko alag-alag hisson mein todna taaki kuch hisse device par aur kuch edge/cloud par chal sakein.",
      "Application ko rename karna.",
      "Application ko update karna."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Ismein application ko tukdon (components/modules) mein baanta jaata hai aur decide kiya jaata hai ki kaun sa tukda kahan (device, edge, cloud) chalega."
  },
  {
    "question": "Offloading mein Caching Mechanisms ka kya use hai?",
    "options": [
      "CPU speed badhana.",
      "Frequently use hone waale data ya content ko edge par store karna taaki use cloud se baar-baar na laana pade.",
      "Application ko partition karna.",
      "Network ko secure karna."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Caching mein zaroori data ko user ke paas (edge par) copy karke rakh liya jaata hai, jisse access time kam ho jaata hai aur cloud tak network traffic bhi kam hota hai."
  },
  {
    "question": "Fog/Edge infrastructure mein Hardware components kya ho sakte hain?",
    "options": [
      "Sirf bade servers.",
      "Small-form-factor devices (gateways, APs, routers), commodity products (desktops, laptops, smartphones), Single-board computers (Raspberry Pi).",
      "Sirf software.",
      "Sirf network cables."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Fog/Edge mein har tarah ka hardware use ho sakta hai - chhote devices jaise Raspberry Pi, network devices jaise routers/gateways, aur normal laptops/desktops bhi."
  },
  {
    "question": "Fog/Edge mein System Software kya karta hai?",
    "options": [
      "Applications run karta hai.",
      "Hardware resources ko manage karta hai aur fog/edge applications ko distribute karta hai.",
      "Network security provide karta hai.",
      "User interface banata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "System software (jaise OS, virtualization software) hardware ko control karta hai aur applications ke liye resources manage karta hai."
  },
  {
    "question": "Fog/Edge mein Middleware ka kya role hai?",
    "options": [
      "Hardware provide karna.",
      "Operating system provide karna.",
      "System software ko complementary services (jaise coordination, orchestration, communication) provide karna.",
      "Applications develop karna."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Middleware system software aur applications ke beech mein kaam karta hai. Yeh distributed nodes ko coordinate karne, VMs/containers deploy karne, communication aadi mein madad karta hai."
  },
  {
    "question": "Volunteer Edge Computing middleware kis concept par based hai?",
    "options": [
      "Sirf dedicated edge servers use karna.",
      "Users ke devices (jaise smartphones, laptops) ke resources ko voluntarily use karna edge computation ke liye.",
      "Cloud resources ko rent par lena.",
      "Network routers ko use karna."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Ismein aam logon ke devices (jo unhone voluntarily offer kiye hain) ko milakar ek edge computing platform banaya jaata hai."
  },
  {
    "question": "Cloud Orchestration Management middleware kya karta hai?",
    "options": [
      "Sirf edge devices ko manage karta hai.",
      "Edge/Fog resources aur Cloud resources ke beech coordination aur management karta hai.",
      "Sirf network ko manage karta hai.",
      "Sirf billing ko manage karta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Yeh middleware poore Cloud-Fog-Edge system ko ek saath manage (orchestrate) karne mein madad karta hai, taaki resources efficiently use ho sakein."
  },
  {
    "question": "Resource management algorithms mein Discovery ka kya kaam hai?",
    "options": [
      "Resources ki performance measure karna.",
      "Workload ko distribute karna.",
      "Network mein available edge resources ko identify karna.",
      "Tasks ko resources par place karna."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Discovery algorithms network mein dhundhte hain ki kaun se edge devices available hain jin par kaam (workload) bheja jaa sakta hai."
  },
  {
    "question": "Resource management algorithms mein Benchmarking kya karta hai?",
    "options": [
      "Resources ko discover karta hai.",
      "Resources ki performance (CPU, storage, network) ko capture (measure) karta hai taaki placement decisions liye jaa sakein.",
      "Workload ko balance karta hai.",
      "Security check karta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Benchmarking se pata lagaya jaata hai ki kaun sa edge device kitna powerful hai ya network kitna fast hai, taaki us hisaab se use kaam diya jaa sake."
  },
  {
    "question": "Resource management algorithms mein Load Balancing ka kya objective hai?",
    "options": [
      "Sabhi tasks ko ek hi resource par bhejna.",
      "Workloads ko alag-alag resources par distribute karna taaki koi resource overload na ho.",
      "Resources ko discover karna.",
      "Network latency kam karna."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Load balancing ka maqsad hai kaam (load) ko sabhi available resources par barabar (ya efficiently) baantna."
  },
  // Cloud Federation
  {
    "question": "Cloud Federation (Federated Cloud) kya hai?",
    "options": [
      "Sirf ek hi cloud provider ka hona.",
      "Multiple external aur internal cloud services ka deployment aur management taaki business needs match ho sakein.",
      "Cloud services ko use na karna.",
      "Sirf private clouds ka group."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Federation ka matlab hai ek se zyada cloud providers (ya private/public clouds) ka milkar kaam karna, jaise ek sangh (union)."
  },
  {
    "question": "Cloud Federation ka ek motivation (prerna) kya hai?",
    "options": [
      "Vendor lock-in badhana.",
      "Resource utilization ko maximize karna ya provider ke global footprint ko expand karna.",
      "Interoperability kam karna.",
      "Cost badhana."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Providers federation isliye karte hain taaki woh apne resources ka behtar istemaal kar sakein (jaise load share karke) ya apni service ko dusre geographical areas tak pahuncha sakein."
  },
  {
    "question": "Federation ki ek characteristic (visheshta) kya hai?",
    "options": [
      "Yeh hamesha mandatory (zaroori) hota hai.",
      "Yeh ek inter-cloud organization hai jisme voluntary (ichhik) characteristics hoti hain.",
      "Ismein sirf ek hi provider hota hai.",
      "Ismein geographical separation nahi hota."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Federation mein providers apni marzi (voluntary) se hissa lete hain, un par koi dabaav nahi hota."
  },
  {
    "question": "Federation Architecture ko kis basis par classify kiya jaa sakta hai?",
    "options": [
      "Sirf cost ke basis par.",
      "Sirf location ke basis par.",
      "Level of coupling ya interoperation (Loosely coupled se Tightly coupled tak).",
      "Sirf provider ke naam par."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Architectures is baat par depend karti hain ki participating clouds aapas mein kitna closely interact (interoperate) karte hain - bilkul kam (Loosely) ya bahut zyada (Tightly)."
  },
  {
    "question": "Loosely Coupled Federation mein kya hota hai?",
    "options": [
      "Clouds ke beech full control hota hai.",
      "Clouds ke beech limited interoperation hoti hai; ek cloud ka dusre ke resources par kam control hota hai.",
      "Sirf tightly coupled clouds hote hain.",
      "Sirf ek hi cloud hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Ismein clouds aapas mein kam hi interact karte hain. Ek provider dusre ke resources ko bas basic tareeke se use kar sakta hai, zyada control nahi hota."
  },
  {
    "question": "Partially Coupled Federation mein kya alag hota hai loosely coupled se?",
    "options": [
      "Koi interoperation nahi hoti.",
      "Providers ke beech contract hota hai jo thoda zyada control aur monitoring information exchange allow karta hai.",
      "Sirf ek provider hota hai.",
      "Full control hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Ismein providers ke beech ek samjhauta (contract) hota hai, jiske tehat woh ek dusre ko thoda zyada control (jaise VM placement rules) ya detailed monitoring data share kar sakte hain."
  },
  {
    "question": "Tightly Coupled Federation ki kya pehchaan hai?",
    "options": [
      "Alag-alag administrators hote hain.",
      "Clouds normally same administration ke under hote hain; full control aur advanced features (jaise cross-site migration) possible hote hain.",
      "Koi control nahi hota.",
      "Sirf loosely coupled features hote hain."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Yeh tab hota hai jab ek hi company ke alag-alag cloud sites aapas mein judte hain. Ismein ek central management hota hai jiske paas sabhi sites par poora control hota hai aur advanced features jaise VM ko ek site se dusre par live migrate karna possible hota hai."
  },
  {
    "question": "Hybrid / Bursting architecture kya hai?",
    "options": [
      "Sirf public clouds ka federation.",
      "Sirf private clouds ka federation.",
      "On-premise infrastructure (private cloud) ko public cloud resources ke saath combine karna taaki peak demand handle ho sake.",
      "Do public clouds ka aggregation."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Ismein company apna private cloud use karti hai, lekin jab load badh jaata hai (peak demand), toh woh extra capacity ke liye public cloud ke resources use karti hai (cloud bursting). Yeh loosely coupled hota hai."
  },
  {
    "question": "Broker architecture mein broker ka kya role hai? (Assignment Q8)",
    "options": [
      "Woh khud infrastructure own karta hai.",
      "Woh ek intermediary (beech ka vyakti) hota hai jo users ke liye alag-alag public clouds se resources discover, negotiate, aur allocate karta hai.",
      "Woh sirf private clouds manage karta hai.",
      "Woh sirf monitoring karta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Broker customer aur alag-alag cloud providers ke beech kaam karta hai. Woh customer ki zaroorat ke hisaab se best provider dhundhta hai, deal karta hai, aur resources manage karta hai."
  },
  {
    "question": "Aggregated architecture mein kya hota hai?",
    "options": [
      "Ek private cloud public cloud use karta hai.",
      "Ek broker alag-alag clouds manage karta hai.",
      "Do ya zyada partner clouds apne resources ko aggregate (milakar) ek bada virtual infrastructure provide karte hain.",
      "Ek hi cloud ko alag-alag tiers mein baanta jaata hai."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Ismein kai providers milkar apne resources ko pool karte hain taaki woh users ko ek zyada bada aur capable infrastructure offer kar sakein. Yeh partially coupled ho sakta hai."
  },
  {
    "question": "Multitier architecture kaisa hota hai?",
    "options": [
      "Sirf do clouds hote hain.",
      "Ek flat structure hoti hai.",
      "Ek hierarchical arrangement hoti hai jahan ek root/top cloud OS alag-alag sites ke cloud OS ko manage karta hai.",
      "Sirf loosely coupled clouds hote hain."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Ismein ek hierarchy hoti hai. Ek main cloud manager (top tier) hota hai jo neeche ke alag-alag cloud sites (lower tiers) ko control karta hai, jaise woh ek hi cloud ho. Yeh tightly coupled hota hai."
  },
  {
    "question": "Cloud Federation ka ek major challenge kya hai? (Assignment Q9)",
    "options": [
      "Resources ki kami.",
      "Heterogeneity (alag-alag platforms, policies, pricing) ko handle karna aur trust, interoperability, SLA compliance maintain karna.",
      "Bahut simple security management.",
      "Sabhi providers ka same price hona."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Sabse badi chunauti hai alag-alag providers ke beech taalmel (coordination) baithana. Sabke technology, rules, price alag hote hain. Unke beech bharosa (trust) banana, systems ko aapas mein baat karwana (interoperability), aur SLA ko follow karwana mushkil hota hai."
  },
  {
    "question": "Hybrid Cloud Federation kya combine karti hai? (Assignment Q10)",
    "options": [
      "Sirf public clouds.",
      "Sirf private clouds.",
      "Public aur Private clouds ke resources ko, taaki flexibility mile aur security/control bhi rahe.",
      "Sirf storage resources ko."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Hybrid federation private cloud (security/control ke liye) aur public cloud (scalability/cost ke liye) dono ke fayde ko milakar (combine) use karne ka tareeka hai."
  },
  {
    "question": "Cloud bursting kis federation architecture ka example hai?",
    "options": [
      "Broker",
      "Aggregated",
      "Multitier",
      "Hybrid / Bursting"
    ],
    "correctAnswerIndex": 3,
    "week": 9,
    "explanation": "Cloud Bursting Hybrid Cloud ka hi ek use case hai, jahan private cloud se load public cloud par 'burst' hota hai jab demand badhti hai."
  },
  {
    "question": "Kaun si federation architecture typically tightly coupled hoti hai?",
    "options": [
      "Hybrid / Bursting",
      "Broker",
      "Aggregated",
      "Multitier"
    ],
    "correctAnswerIndex": 3,
    "week": 9,
    "explanation": "Multitier architecture aksar ek hi organization ke andar hoti hai aur ismein top-level manager ka neeche ke sites par full control hota hai, isliye yeh tightly coupled hoti hai."
  },
  // Miscellaneous & Review
  {
    "question": "Cloud-Fog-Edge mein, kis layer par sabse zyada devices hote hain?",
    "options": [
      "Cloud Layer (Thousands)",
      "Fog Layer (Millions)",
      "Edge Layer (Billions)",
      "Sabhi layers mein barabar."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Edge layer (jahan sensors, mobile phones, IoT devices hote hain) par arabon (Billions) devices ho sakte hain. Fog layer mein lakhon (Millions) nodes ho sakte hain, aur Cloud mein hazaron (Thousands) servers."
  },
  {
    "question": "Health Cloud-Fog-Edge case study mein, AreaGW (Area Gateway) kis layer par tha?",
    "options": [
      "Cloud (Level 0)",
      "ISP (Level 1)",
      "Fog (Level 2)",
      "Edge (Level 3/4)"
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Architecture mein Area Gateway ko Level 2 par rakha gaya tha, jo ISP aur Mobile ke beech mein aata hai, yaani yeh Fog layer ka hissa tha."
  },
  {
    "question": "Health case study mein, Fog based model mein Network Usage Cloud based model se kam kyun tha?",
    "options": [
      "Kyunki Fog mein zyada data generate hua.",
      "Kyunki Fog model mein zyadatar processing Area Gateway (Fog) par ho gayi, sirf zaroori cases mein data Cloud tak gaya.",
      "Kyunki Cloud model mein network free tha.",
      "Kyunki Fog devices wireless the."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Fog model mein Data Filtering, Processing, Event Handling sab Area Gateway par ho raha tha. Sirf Confirmatory module Cloud par tha. Isliye network ka use Cloud tak jaane ke liye bahut kam hua."
  },
  {
    "question": "Health case study mein, Cost of Execution in Cloud Fog model mein kam kyun tha?",
    "options": [
      "Kyunki Fog nodes free the.",
      "Kyunki Fog model mein Cloud par bahut kam processing hui (sirf Confirmatory module), isliye Cloud ka bill kam aaya.",
      "Kyunki Cloud model mein zyada users the.",
      "Kyunki Fog model mein data encrypt nahi tha."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Cost sirf Cloud resources ka lag raha tha. Fog model mein Cloud ka istemaal bahut kam hua, isliye cost bhi bahut kam aaya."
  },
  {
    "question": "Health case study mein, Average Latency Fog model mein constant kyun thi?",
    "options": [
      "Kyunki Cloud server bahut fast tha.",
      "Kyunki control loop ke zyadatar modules Area Gateway (Fog) par hi the, isliye users badhne par bhi Cloud tak jaane ka delay nahi laga.",
      "Kyunki Network usage bahut high tha.",
      "Kyunki sabhi modules Cloud par the."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Jo main real-time loop tha (EEG -> Client -> Filtering -> Processing -> Event Handler -> Display), uske zyadatar hisse Area Gateway par hi place kiye gaye the. Isliye user kitne bhi badh jaayein, Cloud tak jaane ki high latency is loop ko affect nahi kar rahi thi."
  },
  {
    "question": "iFogSim kya hai?",
    "options": [
      "Ek cloud provider.",
      "Ek IoT device.",
      "Ek toolkit jo Fog aur Edge computing environments ko model aur simulate karne ke liye hai.",
      "Ek network protocol."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "iFogSim ek simulation tool hai jisse researchers Fog/Edge computing scenarios ko test kar sakte hain bina asli hardware setup kiye."
  },
  {
    "question": "Resource Management infrastructure mein System Virtualization kya provide karta hai?",
    "options": [
      "Network connectivity.",
      "Virtual Machines ya Containers.",
      "Middleware services.",
      "Hardware devices."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "System Virtualization hardware ko abstract karke VMs ya Containers banane ki capability deta hai."
  },
  {
    "question": "Resource Management infrastructure mein Network Virtualization ka example kya hai?",
    "options": [
      "Virtual Machines.",
      "Containers.",
      "Software-defined Networking (SDN) & Network Function Virtualization (NFV).",
      "Operating Systems."
    ],
    "correctAnswerIndex": 2,
    "week": 9,
    "explanation": "Network Virtualization network ko software se control karne ki techniques (jaise SDN, NFV) provide karta hai."
  },
  {
    "question": "Service Placement Problem NP-Hard hai ya nahi?",
    "options": [
      "Nahi, yeh P mein hai.",
      "Haan, optimal solution dhundhna computationally bahut difficult hai.",
      "Pata nahi.",
      "Sirf agar nodes zyada hon."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Resources, constraints, aur objectives ko consider karke best placement dhundhna ek complex optimization problem hai jo NP-Hard hai, yaani bade scale par exact optimal solution nikalna bahut mushkil hai. Isliye heuristics use hote hain."
  },
  {
    "question": "Cloud Federation mein CSPs ke beech collaboration ka ek fayda kya hai?",
    "options": [
      "Competition badh jaata hai.",
      "Load balancing.",
      "Vendor lock-in badh jaata hai.",
      "Security kam ho jaati hai."
    ],
    "correctAnswerIndex": 1,
    "week": 9,
    "explanation": "Federation se providers aapas mein load share kar sakte hain. Agar ek provider ke paas zyada load aa jaaye, toh woh dusre provider ke resources use kar sakta hai."
  }
];
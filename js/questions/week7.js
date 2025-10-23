const week7Questions = [
  // Mobile Cloud Computing (MCC) - Part 1 & 2
  {
    "question": "Mobile Cloud Computing (MCC) kya combine karta hai? (What does MCC combine?)",
    "options": [
      "Sirf Cloud Computing aur Mobile Computing",
      "Cloud Computing, Mobile Computing, aur Wireless Networks",
      "Sirf Mobile Computing aur Wireless Networks",
      "Sirf Cloud Computing aur Wired Networks"
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MCC mein Cloud, Mobile devices, aur unko jodne waale Wireless Networks (jaise WiFi, 4G/5G) teeno shamil hote hain."
  },
  {
    "question": "MCC ka ek mukhya motivation (prerna) kya hai?",
    "options": [
      "Mobile devices mein unlimited battery life hona.",
      "Mobile devices mein resource challenges (jaise battery life, storage, bandwidth) hona.",
      "Desktop computers ka popular na hona.",
      "Cloud computing ka mehenga hona."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Mobile devices powerful nahi hote (limited battery, storage, processing power). MCC in limitations ko door karne mein madad karta hai cloud ki power use karke."
  },
  {
    "question": "Mobile Backend-as-a-Service (MBaaS) kya provide karta hai?",
    "options": [
      "Mobile phones ke liye hardware.",
      "Mobile app developers ko backend cloud storage aur processing se connect karne ka tareeka.",
      "Mobile operating systems.",
      "Sirf front-end development tools."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MBaaS developers ko ready-made backend services (jaise storage, user management, APIs) deta hai, taaki unhe khud ka infrastructure manage na karna pade aur woh front-end par focus kar sakein."
  },
  {
    "question": "Amazon Silk browser ya Apple Siri kiske examples hain?",
    "options": [
      "Purely mobile applications ke.",
      "Mobiles ko Cloud Computing se augment (enhance/improve) karne ke.",
      "Offline applications ke.",
      "Desktop software ke."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Silk browser processing ko cloud par karta hai, aur Siri speech recognition cloud mein karti hai. Dono hi mobile capabilities ko cloud se badha rahe hain."
  },
  {
    "question": "MCC mobile users ko cloud mein kaun si services provide karta hai?",
    "options": [
      "Sirf phone calls.",
      "Data storage aur processing services.",
      "Mobile hardware repair.",
      "Operating system updates."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MCC ka main kaam mobile users ko data store karne aur heavy processing karne ki suvidha cloud par dena hai."
  },
  {
    "question": "MCC ka ek fayda (\"Why MCC?\") kya hai?",
    "options": [
      "Mobile device ki cost badh jaati hai.",
      "Applications ko shared resources (cloud ke) use karne milte hain, jisse device ki limitations door hoti hain.",
      "Internet ki zaroorat khatam ho jaati hai.",
      "Apps sirf ek hi operating system par chalti hain."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MCC mein apps cloud ke resources use karti hain, isliye mobile ki apni kam storage ya processing power se fark nahi padta."
  },
  {
    "question": "MCC ka ek key feature (khaasiyat) kya hai?",
    "options": [
      "Sirf high-end mobile devices ko support karta hai.",
      "Applications cloud-supported hoti hain, isliye kam device resources use karti hain.",
      "Sirf offline kaam karta hai.",
      "Data sirf device par hi store hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Kyunki processing aur data cloud par hota hai, mobile device ke apne CPU aur memory par kam load padta hai."
  },
  {
    "question": "Computation ko cloud par offload karne ka ek Pro (fayda) kya hai?",
    "options": [
      "Network latency badh jaati hai.",
      "Execution faster ho sakti hai (agar cloud server tez ho).",
      "Data transfer mein battery kharch hoti hai.",
      "Internet par dependency badhti hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Agar cloud ka server mobile se zyada tez hai, toh kaam ko cloud par bhejkar jaldi (faster) execute kiya jaa sakta hai."
  },
  {
    "question": "Computation ko cloud par offload karne ka ek Con (nuksaan) kya hai?",
    "options": [
      "Mobile ki battery bachti hai.",
      "Execution hamesha fast hoti hai.",
      "Network latency (delay) se execution mein deri ho sakti hai.",
      "Mobile storage free ho jaata hai."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Data ko cloud tak bhejne aur result wapas laane mein network ki wajah se delay (latency) ho sakta hai, jisse overall time badh sakta hai. Yehi MCC ka ek major challenge bhi hai."
  },
  {
    "question": "MCC ke typical workflow mein Profiler ka kya kaam hai?",
    "options": [
      "Application ko cloud par migrate karna.",
      "Application execution ko monitor karke data collect karna (jaise execution time, power consumption).",
      "Yeh decide karna ki kaun sa part kahan execute hoga.",
      "Mobile aur cloud ke beech data sync karna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Profiler app ke chalte waqt uski performance ko monitor karta hai - kitna time laga, kitni battery kharch hui, kitna network use hua."
  },
  {
    "question": "MCC ke typical workflow mein Solver ka kya kaam hai?",
    "options": [
      "Application ki performance monitor karna.",
      "Yeh select karna ki app ka kaun sa part mobile par aur kaun sa cloud par run hoga.",
      "Code ko cloud par migrate karna.",
      "Results ko combine karna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Solver profiler se mile data ke basis par decision leta hai ki kaun se hisse ko offload karna faydemand hoga."
  },
  {
    "question": "Dynamic Runtime Offloading mein offloading ka decision kis par depend karta hai?",
    "options": [
      "Sirf app developer ki choice par.",
      "Real-time context parameters (jaise network bandwidth, latency, battery level) par.",
      "Mobile device ke brand par.",
      "Din ke samay par."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Dynamic offloading real-time conditions (jaise abhi network kaisa hai, battery kitni hai) ko dekhkar runtime mein decide karti hai ki task ko local chalana hai ya cloud par."
  },
  {
    "question": "MCC Architecture mein, mobile user ke requests mobile network se cloud tak kaise pahunchte hain?",
    "options": [
      "Satellite ke through.",
      "Bluetooth ke through.",
      "Internet ke through.",
      "USB cable ke through."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Mobile network provider (jaise Airtel, Jio) user ke request ko Internet Service Provider (ISP) ke zariye Internet par bhejta hai, jahan se woh cloud tak pahunchta hai."
  },
  {
    "question": "MCC ka ek advantage 'Extending battery lifetime' kaise hai?",
    "options": [
      "Screen brightness kam karke.",
      "Heavy computation ko cloud par offload karke, jisse mobile CPU kam use hota hai.",
      "Zyada badi battery laga kar.",
      "Apps ko background mein band karke."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Jab bhaari kaam (computation) mobile ki jagah cloud par hota hai, toh mobile ka processor kam chalta hai, jisse battery kam kharch hoti hai."
  },
  {
    "question": "MCC mein Reliability kaise improve hoti hai?",
    "options": [
      "Mobile device ko waterproof banakar.",
      "Data aur application ko cloud mein store karke, jisse device kharab hone par bhi data safe rehta hai.",
      "Antivirus install karke.",
      "Screen protector laga kar."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Jab aapka data aur apps cloud mein saved hote hain, toh agar aapka phone kho jaaye ya kharab ho jaaye, tab bhi aapka data safe rehta hai aur dusre device se access kiya jaa sakta hai."
  },
  {
    "question": "MCC mein Security aur Privacy ek bada challenge kyun hai?",
    "options": [
      "Kyunki mobile apps free hoti hain.",
      "Kyunki data ko device se cloud tak transmit karna padta hai, jise beech mein intercept kiya jaa sakta hai.",
      "Kyunki cloud servers physical hote hain.",
      "Kyunki mobile devices chote hote hain."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Jab data device se cloud jaata hai (ya wapas aata hai), toh woh network par travel karta hai. Agar connection secure na ho, toh attackers uss data ko chura sakte hain (jaise location, banking details)."
  },
  {
    "question": "Context-aware Mobile Cloud Services kya karne ki koshish karte hain?",
    "options": [
      "Sabhi users ko ek jaisi service dena.",
      "User ke local context (jaise location, network status, preferences) ko use karke Quality of Service (QoS) improve karna.",
      "Sirf location data use karna.",
      "Cloud ki cost kam karna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Ye services user ki current situation (context) - woh kahan hai, network kaisa hai, uski pasand kya hai - ko samajhkar behtar aur relevant service dene ki koshish karti hain."
  },
  {
    "question": "Cloudlet kya hai MCC mein?",
    "options": [
      "Ek bahut bada global data center.",
      "Ek mobile device jismein cloud software ho.",
      "Ek chhota data center jo mobile users ke paas (nearby) ho taaki latency kam ho.",
      "Ek wireless router."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Cloudlet ek \"mini-cloud\" hota hai jo user ke geographically nazdeek (jaise WiFi hotspot par) rakha hota hai. Isse data ko door cloud tak nahi bhejna padta, jisse latency (delay) kam ho jaati hai."
  },
  {
    "question": "Task Partitioning Problem ko solve karne ke liye kaun si mathematical technique use ki jaa sakti hai (jaisa notes mein bataya gaya hai)?",
    "options": [
      "Calculus",
      "Statistics",
      "0-1 Integer Linear Programming (ILP)",
      "Fourier Transform"
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Yeh decide karna ki method ka kaun sa hissa local chalega (variable=0) aur kaun sa remote (variable=1), energy minimize karne aur time limit mein rehne ke constraints ke saath, ek optimization problem hai jise ILP se model kiya gaya hai."
  },
  {
    "question": "Offloading se energy kab bachti hai (formula ke hisaab se)? (When is energy saved by offloading?)",
    "options": [
      "Jab communication (D) bahut zyada ho aur computation (C) kam ho.",
      "Jab computation (C) zyada ho aur communication (D) kam ho.",
      "Jab server ki speed (F) mobile se kam ho.",
      "Jab bandwidth (B) bahut kam ho."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Formula positive tabhi hoga (energy tabhi bachegi) jab computation wala part (C/M...) communication cost (Ptr * D/B) se bada ho. Yaani, calculation heavy ho aur data transfer kam ho."
  },
  {
    "question": "MAUI system mein programmer kya mark karta hai code mein?",
    "options": [
      "Har method ka color.",
      "Har method \"remoteable\" hai ya nahi.",
      "Variable ke types.",
      "Comment lines."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MAUI mein developer ko batana padta hai ki kaun se methods ko potentially cloud par bheja jaa sakta hai (unhe remoteable mark karke)."
  },
  {
    "question": "COMET system unmodified applications par kaise kaam karta hai?",
    "options": [
      "Source code ko automatically modify karke.",
      "Distributed Shared Memory (DSM) model implement karke.",
      "Sirf specific programming languages support karke.",
      "User se puch kar ki kya offload karna hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "COMET DSM ka use karta hai, jisse mobile aur server ki memory logically ek jaisi dikhti hai. Isse program ke threads ko bina code badle (unmodified) mobile aur server ke beech transparently move kiya jaa sakta hai."
  },
  {
    "question": "MCC performance ko evaluate karne ke liye kaun sa metric use hota hai?",
    "options": [
      "Sirf execution time.",
      "Sirf energy consumption.",
      "Energy Consumption, Time to Completion, Monetary Cost, Security",
      "Sirf network bandwidth."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Ek achha MCC system in sabhi cheezon ko dekhta hai: battery bachni chahiye, kaam jaldi hona chahiye, kharcha kam hona chahiye, aur data secure rehna chahiye."
  },
  {
    "question": "MUSIC framework mein Location-Time Workflow (LTW) kya model karta hai?",
    "options": [
      "Sirf user ki location.",
      "Sirf application ka workflow.",
      "Mobile application workflow ko user ki trajectory (location aur time) ke saath combine karta hai.",
      "Sirf cloud server ka load."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "LTW user ke movement (trajectory - kahan aur kab) ke saath uske dwara use kiye jaane waale application workflows ko model karta hai, taaki mobility ko dhyaan mein rakhte hue resource allocation optimize kiya jaa sake."
  },
  {
    "question": "Context-Aware Dynamic Parking case study mein, cloud ka kya role hai?",
    "options": [
      "Parking lots banana.",
      "Gaadiyon ko park karna.",
      "Parking spaces ki context information (jaise availability, road conditions) ko WSNs se collect karna, process karna, aur users tak pahunchana.",
      "Traffic police ko manage karna."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Cloud sensor data (parking khali hai ya nahi), traffic data, weather data ko collect aur analyze karta hai, aur phir users ko real-time parking information unke smartphone par deta hai."
  },
  // Fog Computing - Part 1 & 2
  {
    "question": "\"Cloud-only\" computing ka ek issue kya hai, khaas kar real-time applications ke liye?",
    "options": [
      "Unlimited bandwidth.",
      "Bahut kam latency.",
      "Communication mein time lagna (latency) aur core network mein congestion (bheed).",
      "Resources ka hamesha available hona."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Jab saara data door ke centralized cloud data center tak jaata hai, toh network delay (latency) hota hai aur agar bahut saara data ek saath jaaye toh network jam (congestion) bhi ho sakta hai."
  },
  {
    "question": "Fog Computing ka concept kya hai?",
    "options": [
      "Data aur processing ko sirf central cloud mein rakhna.",
      "Data, processing, aur applications ko network edge ke devices (user ke paas) par concentrate karna.",
      "Internet ko replace karna.",
      "Sirf storage provide karna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog computing cloud ki power ko user ke nazdeek (network edge) laata hai. Processing user ke paas ke devices (jaise router, gateway) par hoti hai."
  },
  {
    "question": "Fog Computing term kis company ne introduce kiya tha?",
    "options": [
      "Google",
      "Microsoft",
      "Cisco Systems",
      "Amazon"
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Yeh term Cisco ne IoT ke context mein introduce kiya tha."
  },
  {
    "question": "Fog computing \"intelligence\" ko kahan laata hai?",
    "options": [
      "Sirf cloud data center mein.",
      "Cloud se neeche ground/end-user ke paas (close to the ground).",
      "Sirf mobile devices mein.",
      "Underwater cables mein."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog ka idea hi hai intelligence (processing power) ko cloud se user ke nazdeek laana."
  },
  {
    "question": "Fog computing bandwidth ki zaroorat ko kaise kam karta hai?",
    "options": [
      "Data ko compress karke.",
      "Har bit ko cloud par na bhejkar, use edge par aggregate/process karke.",
      "Zyada bandwidth khareed kar.",
      "Wireless ki jagah wired connection use karke."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Saara raw data cloud bhejne ki bajaye, Fog use locally process ya filter kar leta hai, aur sirf zaroori information hi aage bhejta hai, jisse bandwidth ki bachat hoti hai."
  },
  {
    "question": "Fog Computing ka ek enabler (saksham banane wali technology) kya hai?",
    "options": [
      "Mainframe computers",
      "Dial-up modems",
      "Virtualization / Containers (like Docker)",
      "Floppy disks"
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Edge devices par applications run karne ke liye Virtualization ya lightweight Containers (jaise Docker) bahut madad karte hain, kyunki yeh overhead kam karte hain."
  },
  {
    "question": "Kya Fog Computing, Cloud Computing ka replacement hai?",
    "options": [
      "Haan, Fog cloud ko poori tarah replace kar dega.",
      "Nahi, Fog cloud ko edge tak extend karta hai aur real-time apps mein madad karta hai.",
      "Haan, lekin sirf IoT devices ke liye.",
      "Pata nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog, cloud ka replacement nahi hai, balki uska saath (complement) deta hai. Fog local, quick processing karta hai, jabki large-scale analysis aur storage ke liye cloud zaroori hai."
  },
  {
    "question": "Fog ka Cloud se mukhya antar (distinction) kya hai?",
    "options": [
      "Fog zyada centralized hai.",
      "Fog ki end users se proximity (nazdeeki), geographical distribution, aur mobility support.",
      "Cloud mein latency kam hoti hai.",
      "Fog sirf wired connection use karta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog user ke zyada paas hota hai, geographically zyada faila hua hota hai (cloud data centers kam hote hain), aur mobility ko behtar support karta hai."
  },
  {
    "question": "Fog computing ka sabse bada advantage kya hai?",
    "options": [
      "Unlimited storage.",
      "Low latency aur location awareness, jo real-time applications ke liye zaroori hai.",
      "High bandwidth requirement.",
      "Centralized control."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Processing user ke paas hone se response time (latency) bahut kam ho jaata hai, jo real-time apps (jaise connected cars, industrial control) ke liye bahut important hai."
  },
  {
    "question": "Fog computing mein ek security issue kya hai?",
    "options": [
      "Servers ka overheat hona.",
      "Authentication alag-alag levels (gateways, fog nodes) par karna.",
      "Data ka encrypt na ho pana.",
      "Limited storage space."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Kyunki data alag-alag jagah (edge devices, fog nodes) par process ho raha hai, har jagah proper authentication (sahi user/device ki pehchaan) ensure karna ek challenge hai."
  },
  {
    "question": "Fog Computing cloud ki kaun si limitation ko address karta hai?",
    "options": [
      "Low storage capacity.",
      "High latency aur high bandwidth requirement.",
      "Lack of scalability.",
      "Complicated billing."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog, cloud ki latency (delay) ki samasya ko door karta hai processing paas laakar, aur bandwidth ki zaroorat kam karta hai data ko locally process karke."
  },
  {
    "question": "Fog aur Cloud ke beech Latency ka comparison kaisa hai (table ke anusaar)?",
    "options": [
      "Cloud: Low, Fog: High",
      "Cloud: High, Fog: Low",
      "Dono mein Low",
      "Dono mein High"
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Cloud (door hone ke kaaran) mein latency High hoti hai, jabki Fog (nazdeek hone ke kaaran) mein latency Low hoti hai."
  },
  {
    "question": "Fog aur Cloud ke beech Geographical Distribution ka comparison kaisa hai?",
    "options": [
      "Cloud: Distributed, Fog: Centralized",
      "Cloud: Centralized, Fog: Distributed",
      "Dono Distributed hain.",
      "Dono Centralized hain."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Cloud data centers kam jagah par hote hain (Centralized), jabki Fog nodes har jagah phaile ho sakte hain (Distributed)."
  },
  {
    "question": "Smart Traffic Lights kiska use-case hai?",
    "options": [
      "Sirf Cloud Computing ka.",
      "Fog Computing ka.",
      "Mobile Cloud Computing ka.",
      "Grid Computing ka."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Smart traffic lights ko real-time mein local traffic condition ke hisaab se adjust hona padta hai, jiske liye low latency zaroori hai. Isliye yeh Fog Computing ka achha example hai."
  },
  {
    "question": "Connected Vehicle (CV) applications ke liye Fog computing kyun faydemand hai?",
    "options": [
      "Kyunki gaadiyan stationary hoti hain.",
      "Kyunki Fog geo-distribution, mobility support, location awareness, aur low latency provide karta hai.",
      "Kyunki Fog mein storage zyada hoti hai.",
      "Kyunki Fog sirf wireless communication use karta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Gaadiyon ko chalte waqt (mobility) aas-paas ki information (location awareness) turant (low latency) chahiye hoti hai safety aur traffic updates ke liye. Fog yeh sab provide karta hai."
  },
  {
    "question": "Fog Computing mein Resource Management ka ek challenge kya hai?",
    "options": [
      "Resources ka hamesha idle rehna.",
      "Applications ke beech proper resource allocation karna taaki end-to-end latency bani rahe.",
      "Sirf ek hi application run karna.",
      "Security ki chinta na karna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog nodes par limited resources hote hain. Alag-alag real-time applications ke beech in resources ko baantna (allocate karna) taaki sabki latency requirement poori ho, ek mushkil kaam hai."
  },
  {
    "question": "Agar koi fog node unresponsive ho jaaye toh kya challenge aata hai?",
    "options": [
      "Cloud data center band ho jaata hai.",
      "Latency compromise hoti hai aur execution ko migrate karne ki zaroorat pad sakti hai.",
      "Network bandwidth badh jaati hai.",
      "User ko naya device khareedna padta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Agar processing karne wala fog node fail ho jaaye, toh application ka response time (latency) badh jaayega. Uske kaam ko kisi doosre node par move (migrate) karna pad sakta hai."
  },
  // Geospatial Cloud
  {
    "question": "Geospatial Information kya hoti hai?",
    "options": [
      "Sirf shehron ke naam.",
      "Information jo Earth ki surface par locations se explicitly linked ho.",
      "Historical dates.",
      "Scientific formulas."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Aisi koi bhi jaankari jiska seedha sambandh prithvi par kisi jagah (location) se ho, use Geospatial Information kehte hain."
  },
  {
    "question": "Geographic Information System (GIS) kya karta hai?",
    "options": [
      "Sirf maps display karta hai.",
      "Geospatial data ko capture, store, query, analyze, aur display karta hai.",
      "Weather forecast karta hai.",
      "Satellite banata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "GIS ek computer system hai jo location-based data ko har tarah se handle karta hai - data lena, store karna, uspar sawaal puchna (query), uska vishleshan (analysis) karna, aur use dikhana (display)."
  },
  {
    "question": "Traditional GIS ke challenges kya hain jo Geospatial Cloud solve karta hai?",
    "options": [
      "Data ka chhota size.",
      "Data intensive, Computation Intensive, Variable Load, Reliability needs.",
      "Kam network usage.",
      "Sirf ek user ka hona."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Geospatial data bahut bada (Data intensive) hota hai aur uski processing heavy (Computation intensive) hoti hai. Cloud apni scalability aur power se in challenges ko handle karta hai."
  },
  {
    "question": "Alag-alag departments dwara develop kiye gaye GIS layers mein Heterogeneity Issue kya hai?",
    "options": [
      "Sabhi layers ek jaise dikhte hain.",
      "Alag-alag software aur systems use hone ke kaaran data share karna mushkil hota hai.",
      "Data ki kami hoti hai.",
      "Sabhi data ek hi format mein hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Jab har department apna alag system use karta hai, toh unke data formats alag ho sakte hain, jisse ek doosre ke saath data exchange karna (interoperability) mushkil ho jaata hai."
  },
  {
    "question": "Spatial Data Infrastructure (SDI) ka kya matlab hai?",
    "options": [
      "Sirf spatial data store karna.",
      "Ek coordinated framework (policy, standards, access) jisse spatial data ko discover, evaluate, aur use kiya jaa sake.",
      "Ek specific GIS software.",
      "Ek map printing service."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "SDI ek poora infrastructure (sirf technology nahi, balki policies aur standards bhi) hai jo location-based data ko sabke liye (government, business, public) accessible aur usable banata hai."
  },
  {
    "question": "Geospatial Cloud ki zaroorat kyun hai? (Why is Geospatial Cloud needed?)",
    "options": [
      "Kyunki geospatial data kam ho raha hai.",
      "Huge data volume, need for services, evolving standards, data sharing needs, lack of expertise, cost reduction.",
      "Kyunki internet slow ho gaya hai.",
      "Kyunki maps ki zaroorat nahi rahi."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Bahut bada data, complex services ki zaroorat, data share karne ki ichha, infrastructure manage karne ki expertise ki kami, aur cost bachane ki zaroorat - yeh sab Geospatial Cloud ko zaroori banate hain."
  },
  {
    "question": "Geospatial Cloud Model mein data sources kahan ho sakte hain?",
    "options": [
      "Sirf cloud ke andar central repository mein.",
      "Sirf cloud ke bahar external services (WFS, WMS) se.",
      "Cloud ke andar central repository mein aur external data services se dono.",
      "Sirf user ke local machine par."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Geospatial Cloud data cloud ke andar bhi rakh sakta hai aur bahar ke standard web services (jaise WMS/WFS) se bhi integrate kar sakta hai."
  },
  {
    "question": "Geospatial Cloud mein Interoperability kyun important hai?",
    "options": [
      "Taaki maps sundar dikhein.",
      "Taaki alag-alag sources se data ko exchange aur process kiya jaa sake (Data, Service, Security levels par).",
      "Taaki storage cost kam ho.",
      "Taaki sirf ek hi software use ho."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Interoperability (alag-alag systems ka aapas mein kaam kar paana) zaroori hai taaki data ko consume kiya jaa sake (Data level), services ko exchange kiya jaa sake (Service level), aur yeh sab securely ho (Security level)."
  },
  {
    "question": "Geospatial Cloud ka ek major security concern kya hai?",
    "options": [
      "Data ka chhota size.",
      "Multi-tenancy aur data/applications par lack of complete control.",
      "Slow network speed.",
      "Limited software options."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Multi-tenancy (ek hi infrastructure par kayi users) aur provider par poora control na hona hamesha security aur data privacy ke liye chinta ka vishay rehta hai."
  },
  // Assignment 7 - Concepts Review
  {
    "question": "(Assignment Q1) MCC ka ek major challenge kya hai jo user experience ko impact karta hai?",
    "options": [
      "Mobile devices ka sasta hona.",
      "Network latency aur dependency.",
      "Apps ka free hona.",
      "Battery ka zyada chalna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "MCC Internet par bahut depend karta hai. Agar network slow (high latency) ya unavailable hai, toh cloud-based app kaam nahi karegi ya bahut dheere chalegi."
  },
  {
    "question": "(Assignment Q2) Jab user kahin se bhi mobile apps aur data access kar paata hai, toh yeh kaun si cloud characteristic hai?",
    "options": [
      "Elasticity",
      "Location independence",
      "On-demand self-service",
      "Resource pooling"
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Location Independence ka matlab hai ki aap kahin se bhi service access kar sakte hain, bina is baat ki chinta kiye ki server physically kahan rakha hai."
  },
  {
    "question": "(Assignment Q3) Dynamic routine offloading mein decision kis par based hota hai?",
    "options": [
      "Hamesha cloud par offload karna.",
      "Real-time context parameters (bandwidth, latency, battery).",
      "Device ka colour.",
      "App ka icon."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Dynamic offloading current situation (network kaisa hai, battery kitni hai, etc.) ko dekh kar decide karta hai ki offload karna hai ya nahi."
  },
  {
    "question": "(Assignment Q4) Cloudlet ka main purpose kya hai MCC mein?",
    "options": [
      "Global cloud servers ko replace karna.",
      "Mobile device ki storage badhana.",
      "Mobile users ke paas ek small-scale data center ki tarah kaam karna (low latency ke liye).",
      "Wireless connection ki zaroorat khatam karna."
    ],
    "correctAnswerIndex": 2,
    "week": 7,
    "explanation": "Cloudlet ek mini data center hai jo user ke nazdeek hota hai taaki offloading mein kam delay (low latency) lage."
  },
  {
    "question": "(Assignment Q5) MCC mein data transmission ke dauraan ek major security concern kya hai?",
    "options": [
      "Battery drain.",
      "Data confidentiality aur privacy.",
      "Device ka garam hona.",
      "App ka size badhna."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Jab data device se cloud (ya wapas) jaata hai, toh uski confidentiality (guptata) aur privacy ko खतरा (risk) rehta hai ki koi use intercept na kar le."
  },
  {
    "question": "(Assignment Q6) Fog Computing ka Cloud Computing par key advantage kya hai?",
    "options": [
      "Zyada centralization.",
      "Real-time applications (jaise healthcare monitoring, autonomous vehicles) ke liye behtar support (low latency ke kaaran).",
      "Infinite storage.",
      "Network ki zaroorat nahi."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog processing ko user ke paas laakar latency kam karta hai, jisse yeh real-time applications (jinmein turant response chahiye) ke liye Cloud se behtar hai."
  },
  {
    "question": "(Assignment Q7) Fog Computing mein data processing aam taur par kahan hoti hai?",
    "options": [
      "Sirf central cloud data centers mein.",
      "Edge devices ya intermediate nodes (jaise routers, gateways, local servers) par.",
      "Sirf end-user ke mobile device par.",
      "Satellites par."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Fog ka matlab hi hai processing ko edge (kinare) par yaani data source ke nazdeek ke devices par karna."
  },
  {
    "question": "(Assignment Q8) Geospatial Cloud bade spatial data analysis ko enable karta hai, lekin kya traditional desktop GIS petabyte-scale data ko efficiently handle kar sakta hai?",
    "options": [
      "Haan, desktop GIS kaafi hai.",
      "Nahi, Geospatial cloud zaroori hai bade data ke liye.",
      "Dono hi handle nahi kar sakte.",
      "Sirf agar data compressed ho."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Traditional desktop GIS ki resource limitations hoti hain. Petabyte-scale (bahut bada) data ko efficiently process karne ke liye Geospatial Cloud ke distributed resources ki zaroorat padti hai."
  },
  {
    "question": "(Assignment Q9) Geospatial Cloud mein satellite imagery jaise spatial big data ko process karne mein sabse bada challenge kya hai?",
    "options": [
      "Data mein interest ki kami.",
      "High computational demand aur storage requirements.",
      "GIS tools ka cloud par na chal pana.",
      "Spatial data standards ka na hona."
    ],
    "correctAnswerIndex": 1,
    "week": 7,
    "explanation": "Satellite images aur dusra spatial data bahut bada (massive) hota hai aur uski processing mein bahut zyada computation power aur storage lagti hai, jo cloud ke liye bhi ek challenge hai."
  }
];
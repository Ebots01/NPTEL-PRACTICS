const week8Questions = [
  // Docker Containers
  {
    "question": "Docker ka main purpose kya hai developers ke liye? (What is Docker's main purpose for developers?)",
    "options": [
      "Operating System banana.",
      "Applications ko develop karna, ship karna (containers mein), aur kahin bhi run karna.",
      "Hardware design karna.",
      "Network security provide karna."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Docker ka aim hai app development ko aasan banana, app ko container mein pack karke kahin bhi bhejna (ship) aur use kahin bhi (laptop, server, cloud) chalana."
  },
  {
    "question": "Physical shipping mein containers ka use software \"shipping\" mein Docker ke use se kaise milta hai? (How is the use of containers in physical shipping analogous to Docker?)",
    "options": [
      "Dono blue color ke hote hain.",
      "Jaise shipping container alag-alag saaman ko standard box mein pack karta hai, Docker alag-alag software ko dependencies ke saath standard container mein pack karta hai.",
      "Dono paani mein tairte hain.",
      "Dono ko chalane ke liye train chahiye."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Jaise ek standard shipping container mein kuch bhi (car, piano, barrels) daal kar kahin bhi (truck, train, ship) bhej sakte hain, waise hi Docker container mein kisi bhi app ko uski zaroori files ke saath pack karke kahin bhi (developer machine, testing server, cloud) chala sakte hain."
  },
  {
    "question": "Docker ka ek feature kya hai jo development size ko kam karta hai?",
    "options": [
      "Bade virtual machines use karna.",
      "Operating system ka chhota footprint provide karna via containers.",
      "Source code ko compress karna.",
      "Zyada hardware use karna."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Containers, VMs ki tarah poora OS nahi chalate, balki host OS ka kernel share karte hain, isliye unka size (footprint) bahut chhota hota hai."
  },
  {
    "question": "Docker Engine ka kya kaam hai?",
    "options": [
      "Docker images host karna.",
      "Mac OS par container run karna.",
      "Docker images build karna aur containers create karna.",
      "Multiple containers waali application define karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Docker Engine woh core component hai jo image banane (build) aur us image se container chalane (create/run) ka kaam karta hai."
  },
  {
    "question": "Docker Hub kya hai?",
    "options": [
      "Ek operating system.",
      "Ek hypervisor.",
      "Ek registry jo Docker images ko host karti hai.",
      "Ek programming language."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Docker Hub ek online library (registry) hai jahan log apni Docker images store aur share karte hain."
  },
  {
    "question": "Traditional Virtualization mein, Guest OS kiske upar chalta hai?",
    "options": [
      "Seedhe Server Hardware par.",
      "Host OS par.",
      "Hypervisor par.",
      "Docker Engine par."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "VMs mein, Hypervisor (jaise VMWare) Host OS ke upar (ya seedhe hardware par) chalta hai, aur Guest OS us Hypervisor ke upar chalta hai."
  },
  {
    "question": "Docker Architecture mein, Applications kiske upar chalti hain?",
    "options": [
      "Guest OS ke upar.",
      "Hypervisor ke upar.",
      "Docker Engine ke upar (jo Host OS par chalta hai).",
      "Seedhe Server Hardware par."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Docker mein Hypervisor ya alag Guest OS nahi hota. Apps seedhe Docker Engine ke manage kiye gaye containers mein chalti hain, aur Engine Host OS par chalta hai."
  },
  {
    "question": "Container kya hai? (What is a container?)",
    "options": [
      "Ek physical server.",
      "App layer par ek abstraction jo code aur dependencies ko package karta hai.",
      "Ek operating system.",
      "Ek hypervisor."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Container ek package hai jismein application ka code aur uski saari zaroori files (dependencies) band hoti hain, taaki woh kahin bhi chal sake."
  },
  {
    "question": "Docker Image kya hai?",
    "options": [
      "Ek chalta hua container.",
      "Ek lightweight, stand-alone, executable package jisme software chalane ke liye sab kuch (code, runtime, libraries) ho.",
      "Host operating system.",
      "Ek virtual machine file."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Image ek template ya blueprint jaisa hai. Yeh ek band (stand-alone) package hai jisme app ko chalane ke liye har zaroori cheez hoti hai."
  },
  {
    "question": "Docker Container (runtime mein) kya hai?",
    "options": [
      "Ek template file.",
      "Ek Image ka runtime instance (jab image ko execute kiya jaata hai).",
      "Ek backup file.",
      "Host OS ka part."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Jab aap Image ko run karte hain, toh woh memory mein jo chalti hui cheez banti hai, use Container kehte hain. Yeh image ka live/running version hai."
  },
  {
    "question": "Containers aur VMs mein performance ka kya comparison hai?",
    "options": [
      "VMs ki performance behtar hoti hai.",
      "Containers ki performance behtar hoti hai kyunki woh host machine ke kernel par natively run karte hain.",
      "Dono ki performance barabar hoti hai.",
      "Containers sirf low-performance tasks ke liye hain."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "VMs ko resources hypervisor ke through virtually milte hain. Containers seedhe host OS ke kernel ko use karte hain, isliye unka overhead kam hota hai aur performance native process jaisi hoti hai."
  },
  {
    "question": "Docker containers itne lightweight kyun hote hain VMs ke comparison mein?",
    "options": [
      "Kyunki woh zyada RAM use karte hain.",
      "Kyunki woh Host OS ka kernel share karte hain aur unhe apna OS nahi chahiye hota.",
      "Kyunki unka code optimized hota hai.",
      "Kyunki woh physical hardware use nahi karte."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Sabse bada reason hai ki containers ko apna alag Operating System nahi chalana padta. Woh host machine ka hi OS kernel share kar lete hain, jisse size aur overhead bahut kam ho jaata hai."
  },
  {
    "question": "Dockerfile kya hai?",
    "options": [
      "Ek chalta hua container.",
      "Ek Docker image.",
      "Ek build script jisse images automatically create ki jaati hain.",
      "Docker Hub ka user manual."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Dockerfile ek text file hoti hai jismein instructions likhi hoti hain ki Docker image ko kaise banaya (build) jaaye."
  },
  {
    "question": "Kaun si Docker command local image ko delete karne ke liye use hoti hai?",
    "options": [
      "docker rm",
      "docker rmi",
      "docker stop",
      "docker pull"
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "rmi ka matlab hai Remove Image. Yeh command aapke machine par local Docker image ko delete karti hai. docker rm container ko remove karti hai."
  },
  {
    "question": "Docker ka istemaal \"works on my machine\" problem ko solve karne mein kaise madad karta hai?",
    "options": [
      "Sabhi developers ko same machine dekar.",
      "Application aur uski dependencies ko container mein package karke, jo kahin bhi consistently run hota hai.",
      "Internet speed badha kar.",
      "Code ko automatically debug karke."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Docker app aur uski sabhi zarooraton ko ek saath container mein band kar deta hai. Yeh container developer ki machine par, testing machine par, ya production server par ek jaisa hi chalta hai, isliye \"mere machine par toh chalta hai\" wali problem khatam ho jaati hai."
  },
  // Green Cloud
  {
    "question": "Green Computing ka kya matlab hai?",
    "options": [
      "Computers ko green color se paint karna.",
      "Computers aur unke resources ka environmentally responsible aur eco-friendly use.",
      "Sirf solar power use karna.",
      "Purane computers ko recycle karna."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Green Computing ka matlab hai computers ko is tarah se design, manufacture, use, aur dispose karna ki environment par unka negative impact kam se kam ho."
  },
  {
    "question": "Green Cloud Computing ka kya vision hai?",
    "options": [
      "Sirf computing infrastructure ko efficiently use karna.",
      "Sirf energy consumption minimize karna.",
      "Efficient processing/utilization ke saath-saath energy consumption ko minimize karna.",
      "Sirf CO2 emissions kam karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Green Cloud ka goal dohra (dual) hai: computing ko efficient banana aur saath hi bijli ki khapat (energy consumption) ko kam karna."
  },
  {
    "question": "IT industry duniya ke total CO2 emissions ka kitna percent contribute karti hai (Gartner Report 2007 ke anusaar)?",
    "options": [
      "0.5%",
      "2%",
      "10%",
      "20%"
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "2007 ki report ke mutabik, IT industry lagbhag 2% global CO2 emissions ke liye zimmedar thi."
  },
  {
    "question": "Data centers mein energy consumption kyun important hai?",
    "options": [
      "Kyunki woh bahut kam energy use karte hain.",
      "Kyunki energy cost data center ke operational expenses ka bada hissa hai aur iska environmental impact bhi hai.",
      "Kyunki servers free mein aate hain.",
      "Kyunki energy consumption performance badhati hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Data centers bahut zyada bijli use karte hain (servers + cooling), jisse operating cost badhta hai aur CO2 emissions bhi hote hain."
  },
  {
    "question": "Ek typical data center mein sabse zyada energy kahan kharch hoti hai?",
    "options": [
      "Lights mein.",
      "Cooling system (approx 45%) aur IT Equipment (approx 40%) mein.",
      "Power distribution (approx 15%) mein.",
      "Security systems mein."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Lagbhag 45% bijli cooling mein aur 40% IT equipment (servers, storage, network) ko chalane mein kharch hoti hai. Power distribution mein bhi 15% lag jaati hai."
  },
  {
    "question": "DC Server Energy Model ($P = P_{fixed} + P_f * f^3$) mein $P_{fixed}$ kya represent karta hai?",
    "options": [
      "Sirf CPU ki power.",
      "Memory modules, disks, I/O resources jaise components ki power jo CPU frequency se independent hai.",
      "Cooling system ki power.",
      "Network switch ki power."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "$P_{fixed}$ woh minimum power hai jo server tab bhi consume karta hai jab CPU idle ho. Yeh CPU ke alawa baaki components (memory, disk etc.) ki wajah se hoti hai."
  },
  {
    "question": "Idle server (jab CPU load zero ho) kitni power consume karta hai peak load ke comparison mein?",
    "options": [
      "Lagbhag 10%",
      "Lagbhag 33%",
      "Lagbhag 66%",
      "Lagbhag 100%"
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Chinta ki baat yeh hai ki server jab koi kaam nahi kar raha hota (idle), tab bhi woh apni peak power ka lagbhag 66% (do-tihaai) consume karta rehta hai. Isliye servers ko band karna zaroori hai jab use na ho."
  },
  {
    "question": "DC Network Switch ke energy model mein kaun sa component sabse zyada power leta hai?",
    "options": [
      "Chassis (approx 36%)",
      "Linecards (approx 53%)",
      "Port transceivers (approx 11%)",
      "Power supply unit."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Switch ki power consumption mein sabse bada hissa Linecards (jahan ports hote hain) ka hota hai, lagbhag 53%."
  },
  {
    "question": "Green Cloud ka focus performance aur energy efficiency ke beech kya balance karna hai?",
    "options": [
      "Sirf performance maximize karna.",
      "Sirf energy minimize karna.",
      "Energy efficiency ke liye optimize karna, saath hi high service level performance maintain karna.",
      "Dono ko ignore karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Green Cloud ka maqsad sirf bijli bachana nahi hai. Goal hai bijli bhi bachana aur saath hi yeh bhi ensure karna ki application ki performance kharab na ho."
  },
  {
    "question": "Power Usage Effectiveness (PUE) ka formula kya hai?",
    "options": [
      "Power Delivered / Overall Power",
      "Overall Power / Power Delivered",
      "Overall Power * Power Delivered",
      "Power Delivered / (Overall Power - Power Delivered)"
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "PUE yeh naapta hai ki data center kitna efficient hai. Yeh Total facility power (Overall Power) ko IT equipment dwara use ki gayi power (Power Delivered) se divide karke nikala jaata hai. Ideal PUE 1.0 hota hai."
  },
  {
    "question": "Green Cloud Architecture mein Green Broker ka kya kaam hai?",
    "options": [
      "Sirf user ko bill bhejna.",
      "User ki requirement analyze karna, services ka cost aur carbon footprint calculate karna, aur carbon-aware scheduling karna.",
      "Hardware ko cool karna.",
      "Physical servers manage karna."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Green Broker ek intelligent middleman hai jo na sirf best service choose karta hai, balki yeh bhi dekhta hai ki service environmentally friendly (kam carbon emission wali) ho."
  },
  {
    "question": "Green Middleware mein Green PaaS kya involve karta hai?",
    "options": [
      "Sirf energy efficient hardware dena.",
      "Green Profiler, Power Capping, Green Compiler, Green Resource Allocation jaise tools/platforms dena.",
      "Sirf green software (SaaS) dena.",
      "Operating system ko green banana."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Green PaaS developers ko aise tools aur platform features deta hai jisse woh energy-efficient applications bana sakein aur unhe energy-efficient tareeke se manage kar sakein (jaise Power Capping se maximum power limit set karna)."
  },
  // Sensor Cloud
  {
    "question": "Sensor Cloud ki motivation (prerna) kya hai?",
    "options": [
      "Sensors ka mehenga hona.",
      "Sensing technologies ka badhta adoption aur Cloud ki Big Data handling capability ko combine karna.",
      "Internet ka slow hona.",
      "Cloud storage ki kami."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Aajkal har jagah sensors lag rahe hain jo bahut data generate karte hain. Cloud is 'Big Data' ko handle kar sakta hai. Sensor Cloud in dono ko milata hai."
  },
  {
    "question": "Traditional Wireless Sensor Networks (WSNs) ki ek limitation kya hai?",
    "options": [
      "Woh bahut scalable hote hain.",
      "Alag-alag networks aapas mein aasaani se connect ho jaate hain.",
      "Sensor data ko alag-alag user groups ke beech aasaani se share nahi kiya jaa sakta.",
      "Unmein computation power bahut zyada hoti hai."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Aksar WSNs isolated hote hain aur unka data specific application ke liye hota hai, jise dusre logon ya apps ke saath share karna mushkil hota hai."
  },
  {
    "question": "Cloud Computing mein kya kami hai jise Sensor Cloud poora karta hai? (What is missing in Cloud that Sensor Cloud adds?)",
    "options": [
      "Storage capacity.",
      "Processing power.",
      "Physical duniya se real-time information lene ki capability (sensing capability).",
      "Network connectivity."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Cloud bahut powerful hai, lekin use asli duniya (physical world) mein kya ho raha hai, iski real-time jaankari chahiye. Sensors yeh jaankari provide karte hain."
  },
  {
    "question": "Sensor Cloud Computing ki definition kya hai?",
    "options": [
      "Sirf sensors ka network.",
      "Ek infrastructure jo sensors ko physical/cyber interface ki tarah use karta hai, cloud ko backbone, aur internet ko communication medium.",
      "Sirf cloud storage.",
      "Mobile devices ka network."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Sensor Cloud ek poora system hai jismein sensors data collect karte hain, Internet data transfer karta hai, aur Cloud data ko process/store karta hai."
  },
  {
    "question": "Sensor Cloud ka ek fayda kya hai? (What is an advantage of Sensor Cloud?)",
    "options": [
      "Sensor data ko share karna mushkil banata hai.",
      "Different networks (jo bade geographical area mein phaile hain) ko connect karke multiple users dwara use karne deta hai.",
      "Sirf ek hi application ko support karta hai.",
      "Sensors ki cost badha deta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Sensor Cloud alag-alag sensor networks ko ek saath laata hai aur unke data ko cloud platform par multiple users aur applications ke liye available karata hai."
  },
  {
    "question": "Sensor-Cloud Framework mein Sensor-Cloud Proxy ka kya kaam hai?",
    "options": [
      "Physical sensors ko manage karna.",
      "User interface provide karna.",
      "Sensor resources ko cloud services ki tarah expose karna aur unhe manage karna.",
      "Network bandwidth manage karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Sensor-Cloud Proxy ek interface ki tarah kaam karta hai jo sensors ko cloud se jodta hai aur unke data/capabilities ko standard cloud services ki tarah available karata hai."
  },
  {
    "question": "Sensor Network Proxy ki zaroorat kab padti hai?",
    "options": [
      "Jab sensors cloud se directly connected hon.",
      "Jab sensor resources ka cloud se direct connection na ho.",
      "Jab sirf virtual sensors use ho rahe hon.",
      "Jab data bahut chhota ho."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Agar koi sensor network (jaise local WSN) seedhe internet/cloud se nahi jud sakta, toh Sensor Network Proxy beech mein aata hai jo us network se data collect karke Sensor-Cloud Proxy tak pahunchata hai."
  },
  {
    "question": "Sensor Network Proxy, Sensor Network ko kahan se manage karta hai?",
    "options": [
      "Seedhe physical sensor se.",
      "Sensor-Cloud Interface se (via Sensor Network Proxy).",
      "User ke mobile phone se.",
      "Cloud storage se."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Management commands Sensor-Cloud Interface se aati hain jo Sensor Network Proxy ke through actual sensor network tak pahunchti hain."
  },
  {
    "question": "Virtual Sensor kya hota hai?",
    "options": [
      "Ek physical sensor ka naya brand.",
      "Ek physical sensor ka emulation (nakal) jo apna data underlying physical sensor(s) se leta hai.",
      "Ek software application.",
      "Ek network protocol."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Virtual Sensor ek software representation hai. Yeh asli sensor(s) se data lekar use process karke ya waise hi user ko provide karta hai, asli sensor ki details chhupa kar."
  },
  {
    "question": "Virtual Sensor ki One-to-Many configuration mein kya hota hai?",
    "options": [
      "Ek virtual sensor kayi physical sensors se data leta hai.",
      "Ek physical sensor kayi virtual sensors ko data deta hai.",
      "Har physical sensor ka ek hi virtual sensor hota hai.",
      "Virtual sensors aapas mein data share karte hain."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Ismein ek hi asli sensor ka data alag-alag users ke liye alag-alag virtual sensors dwara represent kiya jaata hai. Asli sensor shared hota hai."
  },
  {
    "question": "Virtual Sensor ki Many-to-One configuration kab use hoti hai?",
    "options": [
      "Jab ek hi sensor ka data chahiye ho.",
      "Jab user ko ek region se aggregated data chahiye ho jo kayi physical sensors se aata hai.",
      "Jab virtual sensors ko group karna ho.",
      "Jab physical sensors offline hon."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Agar user ko poore area ka average temperature chahiye, toh kayi physical temperature sensors (Many) ka data lekar ek single virtual sensor (One) provide karega."
  },
  {
    "question": "Derived Sensor configuration kya hoti hai?",
    "options": [
      "One-to-Many ka dusra naam.",
      "Many-to-One ka dusra naam.",
      "Ek virtual sensor jo alag-alag type ke multiple physical sensors se data combine karke kuch naya sense karta hai.",
      "Ek physical sensor jo cloud mein chalta hai."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Derived sensor alag-alag tarah ke sensors (jaise light + temperature + humidity) ka data milakar ek complex cheez (jaise \"habitat safe hai ya nahi\") ka anumaan lagata hai."
  },
  {
    "question": "Sensor Cloud infrastructure ka focus kya hai? (What is the focus of Sensor Cloud infrastructure?)",
    "options": [
      "Sirf data storage par.",
      "Sirf network connectivity par.",
      "Sensor system management aur Sensor data management dono par.",
      "Sirf user interface par."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Yeh infrastructure sensors ko manage bhi karta hai (jaise unhe virtualize karna) aur unse aane waale data ko bhi manage karta hai (collect, process, store)."
  },
  // IoT Cloud
  {
    "question": "Internet of Things (IoT) ka kya matlab hai?",
    "options": [
      "Sirf internet connection hona.",
      "Devices aur physical objects (Things) ke beech connection, communication, aur inter-networking.",
      "Sirf smart phones ka network.",
      "Cloud storage services."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "IoT ka matlab hai rozmarra ki cheezon (Things) - jaise fridge, car, watch - ko internet se jodna taaki woh data bhej/receive kar sakein aur aapas mein baat kar sakein."
  },
  {
    "question": "IoT platform ke teen basic building blocks kya hain?",
    "options": [
      "Software, Hardware, Network",
      "Sensors, Actuators, Cloud",
      "Things, Gateway, Network and Cloud",
      "Mobile, Web, Desktop"
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Ek basic IoT system mein 3 hisse hote hain: Things (devices/sensors), Gateway (jo Things ko Network se jodta hai), aur Network and Cloud (jahan data jaata hai aur process hota hai)."
  },
  {
    "question": "IoT systems ka ek aspect Scalability hai. Yeh kin cheezon ke terms mein apply hota hai?",
    "options": [
      "Sirf number of sensors ke.",
      "Sirf data amount ke.",
      "Number of sensors/actuators, networks, data amount/speed, processing power.",
      "Sirf user interface ke."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "IoT systems ko har level par scalable hona chahiye - zyada devices jod paana, zyada data handle kar paana, zyada processing kar paana."
  },
  {
    "question": "IoT systems ko aksar Big Data processing ki zaroorat kyun padti hai?",
    "options": [
      "Kyunki data chhota hota hai.",
      "Kyunki bahut saare devices lagatar data generate karte hain, jiske analysis se patterns nikalne hote hain.",
      "Kyunki cloud storage mehenga hai.",
      "Kyunki network slow hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Jab hazaron ya lakhon devices lagatar data bhejte hain, toh woh huge volume (Big Data) ban jaata hai. Is data se kaam ki jaankari (patterns) nikalne ke liye Big Data analysis zaroori hai."
  },
  {
    "question": "IoT systems mein Cloud Computing ka kya role hai?",
    "options": [
      "Sirf devices ko connect karna.",
      "Large amount of data store karna aur flexible/scalable processing power provide karna.",
      "Devices ko power dena.",
      "Operating system provide karna."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Cloud, IoT se aane waale vishal data ko store karne ki jagah deta hai aur use process karne ke liye zaroori scalable computing power deta hai."
  },
  {
    "question": "IoT systems Highly Distributed kyun hote hain?",
    "options": [
      "Kyunki sabhi devices ek hi jagah hote hain.",
      "Kyunki devices, data storage, aur processing alag-alag geographical locations par phaile ho sakte hain (edge, gateway, cloud).",
      "Kyunki sirf ek hi network use hota hai.",
      "Kyunki data centrally store hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "IoT devices kahin bhi ho sakte hain (ghar, sheher, desh). Data storage aur processing bhi alag-alag jagah (device par, gateway par, cloud par) ho sakti hai, isliye yeh system bahut distributed hota hai."
  },
  {
    "question": "IoT systems mein Heterogeneity ka kya matlab hai?",
    "options": [
      "Sabhi devices ek jaise hote hain.",
      "System mein alag-alag tarah ke sensors, actuators, networks, aur processing components use hote hain.",
      "Sirf ek hi protocol use hota hai.",
      "Sabhi data ek hi format mein hota hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "IoT mein tarah-tarah ke devices (alag company, alag capability), alag-alag network (WiFi, Zigbee, 4G), aur alag-alag platforms ek saath kaam karte hain, isliye yeh heterogeneous (vishamaangee) hota hai."
  },
  {
    "question": "IoT mein Gateway ka kya kaam hai?",
    "options": [
      "Data generate karna.",
      "Cloud storage provide karna.",
      "Low-power devices (jo specialized local networks use karte hain) ko Internet/Cloud se connect karna.",
      "Application run karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Bahut se chhote IoT devices (jaise sensors) seedhe internet se nahi jud sakte (power/protocol limitations). Gateway unke local network aur internet ke beech ek pul (bridge) ka kaam karta hai."
  },
  {
    "question": "iCOMOT architecture mein, Lightweight analytics and control kahan hota hai?",
    "options": [
      "Sirf Cloud mein (Large-scale data analytics).",
      "Edge (IoT units) par.",
      "Sirf User interface par.",
      "Network gateway par."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "iCOMOT architecture mein, quick decisions ya filtering edge devices (sensors/gateways) par hi ho jaati hai (Lightweight analytics), jabki heavy analysis cloud mein hoti hai."
  },
  {
    "question": "IoT Cloud systems ke liye kaun sa connectivity protocol mention kiya gaya hai?",
    "options": [
      "FTP",
      "SMTP",
      "MQTT (Message Queue Telemetry Transport), CoAP (Constrained Application Protocol), HTTP.",
      "Telnet"
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "IoT devices ke liye lightweight protocols jaise MQTT aur CoAP popular hain, jo kam bandwidth aur power use karte hain. HTTP bhi use hota hai."
  },
  {
    "question": "Vehicular Data Cloud (VDC) mein, jab gaadiyan apni networking/processing capabilities dusri gaadiyon ko cloud ke through offer karti hain, toh yeh kaun sa service model hai?",
    "options": [
      "SaaS",
      "PaaS",
      "IaaS",
      "Storage as a Service"
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Jab ek gaadi apna basic infrastructure (network, processing power) dusri gaadi ko as a service de rahi hai, toh yeh Infrastructure-as-a-Service (IaaS) ka example hai."
  },
  {
    "question": "VDC mein Storage as a Service (SaaS) kaise kaam kar sakta hai?",
    "options": [
      "Gaadiyan software rent par deti hain.",
      "Jin gaadiyon mein unused storage space hai, woh use dusri gaadiyon ko share kar sakti hain cloud ke through.",
      "Gaadiyan platform provide karti hain app development ke liye.",
      "Traffic information provide karke."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Agar kisi gaadi mein extra storage hai, woh use cloud ke zariye dusri gaadiyon ko rent par de sakti hai (Storage-aaS). Note: Yahan SaaS category mein Storage-aaS ko rakha gaya hai, jo classification ka ek tareeka hai, although Storage-aaS ko IaaS ka part bhi mana jaata hai."
  },
  {
    "question": "VDC mein Platform as a Service (PaaS) ka example kya ho sakta hai?",
    "options": [
      "Storage space share karna.",
      "Networking capability share karna.",
      "Cooperative information services (jaise traffic info, hazard warning) provide karna jo ek platform ki tarah kaam kare.",
      "Gaadi ko diagnose karna."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "VDC ek platform ban sakta hai jahan alag-alag sources se data lekar useful information services (traffic updates, parking availability) banayi aur provide ki jaayein."
  },
  {
    "question": "Intelligent Parking Cloud service mein Vacancy detection kaise hoti hai?",
    "options": [
      "Parking attendant manually check karta hai.",
      "Sensors (jaise Infrared) detect karte hain.",
      "Satellite images se.",
      "Driver phone karke batata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Parking space khali hai ya nahi, yeh pata lagane ke liye sensors (jaise Infrared sensors ya Belts) ka istemaal hota hai jo gaadi ki presence detect karte hain."
  },
  {
    "question": "IoT Cloud ke challenges kya hain? (What are challenges of IoT Cloud?)",
    "options": [
      "Device ka kam hona.",
      "Data ka chhota size.",
      "Scale, Speed (real-time), Safety, Security, Privacy.",
      "Network ka hamesha available hona."
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "IoT Cloud ko bade scale par kaam karna hota hai, real-time mein response dena hota hai, aur saath hi safety, security, aur privacy ka bhi dhyaan rakhna hota hai."
  },
  // Course Summary & Research Areas
  {
    "question": "Course Summary ke anusaar, Cloud Computing Architecture mein kya cover kiya gaya?",
    "options": [
      "Sirf Hardware.",
      "Cloud computing stack, Service Models (XaaS), Deployment Models.",
      "Sirf Security.",
      "Programming languages."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Architecture wale hisse mein cloud ke layers (stack), teen service models (IaaS, PaaS, SaaS), aur char deployment models (Public, Private, Hybrid, Community) cover kiye gaye."
  },
  {
    "question": "Course Summary mein Data Management ke andar kaun sa programming paradigm mention kiya gaya hai?",
    "options": [
      "Object-Oriented Programming",
      "Functional Programming",
      "Map-Reduce paradigm.",
      "Logic Programming"
    ],
    "correctAnswerIndex": 2,
    "week": 8,
    "explanation": "Bade data ko process karne ke liye MapReduce paradigm (aur GFS/HDFS) ko Data Management section mein discuss kiya gaya."
  },
  {
    "question": "Cloud Security section mein kaun se topics cover kiye gaye?",
    "options": [
      "Sirf Encryption.",
      "Identity & Access Management, Access Control, Trust, Reputation, Risk, Authentication.",
      "Sirf Firewalls.",
      "Physical security."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Security mein user ki pehchaan (Identity), use kya karne ki permission hai (Access Control), bharosa (Trust), aur authentication jaise concepts cover kiye gaye."
  },
  {
    "question": "Course mein kaun se emerging research trends mention kiye gaye?",
    "options": [
      "Mainframe Computing, COBOL.",
      "Fog Computing, Sensor Cloud, Container Technology, Green Cloud etc.",
      "Desktop Applications, Dial-up Internet.",
      "Typewriters, Landline phones."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Course ke aakhir mein kuch naye areas jaise Fog, Sensor Cloud, Containers (Docker), aur Green Cloud ko research trends ke taur par discuss kiya gaya."
  },
  {
    "question": "Cloud Management and Operations research area mein kya shamil hai?",
    "options": [
      "Sirf billing.",
      "Cloud Federation, Migration, Hybrid Cloud Integration, Green Management, Monitoring etc.",
      "Hardware design.",
      "Application coding."
    ],
    "correctAnswerIndex": 1,
    "week": 8,
    "explanation": "Cloud ko manage karna ek bada research area hai, jismein alag-alag clouds ko jodna (Federation), ek cloud se dusre par jaana (Migration), energy manage karna (Green Management), aur monitor karna jaise topics aate hain."
  }
];
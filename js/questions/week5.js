const week5Questions = [
  // SLA - Tutorial & Concepts
  {
    "question": "Ek SLA buniyadi taur par kya hota hai? (What is an SLA fundamentally?)",
    "options": [
      "Ek marketing brochure",
      "Provider aur Consumer ke beech ek formal contract",
      "Ek technical manual",
      "Ek monthly invoice"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "SLA ek pakka samjhauta (formal contract) hota hai service dene waale (provider) aur service lene waale (consumer) ke beech."
  },
  {
    "question": "SLA ka mukhya purpose (uddeshya) kya hai?",
    "options": [
      "Provider ke मुनाफे (profit) ko badhana",
      "Consumer ko technical support dena",
      "Performance aur availability guarantees ke liye ek formal basis define karna",
      "Hardware ke brand ko specify karna"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "SLA ka main kaam yeh define karna hai ki provider kitni performance aur availability (service kitni der chalegi) ki guarantee de raha hai."
  },
  {
    "question": "SLA mein SLOs (Service Level Objectives) kya hote hain?",
    "options": [
      "Provider ke business goals",
      "Service ke liye objectively measurable conditions",
      "Consumer ki shikayatein (complaints)",
      "Software license ki shartein"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "SLOs woh shartein hoti hain jinhe saaf taur par naapa jaa sake (objectively measurable), jaise \"99.9% uptime\"."
  },
  {
    "question": "Problem-1 mein, actual availability (97.01%) 99% guarantee se kam thi. Iska kya matlab hua?",
    "options": [
      "Provider ne guarantee poori ki.",
      "Provider ne SLA ko violate kiya (tod diya).",
      "Consumer ko extra paise dene honge.",
      "Guarantee badha di gayi."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Jab actual performance guarantee se kam hoti hai, toh iska matlab hai ki provider ne apna vaada toda (SLA violate kiya)."
  },
  {
    "question": "Problem-2 mein, actual uptime 97.31% tha. Service credit policy ke hisaab se customer ko kitna credit mila?",
    "options": [
      "0%",
      "10%",
      "25%",
      "50%"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Policy kehti hai ki agar uptime 99% se kam hai, toh 25% credit milega. Yahan 97.31% uptime tha, isliye 25% credit laga."
  },
  {
    "question": "Agar kisi service ka monthly cost $1500 hai aur 25% service credit milta hai, toh effective cost kitna hoga?",
    "options": [
      "$1500",
      "$1125",
      "$375",
      "$1875"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Credit amount = 25% of $1500 = $375. Effective cost = Total cost - Credit = $1500 - $375 = $1125. (Based on Problem-2 logic)"
  },
  {
    "question": "SLA select karne ka aadhar kya hota hai? (What forms the basis for selecting a cloud provider based on SLA?)",
    "options": [
      "Provider ka logo design",
      "SLA aur uske andar ke SLOs",
      "Provider ke CEO ka naam",
      "Data center ka address"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Aap provider SLA aur SLOs ko dekh kar hi chunte hain ki kya woh aapki zarooraton ko poora kar paayega."
  },
  {
    "question": "Availability guarantee 99% ka kya matlab hai? (What does 99% availability guarantee mean?)",
    "options": [
      "Service 99% cases mein fast chalegi.",
      "Service 1% time band (downtime) reh sakti hai.",
      "99% users service se khush rahenge.",
      "Data 99% secure rahega."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "99% availability ka matlab hai ki service ko kam se kam 99% time chalna chahiye, yaani 1% tak ka downtime anumaanit (allowed) hai. (Based on Problem-1 logic)"
  },
  // Cloud Economics - Tutorial & Concepts
  {
    "question": "Cloud economics mein Common Infrastructure ka kya matlab hai?",
    "options": [
      "Har customer ka apna alag hardware.",
      "Pooled, standardized resources jisse statistical multiplexing ka fayda ho.",
      "Sirf network cables ka common hona.",
      "Software ka common hona."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Common infrastructure yaani sabhi resources ko milakar (pooled) use karna, jisse overall istemaal (utilization) badhta hai aur kharcha kam hota hai."
  },
  {
    "question": "Utility Pricing model ka fayda kis tarah ki demand mein sabse zyada hota hai?",
    "options": [
      "Bilkul constant (sthir) demand mein.",
      "Highly spiky (bahut upar-neeche hone wali) demand mein.",
      "Demand jo hamesha kam hoti rehti hai.",
      "Demand jo bilkul predictable ho."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Jab demand achanak badhti-ghatti (spiky) hai, toh fixed resource lena mehenga padta hai. Utility pricing (pay-per-use) aise mein sasta padta hai kyunki aap sirf utna hi pay karte hain jitna use karte hain."
  },
  {
    "question": "Formula $U < P/A$ mein 'U' kya represent karta hai?",
    "options": [
      "Average Demand",
      "Peak Demand",
      "Utility Premium (Cloud cost / Owned cost per unit)",
      "Total Time"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "'U' Utility Premium hai, jo batata hai ki cloud ka resource owning ke resource se kitna guna mehenga (ya sasta) hai per unit."
  },
  {
    "question": "Formula $U < P/A$ kab satisfy hone par cloud sasta hota hai?",
    "options": [
      "Jab $U > P/A$ ho.",
      "Jab $U < P/A$ ho.",
      "Jab $U = P/A$ ho.",
      "Jab $P = A$ ho."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Cloud tabhi sasta padega jab uska mehengapan (U) Peak aur Average demand ke ratio (P/A) se kam ho."
  },
  {
    "question": "Fixed resources own karne mein Penalty Cost kab lagti hai?",
    "options": [
      "Jab resources demand se match nahi karte (ya toh zyada ya kam).",
      "Jab resources bahut purane ho jaate hain.",
      "Jab cloud provider price badha deta hai.",
      "Jab network connection slow hota hai."
    ],
    "correctAnswerIndex": 0,
    "week": 5,
    "explanation": "Jab aapke paas fixed resources hain, toh ya toh demand kam hone par resource bekar jaate hain (cost) ya demand zyada hone par aap service nahi de paate (penalty). Yeh mismatch hi penalty cost hai."
  },
  {
    "question": "Agar demand exponentially ($D(t) = e^t$) badh rahi ho, toh fixed interval ($t_p$) par resource provision karne se kya hota hai?",
    "options": [
      "Resources hamesha demand se aage rahenge.",
      "Resources demand ke barabar rahenge.",
      "Resources exponentially peeche reh jaayenge (unserved demand badhegi).",
      "Demand constant ho jaayegi."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Exponential growth mein, agar aap fixed time gap par resource badhate hain, toh demand aur resource ke beech ka antar (unserved demand) tezi se badhta jaayega."
  },
  {
    "question": "Assignment 1 (Economics) mein penalty cost kaise calculate ki gayi?",
    "options": [
      "Peak Demand ko cost se multiply karke.",
      "Average Demand ko cost se multiply karke.",
      "Mismatch $|D(t) - R(t)|$ ko integrate karke use cost se multiply kiya.",
      "Sirf delay ko cost se multiply karke."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Penalty cost nikalne ke liye pehle demand aur resource ke beech ke antar (mismatch) ko poore time period ke liye integrate kiya gaya, aur phir use unit cost se guna (multiply) kiya gaya."
  },
  {
    "question": "Assignment 2 (Economics) mein cloud ko owning se sasta kyun paaya gaya?",
    "options": [
      "Kyunki Cloud ka unit cost (C) kam tha.",
      "Kyunki Peak demand (P) bahut zyada thi.",
      "Kyunki Utility Premium (U) Peak-to-Average ratio (P/A) se kam tha.",
      "Kyunki time period (T) bahut chhota tha."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Calculation se pata chala ki $U \\approx 1.67$ aur $P/A \\approx 1.98$. Kyunki $U < P/A$ (1.67 < 1.98) tha, isliye cloud sasta nikla."
  },
  {
    "question": "Assignment 3 (Economics) mein Cost/Effective-hour kaise calculate kiya gaya?",
    "options": [
      "Cost/hour ko efficiency se multiply karke.",
      "Cost/hour ko efficiency se divide karke.",
      "Sirf Power aur Management cost ko jodkar.",
      "Purchase cost ko total hours se divide karke."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Effective hour cost nikalne ke liye, normal Cost/hour ko server ki Efficiency (decimal mein) se divide kiya jaata hai."
  },
  {
    "question": "Assignment 3 (Economics) mein 70% efficiency par bhi In-house server Cloud se mehenga kyun tha (total cost/effective-hour ke hisaab se)?",
    "options": [
      "Kyunki Cloud ki efficiency 80% thi.",
      "Kyunki In-house server mein Power/Cooling aur Management cost zyada thi.",
      "Kyunki Cloud server ka purchase cost zero tha.",
      "Kyunki In-house server mein 12 core the."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Bhale hi In-house ki efficiency badh gayi, lekin uske Power/Cooling (INR 22) aur Management (INR 6) costs itne zyada the ki uska total effective cost Cloud ke total effective cost (INR 53.50) se zyada hi raha."
  },
  // MapReduce - Tutorial & Concepts
  {
    "question": "MapReduce model kisne develop kiya tha?",
    "options": [
      "Microsoft",
      "Yahoo!",
      "Google",
      "Amazon"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "MapReduce ko Google ne apne large-scale search aur data processing ke liye banaya tha."
  },
  {
    "question": "MapReduce ka open-source implementation kya hai jo Yahoo! ne develop kiya?",
    "options": [
      "GFS",
      "BigTable",
      "Hadoop",
      "EC2"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Hadoop, MapReduce ka ek popular open-source version hai."
  },
  {
    "question": "MapReduce computation mein kitne phases hote hain?",
    "options": [
      "Ek (sirf Map)",
      "Do (Map aur Reduce)",
      "Teen (Map, Shuffle, Reduce)",
      "Chaar (Input, Map, Reduce, Output)"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "User ke nazarिए (perspective) se do main function hote hain: Map aur Reduce. Shuffle/Sort phase framework handle karta hai beech mein."
  },
  {
    "question": "Map function ka input kya hota hai?",
    "options": [
      "Ek file ka naam",
      "Ek key-value pair $(k_1, v_1)$",
      "Ek list of values",
      "Final result"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Map function hamesha input key-value pair ($k_1, v_1$) par kaam karta hai."
  },
  {
    "question": "Map function ka output kahan store hota hai?",
    "options": [
      "Seedhe GFS/HDFS par final output mein.",
      "Mapper ke local file system par, sorted by key.",
      "Master node ki memory mein.",
      "Reducer ki memory mein."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Mapper apna intermediate output apne hi machine ke local disk par likhta hai, key ke hisaab se sort karke."
  },
  {
    "question": "Reduce function ka input kya hota hai?",
    "options": [
      "Ek key-value pair $(k_1, v_1)$",
      "Ek key aur usse judi values ki list $(k_2, [v_2])$",
      "Sirf ek key",
      "Poora input file split"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Reducer ko ek key ($k_2$) aur uss key se associated saari intermediate values ki list ($[v_2]$) milti hai."
  },
  {
    "question": "Reduce function ka output kahan likha jaata hai?",
    "options": [
      "Mapper ke local disk par.",
      "Master node ki memory mein.",
      "Global File System (GFS/HDFS) par.",
      "Seedhe user ke screen par."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Reducer apna final result distributed file system (jaise GFS ya HDFS) par likhta hai taaki woh safely store ho jaaye."
  },
  {
    "question": "Problem-1 (MapReduce) mein, agar HDFS block size 64MB hai, toh 65MB ki file kitne logical blocks legi?",
    "options": [
      "1 block",
      "2 blocks",
      "3 blocks",
      "64 blocks"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "65MB file 64MB se badi hai. Pehla block 64MB ka hoga, aur baaki bacha 1MB doosre block mein jaayega. Isliye total 2 logical blocks lagenge. (Physical blocks replication ke baad honge)."
  },
  {
    "question": "Problem-2 (MapReduce) mein average nikalne ke liye Map function ne kya emit kiya?",
    "options": [
      "Sirf number (value)",
      "(\"Sum\", value) aur (\"Count\", 1)",
      "(\"Average\", value)",
      "Sirf \"Count\", 1"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Average ke liye humein sum bhi chahiye aur count bhi. Isliye Map function ne har input number ke liye do pairs emit kiye: ek sum ke liye aur ek count ke liye."
  },
  {
    "question": "Problem-3 (MapReduce) mein Gender ke hisaab se Salary group karne ke liye Map function ka key kya tha?",
    "options": [
      "Name",
      "Salary",
      "Gender",
      "(Salary, 1)"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Kyunki humein Gender ke basis par group karna tha, isliye Map function ne Gender ko key banakar emit kiya."
  },
  {
    "question": "Problem-4 (MapReduce) mein word length categorize karne ke liye Reduce function ka input kaisa dikhega? (Example for 'small' category)",
    "options": [
      "(\"small\", 1)",
      "(\"small\", [word1, word2, ...])",
      "(\"small\", [1, 1, 1, 1, ...])",
      "(word, \"small\")"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Map function har 'small' word ke liye (\"small\", 1) emit karega. Reduce function ko key (\"small\") aur usse judi saari values (jo sab 1 hain) ki list milegi."
  },
  {
    "question": "MapReduce mein fault tolerance kaise achieve hoti hai agar koi mapper fail ho jaaye?",
    "options": [
      "Poora job fail ho jaata hai.",
      "Master uss mapper ka kaam kisi aur worker ko reassign kar deta hai.",
      "Reducer uss mapper ke data ke bina kaam karta hai.",
      "User ko manually mapper restart karna padta hai."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Master lagatar workers (mappers/reducers) se heartbeat leta hai. Agar koi mapper fail hota hai, toh master uska kaam (input split) kisi aur ko de deta hai dobara karne ke liye."
  },
  // Resource Management - I & II
  {
    "question": "Resource Management ka kya matlab hai? (What does Resource Management refer to?)",
    "options": [
      "Sirf hardware ko manage karna.",
      "Cloud resources ki capabilities ko efficiently available karana.",
      "Sirf software licenses manage karna.",
      "Billing aur invoicing karna."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Resource management ka matlab hai yeh control karna ki cloud ke resources (physical ya logical) dusre users ya applications ko kaise, kab, aur kitne efficiently diye jaayen."
  },
  {
    "question": "Cloud mein kis tarah ke resources hote hain? (What types of resources exist in the cloud?)",
    "options": [
      "Sirf Physical (Computer, disk)",
      "Sirf Logical (VM, application)",
      "Physical aur Logical dono",
      "Sirf Network resources"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Cloud mein Physical (asli hardware jaise server, disk) aur Logical (software se bane jaise VM, application) dono tarah ke resources hote hain."
  },
  {
    "question": "Resource Management ka ek mukhya objective (lakshya) kya hai?",
    "options": [
      "Cost badhana.",
      "System ko slow karna.",
      "Scalability aur Quality of Service (QoS) achieve karna.",
      "Complexity badhana."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Resource management ka ek bada maqsad scalability (zaroorat ke hisaab se badhna/ghatna) aur QoS (service ki quality) ko maintain karna hai."
  },
  {
    "question": "Resource Management mein Hardware Challenges kya shamil hain?",
    "options": [
      "Sirf Operating System",
      "CPU, Memory, Storage, Network elements",
      "Application Programming Interfaces (APIs)",
      "Security protocols"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Hardware level par CPU, Memory, Storage, aur Network jaise components ko manage karna ek challenge hai."
  },
  {
    "question": "Resource Management mein Logical Resource Challenges kya shamil hain?",
    "options": [
      "Sirf physical servers",
      "Computer case ka colour",
      "Energy, Network throughput, Load balancing, Security",
      "Keyboard layout"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Logical level par Energy consumption (bijli ki khapat), network speed, load balancing, aur security jaise mudde manage karne hote hain."
  },
  {
    "question": "Resource management ka kaun sa aspect resources ko dynamically adjust karne ki ability se related hai? (Which aspect relates to dynamically adjusting resources?)",
    "options": [
      "Resource provisioning",
      "Resource allocation",
      "Resource adaptation",
      "Resource discovery"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Resource Adaptation ka matlab hai system ki woh shamta (ability) jisse woh user ki badalti zarooraton ke hisaab se resources ko dynamically adjust kar sake."
  },
  {
    "question": "Resource Provisioning ka kya matlab hai?",
    "options": [
      "Resources ko discover karna.",
      "Service provider ke resources ko customer ko allocate karna.",
      "Resources ko model karna.",
      "Resources ki cost estimate karna."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Provisioning ka seedha matlab hai provider dwara customer ko resources (jaise VM) uplabdh karana (allocate karna)."
  },
  {
    "question": "Green Computing ka mukhya uddeshya kya hai? (What is the main goal of Green Computing?)",
    "options": [
      "Server ka rang hara karna.",
      "Energy consumption (bijli ki khapat) kam karna.",
      "Software ko free banana.",
      "Network speed badhana."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Green computing ka main focus energy usage kam karna hai, taaki environment par asar kam ho aur paisa bhi bache."
  },
  {
    "question": "Data centers mein energy consumption kam karna kyun zaroori hai? (Why is reducing energy consumption in data centers important?)",
    "options": [
      "Sirf environmental kaarano se ($CO_2$ emission).",
      "Sirf economic kaarano se (operating cost).",
      "Economic aur Environmental dono kaarano se",
      "Kyunki servers thande rehte hain."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Bijli bachana economic (paise bachate hain) aur environmental ($CO_2$ kam hota hai) dono wajah se zaroori hai."
  },
  {
    "question": "Power-aware scheduling ka kya concept hai?",
    "options": [
      "VMs ko sabse powerful server par schedule karna.",
      "VMs ko is tarah schedule karna ki kam servers use hon aur energy bache.",
      "Har VM ko alag server dena.",
      "VMs ko randomly schedule karna."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Iska idea hai VMs ko kam se kam physical servers par consolidate (ikhatta) karna, taaki baaki servers ko band karke bijli bachayi jaa sake."
  },
  {
    "question": "Slide 10 (Resource Mgt-I) ka graph kya dikhata hai?",
    "options": [
      "Power consumption linearly badhti hai cores ke saath.",
      "Power consumption non-linearly badhti hai (shuru mein tezi se, phir dheere).",
      "Power consumption kam hoti hai cores badhne par.",
      "Power consumption constant rehti hai."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Graph dikhata hai ki jab aap cores badhate hain toh power usage badhti hai, lekin har naya core utni zyada extra power nahi leta (non-linear relationship)."
  },
  {
    "question": "Energy bachane ke liye VM Management mein kya kiya jaata hai jab load kam hota hai?",
    "options": [
      "Naye servers start kiye jaate hain.",
      "VMs ko live migrate karke consolidate kiya jaata hai aur unused nodes ko shutdown kiya jaata hai.",
      "Sabhi VMs ki CPU speed kam kar di jaati hai.",
      "Kuch nahi kiya jaata."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Jab load kam ho, toh VMs ko live migration se kam servers par ikhatta (consolidate) kar diya jaata hai, aur khaali hue servers ko band (shutdown) kar diya jaata hai."
  },
  {
    "question": "VM Image Design ko optimize karne ka kya fayda hai energy saving mein?",
    "options": [
      "Koi fayda nahi hai.",
      "Chhoti image jaldi boot hoti hai, kam network bandwidth leti hai, aur jaldi migrate hoti hai, jisse energy bachti hai.",
      "Badi image zyada secure hoti hai.",
      "Image size se energy ka koi relation nahi hai."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Agar VM image chhoti aur optimized ho, toh woh jaldi start hogi, transfer hone mein kam time legi (migration). Yeh sab operations kam time mein hone se energy ki bachat hoti hai, khaas kar jab bahut saari VMs banayi jaati hain."
  },
  {
    "question": "VM image ko chhota kaise banaya jaa sakta hai? (How can VM images be made smaller?)",
    "options": [
      "Zyada software install karke.",
      "Unwanted packages/services ko remove karke, lightweight OS use karke.",
      "Image ko compress karke (jo runtime mein expand hogi).",
      "Graphics drivers add karke."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Image ko chhota karne ke liye faltu ke software (unwanted packages) hataye jaate hain, X11/GUI nahi rakha jaata, aur minimalistic server install kiya jaata hai."
  },
  {
    "question": "Resource Allocation ka ek approach Market-oriented hai. Iska kya matlab hai?",
    "options": [
      "Resources free mein diye jaate hain.",
      "Resources ko demand aur price ke basis par match kiya jaata hai taaki provider ka revenue maximize ho.",
      "Sirf market leaders ko resource milte hain.",
      "Resources auction (boli) se milte hain."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Yeh approach economics ke principles use karta hai. Resources ko demand, supply, aur price ke hisaab se allocate kiya jaata hai, taaki provider ko fayda ho aur customer bhi satisfied rahe."
  },
  {
    "question": "Energy-Aware Resource Allocation using Ant Colony ka kya concept hai?",
    "options": [
      "Servers ko thanda rakhne ke liye AC use karna.",
      "VMs ko randomly allocate karna.",
      "Cheentiyon (ants) ke behaviour ki nakal karke (pheromone use karke) resources ko efficiently allocate karna.",
      "Purane servers ko hata dena."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Yeh algorithm cheentiyon (ants) ke raasta dhoondhne ke tareeke se inspired hai. Jis \"path\" (server) par zyada \"pheromone\" (indication of efficiency/low energy use) hota hai, VMs ko wahan allocate karne ki koshish ki jaati hai."
  },
  {
    "question": "Resource Mapping kya karta hai? (What does Resource Mapping do?)",
    "options": [
      "Network ka map banata hai.",
      "User ki resource requirement ko provider ke available resources se match karta hai (correspondence).",
      "Software code ko map karta hai.",
      "Data center ka floor plan banata hai."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Mapping ka kaam hai yeh dekhna ki user ko jo chahiye (requirement) woh provider ke paas kahan aur kaise available hai aur unhe aapas mein match karna."
  },
  {
    "question": "Resource Management ke liye performance metrics mein kya shamil hai? (What are performance metrics for RM?)",
    "options": [
      "Server ka colour.",
      "Reliability, QoS, Delay, Control overhead",
      "Number of employees.",
      "Operating system ka version."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Resource management kitna achha kaam kar raha hai, yeh Reliability (bharosa), QoS (quality), Delay (latency), aur Control Overhead (management ka extra load) jaise metrics se naapa jaata hai."
  },
  {
    "question": "IaaS mein resource management ek bada challenge kyun hai? (Why is RM a major challenge in IaaS?)",
    "options": [
      "Kyunki IaaS mein software nahi hota.",
      "Kyunki IaaS providers physical resources (VMs, storage, network) ko manage karte hain jo complex aur dynamic hote hain.",
      "Kyunki IaaS sirf chhote users ke liye hai.",
      "Kyunki IaaS providers ke paas tools nahi hote."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "IaaS mein provider seedhe infrastructure resources manage karta hai. In resources ko efficiently allocate karna, scale karna, aur manage karna (khaas kar virtualized environment mein) kaafi complex kaam hai."
  },
  {
    "question": "Resource Brokering ka kya role hai?",
    "options": [
      "Resources ko todna (break).",
      "Ek agent ke through resources negotiate karna taaki woh sahi time par mil jaayein.",
      "Resources ki list banana.",
      "Resources ko monitor karna."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Broker ek middleman (agent) ki tarah kaam karta hai jo user ke liye alag-alag providers se resources negotiate karke arrange karta hai, taaki user ko sahi time par zaroori resource mil sake."
  },
  // Assignment 5 - Concepts Review
  {
    "question": "(Assignment Q1 Concept) Agar actual availability 98.5% se zyada hai, toh kya SLA honor hua?",
    "options": [
      "Haan (Yes)",
      "Nahi (No)",
      "Pata nahi (Cannot determine)",
      "Sirf agar downtime zero ho."
    ],
    "correctAnswerIndex": 0,
    "week": 5,
    "explanation": "Agar actual performance guaranteed level ke barabar ya usse zyada hai, toh SLA ko honored (poora kiya gaya) maana jaata hai."
  },
  {
    "question": "(Assignment Q2 Concept) Server mein cores badhne par power consumption badhti hai, yeh relationship kaisa hai?",
    "options": [
      "Perfectly linear",
      "Generally increasing, but might be non-linear",
      "Decreasing",
      "Unpredictable"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Zyada cores chalane se power consumption badhti hai, lekin yeh zaroori nahi ki har core barabar extra power le (ho sakta hai shuru ke cores zyada power lein, baad waale kam)."
  },
  {
    "question": "(Assignment Q3 Concept) Cloud mein jaane se kaun sa kharcha (expenditure) kam ho jaata hai?",
    "options": [
      "Operational Expenditure (OpEx)",
      "Capital Expenditure (CapEx)",
      "Marketing Expenditure",
      "Travel Expenditure"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Cloud use karne se aapko server khareedne (jo Capital Expenditure hai) ki zaroorat nahi padti, aap rent dete hain (jo Operational Expenditure hai)."
  },
  {
    "question": "(Assignment Q4 Concept) HDFS mein physical blocks logical blocks se zyada kyun hote hain?",
    "options": [
      "Kyunki physical blocks bade hote hain.",
      "Kyunki data compress ho jaata hai.",
      "Fault tolerance ke liye data ko replicate (copy) kiya jaata hai.",
      "Metadata store karne ke liye."
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Data ko replication (default 3 copies) karke alag-alag machines par rakha jaata hai, taaki agar ek machine fail ho toh data loss na ho. Isliye physical blocks logical blocks se 3 guna hote hain."
  },
  {
    "question": "(Assignment Q5 Concept) Physical resource ka example kya hai?",
    "options": [
      "Virtual Machine",
      "Operating System",
      "Hard Disk",
      "Application Software"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Hard Disk ek asli, physical component hai. VM, OS, Application software hain."
  },
  {
    "question": "(Assignment Q6 Concept) MapReduce mein Combiner ka kaam kya hai?",
    "options": [
      "Input data ko split karna.",
      "Mapper ke output ko locally aggregate karna (reduce karna).",
      "Final output ko format karna.",
      "Reducers ko manage karna."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Combiner Mapper ke output par hi (locally) ek chhota aggregation step chala deta hai, taaki network par kam data bhejna pade Reducer ko."
  },
  {
    "question": "(Assignment Q7 Concept) Hypervisor ka doosra naam kya hai?",
    "options": [
      "Operating System",
      "Virtual Machine Monitor (VMM)",
      "Container Engine",
      "Cloud Controller"
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Hypervisor ko Virtual Machine Monitor (VMM) bhi kehte hain."
  },
  {
    "question": "(Assignment Q8 Concept) VMs ko kam physical machines par chalana (consolidation) kis strategy ka hissa hai?",
    "options": [
      "Load Balancing",
      "High Availability",
      "Energy-aware scheduling",
      "Round-robin scheduling"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Consolidation Energy-aware scheduling ka ek tareeka hai jisse unused machines ko band karke bijli bachayi jaa sake."
  },
  {
    "question": "(Assignment Q9 Concept) Economies of Scale ka kya matlab hai cloud mein?",
    "options": [
      "Chhote scale par chalana sasta hota hai.",
      "Bade scale par chalane se per-unit cost kam ho jaati hai.",
      "Scale badhne se cost badhti hai.",
      "Scale ka cost par koi effect nahi hota."
    ],
    "correctAnswerIndex": 1,
    "week": 5,
    "explanation": "Jab provider bahut bade scale par operate karta hai, toh woh hardware saste mein khareed sakta hai, management efficient ho jaata hai, jisse har resource ki cost kam padti hai."
  },
  {
    "question": "(Assignment Q10 Concept) Cloud, owning se sasta kab hoga, Utility Premium (U), Peak (P), aur Average (A) ke terms mein?",
    "options": [
      "Jab $U > P/A$",
      "Jab $U = P/A$",
      "Jab $U < P/A$",
      "Jab $A = 0$"
    ],
    "correctAnswerIndex": 2,
    "week": 5,
    "explanation": "Cloud tabhi faydemand hai jab uski per-unit mehengai (U) aapke Peak aur Average demand ke ratio (P/A) se kam ho."
  }
];
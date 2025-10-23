const week3Questions = [
  // Service Level Agreements (SLAs)
  {
    "question": "What is the primary purpose of a Service Level Agreement (SLA) in cloud computing?",
    "options": [
      "To detail the internal hardware specifications of the provider.",
      "To define a formal basis for performance and availability guarantees.",
      "To list all potential software bugs.",
      "To provide the source code of the cloud services."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "An SLA is a formal contract whose main goal is to set clear expectations about the service levels the provider guarantees to deliver."
  },
  {
    "question": "Which term refers to the objectively measurable conditions contained within an SLA?",
    "options": [
      "Service Level Management (SLM)",
      "Key Performance Indicators (KPIs)",
      "Service Level Objectives (SLOs)",
      "Service Guarantees (SGs)"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "SLOs are specific, measurable targets (like 99.9% availability) that define the agreed-upon service levels within the SLA."
  },
  {
    "question": "Which of these is typically included in the contents of an SLA?",
    "options": [
      "The provider's marketing strategy.",
      "The number of employees the provider has.",
      "The responsibilities of the provider and the consumer.",
      "The consumer's internal business processes."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "SLAs clearly define what each party (provider and consumer) is responsible for regarding the service."
  },
  {
    "question": "What is WS-Agreement primarily used for?",
    "options": [
      "Defining hardware specifications.",
      "An XML-based language for negotiating and managing service agreements at runtime.",
      "Monitoring network latency only.",
      "Billing and invoicing customers."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "WS-Agreement is a standard specifically designed for the dynamic negotiation, establishment, and management of SLAs for web services."
  },
  {
    "question": "What is a key difference between Cloud SLAs and traditional Web Service SLAs regarding QoS parameters?",
    "options": [
      "Web Service SLAs ignore response time.",
      "Cloud SLAs typically include broader QoS parameters like security, privacy, and management.",
      "Only Cloud SLAs include availability.",
      "Web Service SLAs focus only on cost."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Cloud SLAs often cover infrastructure-level concerns and management aspects beyond the typical application-level metrics found in Web Service SLAs."
  },
  {
    "question": "What type of SLA is typically created solely by the provider with predefined criteria and is non-negotiable?",
    "options": [
      "Negotiable SLA",
      "Multi-level SLA",
      "Off-the-shelf SLA / Direct SLA",
      "Customer-based SLA"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Off-the-shelf SLAs are standard templates offered by providers, common in today's public clouds, where the terms are set by the provider."
  },
  {
    "question": "Which of the following is an example of a Service Level Objective (SLO)?",
    "options": [
      "\"The provider will use modern servers.\"",
      "\"Availability of service X is 99.9%\"",
      "\"Customer support is available.\"",
      "\"The service should be fast.\""
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "An SLO must be objectively measurable. \"99.9% availability\" is a specific, measurable target."
  },
  {
    "question": "From the consumer's perspective, what does Service Level Management help with?",
    "options": [
      "Designing the provider's network.",
      "Making decisions about how to use cloud services based on monitored performance.",
      "Setting the provider's pricing.",
      "Hiring IT staff for the provider."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Consumers use SLM to understand if the service meets their needs and make informed decisions about its usage."
  },
  {
    "question": "Why is \"Location of Data\" an important consideration for an SLA?",
    "options": [
      "It affects the color of the provider's dashboard.",
      "Consumers may need to ensure compliance with data location regulations.",
      "It determines the provider's company name.",
      "It impacts the font size used in the SLA document."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Many regulations require data to reside in specific geographic locations, and the SLA should address how the provider ensures this."
  },
  {
    "question": "What does \"Auditability\" in an SLA context refer to?",
    "options": [
      "The provider's ability to audit the consumer's finances.",
      "The use of audio files in the service.",
      "The consumer's right and ability to audit the provider's systems and procedures for compliance.",
      "The automatic generation of audit logs for billing."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Auditability allows consumers to verify that the provider is meeting security, compliance, and performance requirements outlined in the SLA."
  },
  {
    "question": "What are Key Performance Indicators (KPIs) in the context of SLAs?",
    "options": [
      "High-level business goals.",
      "Low-level resource metrics used to measure SLOs.",
      "Employee performance reviews.",
      "Marketing campaign slogans."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "KPIs are the specific, raw metrics (like downtime, response time) that are measured to determine if the higher-level SLOs are being met."
  },
  {
    "question": "Why is monitoring by a neutral third party often suggested for SLAs?",
    "options": [
      "Third parties have faster monitoring tools.",
      "To eliminate conflicts of interest between the provider and consumer.",
      "Providers do not have monitoring capabilities.",
      "Consumers prefer third-party dashboards."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "A neutral third party provides unbiased monitoring, preventing situations where the provider might not report accurately or might blame the consumer."
  },
  {
    "question": "Which metric measures the percentage of uptime for a service in a given period?",
    "options": [
      "Throughput",
      "Reliability",
      "Availability",
      "Durability"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Availability is specifically defined as the percentage of time a service is operational and accessible during an observation period."
  },
  {
    "question": "What does the 'Elasticity' metric in an SLA typically define?",
    "options": [
      "The physical stretchability of network cables.",
      "The ability for a resource to grow, often with stated limits.",
      "The response time of customer support.",
      "The number of data centers the provider has."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Elasticity in an SLA context refers to how well the service can scale resources up or down, including any maximum limits on that scaling."
  },
  {
    "question": "According to the notes, which cloud delivery model has the most checkmarks (✓) for SLA requirements like Regulatory Compliance and Transparency?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "The table on slide 17 shows SaaS having explicit checkmarks for Regulatory Compliance and Transparency, while IaaS and PaaS do not necessarily always have these explicitly called out in the same way, though they are often relevant."
  },
  {
    "question": "What availability guarantee does Amazon EC2 typically offer according to the example SLAs?",
    "options": [
      "99.0%",
      "99.9%",
      "99.95%",
      "100%"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "The table on slide 18 explicitly states Amazon EC2's availability guarantee as 99.95%."
  },
  {
    "question": "What is a common limitation of current cloud SLAs regarding service measurement?",
    "options": [
      "They measure too many parameters.",
      "Measurements are often restricted primarily to uptime percentage.",
      "They require complex mathematical proofs.",
      "Measurements are performed only once a year."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Many current SLAs focus heavily on availability (uptime) and may not adequately cover other important aspects like performance stability or capacity."
  },
  {
    "question": "Which parameter would be an expected SLA metric specifically for IaaS?",
    "options": [
      "Number of developers supported.",
      "Customizability of the user interface.",
      "Boot time of standard images.",
      "Reliability of email delivery."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Boot time is directly related to the infrastructure (virtual machine) performance, which is the core offering of IaaS."
  },
  // Cloud Economics
  {
    "question": "Which cloud property refers to pooled, standardized resources providing benefits via statistical multiplexing?",
    "options": [
      "Location-independence",
      "Utility pricing",
      "Common Infrastructure",
      "Online connectivity"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Common Infrastructure is about sharing resources among many users, leading to better utilization and cost savings due to pooling and statistical effects."
  },
  {
    "question": "What benefit does 'Location-independence' primarily derive from?",
    "options": [
      "Reduced hardware costs.",
      "Latency reduction and user experience enhancement.",
      "Simplified billing.",
      "Increased server processing power."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "By placing resources closer to users (dispersed architecture), location independence reduces network delay (latency), improving the user experience."
  },
  {
    "question": "Utility pricing in the cloud is characterized by:",
    "options": [
      "Fixed monthly fees regardless of usage.",
      "Usage-sensitive or pay-per-use pricing.",
      "One-time perpetual license costs.",
      "Pricing based on the number of provider employees."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Utility pricing directly links cost to consumption, similar to how electricity or water bills work."
  },
  {
    "question": "What does \"Statistics of Scale\" primarily help achieve in a common infrastructure?",
    "options": [
      "Lower purchase price for individual servers.",
      "Higher utilization by multiplexing demand.",
      "Reduced network latency.",
      "Simplified software licensing."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "By combining (multiplexing) demands from many users, the overall demand becomes smoother, allowing the shared infrastructure to run at a higher average utilization rate."
  },
  {
    "question": "What does the coefficient of variation (Cv) measure?",
    "options": [
      "The total demand.",
      "The peak demand.",
      "The ratio of the standard deviation to the mean, indicating \"smoothness\".",
      "The correlation between demands."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Cv quantifies how variable the demand is relative to its average value. A lower Cv means smoother, more predictable demand."
  },
  {
    "question": "If you aggregate 'n' independent demands with the same mean (μ) and standard deviation (σ), how does the Cv of the aggregated demand change?",
    "options": [
      "It increases by n",
      "It remains the same.",
      "It reduces by 1/√n.",
      "It reduces by 1/n"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Aggregating independent demands makes the total demand smoother (less variable relative to the mean), reducing the Cv by a factor of 1/√n."
  },
  {
    "question": "If demands are perfectly correlated, what happens to the Coefficient of Variance (Cv) when they are aggregated?",
    "options": [
      "It decreases significantly.",
      "It increases significantly.",
      "It remains constant.",
      "It becomes zero."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "If all demands peak simultaneously (perfect correlation), aggregating them doesn't smooth the overall demand relative to the mean, so Cv doesn't change."
  },
  {
    "question": "Why is latency a critical factor for location independence?",
    "options": [
      "High latency improves security.",
      "Human perception is sensitive to delays above 100s of milliseconds.",
      "Latency increases server CPU speed.",
      "Lower latency requires more expensive hardware."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "User experience degrades significantly if interactive applications or communications experience noticeable delays (latency), making geographically distributed services necessary."
  },
  {
    "question": "According to the notes, cloud services can be economical even if they are not cheaper per unit than owning, primarily because of:",
    "options": [
      "Better hardware performance.",
      "Avoiding the cost of owning resources for peak demand when average demand is low.",
      "Free customer support.",
      "Lower electricity consumption."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The pay-per-use model allows users to pay only for what they consume, which is often much cheaper than buying and maintaining infrastructure sized for infrequent peak loads."
  },
  {
    "question": "In the utility pricing analysis, when is using the cloud cheaper than owning (CT < BT)?",
    "options": [
      "When the utility premium (U) is greater than the peak-to-average ratio (P/A).",
      "When the utility premium (U) is less than the peak-to-average ratio (P/A).",
      "When average demand (A) equals peak demand (P).",
      "When the utility premium (U) is exactly 1."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "If the extra cost per unit from the cloud (U) is less than how much larger your peak demand is compared to your average demand (P/A), then renting from the cloud is cheaper."
  },
  {
    "question": "What kind of demand pattern makes utility pricing particularly valuable?",
    "options": [
      "Flat, constant demand.",
      "Highly spiky or variable demand.",
      "Slowly decreasing demand.",
      "Perfectly predictable demand."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "When demand fluctuates wildly (spiky), owning infrastructure for the peak is very inefficient. Utility pricing allows paying only for what's needed during those spikes."
  },
  {
    "question": "What is the \"penalty cost\" associated with on-demand services when owning resources?",
    "options": [
      "The cost of network bandwidth.",
      "The cost associated with the mismatch between resources owned (R(t)) and instantaneous demand (D(t)).",
      "The monthly subscription fee for the cloud.",
      "The cost of software licenses."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "If you own fixed resources, you either pay for unused capacity when demand is low or lose business/violate SLAs when demand exceeds capacity. This mismatch is the penalty cost."
  },
  // Managing Data
  {
    "question": "Which data storage technique is considered optimal for write-oriented, transaction processing applications?",
    "options": [
      "Column-oriented storage",
      "Row-oriented storage",
      "Key-value storage",
      "Document storage"
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Row-oriented storage keeps all columns of a single record together, making it efficient to write or update entire rows, which is common in transaction processing."
  },
  {
    "question": "Column-oriented storage is considered efficient for which type of workload?",
    "options": [
      "Transaction processing",
      "Data warehouse workloads involving aggregation.",
      "Simple key-value lookups",
      "Storing large unstructured files"
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Data warehouses often require reading specific columns across many rows for analysis and aggregation. Storing data column-wise makes these operations faster."
  },
  {
    "question": "Which parallel database architecture involves a cluster of independent servers, each with its own disk space, connected by a network?",
    "options": [
      "Shared memory",
      "Shared disk",
      "Shared nothing",
      "Hybrid architecture"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "In the \"Shared Nothing\" architecture, each node is self-sufficient with its own CPU, memory, and disk, coordinating only via the network."
  },
  {
    "question": "What is a primary advantage of parallel databases over traditional single-node relational databases?",
    "options": [
      "Simpler SQL syntax.",
      "Efficient execution of SQL queries by exploiting multiple processors.",
      "No need for database indexes.",
      "Smaller storage footprint."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Parallel databases are designed to break down large queries and execute parts of them simultaneously across multiple nodes, significantly speeding up processing."
  },
  {
    "question": "Google File System (GFS) and Hadoop Distributed File System (HDFS) are designed to manage what type of files on distributed clusters?",
    "options": [
      "Very small configuration files.",
      "Relatively large files.",
      "Encrypted temporary files only.",
      "Executable program files only."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "GFS/HDFS are optimized for storing and processing massive files (gigabytes or terabytes) by splitting them into large chunks across many machines."
  },
  {
    "question": "In GFS/HDFS architecture, what is the role of the Master (or Name Node)?",
    "options": [
      "Storing the actual file data chunks.",
      "Controlling the file namespace and chunk metadata.",
      "Executing client application code.",
      "Managing network routing."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The Master/Name Node acts as the central coordinator, keeping track of which chunks belong to which files and where those chunks are stored."
  },
  {
    "question": "How are file chunks typically replicated in GFS/HDFS for fault tolerance?",
    "options": [
      "Not replicated, backups are manual.",
      "Replicated twice on the same rack.",
      "Replicated three times on different racks/network segments.",
      "Replicated on a separate backup cluster."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Storing three copies, strategically placed on different hardware, ensures data availability even if a server or an entire rack fails."
  },
  {
    "question": "What kind of data model does BigTable use?",
    "options": [
      "Relational model with tables and rows.",
      "Simple <key, value> pairs only.",
      "A sparse, persistent, multi-dimensional sorted map (key-value pairs).",
      "Hierarchical document model (like JSON/XML)."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "BigTable uses a flexible model where data is indexed by a row key, column key (grouped into families), and timestamp, allowing for sparse data and versioning."
  },
  {
    "question": "How is data organized and stored within BigTable for efficient access?",
    "options": [
      "All data for a row is stored contiguously.",
      "Data in each column (within a column family) is stored together.",
      "Data is stored randomly across the cluster.",
      "Data is stored in a single, large relational table."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "BigTable is essentially column-oriented within a column family, making reads of specific columns across many rows efficient."
  },
  {
    "question": "What is the primary difference in the intended workload between Dynamo and BigTable?",
    "options": [
      "BigTable is for small updates; Dynamo is for bulk reads/writes.",
      "Dynamo is for large volume of concurrent (often small) updates; BigTable supports bulk reads/writes.",
      "Both are designed only for read-heavy workloads.",
      "Both are designed only for transaction processing."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Dynamo excels at handling many simultaneous small writes (like shopping cart updates), while BigTable is better suited for large-scale data processing tasks."
  },
  {
    "question": "How does Dynamo achieve data replication and failure handling?",
    "options": [
      "It relies entirely on an underlying file system like GFS/HDFS.",
      "It has built-in mechanisms using virtual nodes, replication, and quorum protocols.",
      "It uses traditional database log shipping.",
      "It requires manual intervention from administrators."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Dynamo incorporates its own sophisticated distribution, replication (using a ring of virtual nodes), and consistency management (quorum) without depending on a specialized distributed file system ."
  },
  {
    "question": "What does it mean for a system like Dynamo to be \"quorum consistent\" with parameters N, R, and W?",
    "options": [
      "R+W < N",
      "R+W = N",
      "R+W > N",
      "R=W = N/2"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Quorum consistency ensures that read and write sets overlap. If the number of replicas read (R) plus the number of replicas written (W) is greater than the total replicas (N), any read is guaranteed to see at least one copy of the latest write."
  },
  {
    "question": "Google App Engine's Datastore and Amazon's SimpleDB are examples of what type of database store offered by cloud providers?",
    "options": [
      "Relational database services.",
      "Simple transactional <Key, Value> pair database stores.",
      "Column-oriented data warehouses.",
      "Distributed file systems."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "These services provide a simpler, often schema-less, key-value based storage model, focusing on scalability and ease of use over complex relational features."
  },
  // MapReduce
  {
    "question": "What was the original objective for the development of the MapReduce programming model at Google?",
    "options": [
      "To create a new relational database.",
      "To implement large-scale search and text processing on web data.",
      "To manage virtual machine infrastructure.",
      "To provide a platform for online gaming."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "MapReduce was created to handle the massive data processing needed for web indexing and analysis, running parallel computations across thousands of machines."
  },
  {
    "question": "Which parallel computing model assumes that any processor can access any memory location (though possibly with unequal latency)?",
    "options": [
      "Distributed-memory model",
      "Shared-memory model",
      "Shared-nothing model",
      "Message-passing model"
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The shared-memory model abstracts the underlying architecture to present a single memory address space accessible by all processors."
  },
  {
    "question": "Parallel efficiency (ϵ) is defined as:",
    "options": [
      "p × Tp × T",
      "T / Tp",
      "T / (p × Tp)",
      "p / T"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "It measures how close the parallel execution time (Tp on p processors) is to the ideal speedup (T/p) compared to the uniprocessor time (T)."
  },
  {
    "question": "In the word frequency counting illustration, why is the second approach (each processor handles n/p documents) considered more scalable?",
    "options": [
      "It requires less network communication.",
      "Its parallel efficiency tends towards 1 as data size (n) increases for fixed processors (p).",
      "It uses fewer processors.",
      "It avoids reading the documents entirely."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The formula ϵb = 1 / (1 + 2p/nf) shows that as 'n' (number of documents) grows much larger than 'p' (processors), the efficiency approaches 1, indicating good scalability."
  },
  {
    "question": "What are the two main user-defined functions/operations in the MapReduce model?",
    "options": [
      "Read and Write",
      "Sort and Merge",
      "Map and Reduce",
      "Send and Receive"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "The core abstraction involves applying a 'Map' function to input data and then a 'Reduce' function to aggregate the intermediate results."
  },
  {
    "question": "In the Map phase, what is the typical output of the Map function?",
    "options": [
      "A single final result.",
      "A list of intermediate key-value pairs [(k2,v2)].",
      "A status update to the master.",
      "Sorted input data."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The Map function processes input key-value pairs (k1,v1) and produces a list of zero or more intermediate key-value pairs (k2,v2)."
  },
  {
    "question": "What happens between the Map and Reduce phases?",
    "options": [
      "The master node performs the final calculation.",
      "Intermediate results with the same key (k2) are grouped together and sent to a specific Reducer.",
      "Input data is read again from the file system.",
      "Mappers communicate directly with each other."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "The framework automatically sorts and shuffles the intermediate key-value pairs emitted by the Mappers, ensuring all values for a given key arrive at the same Reducer."
  },
  {
    "question": "How does MapReduce handle fault tolerance if a mapper process fails?",
    "options": [
      "The entire job restarts from the beginning.",
      "The master reassigns the failed mapper's input split (key-range) to another worker node for re-execution.",
      "The reducer attempts to guess the missing intermediate data.",
      "The failed mapper's output is ignored."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Since intermediate mapper output is stored locally, if a mapper fails, its work must be redone by another available worker."
  },
  {
    "question": "If a reducer process fails, what needs to be re-executed?",
    "options": [
      "All map tasks and all reduce tasks.",
      "Only the map tasks that sent data to the failed reducer.",
      "Only the remaining (incomplete) tasks assigned to that reducer are reassigned.",
      "The entire job restarts."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Because completed reduce tasks write their final output to the reliable distributed file system (GFS), only the tasks that were in progress on the failed reducer need to be rerun."
  },
  {
    "question": "The parallel efficiency formula derived for MapReduce, ϵMR = 1 / (1 + 2cσ/w), shows that efficiency decreases as what increases?",
    "options": [
      "The total data volume D.",
      "The number of processors P.",
      "The factor σ (ratio of intermediate data size to input data size).",
      "The uniprocessor computation factor w."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "The term 2cσ/w represents the overhead added by MapReduce (intermediate writes/reads). A larger σ means more intermediate data, increasing this overhead and thus decreasing efficiency."
  },
  {
    "question": "MapReduce can be used to implement relational operations like 'join'. What is an advantage cited over traditional parallel databases?",
    "options": [
      "Stricter adherence to SQL standards.",
      "Better support for complex transactions.",
      "Larger scale and built-in fault-tolerance.",
      "Faster execution for small datasets."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "MapReduce was designed for web-scale data processing across thousands of unreliable machines, offering superior scalability and automatic fault handling compared to many parallel DBs at the time."
  },
  // OpenStack
  {
    "question": "What is OpenStack described as?",
    "options": [
      "A specific hardware server model.",
      "A cloud operating system for managing compute, storage, and networking resources.",
      "A web browser for accessing cloud services.",
      "A programming language for cloud applications."
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "OpenStack provides the software components needed to build and manage private or public IaaS clouds."
  },
  {
    "question": "Which OpenStack project manages the lifecycle of compute instances (VMs)?",
    "options": [
      "Neutron",
      "Swift",
      "Cinder",
      "Nova"
    ],
    "correctAnswerIndex": 3,
    "week": 3,
    "explanation": "Nova is the core compute engine responsible for creating, scheduling, and terminating VMs."
  },
  {
    "question": "Which OpenStack project provides Network-Connectivity-as-a-Service?",
    "options": [
      "Nova",
      "Neutron",
      "Keystone",
      "Glance"
    ],
    "correctAnswerIndex": 1,
    "week": 3,
    "explanation": "Neutron handles all networking aspects, allowing users to define virtual networks, routers, firewalls, and load balancers via an API."
  },
  {
    "question": "What type of storage does OpenStack Swift provide?",
    "options": [
      "Block storage for VMs.",
      "Ephemeral storage for OS disks.",
      "Object storage for unstructured data via a RESTful API.",
      "A relational database service."
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Swift is designed for storing large amounts of unstructured data (like files, images, videos) accessed over HTTP, similar to Amazon S3."
  },
  {
    "question": "Which OpenStack component handles authentication and authorization?",
    "options": [
      "Horizon",
      "Glance",
      "Nova",
      "Keystone"
    ],
    "correctAnswerIndex": 3,
    "week": 3,
    "explanation": "Keystone acts as the identity service, managing users, roles, and permissions, and issuing authentication tokens."
  },
  {
    "question": "In OpenStack storage concepts, which type persists until the VM is terminated and is often used for the OS disk?",
    "options": [
      "Object storage",
      "Block storage",
      "Ephemeral storage",
      "Backup storage"
    ],
    "correctAnswerIndex": 2,
    "week": 3,
    "explanation": "Ephemeral storage is temporary disk space tied directly to the lifecycle of a VM instance, managed by Nova."
  }
];
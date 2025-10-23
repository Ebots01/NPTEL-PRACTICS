const assignmentQuestions = [
  // Section 1: Cloud Fundamentals (Models and Concepts)
  {
    "question": "Which essential characteristic of cloud computing allows a provider to serve multiple clients from the same physical hardware, dynamically assigning resources as needed?",
    "options": [
      "Rapid Elasticity",
      "Measured Service",
      "Resource Pooling",
      "On-demand self-service"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Resource pooling is the fundamental model that allows cloud providers to share computing resources (e.g., CPU, memory, storage) among multiple tenants, leading to economies of scale."
  },
  {
    "question": "A user accesses Salesforce (a CRM application) through their web browser, paying a per-user, per-month subscription. What type of cloud service model is this?",
    "options": [
      "IaaS (Infrastructure as a Service)",
      "PaaS (Platform as a Service)",
      "SaaS (Software as a Service)",
      "FaaS (Function as a Service)"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "SaaS provides complete applications over the web. The user manages nothing; the provider manages the application, platform, and infrastructure. Salesforce and Google Docs are classic examples."
  },
  {
    "question": "A developer wants to deploy a web application built in Python. They want to manage the application code and its dependencies but want to avoid managing the underlying operating system, patching, or web server. Which model is most suitable?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "On-premise"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "PaaS (Platform as a Service) provides a platform (like a runtime environment, e.g., Python, Java) and abstracts away the underlying OS, hardware, and networking."
  },
  {
    "question": "A financial institution builds a cloud environment in its own data center for its exclusive use to meet strict regulatory and security requirements. What is this deployment model?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Hybrid Cloud",
      "Community Cloud"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A private cloud is a cloud infrastructure operated solely for a single organization. It provides cloud benefits like self-service and scalability but with greater control and security."
  },
  {
    "question": "A user running a Windows 11 laptop installs VirtualBox to run an instance of Ubuntu Linux. In this scenario, what type of hypervisor is VirtualBox?",
    "options": [
      "Type 1 (Bare-metal)",
      "Type 2 (Hosted)",
      "Type 3 (Container)",
      "Type 0 (Hardware)"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Type 2 (Hosted) hypervisor runs as an application on top of a conventional host operating system (like Windows or macOS). VirtualBox and VMware Workstation are common examples."
  },
  {
    "question": "What is the primary security risk associated with \"multi-tenancy\" in a public cloud?",
    "options": [
      "Data deletion by the provider",
      "Risk of data leakage or interference between different tenants sharing the same physical hardware.",
      "High network latency",
      "Inability to scale resources"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Multi-tenancy means multiple customers share the same infrastructure. The primary risk is that a vulnerability or misconfiguration could allow one tenant to access or affect another tenant's data or performance."
  },
  {
    "question": "In a Service-Oriented Architecture (SOA), which component acts as a service directory or \"yellow pages\" where services are published and can be discovered?",
    "options": [
      "Service Provider",
      "Service Requestor",
      "UDDI (Universal Description, Discovery, and Integration)",
      "Hypervisor"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "UDDI is a key part of the SOA framework that provides a registry for businesses to list and discover web services."
  },
  {
    "question": "Which of the following is the BEST example of the \"Measured Service\" characteristic?",
    "options": [
      "A user can provision a new VM in minutes without human intervention.",
      "A provider services multiple customers from one server.",
      "A user pays for their cloud usage based on the exact amount of CPU time and storage consumed.",
      "A service is accessible from a laptop, a tablet, and a smartphone."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Measured Service (or metering) refers to the cloud system's ability to control and optimize resource use by metering capability, allowing for pay-per-use billing."
  },
  {
    "question": "What is the primary goal of \"horizontal scaling\" (scale-out)?",
    "options": [
      "To increase the CPU or RAM of a single server.",
      "To add more individual servers (nodes) to a system to act as a single unit.",
      "To reduce power consumption.",
      "To upgrade the network bandwidth."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Horizontal scaling (scale-out) involves adding more machines to the resource pool, whereas vertical scaling (scale-up) involves adding more power (CPU, RAM) to an existing machine."
  },
  {
    "question": "\"Google Cloud Interconnect\" provides a dedicated private connection to the Google Cloud. What is the primary benefit of this service over using the public internet?",
    "options": [
      "It is free.",
      "It provides higher bandwidth, lower latency, and more consistent performance.",
      "It allows access to SaaS applications only.",
      "It automatically encrypts all data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Dedicated interconnects bypass the public internet, offering a more reliable and high-performance network connection to the cloud, which is crucial for hybrid cloud and data-intensive workloads."
  },
  // Section 2: SLAs, MapReduce, and Databases
  {
    "question": "A cloud provider's SLA guarantees \"99.9% uptime.\" What does this metric typically promise?",
    "options": [
      "The application will be 99.9% free of software bugs.",
      "The service (e.g., a VM) will be available and reachable 99.9% of the time.",
      "Data will be replicated 99.9% of the time.",
      "Network latency will be below 99.9 milliseconds."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Uptime is a standard SLA metric for availability. A 99.9% uptime guarantee means the service is allowed to be unavailable for a maximum of 0.1% of the measurement period."
  },
  {
    "question": "If an SLA guarantees 99.9% uptime per month, what is the maximum permissible downtime in a 30-day (720-hour) month?",
    "options": [
      "43.2 minutes",
      "1.44 hours",
      "7.2 hours",
      "9.99 minutes"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Total hours = 30*24 = 720. Allowed downtime = 0.1% * 720 hours = 0.72 hours. 0.72 hours * 60 min/hour = 43.2 minutes."
  },
  {
    "question": "Which feature is most characteristic of a parallel database, distinguishing it from a traditional RDBMS?",
    "options": [
      "The ability to use SQL for queries.",
      "The use of B-tree indexes.",
      "The ability to execute a single query in parallel across multiple nodes (CPUs/disks).",
      "Support for ACID transactions."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "While both may support SQL and transactions, the key feature of a parallel database is its architecture (like shared-nothing or shared-disk) that allows it to break down a query and process it on multiple nodes simultaneously."
  },
  {
    "question": "Why is the standard Hadoop MapReduce framework considered inefficient for iterative algorithms (e.g., machine learning)?",
    "options": [
      "It cannot process large datasets.",
      "It requires all data to be written to and read from disk (HDFS) between each iteration.",
      "It does not support parallel processing.",
      "It only works with SQL-based data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "MapReduce is designed for batch processing. In an iterative algorithm, the output of one iteration is the input for the next. MapReduce must write this intermediate output to HDFS and then read it back in, creating significant I/O overhead."
  },
  {
    "question": "In the MapReduce programming model, what is the 'shuffle and sort' phase responsible for?",
    "options": [
      "Splitting the initial input data into blocks.",
      "Writing the final output to HDFS.",
      "Grouping and transferring intermediate (key, value) pairs from Mappers to the correct Reducers.",
      "Performing the local aggregation (mini-reduce) on the Mapper node."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "The shuffle and sort phase is the critical step between Map and Reduce. It collects the output from all Mappers, sorts it by key, and ensures all values for a given key are sent to the same Reducer."
  },
  {
    "question": "You have a 300 MB file to store in HDFS. If the default HDFS block size is 128 MB, how many logical blocks will this file be split into?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Block 1: 128 MB, Block 2: 128 MB, Block 3: 44 MB (300 - 128 - 128). This results in 3 logical blocks."
  },
  {
    "question": "If a 300 MB file is split into 3 logical blocks (using a 128 MB block size) and the HDFS replication factor is 3, how many total physical blocks are created across the cluster?",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Total physical blocks = (Number of logical blocks) * (Replication factor) = 3 * 3 = 9."
  },
  {
    "question": "What is the primary benefit of using a 'Combiner' in a MapReduce job?",
    "options": [
      "To increase the HDFS block size.",
      "To reduce the amount of data transferred from Mappers to Reducers.",
      "To encrypt the data during the shuffle phase.",
      "To split the input data for the Mappers."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Combiner acts as a \"mini-Reducer\" that runs on the Mapper node itself. It performs local aggregation on the Mapper's output, reducing the network I/O required for the shuffle phase."
  },
  {
    "question": "How do \"economies of scale\" allow public cloud providers to offer lower prices than a typical on-premise data center?",
    "options": [
      "By using open-source software exclusively.",
      "By purchasing hardware, power, and bandwidth in massive quantities at a lower unit cost.",
      "By enforcing 5-year contracts for all customers.",
      "By only serving a single tenant (customer)."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Cloud providers operate at a massive scale, allowing them to negotiate much lower prices for servers, storage, and networking than any single company could, and they pass these savings on."
  },
  {
    "question": "Moving a company's IT infrastructure from an on-premise data center (which they own) to a public cloud (IaaS) primarily represents a shift in spending from:",
    "options": [
      "CapEx (Capital Expenditure) to OpEx (Operational Expenditure)",
      "OpEx to CapEx",
      "CapEx to R&D (Research & Development)",
      "OpEx to Marketing"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "CapEx is the upfront cost of buying physical assets (like servers). OpEx is the ongoing, pay-as-you-go cost of running a business (like a utility bill). Cloud computing turns IT infrastructure into an operational expense."
  },
  // Section 3: Cloud Platforms (OpenStack, Azure, GCP)
  {
    "question": "In an OpenStack environment, which component is responsible for compute services, including managing the lifecycle of virtual machines (e.g., starting, stopping, migrating)?",
    "options": [
      "Cinder",
      "Neutron",
      "Nova",
      "Swift"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Nova is the primary compute service in OpenStack. It manages pools of compute resources and handles the creation, scheduling, and termination of VMs."
  },
  {
    "question": "A developer is building an application on OpenStack that needs to store and retrieve large, unstructured objects like video files and backups. Which service is designed for this purpose?",
    "options": [
      "Cinder",
      "Swift",
      "Keystone",
      "Glance"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Swift is the object storage service in OpenStack, similar to Amazon S3 or Google Cloud Storage. Cinder provides block storage (virtual hard drives)."
  },
  {
    "question": "What is the function of 'Horizon' in an OpenStack deployment?",
    "options": [
      "It provides the command-line interface (CLI).",
      "It provides the block storage service.",
      "It provides the identity and authentication service.",
      "It provides the official web-based dashboard (GUI) for managing OpenStack services."
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Horizon is the canonical dashboard for OpenStack, allowing administrators and users to manage compute, storage, and networking resources through a graphical interface."
  },
  {
    "question": "In an OpenStack cloud, 'Glance' is the service responsible for:",
    "options": [
      "Managing networks and IP addresses.",
      "Storing and managing virtual machine images (e.g., Ubuntu, Windows Server).",
      "Orchestrating complex application deployments.",
      "Providing a monitoring and telemetry service."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Glance is the image service. It allows users to upload, discover, and retrieve VM images that are used to launch new instances with Nova."
  },
  {
    "question": "What level of failure does using multiple \"Availability Zones\" within a single Azure region protect against?",
    "options": [
      "The failure of a single VM.",
      "The failure of an entire data center (e.g., due to a fire or power outage).",
      "The failure of an entire geographic region (e.g., due to a natural disaster).",
      "The failure of a single hard drive."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Availability Zones are physically separate data centers within the same region. Deploying resources across multiple AZs ensures that if one data center fails, your application remains available from another."
  },
  {
    "question": "What is the primary benefit of using \"deployment slots\" in Azure App Service?",
    "options": [
      "To increase the storage capacity of the web app.",
      "To allow A/B testing and zero-downtime deployments by swapping \"staging\" and \"production\" environments.",
      "To provide block storage for VMs.",
      "To manage user authentication."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Deployment slots are live apps with their own hostnames. They allow you to deploy a new version of your app to a \"staging\" slot, test it, and then \"swap\" it with the \"production\" slot, resulting in zero downtime for the update."
  },
  {
    "question": "A company needs a globally distributed, strongly consistent, relational database that can scale horizontally. Which Google Cloud service is designed for this specific need?",
    "options": [
      "Cloud SQL",
      "BigQuery",
      "Cloud Spanner",
      "Firestore"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Cloud Spanner is unique in that it provides the horizontal scalability of a NoSQL database with the strong consistency and SQL support of a traditional relational database, all on a global scale."
  },
  {
    "question": "A data analyst needs to run complex, ad-hoc SQL queries on a petabyte-scale data warehouse. Which GCP service is the serverless, fully managed solution for this?",
    "options": [
      "BigQuery",
      "Cloud SQL",
      "Bigtable",
      "Dataproc"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "BigQuery is Google's serverless data warehouse solution, optimized for running extremely fast SQL queries against massive datasets."
  },
  {
    "question": "What is the key difference between Google App Engine (Standard) and App Engine (Flexible)?",
    "options": [
      "Standard is for Python only; Flexible is for Java only.",
      "Standard runs applications in a sandboxed, language-specific runtime; Flexible runs applications in Docker containers.",
      "Standard is more expensive than Flexible.",
      "Standard does not support traffic splitting."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The App Engine Standard environment is highly restrictive (sandboxed) but scales very quickly. The Flexible environment uses Docker containers, allowing more customization (any runtime, background processes) but with slower scaling."
  },
  {
    "question": "Which OpenStack component provides the identity service, handling user authentication and role-based access control (RBAC)?",
    "options": [
      "Neutron",
      "Nova",
      "Cinder",
      "Keystone"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Keystone is the authentication and authorization service for OpenStack. It manages users, tenants (projects), and roles, acting as the central gatekeeper for all other services."
  },
  // Section 4: Virtualization and Containers (Docker/Kubernetes)
  {
    "question": "Why do containers (like Docker) generally start up much faster than virtual machines (VMs)?",
    "options": [
      "Containers run their own full guest operating system.",
      "Containers share the host operating system's kernel, so they don't need to boot a full OS.",
      "Containers use Type 1 hypervisors.",
      "Containers have more CPU and RAM allocated by default."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A VM has to boot an entire guest OS, which can take minutes. A container only needs to start its specific application process, as it shares the kernel of the host OS, allowing it to start in seconds or less."
  },
  {
    "question": "In the Docker ecosystem, what is the purpose of a Dockerfile?",
    "options": [
      "It is a running instance of a Docker image.",
      "It is a text file containing instructions (commands) for building a Docker image.",
      "It is the storage driver used by Docker.",
      "It is the main configuration file for the Docker daemon."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Dockerfile is a script that defines the steps to create a custom Docker image, such as specifying the base image, copying application code, installing dependencies, and setting the startup command."
  },
  {
    "question": "What is a Docker 'image'?",
    "options": [
      "A live, running application process.",
      "A persistent storage volume for database files.",
      "A read-only template or blueprint used to create Docker containers.",
      "A virtual network switch for containers."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "An image is a lightweight, standalone, executable package that includes everything needed to run a piece of software: the code, a runtime, libraries, and settings. A 'container' is a running instance of an 'image'."
  },
  {
    "question": "A Docker container is running a PostgreSQL database. How can you ensure the database's data persists even if the container is stopped, deleted, and restarted?",
    "options": [
      "Use the docker commit command.",
      "Increase the container's memory limit.",
      "Use a Docker 'volume' to store the data on the host filesystem.",
      "Run the container in 'host' network mode."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Docker volumes are the recommended mechanism for persisting data. They are managed by Docker but exist outside the container's writable layer, allowing them to survive container deletion."
  },
  {
    "question": "What is the smallest deployable unit of computing that can be created and managed in Kubernetes?",
    "options": [
      "A Node",
      "A Container",
      "A Pod",
      "A Service"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "A Pod is the basic building block in Kubernetes. It represents one or more co-located containers that share storage and network resources."
  },
  {
    "question": "In a Kubernetes cluster, which component runs on every node (worker machine) and is responsible for ensuring that containers described in Pod specs are running and healthy?",
    "options": [
      "kube-apiserver",
      "etcd",
      "kube-scheduler",
      "kubelet"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "The kubelet is the primary agent on each node. It communicates with the control plane's kube-apiserver and manages the lifecycle of Pods assigned to its node."
  },
  {
    "question": "In Kubernetes, what is the purpose of a 'Service'?",
    "options": [
      "To provide persistent storage for a Pod.",
      "To define a logical set of Pods and a stable network endpoint (like an IP address or DNS name) to access them.",
      "To build a container image.",
      "To schedule Pods onto Nodes."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Pods are ephemeral (they can be created and destroyed). A Service provides a stable abstraction, so other applications don't need to know the individual IP addresses of the Pods, which may change."
  },
  {
    "question": "Which OpenStack service is most analogous to Kubernetes?",
    "options": [
      "Heat (Orchestration)",
      "Magnum (Container Orchestration Engine)",
      "Cinder (Block Storage)",
      "Nova (Compute)"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "While 'Heat' is for general VM orchestration, 'Magnum' is the specific OpenStack service designed to make container orchestration engines (like Kubernetes, Docker Swarm) available as first-class resources in OpenStack."
  },
  {
    "question": "KVM (Kernel-based Virtual Machine) is a virtualization technology built into the Linux kernel. What type of hypervisor is KVM?",
    "options": [
      "Type 1 (Bare-metal)",
      "Type 2 (Hosted)",
      "Hybrid",
      "Container"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "KVM turns the Linux kernel itself into a Type 1 (bare-metal) hypervisor. Because it runs directly on the hardware (with the help of the host kernel), it is not a Type 2 hypervisor, which runs as a separate application on top of a host OS."
  },
  {
    "question": "What is the key functional difference between Docker Swarm and Kubernetes?",
    "options": [
      "Only Kubernetes can run Docker containers.",
      "Kubernetes is a more complex, feature-rich platform for large-scale, complex orchestration, while Swarm is simpler and integrated directly into Docker.",
      "Docker Swarm is for VMs, and Kubernetes is for containers.",
      "Only Docker Swarm supports automatic scaling."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Both are container orchestrators. Kubernetes is the de-facto industry standard, known for its robustness, extensive features (e.g., complex service discovery, rolling updates), and steep learning curve. Docker Swarm is much simpler to set up and use but is less flexible."
  },
  // Section 5: Cloud Security
  {
    "question": "An attacker uses a 'man-in-the-middle' (MITM) attack to intercept and alter a financial transaction message, changing the destination account number. This is a direct attack on:",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Authenticity"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Integrity ensures that data is accurate and has not been tampered with. By altering the data in transit, the attacker has violated its integrity."
  },
  {
    "question": "A Distributed Denial-of-Service (DDoS) attack floods a company's web servers with so much traffic that they become overwhelmed and crash, making the service inaccessible to legitimate users. This is an attack on:",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Availability ensures that systems and data are accessible to authorized users when needed. A DoS attack directly targets and prevents this accessibility."
  },
  {
    "question": "An attacker gains access to a password database where all the passwords are stored in plain text. This is a failure of:",
    "options": [
      "Confidentiality",
      "Availability",
      "Integrity",
      "Scalability"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Confidentiality is the principle of keeping sensitive information secret and accessible only to authorized parties. Storing passwords in plain text is a severe violation of confidentiality."
  },
  {
    "question": "An attacker uses nmap to scan a company's public IP address range to discover open ports and identify running services (e.g., SSH, HTTP). What phase of a security attack is this?",
    "options": [
      "Gaining Access",
      "Reconnaissance",
      "Covering Tracks",
      "Penetration Testing"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Reconnaissance is the initial information-gathering phase where an attacker passively or actively collects details about a target system to find potential vulnerabilities."
  },
  {
    "question": "Which of the following is a 'passive' attack?",
    "options": [
      "Masquerading (Spoofing)",
      "Denial of Service (DoS)",
      "Eavesdropping (Snooping)",
      "Data Modification"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "A passive attack (like eavesdropping or traffic analysis) involves observing communication without interfering with it. Active attacks (like DoS or modification) involve interacting with or changing the system."
  },
  {
    "question": "Which security concept provides proof of origin and delivery, ensuring that a user cannot later deny having sent a message or completed a transaction?",
    "options": [
      "Authentication",
      "Authorization",
      "Encryption",
      "Non-repudiation"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Non-repudiation is a key security goal, often achieved with digital signatures, that prevents a sender from falsely denying they sent a message."
  },
  {
    "question": "In the IaaS (Infrastructure as a Service) shared responsibility model, who is responsible for patching the guest operating system (e.g., Windows Server) inside a VM?",
    "options": [
      "The Cloud Provider",
      "The Customer",
      "The Hypervisor",
      "The Hardware Vendor"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "In IaaS, the provider manages the physical infrastructure and the hypervisor. The customer is responsible for everything \"above\" that, including the guest OS, runtime, applications, and data."
  },
  {
    "question": "In the PaaS (Platform as a Service) shared responsibility model, who is responsible for managing and patching the runtime environment (e.g., the Java, Python, or .NET runtime)?",
    "options": [
      "The Cloud Provider",
      "The Customer",
      "The End User",
      "The Database"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "In PaaS, the provider manages the infrastructure and the platform (OS, runtime, middleware). The customer is only responsible for their application code and data."
  },
  {
    "question": "A company builds its entire data analytics pipeline using proprietary services like AWS Redshift, AWS Glue, and AWS Lambda. What is the primary business risk associated with this strategy?",
    "options": [
      "Vendor lock-in",
      "Poor security",
      "Low availability",
      "High latency"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Vendor lock-in is the risk that a customer becomes so dependent on a specific provider's proprietary services and APIs that it becomes extremely difficult and costly to migrate to another provider."
  },
  {
    "question": "What is a \"hyperjacking\" attack?",
    "options": [
      "An attack that steals a user's session cookie.",
      "An attack that floods a server with traffic.",
      "An attack where malware gains control of the hypervisor itself.",
      "An attack that guesses a user's password."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Hyperjacking is a severe attack where an attacker takes control of the hypervisor (VMM). This gives them control over all virtual machines running on that host, making the attack very difficult to detect from within a guest VM."
  },
  // Section 6: Mobile, Fog, Edge, and Dew Computing
  {
    "question": "What is the primary motivation for \"computation offloading\" in Mobile Cloud Computing (MCC)?",
    "options": [
      "To increase network latency.",
      "To store more data on the mobile device.",
      "To save battery life and overcome the limited processing power of the mobile device.",
      "To improve the mobile device's user interface."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Mobile devices are constrained by battery and CPU. Offloading computationally expensive tasks (like complex rendering or data analysis) to the cloud saves local resources."
  },
  {
    "question": "What is the main purpose of a 'cloudlet'?",
    "options": [
      "To act as a small-scale, localized data center (a \"data center in a box\") close to mobile users.",
      "To replace the need for 5G networks.",
      "To manage billing for mobile applications.",
      "To run a Type 2 hypervisor on a mobile phone."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "A cloudlet is a form of edge computing. It's a trusted, resource-rich computer located at the edge of the network (e.g., at a WiFi hotspot) that mobile devices can offload tasks to with low latency."
  },
  {
    "question": "Why is Fog computing generally better suited for real-time applications (like industrial robotics) than traditional Cloud computing?",
    "options": [
      "The cloud has less computational power.",
      "Fog computing processes data locally or nearby, significantly reducing the network latency of a round-trip to a distant cloud.",
      "Fog computing uses a different security model.",
      "The cloud cannot store large volumes of data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The key benefit of Fog computing is its low latency. By placing compute nodes (fog nodes) closer to the IoT devices, it avoids the long-distance network delay to a centralized cloud, which is critical for real-time control."
  },
  {
    "question": "What is the primary distinction between Fog computing and Edge computing?",
    "options": [
      "Fog computing is for storage; Edge computing is for compute.",
      "Fog computing refers to a distributed layer of nodes (like gateways, routers) between the edge and the cloud, while Edge computing happens at or in the end-device (e.g., the sensor/camera itself).",
      "Fog computing is centralized; Edge computing is distributed.",
      "There is no difference; the terms are identical."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Edge computing is the \"extreme\" edge, right where data is generated. Fog computing is a slightly more centralized layer that sits \"near\" the edge, often aggregating data from multiple edge devices."
  },
  {
    "question": "What is the defining characteristic of \"Dew computing\"?",
    "options": [
      "It requires a constant, high-speed connection to the cloud.",
      "It emphasizes \"offline-first\" functionality, where applications run locally on the end-user device and synchronize with the cloud when connectivity is available.",
      "It only uses satellite-based communication.",
      "It replaces Fog computing entirely."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Dew computing focuses on the \"ground\" level—the end-user device. Its goal is to provide a seamless experience that works offline and synchronizes online, merging the capabilities of local applications with cloud services."
  },
  {
    "question": "A journalist uses a collaborative word processor (like Google Docs with offline mode) on their laptop in a remote area with no internet. When they return to their hotel, the application syncs their changes to the cloud. This \"offline-first\" capability is a prime example of:",
    "options": [
      "Fog Computing",
      "Dew Computing",
      "High-Performance Computing",
      "Cloud-Only SaaS"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This scenario perfectly describes the Dew computing model: functionality is provided locally on the device (the \"dew layer\") with intermittent synchronization to the central cloud."
  },
  {
    "question": "In a 3-tier (Cloud-Fog-Edge) architecture, where should a component responsible for real-time motor control in a robot (requiring sub-millisecond response) be placed?",
    "options": [
      "In the Cloud",
      "In the Fog",
      "At the Edge (on the device)",
      "In a separate Community Cloud"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "This level of real-time control cannot tolerate any network latency, not even the low latency of a fog node. The logic must reside at the extreme edge, typically on a microcontroller or CPU on the robot itself."
  },
  {
    "question": "What is the primary goal of \"Mobile Edge Computing\" (MEC)?",
    "options": [
      "To move all mobile data to a central cloud.",
      "To bring cloud computing capabilities (compute and storage) to the edge of the mobile network (e.g., at the 5G base station).",
      "To increase the battery size of mobile phones.",
      "To eliminate the need for hypervisors."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "MEC (or Multi-access Edge Computing) is an implementation of edge computing by telecom providers. It places servers inside the mobile network's infrastructure to provide ultra-low latency services to mobile users."
  },
  {
    "question": "A dynamic computation offloading algorithm on a mobile device decides not to offload a task to the cloudlet. What is the most likely reason?",
    "options": [
      "The task is too computationally complex.",
      "The device's battery is fully charged.",
      "The current network connection is poor (high latency or low bandwidth), and the time to transfer the data would be longer than the time to compute it locally.",
      "The cloudlet is running a Type 1 hypervisor."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Offloading is a trade-off. It only makes sense if (Time_to_compute_locally) > (Time_to_send + Time_to_compute_on_cloud + Time_to_receive). If the network is bad, the transfer time makes offloading slower."
  },
  {
    "question": "In a smart city, data from traffic sensors is aggregated at a local gateway (at the intersection) to change traffic light patterns in real-time. This processing is happening in the:",
    "options": [
      "Cloud Layer",
      "Fog Layer",
      "Device Layer",
      "Dew Layer"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The local gateway is a \"fog node.\" It is more powerful than the edge devices (the sensors) and is close enough to the actuators (the traffic lights) to make real-time decisions, a classic Fog computing use case."
  },
  // Section 7: Specialized Clouds (IoT, Sensor, Spatial, 5G)
  {
    "question": "What is a major challenge specific to Geospatial Cloud Computing that is not as prevalent in general-purpose cloud computing?",
    "options": [
      "The need to handle and process massive, heterogeneous spatial datasets (e.g., raster, vector, LiDAR) with complex projections and standards.",
      "The inability to use virtual machines.",
      "The high cost of CPU.",
      "The lack of SQL support."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Geospatial data is not just \"big data\"; it's highly complex, with different formats (raster/vector), coordinate systems, and specialized processing requirements that standard cloud tools don't natively handle."
  },
  {
    "question": "What is the main benefit of \"sensor virtualization\" in a Sensor Cloud?",
    "options": [
      "It physically changes the sensor hardware.",
      "It allows multiple applications to share and access the same physical sensor infrastructure as if it were their own.",
      "It increases the battery life of the sensor.",
      "It encrypts the sensor data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Virtualization abstracts the physical sensor. This allows a provider to offer \"Sensing-as-a-Service,\" where multiple tenants can subscribe to sensor data feeds (e.g., temperature, traffic) without needing to deploy their own hardware."
  },
  {
    "question": "How does 5G's \"network slicing\" feature benefit Mobile Cloud Computing?",
    "options": [
      "It allows a physical network to be partitioned into multiple virtual networks, each customized for a specific application (e.g., one for low-latency, one for high-bandwidth).",
      "It encrypts all mobile data by default.",
      "It increases the range of a mobile signal to 100 miles.",
      "It combines multiple 4G connections into one."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Network slicing allows the network to provide a guaranteed Quality of Service (QoE) for different applications (e.g., a high-bandwidth slice for streaming, an ultra-low-latency slice for cloud gaming) running on the same 5G infrastructure."
  },
  {
    "question": "Which 5G feature is most relevant to providing high-definition video streaming and VR/AR applications to mobile users?",
    "options": [
      "eMBB (Enhanced Mobile Broadband)",
      "mMTC (Massive Machine-Type Communications)",
      "URLLC (Ultra-Reliable Low-Latency Communications)",
      "V2X (Vehicle-to-Everything)"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "eMBB is the 5G feature focused on providing extremely high bandwidth and data rates, which are necessary for data-heavy applications like 4K streaming and virtual reality."
  },
  {
    "question": "Which 5G feature is designed to support a massive deployment of low-power, low-data devices (like smart meters or environmental sensors) in an IoT network?",
    "options": [
      "eMBB (Enhanced Mobile Broadband)",
      "mMTC (Massive Machine-Type Communications)",
      "URLLC (Ultra-Reliable Low-Latency Communications)",
      "Cloudlets"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "mMTC is designed for high-density, low-power connections. It allows millions of simple IoT devices per square kilometer to connect to the network efficiently without overwhelming it."
  },
  {
    "question": "A car receives a signal from a traffic light indicating it is about to turn red, prompting the car's system to suggest slowing down. This is an example of:",
    "options": [
      "V2V (Vehicle-to-Vehicle) communication",
      "V2I (Vehicle-to-Infrastructure) communication",
      "V2P (Vehicle-to-Pedestrian) communication",
      "V2N (Vehicle-to-Network) communication"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "V2I is a key component of Intelligent Transportation Systems (ITS) where vehicles communicate directly with roadside infrastructure like traffic lights, toll booths, and road signs."
  },
  {
    "question": "What are the two key, tightly integrated components of a Cyber-Physical System (CPS)?",
    "options": [
      "A web browser and a database.",
      "Physical processes (e.g., sensors, actuators) and computational/networked components.",
      "A user and a GUI.",
      "A blockchain and a smart contract."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A CPS (like a smart grid or autonomous car) is defined by the deep integration and feedback loop between computational elements (the \"cyber\" part) and physical machinery (the \"physical\" part)."
  },
  {
    "question": "A city's planning department uses anonymized data from ride-sharing apps, public transit usage, and GPS-enabled sanitation trucks to optimize bus routes and garbage collection schedules. This is an example of:",
    "options": [
      "Geospatial Cloud",
      "Mobility Analytics",
      "Cloud Federation",
      "VM Migration"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Mobility Analytics is a key application in Smart Cities. It involves analyzing large-scale data (often in the cloud) generated by moving entities (people, vehicles) to improve transportation and urban services."
  },
  {
    "question": "What is the primary role of the cloud layer in a large-scale Cyber-Physical System (CPS)?",
    "options": [
      "To directly control the physical actuators in real-time.",
      "To provide large-scale data storage, advanced analytics, and global decision-making based on data from many sensors.",
      "To provide a user interface only.",
      "To replace all local controllers."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "While local controllers handle real-time operations, the cloud layer in a CPS is used for the \"heavy lifting\": long-term storage, processing massive sensor data, and running complex models to optimize the entire system."
  },
  {
    "question": "What is the most significant challenge when storing and processing raw sensor data from a large-scale IoT deployment in the cloud?",
    "options": [
      "The high volume, high velocity, and high heterogeneity (variety) of the data.",
      "The inability of cloud platforms to support virtualization.",
      "The lack of security in the cloud.",
      "The high cost of RAM."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "IoT systems generate a massive (volume) and continuous (velocity) stream of data in many different formats (heterogeneity), which creates a significant \"big data\" challenge for ingestion, storage, and processing."
  },
  // Section 8: Serverless and Cloud Federation
  {
    "question": "What is the main advantage of the serverless (FaaS) billing model over a traditional VM-based (IaaS) model?",
    "options": [
      "Users are billed a flat, monthly fee regardless of usage.",
      "Users are billed only for the exact execution time (e.g., in milliseconds) and resources their code consumes, and not for idle time.",
      "Users are billed per GB of network data transferred only.",
      "Users are billed for the number of servers reserved per hour."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The key economic benefit of FaaS (Function-as-a-Service) is that you pay for nothing when your code isn't running. This is extremely cost-effective for event-driven or sporadic workloads."
  },
  {
    "question": "How does a serverless application (e.g., on AWS Lambda) typically handle a sudden spike of 10,000 concurrent requests?",
    "options": [
      "It places the requests in a queue to be processed sequentially by one function.",
      "It automatically and in parallel spawns thousands of instances of the function to handle each request.",
      "It crashes, as it cannot scale.",
      "It vertically scales the underlying VM with more CPU."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This is the power of FaaS scalability. The platform automatically scales out (horizontally) by launching as many function instances as needed to meet the demand, without any user intervention."
  },
  {
    "question": "Why are FaaS (Function-as-a-Service) functions typically described as \"stateless\"?",
    "options": [
      "Because they can only be written in stateless programming languages.",
      "Because any local state (e.g., data in memory or on the local disk) is ephemeral and is lost after the function finishes execution.",
      "Because they run for a maximum of 15 minutes.",
      "Because they must connect to a stateful database."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A FaaS instance may be shut down at any time. To maintain state (e.g., user session, data), the function must rely on an external service like a database (e.g., DynamoDB, Firestore) or object store (e.g., S3)."
  },
  {
    "question": "What is a \"cold start\" in the context of serverless (FaaS) computing?",
    "options": [
      "The latency incurred when a function is invoked for the first time (or after a long time), as the platform needs to provision a container and load the code.",
      "The process of rebooting the physical server.",
      "A security vulnerability in the FaaS runtime.",
      "When a function executes for longer than its timeout."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "A \"warm\" function is one that is already loaded in a container. A \"cold start\" adds a delay (from milliseconds to seconds) to the first invocation, which can be a problem for latency-sensitive applications."
  },
  {
    "question": "Why do serverless platforms (like AWS Lambda) have a maximum execution timeout (e.g., 15 minutes)?",
    "options": [
      "To prevent bugs in the FaaS platform.",
      "To encourage developers to write short-running, focused functions rather than long-running, monolithic applications.",
      "To reduce network bandwidth.",
      "To comply with security regulations."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The FaaS model is not designed for long-running batch jobs. The timeout forces a design pattern where tasks are small, event-driven, and stateless, which fits the serverless paradigm."
  },
  {
    "question": "What is the primary motivation for creating a \"cloud federation\"?",
    "options": [
      "To increase vendor lock-in with a single provider.",
      "To allow multiple, independent cloud providers (public or private) to interoperate and share (broker) resources.",
      "To reduce the number of VMs a user can launch.",
      "To create a new type of hypervisor."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A federation allows clouds to work together, for example, to enable \"cloud bursting\" (a private cloud \"bursts\" extra load to a public cloud) or to improve service availability by routing to different providers."
  },
  {
    "question": "What is the primary role of a 'broker' in a federated cloud environment?",
    "options": [
      "To act as an intermediary that discovers, negotiates, and allocates resources from different cloud providers on behalf of a customer.",
      "To provide the physical network connection between clouds.",
      "To act as the hypervisor for all federated VMs.",
      "To provide a single SaaS application."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "The broker is a key component that masks the complexity of the federation. A user makes a request to the broker, which then finds the best provider(s) to fulfill it based on cost, SLA, or other policies."
  },
  {
    "question": "A company runs its sensitive, day-to-day workloads in its private cloud but uses a public cloud (like AWS) to handle unpredictable, seasonal traffic spikes. This is a classic example of:",
    "options": [
      "A Community Cloud",
      "A Hybrid Cloud (specifically, cloud bursting)",
      "A Type 1 Hypervisor",
      "A Multi-Cloud SaaS deployment"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A hybrid cloud combines a private cloud with one or more public clouds. \"Cloud bursting\" is the specific pattern of offloading excess load from the private cloud to the public cloud."
  },
  {
    "question": "What is a major technical challenge in implementing a cloud federation?",
    "options": [
      "The lack of available CPU power.",
      "Ensuring interoperability and uniform SLA monitoring across providers that use different technologies, APIs, and policies.",
      "The high cost of hard drives.",
      "The inability to use virtual machines."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Getting clouds from different vendors (e.g., Azure, GCP, OpenStack) to communicate, share resources, and guarantee a consistent level of service (SLA) is extremely complex due to their heterogeneous (different) nature."
  },
  {
    "question": "How does FaaS (e.g., AWS Lambda) fundamentally differ from a traditional PaaS (e.g., Heroku or Azure App Service)?",
    "options": [
      "PaaS is event-driven; FaaS is not.",
      "PaaS applications are long-running (they are \"always on\" servers), while FaaS applications are ephemeral and execute only in response to an event.",
      "PaaS does not manage the operating system.",
      "FaaS is more expensive for idle applications."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A PaaS app is typically a web server or worker that is continuously running and listening for requests. A FaaS function does not exist until an event triggers it; it runs, then it's gone. This also leads to the different billing models."
  },
  // Section 9: VM Migration and Docker Deep Dive
  {
    "question": "What is the main characteristic of \"cold migration\" of a VM?",
    "options": [
      "The VM is migrated while it is running.",
      "The VM must be shut down (powered off), moved, and then restarted on the destination host.",
      "Only the VM's storage is moved.",
      "The migration happens in multiple, iterative stages."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Cold migration is the simplest form. It requires downtime, as the VM is not running during the transfer of its disk and memory state."
  },
  {
    "question": "What is the primary disadvantage of \"pre-copy\" live migration?",
    "options": [
      "It has a very long downtime.",
      "It may take a long total migration time and consume significant network bandwidth, especially for write-intensive VMs (where memory pages \"get dirty\" repeatedly).",
      "It is less reliable than post-copy.",
      "It cannot migrate the VM's storage."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "In pre-copy, memory is copied in iterative rounds. If the VM is writing to memory quickly, the same pages may need to be re-copied many times, extending the migration process even though the final \"cut-over\" downtime is short."
  },
  {
    "question": "What is the primary advantage of \"post-copy\" live migration over \"pre-copy\"?",
    "options": [
      "It has a more predictable and shorter total migration time, as each memory page is only copied once.",
      "It has zero downtime.",
      "It does not require a network connection.",
      "It is more energy-efficient."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "In post-copy, the VM is started on the destination host first, and memory is \"pulled\" from the source on-demand. This avoids the iterative copying, making the total time predictable, though it is riskier if the network fails mid-migration."
  },
  {
    "question": "Live storage migration (e.g., moving a VM's virtual disk from one storage array to another) is required during a live migration when:",
    "options": [
      "The VM is running a Linux operating system.",
      "The source and destination hosts do not have access to the same shared storage.",
      "The source and destination hosts are in the same cluster.",
      "The VM has more than 8 GB of RAM."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "If both hosts can see the same disk (on a Storage Area Network or NAS), only the VM's memory and CPU state need to be moved. If they cannot see the same disk, the disk files themselves must also be copied."
  },
  {
    "question": "What is the 'Docker Engine'?",
    "options": [
      "The web-based dashboard for managing containers.",
      "The central public registry for storing Docker images.",
      "The underlying client-server application (the daemon and CLI) that builds and runs Docker containers.",
      "The orchestration service for Docker."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Docker Engine is the core software that enables containers to run. It consists of the Docker daemon (a persistent background process) and a REST API/CLI that users interact with."
  },
  {
    "question": "A developer runs the command docker pull nginx. Where does the Docker client get this 'nginx' image from, by default?",
    "options": [
      "From the local hard drive.",
      "From the public Docker Hub registry.",
      "From a private Google Container Registry (GCR).",
      "It builds the image from a local Dockerfile."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Docker Hub is the default, public registry that the Docker daemon is configured to search when no other registry URL is specified in the image name."
  },
  {
    "question": "What is the 'bridge' network mode in Docker?",
    "options": [
      "It shares the host machine's network interface directly (no isolation).",
      "It provides no network access to the container.",
      "It is the default mode, which creates a private, internal network for containers and uses NAT to let them access the outside world.",
      "It connects containers across multiple hosts."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "The bridge network is the most common setup. Containers on the same bridge can talk to each other, and they can reach the internet, but the outside world cannot directly reach them (unless ports are explicitly published)."
  },
  {
    "question": "What is 'hybrid migration' in the context of VM migration?",
    "options": [
      "A migration from a physical machine to a virtual machine.",
      "A migration that combines techniques from both pre-copy and post-copy to optimize performance and reduce downtime.",
      "A migration that only moves the VM's disk but not its memory.",
      "A migration from a public cloud to a private cloud."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Hybrid migration (as discussed in the source) often uses pre-copy for the bulk of the memory and then switches to a different technique to handle the remaining \"dirty\" pages, balancing the trade-offs of both methods."
  },
  {
    "question": "If a VM has 64 GB of memory and the migration network channel supports 8 MB/sec, what is the approximate migration time for a non-live (cold) migration?",
    "options": [
      "≈ 2.3 hours",
      "≈ 9.1 hours",
      "≈ 8 seconds",
      "≈ 15 minutes"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "64 GB * 1024 MB/GB = 65,536 MB. Time = 65,536 MB / 8 MB/sec = 8,192 sec. 8,192 sec / 3600 sec/hour ≈ 2.275 hours."
  },
  {
    "question": "How does Docker's layered file system for images (like AUFS or OverlayFS) save disk space?",
    "options": [
      "By compressing all image layers into a single file.",
      "By allowing multiple images and containers to share common layers (e.g., the base OS layer), storing each unique layer only once.",
      "By storing all image layers in memory (RAM).",
      "By deleting image layers after a container is created."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Each instruction in a Dockerfile creates a read-only layer. If you have 10 different images all based on ubuntu:22.04, the base Ubuntu layers are stored only once on the host, saving significant disk space."
  },
  // Section 10: Mixed Review
  {
    "question": "Several universities in the same country collaborate to build and fund a shared cloud infrastructure for academic research. This infrastructure is not open to the public. What is this model?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Hybrid Cloud",
      "Community Cloud"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "A community cloud is a model where infrastructure is shared by several organizations with a common concern (e.g., research, security, or regulatory compliance)."
  },
  {
    "question": "A \"Green Cloud\" architecture primarily aims to:",
    "options": [
      "Increase the physical size of a data center.",
      "Minimize energy consumption and the environmental impact of data centers.",
      "Use only open-source software.",
      "Maximize the number of physical servers used."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Green Cloud computing focuses on sustainability, using techniques like energy-aware scheduling and VM consolidation to reduce power usage and carbon footprint."
  },
  {
    "question": "What is the purpose of a \"penalty clause\" (or \"service credit\") in a Cloud SLA?",
    "options": [
      "To punish the customer for using too many resources.",
      "To define the compensation (e.g., a service credit or refund) the provider must give the customer if the SLA (e.g., 99.9% uptime) is not met.",
      "To define the cost of the cloud service.",
      "To prevent vendor lock-in."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The penalty clause is the \"teeth\" of the SLA. It contractually obligates the provider to compensate the customer for failing to deliver the promised level of service."
  },
  {
    "question": "How does the Hadoop MapReduce framework primarily achieve fault tolerance during a job?",
    "options": [
      "By running the job on a single, high-availability server.",
      "By replicating data across multiple DataNodes (via HDFS) and re-executing tasks from failed nodes on healthy nodes.",
      "By using energy-aware scheduling.",
      "By requiring all jobs to complete within 15 minutes."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Fault tolerance is built-in. HDFS replicates data blocks (usually 3x). If a node running a Map or Reduce task fails, the JobTracker (or YARN) will reschedule that task on another node that has a copy of the required data."
  },
  {
    "question": "A company is running 10 different microservices. Why might they choose Kubernetes over simply running 10 Docker containers manually?",
    "options": [
      "Kubernetes provides automated deployment, scaling, service discovery, and health management for the containers.",
      "Docker containers cannot communicate with each other without Kubernetes.",
      "Kubernetes is required to build Docker images.",
      "Docker containers are not secure; Kubernetes adds a security layer."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "This is the core purpose of orchestration. Kubernetes (or K8s) manages the lifecycle of the containers, ensuring the desired state (e.g., \"I want 5 copies of the 'web' container running\") is always maintained."
  },
  {
    "question": "A new VM provisioned in OpenStack fails to get an IP address. Which OpenStack service is most likely the source of the problem?",
    "options": [
      "Cinder (Block Storage)",
      "Swift (Object Storage)",
      "Neutron (Networking)",
      "Keystone (Identity)"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Neutron is responsible for all networking in OpenStack, including managing networks, subnets, ports, and providing DHCP services to grant IP addresses to VMs."
  },
  {
    "question": "Which of the following is a key advantage of Fog Computing over Sensor Cloud?",
    "options": [
      "Fog computing offers centralized, high-performance computing for global-scale analytics.",
      "Fog computing provides low-latency processing near the sensors, while Sensor Cloud focuses on virtualizing and sharing sensor data, often with higher latency.",
      "Sensor Cloud is a Type 1 hypervisor.",
      "Fog computing does not require an internet connection."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Sensor Cloud's innovation is virtualization and sharing of sensors. Fog computing's innovation is distributed, low-latency processing at the network edge, which is better for real-time IoT actions."
  },
  {
    "question": "A developer uses the 'gcloud app services set-traffic --splits v1=0.8,v2=0.2' command for their GCP App Engine service. What are they doing?",
    "options": [
      "Splitting the database storage, 80% to v1 and 20% to v2.",
      "Performing a \"canary deployment\" by sending 80% of user traffic to version v1 and 20% to the new version v2.",
      "Merging two different services into one.",
      "Configuring a firewall rule."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This command is used for traffic splitting. This is a common pattern (canary release or A/B testing) to gradually roll out a new version (v2) to a small subset of users (20%) to monitor for errors before sending all traffic to it."
  },
  {
    "question": "A cloud provider uses \"Energy-Aware VM Consolidation\" to reduce power. What is the main risk of this strategy?",
    "options": [
      "It increases the total number of physical servers needed.",
      "If too many VMs are \"packed\" onto one physical host, it can lead to resource contention (for CPU, I/O) and performance degradation, violating SLAs.",
      "It wastes energy because servers are idle.",
      "It prevents live migration."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Consolidation is a balancing act. The goal is to pack VMs densely to turn off other servers, but over-packing (over-committing) creates \"noisy neighbors\" and can cause poor performance for all VMs on that host."
  },
  {
    "question": "In an SLA agreement, a cloud provider guarantees 99.0% availability for a service. If an application ran for 24 hours a day for a 30-day month, how many hours of downtime would be permitted under this SLA?",
    "options": [
      "1.0 hour",
      "7.2 hours",
      "14.4 hours",
      "0.72 hours"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Total hours = 30*24 = 720. Allowed downtime = 1.0% * 720 hours = 7.2 hours."
  },
 
  // Section 1: Cloud Fundamentals (Models and Concepts)
  {
    "question": "Which essential characteristic of cloud computing allows a provider to serve multiple clients from the same physical hardware, dynamically assigning resources as needed?",
    "options": [
      "Rapid Elasticity",
      "Measured Service",
      "Resource Pooling",
      "On-demand self-service"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Resource pooling is the fundamental model that allows cloud providers to share computing resources (e.g., CPU, memory, storage) among multiple tenants, leading to economies of scale."
  },
  {
    "question": "A user accesses Salesforce (a CRM application) through their web browser, paying a per-user, per-month subscription. What type of cloud service model is this?",
    "options": [
      "IaaS (Infrastructure as a Service)",
      "PaaS (Platform as a Service)",
      "SaaS (Software as a Service)",
      "FaaS (Function as a Service)"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "SaaS provides complete applications over the web. The user manages nothing; the provider manages the application, platform, and infrastructure. Salesforce and Google Docs are classic examples."
  },
  {
    "question": "A developer wants to deploy a web application built in Python. They want to manage the application code and its dependencies but want to avoid managing the underlying operating system, patching, or web server. Which model is most suitable?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "On-premise"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "PaaS (Platform as a Service) provides a platform (like a runtime environment, e.g., Python, Java) and abstracts away the underlying OS, hardware, and networking."
  },
  {
    "question": "A financial institution builds a cloud environment in its own data center for its exclusive use to meet strict regulatory and security requirements. What is this deployment model?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Hybrid Cloud",
      "Community Cloud"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A private cloud is a cloud infrastructure operated solely for a single organization. It provides cloud benefits like self-service and scalability but with greater control and security."
  },
  {
    "question": "A user running a Windows 11 laptop installs VirtualBox to run an instance of Ubuntu Linux. In this scenario, what type of hypervisor is VirtualBox?",
    "options": [
      "Type 1 (Bare-metal)",
      "Type 2 (Hosted)",
      "Type 3 (Container)",
      "Type 0 (Hardware)"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Type 2 (Hosted) hypervisor runs as an application on top of a conventional host operating system (like Windows or macOS). VirtualBox and VMware Workstation are common examples."
  },
  {
    "question": "What is the primary security risk associated with \"multi-tenancy\" in a public cloud?",
    "options": [
      "Data deletion by the provider",
      "Risk of data leakage or interference between different tenants sharing the same physical hardware.",
      "High network latency",
      "Inability to scale resources"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Multi-tenancy means multiple customers share the same infrastructure. The primary risk is that a vulnerability or misconfiguration could allow one tenant to access or affect another tenant's data or performance."
  },
  {
    "question": "In a Service-Oriented Architecture (SOA), which component acts as a service directory or \"yellow pages\" where services are published and can be discovered?",
    "options": [
      "Service Provider",
      "Service Requestor",
      "UDDI (Universal Description, Discovery, and Integration)",
      "Hypervisor"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "UDDI is a key part of the SOA framework that provides a registry for businesses to list and discover web services."
  },
  {
    "question": "Which of the following is the BEST example of the \"Measured Service\" characteristic?",
    "options": [
      "A user can provision a new VM in minutes without human intervention.",
      "A provider services multiple customers from one server.",
      "A user pays for their cloud usage based on the exact amount of CPU time and storage consumed.",
      "A service is accessible from a laptop, a tablet, and a smartphone."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Measured Service (or metering) refers to the cloud system's ability to control and optimize resource use by metering capability, allowing for pay-per-use billing."
  },
  {
    "question": "What is the primary goal of \"horizontal scaling\" (scale-out)?",
    "options": [
      "To increase the CPU or RAM of a single server.",
      "To add more individual servers (nodes) to a system to act as a single unit.",
      "To reduce power consumption.",
      "To upgrade the network bandwidth."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Horizontal scaling (scale-out) involves adding more machines to the resource pool, whereas vertical scaling (scale-up) involves adding more power (CPU, RAM) to an existing machine."
  },
  {
    "question": "\"Google Cloud Interconnect\" provides a dedicated private connection to the Google Cloud. What is the primary benefit of this service over using the public internet?",
    "options": [
      "It is free.",
      "It provides higher bandwidth, lower latency, and more consistent performance.",
      "It allows access to SaaS applications only.",
      "It automatically encrypts all data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Dedicated interconnects bypass the public internet, offering a more reliable and high-performance network connection to the cloud, which is crucial for hybrid cloud and data-intensive workloads."
  },
  // Section 2: SLAs, MapReduce, and Databases
  {
    "question": "A cloud provider's SLA guarantees \"99.9% uptime.\" What does this metric typically promise?",
    "options": [
      "The application will be 99.9% free of software bugs.",
      "The service (e.g., a VM) will be available and reachable 99.9% of the time.",
      "Data will be replicated 99.9% of the time.",
      "Network latency will be below 99.9 milliseconds."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Uptime is a standard SLA metric for availability. A 99.9% uptime guarantee means the service is allowed to be unavailable for a maximum of 0.1% of the measurement period."
  },
  {
    "question": "If an SLA guarantees 99.9% uptime per month, what is the maximum permissible downtime in a 30-day (720-hour) month?",
    "options": [
      "43.2 minutes",
      "1.44 hours",
      "7.2 hours",
      "9.99 minutes"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Total hours = 30*24 = 720. Allowed downtime = 0.1% * 720 hours = 0.72 hours. 0.72 hours * 60 min/hour = 43.2 minutes."
  },
  {
    "question": "Which feature is most characteristic of a parallel database, distinguishing it from a traditional RDBMS?",
    "options": [
      "The ability to use SQL for queries.",
      "The use of B-tree indexes.",
      "The ability to execute a single query in parallel across multiple nodes (CPUs/disks).",
      "Support for ACID transactions."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "While both may support SQL and transactions, the key feature of a parallel database is its architecture (like shared-nothing or shared-disk) that allows it to break down a query and process it on multiple nodes simultaneously."
  },
  {
    "question": "Why is the standard Hadoop MapReduce framework considered inefficient for iterative algorithms (e.g., machine learning)?",
    "options": [
      "It cannot process large datasets.",
      "It requires all data to be written to and read from disk (HDFS) between each iteration.",
      "It does not support parallel processing.",
      "It only works with SQL-based data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "MapReduce is designed for batch processing. In an iterative algorithm, the output of one iteration is the input for the next. MapReduce must write this intermediate output to HDFS and then read it back in, creating significant I/O overhead."
  },
  {
    "question": "In the MapReduce programming model, what is the 'shuffle and sort' phase responsible for?",
    "options": [
      "Splitting the initial input data into blocks.",
      "Writing the final output to HDFS.",
      "Grouping and transferring intermediate (key, value) pairs from Mappers to the correct Reducers.",
      "Performing the local aggregation (mini-reduce) on the Mapper node."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "The shuffle and sort phase is the critical step between Map and Reduce. It collects the output from all Mappers, sorts it by key, and ensures all values for a given key are sent to the same Reducer."
  },
  {
    "question": "You have a 300 MB file to store in HDFS. If the default HDFS block size is 128 MB, how many logical blocks will this file be split into?",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Block 1: 128 MB, Block 2: 128 MB, Block 3: 44 MB (300 - 128 - 128). This results in 3 logical blocks."
  },
  {
    "question": "If a 300 MB file is split into 3 logical blocks (using a 128 MB block size) and the HDFS replication factor is 3, how many total physical blocks are created across the cluster?",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Total physical blocks = (Number of logical blocks) * (Replication factor) = 3 * 3 = 9."
  },
  {
    "question": "What is the primary benefit of using a 'Combiner' in a MapReduce job?",
    "options": [
      "To increase the HDFS block size.",
      "To reduce the amount of data transferred from Mappers to Reducers.",
      "To encrypt the data during the shuffle phase.",
      "To split the input data for the Mappers."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Combiner acts as a \"mini-Reducer\" that runs on the Mapper node itself. It performs local aggregation on the Mapper's output, reducing the network I/O required for the shuffle phase."
  },
  {
    "question": "How do \"economies of scale\" allow public cloud providers to offer lower prices than a typical on-premise data center?",
    "options": [
      "By using open-source software exclusively.",
      "By purchasing hardware, power, and bandwidth in massive quantities at a lower unit cost.",
      "By enforcing 5-year contracts for all customers.",
      "By only serving a single tenant (customer)."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Cloud providers operate at a massive scale, allowing them to negotiate much lower prices for servers, storage, and networking than any single company could, and they pass these savings on."
  },
  {
    "question": "Moving a company's IT infrastructure from an on-premise data center (which they own) to a public cloud (IaaS) primarily represents a shift in spending from:",
    "options": [
      "CapEx (Capital Expenditure) to OpEx (Operational Expenditure)",
      "OpEx to CapEx",
      "CapEx to R&D (Research & Development)",
      "OpEx to Marketing"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "CapEx is the upfront cost of buying physical assets (like servers). OpEx is the ongoing, pay-as-you-go cost of running a business (like a utility bill). Cloud computing turns IT infrastructure into an operational expense."
  },
  // Section 3: Cloud Platforms (OpenStack, Azure, GCP)
  {
    "question": "In an OpenStack environment, which component is responsible for compute services, including managing the lifecycle of virtual machines (e.g., starting, stopping, migrating)?",
    "options": [
      "Cinder",
      "Neutron",
      "Nova",
      "Swift"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Nova is the primary compute service in OpenStack. It manages pools of compute resources and handles the creation, scheduling, and termination of VMs."
  },
  {
    "question": "A developer is building an application on OpenStack that needs to store and retrieve large, unstructured objects like video files and backups. Which service is designed for this purpose?",
    "options": [
      "Cinder",
      "Swift",
      "Keystone",
      "Glance"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Swift is the object storage service in OpenStack, similar to Amazon S3 or Google Cloud Storage. Cinder provides block storage (virtual hard drives)."
  },
  {
    "question": "What is the function of 'Horizon' in an OpenStack deployment?",
    "options": [
      "It provides the command-line interface (CLI).",
      "It provides the block storage service.",
      "It provides the identity and authentication service.",
      "It provides the official web-based dashboard (GUI) for managing OpenStack services."
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Horizon is the canonical dashboard for OpenStack, allowing administrators and users to manage compute, storage, and networking resources through a graphical interface."
  },
  {
    "question": "In an OpenStack cloud, 'Glance' is the service responsible for:",
    "options": [
      "Managing networks and IP addresses.",
      "Storing and managing virtual machine images (e.g., Ubuntu, Windows Server).",
      "Orchestrating complex application deployments.",
      "Providing a monitoring and telemetry service."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Glance is the image service. It allows users to upload, discover, and retrieve VM images that are used to launch new instances with Nova."
  },
  {
    "question": "What level of failure does using multiple \"Availability Zones\" within a single Azure region protect against?",
    "options": [
      "The failure of a single VM.",
      "The failure of an entire data center (e.g., due to a fire or power outage).",
      "The failure of an entire geographic region (e.g., due to a natural disaster).",
      "The failure of a single hard drive."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Availability Zones are physically separate data centers within the same region. Deploying resources across multiple AZs ensures that if one data center fails, your application remains available from another."
  },
  {
    "question": "What is the primary benefit of using \"deployment slots\" in Azure App Service?",
    "options": [
      "To increase the storage capacity of the web app.",
      "To allow A/B testing and zero-downtime deployments by swapping \"staging\" and \"production\" environments.",
      "To provide block storage for VMs.",
      "To manage user authentication."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Deployment slots are live apps with their own hostnames. They allow you to deploy a new version of your app to a \"staging\" slot, test it, and then \"swap\" it with the \"production\" slot, resulting in zero downtime for the update."
  },
  {
    "question": "A company needs a globally distributed, strongly consistent, relational database that can scale horizontally. Which Google Cloud service is designed for this specific need?",
    "options": [
      "Cloud SQL",
      "BigQuery",
      "Cloud Spanner",
      "Firestore"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Cloud Spanner is unique in that it provides the horizontal scalability of a NoSQL database with the strong consistency and SQL support of a traditional relational database, all on a global scale."
  },
  {
    "question": "A data analyst needs to run complex, ad-hoc SQL queries on a petabyte-scale data warehouse. Which GCP service is the serverless, fully managed solution for this?",
    "options": [
      "BigQuery",
      "Cloud SQL",
      "Bigtable",
      "Dataproc"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "BigQuery is Google's serverless data warehouse solution, optimized for running extremely fast SQL queries against massive datasets."
  },
  {
    "question": "What is the key difference between Google App Engine (Standard) and App Engine (Flexible)?",
    "options": [
      "Standard is for Python only; Flexible is for Java only.",
      "Standard runs applications in a sandboxed, language-specific runtime; Flexible runs applications in Docker containers.",
      "Standard is more expensive than Flexible.",
      "Standard does not support traffic splitting."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The App Engine Standard environment is highly restrictive (sandboxed) but scales very quickly. The Flexible environment uses Docker containers, allowing more customization (any runtime, background processes) but with slower scaling."
  },
  {
    "question": "Which OpenStack component provides the identity service, handling user authentication and role-based access control (RBAC)?",
    "options": [
      "Neutron",
      "Nova",
      "Cinder",
      "Keystone"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Keystone is the authentication and authorization service for OpenStack. It manages users, tenants (projects), and roles, acting as the central gatekeeper for all other services."
  },
  // Section 4: Virtualization and Containers (Docker/Kubernetes)
  {
    "question": "Why do containers (like Docker) generally start up much faster than virtual machines (VMs)?",
    "options": [
      "Containers run their own full guest operating system.",
      "Containers share the host operating system's kernel, so they don't need to boot a full OS.",
      "Containers use Type 1 hypervisors.",
      "Containers have more CPU and RAM allocated by default."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A VM has to boot an entire guest OS, which can take minutes. A container only needs to start its specific application process, as it shares the kernel of the host OS, allowing it to start in seconds or less."
  },
  {
    "question": "In the Docker ecosystem, what is the purpose of a Dockerfile?",
    "options": [
      "It is a running instance of a Docker image.",
      "It is a text file containing instructions (commands) for building a Docker image.",
      "It is the storage driver used by Docker.",
      "It is the main configuration file for the Docker daemon."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A Dockerfile is a script that defines the steps to create a custom Docker image, such as specifying the base image, copying application code, installing dependencies, and setting the startup command."
  },
  {
    "question": "What is a Docker 'image'?",
    "options": [
      "A live, running application process.",
      "A persistent storage volume for database files.",
      "A read-only template or blueprint used to create Docker containers.",
      "A virtual network switch for containers."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "An image is a lightweight, standalone, executable package that includes everything needed to run a piece of software: the code, a runtime, libraries, and settings. A 'container' is a running instance of an 'image'."
  },
  {
    "question": "A Docker container is running a PostgreSQL database. How can you ensure the database's data persists even if the container is stopped, deleted, and restarted?",
    "options": [
      "Use the docker commit command.",
      "Increase the container's memory limit.",
      "Use a Docker 'volume' to store the data on the host filesystem.",
      "Run the container in 'host' network mode."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Docker volumes are the recommended mechanism for persisting data. They are managed by Docker but exist outside the container's writable layer, allowing them to survive container deletion."
  },
  {
    "question": "What is the smallest deployable unit of computing that can be created and managed in Kubernetes?",
    "options": [
      "A Node",
      "A Container",
      "A Pod",
      "A Service"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "A Pod is the basic building block in Kubernetes. It represents one or more co-located containers that share storage and network resources."
  },
  {
    "question": "In a Kubernetes cluster, which component runs on every node (worker machine) and is responsible for ensuring that containers described in Pod specs are running and healthy?",
    "options": [
      "kube-apiserver",
      "etcd",
      "kube-scheduler",
      "kubelet"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "The kubelet is the primary agent on each node. It communicates with the control plane's kube-apiserver and manages the lifecycle of Pods assigned to its node."
  },
  {
    "question": "In Kubernetes, what is the purpose of a 'Service'?",
    "options": [
      "To provide persistent storage for a Pod.",
      "To define a logical set of Pods and a stable network endpoint (like an IP address or DNS name) to access them.",
      "To build a container image.",
      "To schedule Pods onto Nodes."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Pods are ephemeral (they can be created and destroyed). A Service provides a stable abstraction, so other applications don't need to know the individual IP addresses of the Pods, which may change."
  },
  {
    "question": "Which OpenStack service is most analogous to Kubernetes?",
    "options": [
      "Heat (Orchestration)",
      "Magnum (Container Orchestration Engine)",
      "Cinder (Block Storage)",
      "Nova (Compute)"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "While 'Heat' is for general VM orchestration, 'Magnum' is the specific OpenStack service designed to make container orchestration engines (like Kubernetes, Docker Swarm) available as first-class resources in OpenStack."
  },
  {
    "question": "KVM (Kernel-based Virtual Machine) is a virtualization technology built into the Linux kernel. What type of hypervisor is KVM?",
    "options": [
      "Type 1 (Bare-metal)",
      "Type 2 (Hosted)",
      "Hybrid",
      "Container"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "KVM turns the Linux kernel itself into a Type 1 (bare-metal) hypervisor. Because it runs directly on the hardware (with the help of the host kernel), it is not a Type 2 hypervisor, which runs as a separate application on top of a host OS."
  },
  {
    "question": "What is the key functional difference between Docker Swarm and Kubernetes?",
    "options": [
      "Only Kubernetes can run Docker containers.",
      "Kubernetes is a more complex, feature-rich platform for large-scale, complex orchestration, while Swarm is simpler and integrated directly into Docker.",
      "Docker Swarm is for VMs, and Kubernetes is for containers.",
      "Only Docker Swarm supports automatic scaling."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Both are container orchestrators. Kubernetes is the de-facto industry standard, known for its robustness, extensive features (e.g., complex service discovery, rolling updates), and steep learning curve. Docker Swarm is much simpler to set up and use but is less flexible."
  },
  // Section 5: Cloud Security
  {
    "question": "An attacker uses a 'man-in-the-middle' (MITM) attack to intercept and alter a financial transaction message, changing the destination account number. This is a direct attack on:",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Authenticity"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Integrity ensures that data is accurate and has not been tampered with. By altering the data in transit, the attacker has violated its integrity."
  },
  {
    "question": "A Distributed Denial-of-Service (DDoS) attack floods a company's web servers with so much traffic that they become overwhelmed and crash, making the service inaccessible to legitimate users. This is an attack on:",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Availability ensures that systems and data are accessible to authorized users when needed. A DoS attack directly targets and prevents this accessibility."
  },
  {
    "question": "An attacker gains access to a password database where all the passwords are stored in plain text. This is a failure of:",
    "options": [
      "Confidentiality",
      "Availability",
      "Integrity",
      "Scalability"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Confidentiality is the principle of keeping sensitive information secret and accessible only to authorized parties. Storing passwords in plain text is a severe violation of confidentiality."
  },
  {
    "question": "An attacker uses nmap to scan a company's public IP address range to discover open ports and identify running services (e.g., SSH, HTTP). What phase of a security attack is this?",
    "options": [
      "Gaining Access",
      "Reconnaissance",
      "Covering Tracks",
      "Penetration Testing"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Reconnaissance is the initial information-gathering phase where an attacker passively or actively collects details about a target system to find potential vulnerabilities."
  },
  {
    "question": "Which of the following is a 'passive' attack?",
    "options": [
      "Masquerading (Spoofing)",
      "Denial of Service (DoS)",
      "Eavesdropping (Snooping)",
      "Data Modification"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "A passive attack (like eavesdropping or traffic analysis) involves observing communication without interfering with it. Active attacks (like DoS or modification) involve interacting with or changing the system."
  },
  {
    "question": "Which security concept provides proof of origin and delivery, ensuring that a user cannot later deny having sent a message or completed a transaction?",
    "options": [
      "Authentication",
      "Authorization",
      "Encryption",
      "Non-repudiation"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "Non-repudiation is a key security goal, often achieved with digital signatures, that prevents a sender from falsely denying they sent a message."
  },
  {
    "question": "In the IaaS (Infrastructure as a Service) shared responsibility model, who is responsible for patching the guest operating system (e.g., Windows Server) inside a VM?",
    "options": [
      "The Cloud Provider",
      "The Customer",
      "The Hypervisor",
      "The Hardware Vendor"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "In IaaS, the provider manages the physical infrastructure and the hypervisor. The customer is responsible for everything \"above\" that, including the guest OS, runtime, applications, and data."
  },
  {
    "question": "In the PaaS (Platform as a Service) shared responsibility model, who is responsible for managing and patching the runtime environment (e.g., the Java, Python, or .NET runtime)?",
    "options": [
      "The Cloud Provider",
      "The Customer",
      "The End User",
      "The Database"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "In PaaS, the provider manages the infrastructure and the platform (OS, runtime, middleware). The customer is only responsible for their application code and data."
  },
  {
    "question": "A company builds its entire data analytics pipeline using proprietary services like AWS Redshift, AWS Glue, and AWS Lambda. What is the primary business risk associated with this strategy?",
    "options": [
      "Vendor lock-in",
      "Poor security",
      "Low availability",
      "High latency"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Vendor lock-in is the risk that a customer becomes so dependent on a specific provider's proprietary services and APIs that it becomes extremely difficult and costly to migrate to another provider."
  },
  {
    "question": "What is a \"hyperjacking\" attack?",
    "options": [
      "An attack that steals a user's session cookie.",
      "An attack that floods a server with traffic.",
      "An attack where malware gains control of the hypervisor itself.",
      "An attack that guesses a user's password."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Hyperjacking is a severe attack where an attacker takes control of the hypervisor (VMM). This gives them control over all virtual machines running on that host, making the attack very difficult to detect from within a guest VM."
  },
  // Section 6: Mobile, Fog, Edge, and Dew Computing
  {
    "question": "What is the primary motivation for \"computation offloading\" in Mobile Cloud Computing (MCC)?",
    "options": [
      "To increase network latency.",
      "To store more data on the mobile device.",
      "To save battery life and overcome the limited processing power of the mobile device.",
      "To improve the mobile device's user interface."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Mobile devices are constrained by battery and CPU. Offloading computationally expensive tasks (like complex rendering or data analysis) to the cloud saves local resources."
  },
  {
    "question": "What is the main purpose of a 'cloudlet'?",
    "options": [
      "To act as a small-scale, localized data center (a \"data center in a box\") close to mobile users.",
      "To replace the need for 5G networks.",
      "To manage billing for mobile applications.",
      "To run a Type 2 hypervisor on a mobile phone."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "A cloudlet is a form of edge computing. It's a trusted, resource-rich computer located at the edge of the network (e.g., at a WiFi hotspot) that mobile devices can offload tasks to with low latency."
  },
  {
    "question": "Why is Fog computing generally better suited for real-time applications (like industrial robotics) than traditional Cloud computing?",
    "options": [
      "The cloud has less computational power.",
      "Fog computing processes data locally or nearby, significantly reducing the network latency of a round-trip to a distant cloud.",
      "Fog computing uses a different security model.",
      "The cloud cannot store large volumes of data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The key benefit of Fog computing is its low latency. By placing compute nodes (fog nodes) closer to the IoT devices, it avoids the long-distance network delay to a centralized cloud, which is critical for real-time control."
  },
  {
    "question": "What is the primary distinction between Fog computing and Edge computing?",
    "options": [
      "Fog computing is for storage; Edge computing is for compute.",
      "Fog computing refers to a distributed layer of nodes (like gateways, routers) between the edge and the cloud, while Edge computing happens at or in the end-device (e.g., the sensor/camera itself).",
      "Fog computing is centralized; Edge computing is distributed.",
      "There is no difference; the terms are identical."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Edge computing is the \"extreme\" edge, right where data is generated. Fog computing is a slightly more centralized layer that sits \"near\" the edge, often aggregating data from multiple edge devices."
  },
  {
    "question": "What is the defining characteristic of \"Dew computing\"?",
    "options": [
      "It requires a constant, high-speed connection to the cloud.",
      "It emphasizes \"offline-first\" functionality, where applications run locally on the end-user device and synchronize with the cloud when connectivity is available.",
      "It only uses satellite-based communication.",
      "It replaces Fog computing entirely."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Dew computing focuses on the \"ground\" level—the end-user device. Its goal is to provide a seamless experience that works offline and synchronizes online, merging the capabilities of local applications with cloud services."
  },
  {
    "question": "A journalist uses a collaborative word processor (like Google Docs with offline mode) on their laptop in a remote area with no internet. When they return to their hotel, the application syncs their changes to the cloud. This \"offline-first\" capability is a prime example of:",
    "options": [
      "Fog Computing",
      "Dew Computing",
      "High-Performance Computing",
      "Cloud-Only SaaS"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This scenario perfectly describes the Dew computing model: functionality is provided locally on the device (the \"dew layer\") with intermittent synchronization to the central cloud."
  },
  {
    "question": "In a 3-tier (Cloud-Fog-Edge) architecture, where should a component responsible for real-time motor control in a robot (requiring sub-millisecond response) be placed?",
    "options": [
      "In the Cloud",
      "In the Fog",
      "At the Edge (on the device)",
      "In a separate Community Cloud"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "This level of real-time control cannot tolerate any network latency, not even the low latency of a fog node. The logic must reside at the extreme edge, typically on a microcontroller or CPU on the robot itself."
  },
  {
    "question": "What is the primary goal of \"Mobile Edge Computing\" (MEC)?",
    "options": [
      "To move all mobile data to a central cloud.",
      "To bring cloud computing capabilities (compute and storage) to the edge of the mobile network (e.g., at the 5G base station).",
      "To increase the battery size of mobile phones.",
      "To eliminate the need for hypervisors."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "MEC (or Multi-access Edge Computing) is an implementation of edge computing by telecom providers. It places servers inside the mobile network's infrastructure to provide ultra-low latency services to mobile users."
  },
  {
    "question": "A dynamic computation offloading algorithm on a mobile device decides not to offload a task to the cloudlet. What is the most likely reason?",
    "options": [
      "The task is too computationally complex.",
      "The device's battery is fully charged.",
      "The current network connection is poor (high latency or low bandwidth), and the time to transfer the data would be longer than the time to compute it locally.",
      "The cloudlet is running a Type 1 hypervisor."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Offloading is a trade-off. It only makes sense if (Time_to_compute_locally) > (Time_to_send + Time_to_compute_on_cloud + Time_to_receive). If the network is bad, the transfer time makes offloading slower."
  },
  {
    "question": "In a smart city, data from traffic sensors is aggregated at a local gateway (at the intersection) to change traffic light patterns in real-time. This processing is happening in the:",
    "options": [
      "Cloud Layer",
      "Fog Layer",
      "Device Layer",
      "Dew Layer"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The local gateway is a \"fog node.\" It is more powerful than the edge devices (the sensors) and is close enough to the actuators (the traffic lights) to make real-time decisions, a classic Fog computing use case."
  },
  // Section 7: Specialized Clouds (IoT, Sensor, Spatial, 5G)
  {
    "question": "What is a major challenge specific to Geospatial Cloud Computing that is not as prevalent in general-purpose cloud computing?",
    "options": [
      "The need to handle and process massive, heterogeneous spatial datasets (e.g., raster, vector, LiDAR) with complex projections and standards.",
      "The inability to use virtual machines.",
      "The high cost of CPU.",
      "The lack of SQL support."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Geospatial data is not just \"big data\"; it's highly complex, with different formats (raster/vector), coordinate systems, and specialized processing requirements that standard cloud tools don't natively handle."
  },
  {
    "question": "What is the main benefit of \"sensor virtualization\" in a Sensor Cloud?",
    "options": [
      "It physically changes the sensor hardware.",
      "It allows multiple applications to share and access the same physical sensor infrastructure as if it were their own.",
      "It increases the battery life of the sensor.",
      "It encrypts the sensor data."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Virtualization abstracts the physical sensor. This allows a provider to offer \"Sensing-as-a-Service,\" where multiple tenants can subscribe to sensor data feeds (e.g., temperature, traffic) without needing to deploy their own hardware."
  },
  {
    "question": "How does 5G's \"network slicing\" feature benefit Mobile Cloud Computing?",
    "options": [
      "It allows a physical network to be partitioned into multiple virtual networks, each customized for a specific application (e.g., one for low-latency, one for high-bandwidth).",
      "It encrypts all mobile data by default.",
      "It increases the range of a mobile signal to 100 miles.",
      "It combines multiple 4G connections into one."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "Network slicing allows the network to provide a guaranteed Quality of Service (QoE) for different applications (e.g., a high-bandwidth slice for streaming, an ultra-low-latency slice for cloud gaming) running on the same 5G infrastructure."
  },
  {
    "question": "Which 5G feature is most relevant to providing high-definition video streaming and VR/AR applications to mobile users?",
    "options": [
      "eMBB (Enhanced Mobile Broadband)",
      "mMTC (Massive Machine-Type Communications)",
      "URLLC (Ultra-Reliable Low-Latency Communications)",
      "V2X (Vehicle-to-Everything)"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "eMBB is the 5G feature focused on providing extremely high bandwidth and data rates, which are necessary for data-heavy applications like 4K streaming and virtual reality."
  },
  {
    "question": "Which 5G feature is designed to support a massive deployment of low-power, low-data devices (like smart meters or environmental sensors) in an IoT network?",
    "options": [
      "eMBB (Enhanced Mobile Broadband)",
      "mMTC (Massive Machine-Type Communications)",
      "URLLC (Ultra-Reliable Low-Latency Communications)",
      "Cloudlets"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "mMTC is designed for high-density, low-power connections. It allows millions of simple IoT devices per square kilometer to connect to the network efficiently without overwhelming it."
  },
  {
    "question": "A car receives a signal from a traffic light indicating it is about to turn red, prompting the car's system to suggest slowing down. This is an example of:",
    "options": [
      "V2V (Vehicle-to-Vehicle) communication",
      "V2I (Vehicle-to-Infrastructure) communication",
      "V2P (Vehicle-to-Pedestrian) communication",
      "V2N (Vehicle-to-Network) communication"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "V2I is a key component of Intelligent Transportation Systems (ITS) where vehicles communicate directly with roadside infrastructure like traffic lights, toll booths, and road signs."
  },
  {
    "question": "What are the two key, tightly integrated components of a Cyber-Physical System (CPS)?",
    "options": [
      "A web browser and a database.",
      "Physical processes (e.g., sensors, actuators) and computational/networked components.",
      "A user and a GUI.",
      "A blockchain and a smart contract."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A CPS (like a smart grid or autonomous car) is defined by the deep integration and feedback loop between computational elements (the \"cyber\" part) and physical machinery (the \"physical\" part)."
  },
  {
    "question": "A city's planning department uses anonymized data from ride-sharing apps, public transit usage, and GPS-enabled sanitation trucks to optimize bus routes and garbage collection schedules. This is an example of:",
    "options": [
      "Geospatial Cloud",
      "Mobility Analytics",
      "Cloud Federation",
      "VM Migration"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Mobility Analytics is a key application in Smart Cities. It involves analyzing large-scale data (often in the cloud) generated by moving entities (people, vehicles) to improve transportation and urban services."
  },
  {
    "question": "What is the primary role of the cloud layer in a large-scale Cyber-Physical System (CPS)?",
    "options": [
      "To directly control the physical actuators in real-time.",
      "To provide large-scale data storage, advanced analytics, and global decision-making based on data from many sensors.",
      "To provide a user interface only.",
      "To replace all local controllers."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "While local controllers handle real-time operations, the cloud layer in a CPS is used for the \"heavy lifting\": long-term storage, processing massive sensor data, and running complex models to optimize the entire system."
  },
  {
    "question": "What is the most significant challenge when storing and processing raw sensor data from a large-scale IoT deployment in the cloud?",
    "options": [
      "The high volume, high velocity, and high heterogeneity (variety) of the data.",
      "The inability of cloud platforms to support virtualization.",
      "The lack of security in the cloud.",
      "The high cost of RAM."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "IoT systems generate a massive (volume) and continuous (velocity) stream of data in many different formats (heterogeneity), which creates a significant \"big data\" challenge for ingestion, storage, and processing."
  },
  // Section 8: Serverless and Cloud Federation
  {
    "question": "What is the main advantage of the serverless (FaaS) billing model over a traditional VM-based (IaaS) model?",
    "options": [
      "Users are billed a flat, monthly fee regardless of usage.",
      "Users are billed only for the exact execution time (e.g., in milliseconds) and resources their code consumes, and not for idle time.",
      "Users are billed per GB of network data transferred only.",
      "Users are billed for the number of servers reserved per hour."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The key economic benefit of FaaS (Function-as-a-Service) is that you pay for nothing when your code isn't running. This is extremely cost-effective for event-driven or sporadic workloads."
  },
  {
    "question": "How does a serverless application (e.g., on AWS Lambda) typically handle a sudden spike of 10,000 concurrent requests?",
    "options": [
      "It places the requests in a queue to be processed sequentially by one function.",
      "It automatically and in parallel spawns thousands of instances of the function to handle each request.",
      "It crashes, as it cannot scale.",
      "It vertically scales the underlying VM with more CPU."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This is the power of FaaS scalability. The platform automatically scales out (horizontally) by launching as many function instances as needed to meet the demand, without any user intervention."
  },
  {
    "question": "Why are FaaS (Function-as-a-Service) functions typically described as \"stateless\"?",
    "options": [
      "Because they can only be written in stateless programming languages.",
      "Because any local state (e.g., data in memory or on the local disk) is ephemeral and is lost after the function finishes execution.",
      "Because they run for a maximum of 15 minutes.",
      "Because they must connect to a stateful database."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A FaaS instance may be shut down at any time. To maintain state (e.g., user session, data), the function must rely on an external service like a database (e.g., DynamoDB, Firestore) or object store (e.g., S3)."
  },
  {
    "question": "What is a \"cold start\" in the context of serverless (FaaS) computing?",
    "options": [
      "The latency incurred when a function is invoked for the first time (or after a long time), as the platform needs to provision a container and load the code.",
      "The process of rebooting the physical server.",
      "A security vulnerability in the FaaS runtime.",
      "When a function executes for longer than its timeout."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "A \"warm\" function is one that is already loaded in a container. A \"cold start\" adds a delay (from milliseconds to seconds) to the first invocation, which can be a problem for latency-sensitive applications."
  },
  {
    "question": "Why do serverless platforms (like AWS Lambda) have a maximum execution timeout (e.g., 15 minutes)?",
    "options": [
      "To prevent bugs in the FaaS platform.",
      "To encourage developers to write short-running, focused functions rather than long-running, monolithic applications.",
      "To reduce network bandwidth.",
      "To comply with security regulations."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The FaaS model is not designed for long-running batch jobs. The timeout forces a design pattern where tasks are small, event-driven, and stateless, which fits the serverless paradigm."
  },
  {
    "question": "What is the primary motivation for creating a \"cloud federation\"?",
    "options": [
      "To increase vendor lock-in with a single provider.",
      "To allow multiple, independent cloud providers (public or private) to interoperate and share (broker) resources.",
      "To reduce the number of VMs a user can launch.",
      "To create a new type of hypervisor."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A federation allows clouds to work together, for example, to enable \"cloud bursting\" (a private cloud \"bursts\" extra load to a public cloud) or to improve service availability by routing to different providers."
  },
  {
    "question": "What is the primary role of a 'broker' in a federated cloud environment?",
    "options": [
      "To act as an intermediary that discovers, negotiates, and allocates resources from different cloud providers on behalf of a customer.",
      "To provide the physical network connection between clouds.",
      "To act as the hypervisor for all federated VMs.",
      "To provide a single SaaS application."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "The broker is a key component that masks the complexity of the federation. A user makes a request to the broker, which then finds the best provider(s) to fulfill it based on cost, SLA, or other policies."
  },
  {
    "question": "A company runs its sensitive, day-to-day workloads in its private cloud but uses a public cloud (like AWS) to handle unpredictable, seasonal traffic spikes. This is a classic example of:",
    "options": [
      "A Community Cloud",
      "A Hybrid Cloud (specifically, cloud bursting)",
      "A Type 1 Hypervisor",
      "A Multi-Cloud SaaS deployment"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A hybrid cloud combines a private cloud with one or more public clouds. \"Cloud bursting\" is the specific pattern of offloading excess load from the private cloud to the public cloud."
  },
  {
    "question": "What is a major technical challenge in implementing a cloud federation?",
    "options": [
      "The lack of available CPU power.",
      "Ensuring interoperability and uniform SLA monitoring across providers that use different technologies, APIs, and policies.",
      "The high cost of hard drives.",
      "The inability to use virtual machines."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Getting clouds from different vendors (e.g., Azure, GCP, OpenStack) to communicate, share resources, and guarantee a consistent level of service (SLA) is extremely complex due to their heterogeneous (different) nature."
  },
  {
    "question": "How does FaaS (e.g., AWS Lambda) fundamentally differ from a traditional PaaS (e.g., Heroku or Azure App Service)?",
    "options": [
      "PaaS is event-driven; FaaS is not.",
      "PaaS applications are long-running (they are \"always on\" servers), while FaaS applications are ephemeral and execute only in response to an event.",
      "PaaS does not manage the operating system.",
      "FaaS is more expensive for idle applications."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "A PaaS app is typically a web server or worker that is continuously running and listening for requests. A FaaS function does not exist until an event triggers it; it runs, then it's gone. This also leads to the different billing models."
  },
  // Section 9: VM Migration and Docker Deep Dive
  {
    "question": "What is the main characteristic of \"cold migration\" of a VM?",
    "options": [
      "The VM is migrated while it is running.",
      "The VM must be shut down (powered off), moved, and then restarted on the destination host.",
      "Only the VM's storage is moved.",
      "The migration happens in multiple, iterative stages."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Cold migration is the simplest form. It requires downtime, as the VM is not running during the transfer of its disk and memory state."
  },
  {
    "question": "What is the primary disadvantage of \"pre-copy\" live migration?",
    "options": [
      "It has a very long downtime.",
      "It may take a long total migration time and consume significant network bandwidth, especially for write-intensive VMs (where memory pages \"get dirty\" repeatedly).",
      "It is less reliable than post-copy.",
      "It cannot migrate the VM's storage."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "In pre-copy, memory is copied in iterative rounds. If the VM is writing to memory quickly, the same pages may need to be re-copied many times, extending the migration process even though the final \"cut-over\" downtime is short."
  },
  {
    "question": "What is the primary advantage of \"post-copy\" live migration over \"pre-copy\"?",
    "options": [
      "It has a more predictable and shorter total migration time, as each memory page is only copied once.",
      "It has zero downtime.",
      "It does not require a network connection.",
      "It is more energy-efficient."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "In post-copy, the VM is started on the destination host first, and memory is \"pulled\" from the source on-demand. This avoids the iterative copying, making the total time predictable, though it is riskier if the network fails mid-migration."
  },
  {
    "question": "Live storage migration (e.g., moving a VM's virtual disk from one storage array to another) is required during a live migration when:",
    "options": [
      "The VM is running a Linux operating system.",
      "The source and destination hosts do not have access to the same shared storage.",
      "The source and destination hosts are in the same cluster.",
      "The VM has more than 8 GB of RAM."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "If both hosts can see the same disk (on a Storage Area Network or NAS), only the VM's memory and CPU state need to be moved. If they cannot see the same disk, the disk files themselves must also be copied."
  },
  {
    "question": "What is the 'Docker Engine'?",
    "options": [
      "The web-based dashboard for managing containers.",
      "The central public registry for storing Docker images.",
      "The underlying client-server application (the daemon and CLI) that builds and runs Docker containers.",
      "The orchestration service for Docker."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Docker Engine is the core software that enables containers to run. It consists of the Docker daemon (a persistent background process) and a REST API/CLI that users interact with."
  },
  {
    "question": "A developer runs the command docker pull nginx. Where does the Docker client get this 'nginx' image from, by default?",
    "options": [
      "From the local hard drive.",
      "From the public Docker Hub registry.",
      "From a private Google Container Registry (GCR).",
      "It builds the image from a local Dockerfile."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Docker Hub is the default, public registry that the Docker daemon is configured to search when no other registry URL is specified in the image name."
  },
  {
    "question": "What is the 'bridge' network mode in Docker?",
    "options": [
      "It shares the host machine's network interface directly (no isolation).",
      "It provides no network access to the container.",
      "It is the default mode, which creates a private, internal network for containers and uses NAT to let them access the outside world.",
      "It connects containers across multiple hosts."
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "The bridge network is the most common setup. Containers on the same bridge can talk to each other, and they can reach the internet, but the outside world cannot directly reach them (unless ports are explicitly published)."
  },
  {
    "question": "What is 'hybrid migration' in the context of VM migration?",
    "options": [
      "A migration from a physical machine to a virtual machine.",
      "A migration that combines techniques from both pre-copy and post-copy to optimize performance and reduce downtime.",
      "A migration that only moves the VM's disk but not its memory.",
      "A migration from a public cloud to a private cloud."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Hybrid migration (as discussed in the source) often uses pre-copy for the bulk of the memory and then switches to a different technique to handle the remaining \"dirty\" pages, balancing the trade-offs of both methods."
  },
  {
    "question": "If a VM has 64 GB of memory and the migration network channel supports 8 MB/sec, what is the approximate migration time for a non-live (cold) migration?",
    "options": [
      "≈ 2.3 hours",
      "≈ 9.1 hours",
      "≈ 8 seconds",
      "≈ 15 minutes"
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "64 GB * 1024 MB/GB = 65,536 MB. Time = 65,536 MB / 8 MB/sec = 8,192 sec. 8,192 sec / 3600 sec/hour ≈ 2.275 hours."
  },
  {
    "question": "How does Docker's layered file system for images (like AUFS or OverlayFS) save disk space?",
    "options": [
      "By compressing all image layers into a single file.",
      "By allowing multiple images and containers to share common layers (e.g., the base OS layer), storing each unique layer only once.",
      "By storing all image layers in memory (RAM).",
      "By deleting image layers after a container is created."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Each instruction in a Dockerfile creates a read-only layer. If you have 10 different images all based on ubuntu:22.04, the base Ubuntu layers are stored only once on the host, saving significant disk space."
  },
  // Section 10: Mixed Review
  {
    "question": "Several universities in the same country collaborate to build and fund a shared cloud infrastructure for academic research. This infrastructure is not open to the public. What is this model?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Hybrid Cloud",
      "Community Cloud"
    ],
    "correctAnswerIndex": 3,
    "week": "assignment",
    "explanation": "A community cloud is a model where infrastructure is shared by several organizations with a common concern (e.g., research, security, or regulatory compliance)."
  },
  {
    "question": "A \"Green Cloud\" architecture primarily aims to:",
    "options": [
      "Increase the physical size of a data center.",
      "Minimize energy consumption and the environmental impact of data centers.",
      "Use only open-source software.",
      "Maximize the number of physical servers used."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Green Cloud computing focuses on sustainability, using techniques like energy-aware scheduling and VM consolidation to reduce power usage and carbon footprint."
  },
  {
    "question": "What is the purpose of a \"penalty clause\" (or \"service credit\") in a Cloud SLA?",
    "options": [
      "To punish the customer for using too many resources.",
      "To define the compensation (e.g., a service credit or refund) the provider must give the customer if the SLA (e.g., 99.9% uptime) is not met.",
      "To define the cost of the cloud service.",
      "To prevent vendor lock-in."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "The penalty clause is the \"teeth\" of the SLA. It contractually obligates the provider to compensate the customer for failing to deliver the promised level of service."
  },
  {
    "question": "How does the Hadoop MapReduce framework primarily achieve fault tolerance during a job?",
    "options": [
      "By running the job on a single, high-availability server.",
      "By replicating data across multiple DataNodes (via HDFS) and re-executing tasks from failed nodes on healthy nodes.",
      "By using energy-aware scheduling.",
      "By requiring all jobs to complete within 15 minutes."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Fault tolerance is built-in. HDFS replicates data blocks (usually 3x). If a node running a Map or Reduce task fails, the JobTracker (or YARN) will reschedule that task on another node that has a copy of the required data."
  },
  {
    "question": "A company is running 10 different microservices. Why might they choose Kubernetes over simply running 10 Docker containers manually?",
    "options": [
      "Kubernetes provides automated deployment, scaling, service discovery, and health management for the containers.",
      "Docker containers cannot communicate with each other without Kubernetes.",
      "Kubernetes is required to build Docker images.",
      "Docker containers are not secure; Kubernetes adds a security layer."
    ],
    "correctAnswerIndex": 0,
    "week": "assignment",
    "explanation": "This is the core purpose of orchestration. Kubernetes (or K8s) manages the lifecycle of the containers, ensuring the desired state (e.g., \"I want 5 copies of the 'web' container running\") is always maintained."
  },
  {
    "question": "A new VM provisioned in OpenStack fails to get an IP address. Which OpenStack service is most likely the source of the problem?",
    "options": [
      "Cinder (Block Storage)",
      "Swift (Object Storage)",
      "Neutron (Networking)",
      "Keystone (Identity)"
    ],
    "correctAnswerIndex": 2,
    "week": "assignment",
    "explanation": "Neutron is responsible for all networking in OpenStack, including managing networks, subnets, ports, and providing DHCP services to grant IP addresses to VMs."
  },
  {
    "question": "Which of the following is a key advantage of Fog Computing over Sensor Cloud?",
    "options": [
      "Fog computing offers centralized, high-performance computing for global-scale analytics.",
      "Fog computing provides low-latency processing near the sensors, while Sensor Cloud focuses on virtualizing and sharing sensor data, often with higher latency.",
      "Sensor Cloud is a Type 1 hypervisor.",
      "Fog computing does not require an internet connection."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Sensor Cloud's innovation is virtualization and sharing of sensors. Fog computing's innovation is distributed, low-latency processing at the network edge, which is better for real-time IoT actions."
  },
  {
    "question": "A developer uses the 'gcloud app services set-traffic --splits v1=0.8,v2=0.2' command for their GCP App Engine service. What are they doing?",
    "options": [
      "Splitting the database storage, 80% to v1 and 20% to v2.",
      "Performing a \"canary deployment\" by sending 80% of user traffic to version v1 and 20% to the new version v2.",
      "Merging two different services into one.",
      "Configuring a firewall rule."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "This command is used for traffic splitting. This is a common pattern (canary release or A/B testing) to gradually roll out a new version (v2) to a small subset of users (20%) to monitor for errors before sending all traffic to it."
  },
  {
    "question": "A cloud provider uses \"Energy-Aware VM Consolidation\" to reduce power. What is the main risk of this strategy?",
    "options": [
      "It increases the total number of physical servers needed.",
      "If too many VMs are \"packed\" onto one physical host, it can lead to resource contention (for CPU, I/O) and performance degradation, violating SLAs.",
      "It wastes energy because servers are idle.",
      "It prevents live migration."
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Consolidation is a balancing act. The goal is to pack VMs densely to turn off other servers, but over-packing (over-committing) creates \"noisy neighbors\" and can cause poor performance for all VMs on that host."
  },
  {
    "question": "In an SLA agreement, a cloud provider guarantees 99.0% availability for a service. If an application ran for 24 hours a day for a 30-day month, how many hours of downtime would be permitted under this SLA?",
    "options": [
      "1.0 hour",
      "7.2 hours",
      "14.4 hours",
      "0.72 hours"
    ],
    "correctAnswerIndex": 1,
    "week": "assignment",
    "explanation": "Total hours = 30*24 = 720. Allowed downtime = 1.0% * 720 hours = 7.2 hours."
  }

];
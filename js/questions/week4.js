const week4Questions = [
  // OpenStack Implementation (Meghamala Example)
  {
    "question": "What is Meghamala described as in the IIT Kharagpur context?",
    "options": [
      "A high-performance computing cluster only.",
      "A data analytics platform.",
      "An initiative to provide on-demand computational and storage resources using OpenStack.",
      "A network monitoring tool."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The Meghamala homepage explicitly states it's an IIT Kharagpur initiative built using OpenStack to provide compute and storage resources."
  },
  {
    "question": "Which OpenStack component provides the web-based dashboard shown in the Meghamala login and overview screenshots?",
    "options": [
      "Nova",
      "Neutron",
      "Horizon",
      "Cinder"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The login page screenshot is labeled \"Horizon Login Page\" , and Horizon is the project name for the OpenStack Dashboard service."
  },
  {
    "question": "According to the Meghamala services page, what does the \"VMs4U-Compute Nodes\" service offer?",
    "options": [
      "Only persistent storage.",
      "Provisioning a virtual machine on demand.",
      "Access to a Hadoop cluster.",
      "Network configuration tools."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The description clearly states that VMs4U allows users to provision a VM on demand."
  },
  {
    "question": "What are the VCPU, RAM, and ephemeral storage specifications for the \"IITKGP_regular\" flavor in Meghamala?",
    "options": [
      "4 VCPUs, 8 GB RAM, 45 GB storage",
      "2 VCPUs, 4 GB RAM, 45 GB ephemeral storage",
      "8 VCPUs, 16 GB RAM, 60 GB storage",
      "1 VCPU, 2 GB RAM, 20 GB storage"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The services page lists these exact specifications for the IITKGP_regular flavor."
  },
  {
    "question": "What is the purpose of the \"Flavors\" section in the OpenStack Admin dashboard (shown in Meghamala)?",
    "options": [
      "To list available operating system images.",
      "To define templates for VM resource allocation (VCPUs, RAM, Disk).",
      "To manage network routers.",
      "To show hypervisor statistics."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The screenshot clearly shows different \"Flavor Names\" with corresponding VCPU, RAM, and Disk sizes, defining VM templates."
  },
  {
    "question": "Which OpenStack service is responsible for managing VM images like Ubuntu, Centos, and Fedora listed in Meghamala?",
    "options": [
      "Cinder",
      "Nova",
      "Neutron",
      "Glance"
    ],
    "correctAnswerIndex": 3,
    "week": 4,
    "explanation": "Glance is the OpenStack Image service, responsible for storing and retrieving virtual machine disk images. The screenshot shows various OS images listed under the Images section."
  },
  {
    "question": "In the OpenStack dashboard screenshot showing \"Security Group Rules\", what does an \"Ingress\" rule control?",
    "options": [
      "Outgoing traffic from the VM.",
      "Incoming traffic to the VM.",
      "Traffic between VMs on the same host.",
      "API access to OpenStack services."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "\"Ingress\" refers to incoming network traffic. The rules shown define which incoming protocols/ports (like TCP, ICMP) are allowed."
  },
  {
    "question": "What information is displayed under the \"Hypervisors\" tab in the Admin panel of Meghamala's OpenStack dashboard?",
    "options": [
      "List of user accounts.",
      "Summary of physical hosts running VMs, including VCPU, Memory, and Storage usage.",
      "Network topology diagrams.",
      "Available software licenses."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The screenshot shows a summary and list of hypervisor nodes (physical servers) with details on their resource usage (VCPUs, RAM, Storage) and the number of instances running on them."
  },
  {
    "question": "Which OpenStack service provides persistent block storage, shown under the \"Volumes\" tab in Meghamala?",
    "options": [
      "Swift",
      "Glance",
      "Cinder",
      "Nova"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "Cinder is the OpenStack Block Storage service. The dashboard screenshot clearly shows the \"Volumes\" section where persistent disks are managed."
  },
  {
    "question": "When launching an instance (VM) in OpenStack/Meghamala, what does the user typically select?",
    "options": [
      "Only the instance name.",
      "Instance Name, Flavor, Boot Source (Image), and Network",
      "Only the IP address.",
      "Only the physical host to run on."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The VM creation screenshots show fields for selecting Instance Name, Flavor (size), Image Name (OS), and attaching Networks."
  },
  {
    "question": "How is the newly created VM accessed in the Meghamala demonstration?",
    "options": [
      "Through the OpenStack dashboard console only.",
      "Using the X2Go Client with the VM's IP address and login credentials.",
      "By physically connecting a monitor to the server.",
      "Via a web browser pointing to a public URL."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The notes explicitly show configuring and using the X2Go client to connect to the VM's IP address (10.4.2.38) with the 'centos' login."
  },
  {
    "question": "What action is performed to remove a VM instance from the OpenStack cloud in the demonstration?",
    "options": [
      "Shutting down the OS inside the VM.",
      "Deleting the associated image from Glance.",
      "Selecting the instance and choosing the \"Terminate Instance\" action.",
      "Disconnecting the network interface."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The screenshots demonstrate selecting the instance \"Cloud_nptel_1\" and confirming the \"Terminate Instances\" action to delete it."
  },
  {
    "question": "According to the assignment, the OpenStack service responsible for block storage is called?",
    "options": [
      "Horizon",
      "Cinder",
      "Neutron",
      "Swift"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Question 6 in the assignment confirms that Cinder provides block storage."
  },
  {
    "question": "Based on the assignment, if a tenant's VMs in OpenStack cannot reach the internet, what is the MOST LIKELY cause related to networking?",
    "options": [
      "Glance image is corrupted",
      "Neutron router not configured",
      "Nova scheduler is down",
      "Heat orchestration failed"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Question 10 in the assignment points to a missing or misconfigured Neutron router as the most probable reason for lack of external network access."
  },
  {
    "question": "What does the overcommit ratio (e.g., 1.5:1 for CPU) allow in OpenStack, according to the assignment question?",
    "options": [
      "Allocate more virtual resources (vCPUs) than physically available.",
      "Guarantee dedicated physical CPUs to VMs.",
      "Limit the number of VMs per host.",
      "Increase the physical RAM in servers."
    ],
    "correctAnswerIndex": 0,
    "week": 4,
    "explanation": "Question 10 in the assignment demonstrates calculating allocatable vCPUs based on physical vCPUs and the overcommit ratio, showing that more virtual resources can be assigned than physically exist."
  },
  // Azure Python Web App
  {
    "question": "What is Microsoft Azure described as in the notes?",
    "options": [
      "A desktop operating system.",
      "A collection of integrated cloud services for building, deploying, and managing applications.",
      "A specific type of virtual machine.",
      "A database management tool."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The overview slide defines Azure as a collection of integrated cloud services for the application lifecycle."
  },
  {
    "question": "What feature allows developers to use their preferred tools, applications, and frameworks on Azure?",
    "options": [
      "Limited tool selection.",
      "Freedom to build and deploy using chosen tools and frameworks.",
      "Mandatory use of Microsoft tools only.",
      "Requirement to rewrite apps in .NET."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Azure emphasizes flexibility, allowing developers to use open-source technologies and various tools."
  },
  {
    "question": "What is the purpose of the Azure Cloud Shell mentioned in the demo?",
    "options": [
      "A downloadable IDE for local development.",
      "A physical server shipped to the user.",
      "A free bash shell accessible directly within the Azure portal.",
      "A billing and cost management dashboard."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The notes state that the Cloud Shell is a free bash shell used directly in the portal."
  },
  {
    "question": "Which version control system is used in the demo to clone the sample Python application?",
    "options": [
      "SVN",
      "Mercurial",
      "Git",
      "CVS"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The prerequisites list Git , and the command shown uses git clone."
  },
  {
    "question": "What Python web framework is installed using pip in the Azure demo?",
    "options": [
      "Django",
      "Pyramid",
      "Flask",
      "Bottle"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The command pip install flask is executed, and Flask is listed in the successfully installed packages."
  },
  {
    "question": "How is the sample Python Flask app run locally before deploying to Azure?",
    "options": [
      "By running az webapp up.",
      "By running python main.py.",
      "By deploying it to a local IIS server.",
      "By using the Azure portal's run command."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The command python main.py is used to start the Flask development server locally."
  },
  {
    "question": "What is an Azure Resource Group used for?",
    "options": [
      "Grouping users based on department.",
      "A physical rack in the data center.",
      "A logical container for deploying and managing related Azure resources.",
      "A network subnet."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The definition provided states it's a logical container for related resources like web apps and databases."
  },
  {
    "question": "What does an Azure App Service plan define?",
    "options": [
      "The source code of the web application.",
      "The location, size, and features of the web server farm hosting the app.",
      "The database connection strings.",
      "The user authentication settings."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The notes explicitly state that the App Service plan defines the underlying compute resources (region, size, scale, SKU) for the web app."
  },
  {
    "question": "Which SKU (pricing tier) is used when creating the App Service plan in the demo command az appservice plan create ... --sku FREE?",
    "options": [
      "Basic",
      "Standard",
      "Premium",
      "Free"
    ],
    "correctAnswerIndex": 3,
    "week": 4,
    "explanation": "The command explicitly specifies --sku FREE."
  },
  {
    "question": "What Azure CLI command is used to create the web app itself?",
    "options": [
      "az group create",
      "az appservice plan create",
      "az webapp create",
      "az webapp config set"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The command shown to create the web app hosting space is az webapp create."
  },
  {
    "question": "After creating the web app, what is the initial content seen when browsing to its .azurewebsites.net URL?",
    "options": [
      "The \"Hello, World!\" Python app.",
      "A default Azure placeholder page indicating the app service was created.",
      "An error page.",
      "A directory listing."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The screenshot shows a default Azure page stating \"Your App Service app has been created\" before any code is deployed."
  },
  {
    "question": "What Azure CLI command is used to specify the Python version for the web app?",
    "options": [
      "az webapp create --runtime python|3.4",
      "az webapp config set --python-version 3.4",
      "az appservice plan update --sku PYTHON34",
      "az webapp deploy --language python"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The command shown to configure the Python version is az webapp config set --python-version 3.4."
  },
  {
    "question": "Which deployment method is configured and used in the Azure demo?",
    "options": [
      "FTP",
      "GitHub Actions",
      "Local Git deployment",
      "Docker Hub"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The notes explicitly state configuring and using \"local Git deployment\" and use commands like git remote add azure and git push azure master."
  },
  {
    "question": "What command is used to add the Azure deployment endpoint as a remote for the local Git repository?",
    "options": [
      "git push azure master",
      "git commit -am \"initial setup\"",
      "git remote add azure <deployment_url>",
      "git clone <repository_url>"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The step involves adding a remote named 'azure' pointing to the Git URL provided by Azure."
  },
  {
    "question": "After modifying the main.py file locally, which Git commands are used to deploy the update to Azure?",
    "options": [
      "git pull azure master then git push origin master",
      "git commit -am \"updated output\" followed by git push azure master",
      "git checkout -b update then git merge master",
      "git stash then git stash pop"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The demo shows committing the changes locally (git commit) and then pushing the 'master' branch to the 'azure' remote (git push azure master) to trigger deployment."
  },
  {
    "question": "According to the assignment, which Azure App Service plan supports up to 20 deployment slots?",
    "options": [
      "Free Tier",
      "Shared Tier",
      "Basic Tier",
      "Premium plan (P1v3 and higher)"
    ],
    "correctAnswerIndex": 3,
    "week": 4,
    "explanation": "Question 3 in the assignment states that Premium plans (P1v3+) support 20 slots."
  },
  {
    "question": "Based on the assignment, what Azure App Service setting automatically redirects HTTP requests to HTTPS?",
    "options": [
      "Azure Firewall rule",
      "Application Gateway listener",
      "HTTPS Only setting",
      "Custom domain binding"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "Question 4 in the assignment identifies the \"HTTPS Only\" setting within App Service as the feature for enforcing HTTPS."
  },
  // Google Cloud Platform (GCP)
  {
    "question": "What is Google Cloud Platform (GCP) described as?",
    "options": [
      "A search engine.",
      "A set of modular cloud-based services for creating websites and applications.",
      "An Android development kit.",
      "A hardware manufacturer."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The notes define GCP as modular cloud services for building anything from simple websites to complex applications."
  },
  {
    "question": "Which GCP service is presented as a Platform-as-a-Service (PaaS)?",
    "options": [
      "Compute Engine",
      "Cloud Storage",
      "App Engine",
      "BigQuery"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The service diagram explicitly labels App Engine as PaaS , and the text describes it as such."
  },
  {
    "question": "Which GCP service provides flexible virtual machines (IaaS)?",
    "options": [
      "App Engine",
      "Compute Engine",
      "Cloud SQL",
      "Cloud Datastore"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The service diagram labels Compute Engine as IaaS , and the text mentions getting raw virtual machines with Compute Engine."
  },
  {
    "question": "What is mentioned as a key benefit of running on Google's infrastructure?",
    "options": [
      "It's the newest infrastructure available.",
      "It's the same infrastructure used for Google Search, YouTube, and Gmail.",
      "It guarantees the lowest possible cost.",
      "It only supports applications written in Go."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The notes highlight that GCP leverages the proven, large-scale infrastructure behind Google's popular services."
  },
  {
    "question": "What advantage does using managed services like App Engine offer developers, according to the notes?",
    "options": [
      "Complete control over the underlying operating system.",
      "Ability to focus on code without worrying about system administration (patching, maintenance).",
      "Lower network latency compared to IaaS.",
      "Access to specialized hardware accelerators."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "PaaS services like App Engine handle the infrastructure management, freeing developers to concentrate on application code."
  },
  {
    "question": "How does GCP support scaling for applications hosted on managed services like App Engine?",
    "options": [
      "Scaling must be done manually by the developer.",
      "Applications automatically scale up and down based on traffic.",
      "Scaling requires purchasing new hardware licenses.",
      "Scaling is limited to a fixed number of instances."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The notes emphasize that managed services provide auto-scaling capabilities to handle varying workloads efficiently."
  },
  {
    "question": "Which GCP service is designed for large-scale data analytics and warehousing?",
    "options": [
      "Cloud Storage",
      "Cloud SQL",
      "BigQuery",
      "App Engine"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "BigQuery is specifically listed as a service for analytics."
  },
  {
    "question": "In the example of hosting a static webpage on GCP, which service is used?",
    "options": [
      "App Engine",
      "Compute Engine",
      "Cloud Storage (using a Bucket)",
      "Cloud SQL"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The example demonstrates creating a Cloud Storage bucket and uploading website files into it to serve them publicly."
  },
  {
    "question": "When configuring a Cloud Storage bucket for website hosting, what needs to be ensured for the files?",
    "options": [
      "They are encrypted with a specific key.",
      "They are compressed using gzip.",
      "They are shared publicly.",
      "They are converted to PDF format."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The screenshot highlights checking the \"Share publicly\" option and ensuring files have a \"Public link\" so they are accessible via the web."
  },
  {
    "question": "For building a web application on Google App Engine (Example 2), what is the first step involving the GCP Console?",
    "options": [
      "Creating a Cloud Storage bucket.",
      "Launching a Compute Engine instance.",
      "Creating a new GCP Project.",
      "Configuring a Cloud SQL database."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The first step shown is creating a new Project in the GCP Console to contain the App Engine application."
  },
  {
    "question": "What configuration file is essential for deploying a Python application to the standard App Engine environment?",
    "options": [
      "requirements.txt",
      "main.py",
      "app.yaml",
      "Dockerfile"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The app.yaml file contains the configuration settings (like runtime, handlers) that tell App Engine how to run the application."
  },
  {
    "question": "What command is used to run the App Engine application locally using the development server?",
    "options": [
      "gcloud app deploy",
      "python main.py",
      "dev_appserver.py $PWD",
      "gcloud app browse"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The dev_appserver.py command starts a local server that simulates the App Engine environment for testing."
  },
  {
    "question": "Which gcloud command is used to deploy the application (defined by app.yaml) to App Engine?",
    "options": [
      "gcloud app browse",
      "gcloud app deploy app.yaml",
      "gcloud app init",
      "gcloud app run"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "The command gcloud app deploy (often specifying app.yaml) uploads the code and configuration to App Engine."
  },
  {
    "question": "What does the gcloud app browse command do?",
    "options": [
      "Deploys the application.",
      "Opens the deployed application's URL in a web browser.",
      "Shows application logs.",
      "Lists the available App Engine regions."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "This command retrieves the URL of the deployed App Engine service and attempts to open it in the default browser."
  },
  {
    "question": "According to the assignment, which GCP service is best for a NoSQL database with horizontal scalability and global replication?",
    "options": [
      "Cloud SQL",
      "BigQuery",
      "Cloud Spanner",
      "Firestore"
    ],
    "correctAnswerIndex": 3,
    "week": 4,
    "explanation": "Question 5 in the assignment identifies Firestore as GCP's managed, scalable NoSQL document database suitable for these requirements."
  },
  {
    "question": "Based on the assignment, what is the GCP service for managing Kubernetes clusters?",
    "options": [
      "Cloud Functions",
      "App Engine",
      "GKE (Google Kubernetes Engine)",
      "Cloud Build"
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "Question 7 in the assignment states that GKE is GCP's managed Kubernetes service."
  },
  {
    "question": "The assignment presents a scenario for a multi-region data analytics pipeline needing durable storage for structured logs and real-time dashboarding. Which GCP services combination is identified as best?",
    "options": [
      "Cloud Storage + Dataflow + Looker",
      "Bigtable + Pub/Sub + Cloud Monitoring",
      "Firestore + Data Studio + Cloud Functions",
      "BigQuery + Pub/Sub + Data Studio"
    ],
    "correctAnswerIndex": 3,
    "week": 4,
    "explanation": "Question 8 suggests Pub/Sub for ingestion, BigQuery for scalable structured data storage and querying, and Data Studio for visualization."
  },
  {
    "question": "According to the assignment, which command correctly splits traffic (70%/30%) between two App Engine versions (v1, v2)?",
    "options": [
      "gcloud app deploy --split-traffic=70:v1,30:v2",
      "gcloud app services set-traffic --splits v1=0.7 v2=0.3",
      "gcloud app versions set-traffic --service=default --splits=0.7:v1,0.3:v2",
      "gcloud app set-traffic --splits=v1:70,v2:30"
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Question 9 indicates that gcloud app services set-traffic --splits using fractional values (0.0 to 1.0) is the correct command."
  },
  // Combined / General Cloud Concepts (Week 3/4)
  {
    "question": "What does the term \"Ephemeral storage\" typically mean in a cloud VM context (like in OpenStack or Meghamala)?",
    "options": [
      "Storage that persists indefinitely.",
      "Storage tied to the VM lifecycle; data is lost when the VM is terminated.",
      "Network-attached storage shared between VMs.",
      "Object storage accessed via API."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Meghamala flavors mention \"ephemeral storage\" , and the OpenStack concepts define it as persisting only until VM termination."
  },
  {
    "question": "What is the primary role of a \"Scheduler\" component in cloud platforms like OpenStack Nova?",
    "options": [
      "To bill users for resource usage.",
      "To monitor network traffic.",
      "To decide which physical host (hypervisor) a new VM should be placed on.",
      "To store VM disk images."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "The OpenStack provisioning flow describes the Scheduler selecting a compute node (host) for the VM."
  },
  {
    "question": "Multi-tenancy, a common cloud characteristic, refers to:",
    "options": [
      "A single user having multiple accounts.",
      "Multiple customers (tenants) sharing the same underlying infrastructure.",
      "Using servers from multiple different cloud providers.",
      "Deploying applications across multiple regions."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Resource pooling often involves a multi-tenant model where infrastructure serves multiple consumers, as mentioned in the SLA Requirements regarding privacy and the risks of public clouds."
  },
  {
    "question": "\"Pay-per-use\" or \"Utility Pricing\" is a key economic aspect of cloud computing. What does it allow users to do?",
    "options": [
      "Pay a fixed price regardless of consumption.",
      "Pay only for the computing resources they actually consume.",
      "Get discounts for long-term commitments only.",
      "Pay based on the provider's stock price."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "This pricing model directly links cost to usage, allowing users to avoid paying for idle resources."
  },
  {
    "question": "What is the purpose of cloning a sample application repository (like in the Azure and GCP demos)?",
    "options": [
      "To back up the cloud provider's infrastructure.",
      "To get a starting codebase to run and deploy.",
      "To test network connectivity.",
      "To install the operating system."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Cloning provides the necessary source files (main.py, app.yaml, etc.) to demonstrate the deployment process."
  },
  {
    "question": "Why are command-line tools like Azure CLI (az) and Google Cloud CLI (gcloud) used in the demos?",
    "options": [
      "They are the only way to interact with the cloud.",
      "To automate cloud resource management and deployment tasks via scripts or commands.",
      "To provide a graphical user interface.",
      "To monitor application performance."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "CLIs allow for programmatic control and automation of cloud operations, as shown in the creation and configuration steps in both Azure and GCP demos."
  },
  {
    "question": "What is the general function of an \"API Gateway\" or \"Cloud Endpoints\" service in cloud platforms?",
    "options": [
      "To provide virtual machine instances.",
      "To store large data files.",
      "To manage and expose APIs for backend services.",
      "To monitor user login activity."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "Services like Google Cloud Endpoints allow developers to create, manage, and secure APIs for their applications."
  },
  {
    "question": "What is the benefit of using Availability Zones within a single Azure region, according to the assignment?",
    "options": [
      "Reduced cost compared to a single data center.",
      "Protection against entire data center failures due to physical separation.",
      "Faster network performance between VMs.",
      "Simplified management interface."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Question 2 in the assignment highlights that Availability Zones are physically separate locations, providing redundancy against localized failures."
  },
  {
    "question": "The concept of \"scale count\" in an Azure App Service Plan refers to:",
    "options": [
      "The number of applications deployed to the plan.",
      "The number of instances running the web app.",
      "The maximum storage size.",
      "The version number of the plan."
    ],
    "correctAnswerIndex": 1,
    "week": 4,
    "explanation": "Scale count defines how many virtual machine instances are allocated to run the applications within the App Service Plan."
  },
  {
    "question": "What role does a requirements.txt file typically play in Python deployments to platforms like Azure App Service or Google App Engine?",
    "options": [
      "It contains the main application code.",
      "It specifies the Python runtime version.",
      "It lists the external Python package dependencies that need to be installed.",
      "It defines the network configuration."
    ],
    "correctAnswerIndex": 2,
    "week": 4,
    "explanation": "Both Azure and App Engine deployment processes typically look for a requirements.txt file to automatically install necessary libraries using pip."
  }
];
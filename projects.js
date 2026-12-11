/* Add or edit projects here. Add "links" only when a real URL exists, e.g.
   links: [{ label: "Source code", url: "https://github.com/AagamanSharma/repo" }]
   status: "Completed" | "Prototype" | "In progress" */
const PROJECTS = [
  {
    name: "Sahayata",
    subtitle: "Donation management platform",
    status: "In progress",
    overview: "A donation platform being built to connect donors and NGOs, with admin oversight, chat and map-based features.",
    type: "Team project",
    stack: ["Django", "PostgreSQL", "Leaflet", "Hugging Face"],
    features: [
      "Separate roles for donors, NGOs and admins",
      "Account and donation management",
      "Built-in chat",
      "Moru QR integration",
      "Leaflet-based mapping and route optimization",
      "Image auto-description using Hugging Face"
    ],
    links: []
  },
  {
    name: "Parkie",
    subtitle: "Smart parking space detection system",
    status: "Prototype",
    overview: "A prototype that uses ultrasonic readings to show which of 12 parking slots are empty, booked or occupied.",
    type: "Team project",
    stack: ["Python", "Django", "Ultrasonic sensors"],
    features: [
      "Monitors 12 parking slots and classifies each as empty, booked or occupied",
      "Converts raw ultrasonic distance readings into slot status using logical conditions",
      "Color-coded indicators for quick parking decisions",
      "Threshold tuning and noise filtering to reduce false detections"
    ],
    links: []
  },
  {
    name: "House Rental Management System",
    subtitle: "Console-based rental management system",
    status: "Completed",
    overview: "A C++ console program for tenant records, rent tracking and due calculations, later rebuilt as Tenant Ledger.",
    type: "Solo project",
    stack: ["C++", "File handling"],
    features: [
      "Tenant record creation and rent tracking",
      "Payment updates and due calculations",
      "Input validation and edge-case handling to prevent incorrect entries",
      "Structured data storage using file read, write and update operations",
      "Workflows tested for accurate rent calculations and consistent records"
    ],
    links: [{ label: "Source code", url: "https://github.com/AagamanSharma/House-Rental-Management-System" }]
  },
  {
    name: "PosturePal",
    subtitle: "ESP32 Posture Monitoring System",
    status: "Completed",
    overview: "An ESP32 posture monitor using distance and motion sensing, with buzzer alerts and a Blynk dashboard.",
    type: "Team project",
    stack: ["ESP32", "Ultrasonic sensor", "MPU6050", "Blynk"],
    features: [
      "Distance monitoring and posture-related alerts",
      "Buzzer sounds when the measured distance exceeds 15 cm"
    ],
    links: [{ label: "Source code", url: "https://github.com/AagamanSharma/PosturePal" }]
  },
  {
    name: "EyezOnYou",
    subtitle: "AI-based facial recognition system",
    status: "Prototype",
    overview: "A prototype for real-time facial recognition using Python, dlib and OpenCV.",
    type: "Team project",
    stack: ["Python", "dlib", "OpenCV"],
    features: [
      "Real-time facial recognition",
      "Face datasets managed and structured for matching and performance analysis",
      "Data cleaning and processing to improve recognition results",
      "Visualized outputs and system performance for evaluation"
    ],
    links: []
  },
  {
    name: "Tenant Ledger",
    subtitle: "Tenant management application",
    status: "In progress",
    overview: "A web app where landlords register tenants, calculate monthly dues, record payments and print PDF receipts. Still in development.",
    type: "Solo project",
    stack: ["Flask", "HTML", "JavaScript"],
    features: [
      "Monthly dues covering rent, KUKL water, electricity and waste fee",
      "Payment records and printable PDF receipts",
      "Separate landlord accounts, managed by an admin",
      "Deleted records can be restored"
    ],
    links: []
  }
];

const SKILLS = {
  "Programming and web development": ["Python", "C++", "JavaScript", "Django", "Flask", "HTML", "CSS"],
  "Databases": ["PostgreSQL", "MySQL"],
  "Computer vision and data": ["OpenCV", "dlib", "NumPy", "Matplotlib"],
  "Networking and IT support": ["TCP/IP", "DNS", "LAN", "Network troubleshooting"],
  "Server administration and virtualization": ["Ubuntu Server", "Linux", "VMware ESXi", "Virtualization", "NAS", "Backup and recovery"],
  "IoT and embedded systems": ["ESP32", "Arduino", "Embedded systems"],
  "Development tools": ["Git", "GitHub", "VS Code", "Windows"]
};
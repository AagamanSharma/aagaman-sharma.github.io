/* Add or edit projects here. Add "links" only when a real URL exists, e.g.
   links: [{ label: "Source code", url: "https://github.com/AagamanSharma/repo" }]
   status: "Completed" | "Prototype" | "In progress" */
const PROJECTS = [
  {
    name: "Sahayata",
    subtitle: "Donation management platform",
    status: "In progress",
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
    stack: ["C++", "File handling"],
    features: [
      "Tenant record creation and rent tracking",
      "Payment updates and due calculations",
      "Input validation and edge-case handling to prevent incorrect entries",
      "Structured data storage using file read, write and update operations",
      "Workflows tested for accurate rent calculations and consistent records",
      "Later rebuilt as the Tenant Ledger web application"
    ],
    links: []
  },
  {
    name: "ESP32 Posture Monitoring System",
    subtitle: "Posture alerts from distance and motion sensing",
    status: "Prototype",
    stack: ["ESP32", "Ultrasonic sensor", "MPU6050", "Blynk"],
    features: [
      "Distance monitoring and posture-related alerts",
      "Buzzer sounds when the measured distance exceeds 15 cm"
    ],
    links: []
  },
  {
    name: "EyezOnYou",
    subtitle: "AI-based facial recognition system",
    status: "Prototype",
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
    stack: ["Flask", "HTML", "JavaScript"],
    features: [
      "Personal web application converted from my own C++ console program",
      "Flask backend with a plain HTML and JavaScript frontend",
      "Still under development and not deployed"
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
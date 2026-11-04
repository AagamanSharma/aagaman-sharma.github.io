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
    subtitle: "Smart parking system",
    status: "Prototype",
    stack: ["Django", "Python"],
    features: [
      "Camera-based parking monitoring",
      "Tracks 12 parking slots",
      "Refreshes images and a slot grid instead of streaming continuous video"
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
  "Programming and web development": ["Python", "Django", "Flask", "JavaScript", "HTML", "CSS", "C++"],
  "Databases": ["PostgreSQL"],
  "Networking and IT support": ["Network troubleshooting", "DNS configuration", "IT support"],
  "Server administration and virtualization": ["VMware ESXi", "Virtual machine provisioning", "NAS integration", "Veeam backup and recovery"],
  "IoT and embedded systems": ["ESP32", "MPU6050", "Ultrasonic sensors", "Blynk"],
  "Development tools": ["Git and GitHub", "VS Code", "Leaflet", "Hugging Face"]
};

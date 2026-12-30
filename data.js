const projects = [
  {
  "name": "ChipForge AI",
  "repo": "chipforge-ai",
  "description": "A browser-based Verilog studio for finding hardware bugs, inspecting waveforms and checking AI-suggested repairs.",
  "tech": "Verilog · Icarus Verilog · Yosys",
  "image": "chipforge.png",
  "fit": true,
  "live": "https://chipforge-ai-nnia.vercel.app/"
},
  {
  "name": "CareFlow · AI Hospital Reception",
  "repo": "careflow_hospital_reception_ai",
  "description": "Patients can speak or type to Mira to book a visit, check their queue position and find the right room.",
  "tech": "React · Node.js · SQLite",
  "image": "careflow.webp",
  "fit": true,
  "secondImage": "careflow-login.webp",
  "live": "https://careflowhospitalreceptionai.vercel.app/"
},
  {
    "name": "ASTRA-SENSE X",
    "repo": "space",
    "description": "A spacecraft safety prototype that uses impact sensors to detect structural damage and test compartment isolation.",
    "tech": "ESP32 · Raspberry Pi · FPGA",
    "image": "prototype.webp",
    "fit": true
  },
  {
    "name": "Pothole Detection",
    "repo": "pothole",
    "description": "A road monitoring prototype that uses computer vision to spot potholes in road imagery.",
    "tech": "Python · YOLOv8",
    "image": "pothole.webp",
    "fit": true
  },
  {
    "name": "UART Controller",
    "repo": "UART-FIFO-Controller",
    "description": "A configurable serial controller with separate send and receive buffers, error monitoring and 16× oversampling.",
    "tech": "SystemVerilog · FIFO",
    "image": "uart.webp",
    "fit": true
  },
  {
    "name": "Liver Health · Breath Analysis",
    "repo": "liver",
    "description": "A research prototype exploring whether breath sensor patterns could help screen for minimal hepatic encephalopathy.",
    "tech": "Python · Machine Learning",
    "image": "liver.svg",
    "fit": true
  },
  {
    "name": "Human Trafficking Risk Assessment",
    "repo": "traficking",
    "description": "A research prototype exploring computer vision, risk scoring and blockchain records in the context of human trafficking prevention.",
    "tech": "Python · Solidity",
    "image": "traffic.webp",
    "fit": true
  },
  {
    "repo": "Exhibit",
    "name": "Exhibit",
    "description": "Trace a production outage from the first alert to the evidence behind a diagnosis, then test a proposed fix before deployment.",
    "tech": "Next.js · FastAPI · Gemini",
    "live": "https://exhibit-smoky.vercel.app/",
    "image": "exhibit.webp",
    "fit": true
  },
  {
    "name": "SZK-AeroX",
    "repo": "SZK-AeroX",
    "description": "An interactive product site that uses scroll-driven animation to introduce a search and rescue drone.",
    "tech": "Next.js · Three.js · Framer Motion",
    "image": "SZK-AeroX.webp"
  },
  {
    "name": "SafeCharge",
    "repo": "safecharge",
    "description": "A charging adapter monitor that checks voltage, current and temperature. An FPGA flags faults while a browser dashboard plots live readings.",
    "tech": "ESP32 · FPGA · Flask",
    "image": "safecharge.webp"
  },
  {
    "name": "GrindVanta Mixer",
    "repo": "Grindvanta_Mixer",
    "description": "A mixer-grinder concept with a vibration isolation system, illustrated through a physical setup and detailed component models.",
    "tech": "CAD · STEP · Prototyping",
    "image": "Grindvanta_Mixer.webp"
  },
  {
    "name": "Rescue Drone",
    "repo": "rescue-drone",
    "description": "A drone prototype that combines camera and microphone input to help search teams locate people and monitor the flight from a dashboard.",
    "tech": "Pixhawk · Raspberry Pi · ESP32",
    "image": "rescue-drone.webp"
  },
  {
    "name": "Drone PCB",
    "repo": "Pcb_Design",
    "description": "Custom circuit board schematics and layout files for drone electronics, from component placement to copper routing.",
    "tech": "KiCad · PCB Design",
    "image": "Pcb_Design.webp"
  },
  {
    "name": "VantEdge · RF Dashboard",
    "repo": "rf-dashboard",
    "description": "I worked on data processing for Team VantEdge’s campus RF map, which helps distinguish weak signals from high background noise.",
    "tech": "ESP32 · TypeScript · Next.js",
    "image": "vantedge.jpeg",
    "fit": true,
    "live": "https://vantedge.vercel.app/"
  },
  {
    "name": "Motor Monitor",
    "repo": "miniproject",
    "description": "An edge computing prototype that collects sensor readings from a brushless DC motor and explores how to predict faults before failure.",
    "tech": "ESP32 · Raspberry Pi · Python",
    "image": "miniproject.webp"
  },
  {
    "name": "Adithya AI",
    "repo": "Chatbot",
    "description": "A local chatbot that connects to OpenAI-compatible APIs and saves conversations in a SQLite database.",
    "tech": "Python · Flask · SQLite",
    "image": "Chatbot.webp"
  },
  {
    "name": "LRU Cache",
    "repo": "Cache-LRU-Controller",
    "description": "A two-way cache controller that tracks memory access and replaces the least recently used line when a set fills up.",
    "tech": "SystemVerilog · Verilator",
    "image": "Cache-LRU-Controller.webp"
  },
  {
    "name": "FIR Digital Filter",
    "repo": "FIR-Digital-Filter",
    "description": "Two implementations of an eight-tap low-pass filter for comparing direct and pipelined signal processing.",
    "tech": "SystemVerilog · GTKWave",
    "image": "FIR-Digital-Filter.webp"
  },
  {
    "name": "NEXUS AI",
    "repo": "nexus",
    "description": "An emergency response platform designed to group reports from voice, media and GPS data and coordinate response teams.",
    "tech": "FastAPI · PostgreSQL · Redis",
    "image": ""
  },
  {
    "name": "Alpha Cart",
    "repo": "alpha-cart",
    "description": "A delivery platform with dedicated apps for customers, sellers, couriers and administrators, all sharing a sign-in system.",
    "tech": "Flutter · Dart · Firebase",
    "image": ""
  },
  {
    "name": "NoteX",
    "repo": "notex",
    "description": "A marketplace where students can upload original course notes, set a price and sell directly to classmates.",
    "tech": "React · TypeScript · Supabase",
    "image": "notex.webp",
    "fit": true,
    "live": "https://notex-j7q9.vercel.app/"
  },
  {
    "name": "PillBox",
    "repo": "pillbox-frontend",
    "description": "A medication organizer with compartment assignments, schedules and timed browser reminders.",
    "tech": "React · TypeScript · Node.js",
    "image": ""
  },
  {
    "name": "Support Agent",
    "repo": "customer_agent",
    "description": "An AI assistant that drafts replies from previous support cases and explains when a human should take over.",
    "tech": "Python · TypeScript",
    "image": ""
  },
  {
    "name": "EMBSQuiz",
    "repo": "embsquiz",
    "description": "An interactive questionnaire for hackathons and classroom surveys that collects and stores participant responses.",
    "tech": "Node.js · Express · MongoDB",
    "image": ""
  },
  {
    "name": "Smart Irrigation",
    "repo": "irrigation",
    "description": "A browser control panel for switching an irrigation system between automatic operation and off.",
    "tech": "HTML · JavaScript",
    "image": ""
  },
  {
    "name": "Task List",
    "repo": "todolist",
    "description": "A task manager with account registration, sign-in and a personal task list.",
    "tech": "Python · JavaScript",
    "image": ""
  },
  {
    "name": "Rock Paper Scissors",
    "repo": "game",
    "description": "A browser game with three clickable moves and a scoreboard.",
    "tech": "JavaScript · HTML · CSS",
    "image": ""
  }
];

// ============================================================
//  PORTFOLIO DATA — Edit this file to update your portfolio
// ============================================================

export const personal = {
  name: "Abdul",
  fullName: "Abdul Basith",
  title: "Full Stack Developer",
  roles: ["Full Stack Developer", "Front End Developer", "UI/UX Designer"],
  tagline: "React · Node.js · MongoDB",
  summary: "",
  about: `Hello, my name is Abdul Basith, and I’m a software developer with a strong focus on JavaScript, CSS, HTML, React, and the MERN stack. I have experience creating responsive, visually appealing websites and dynamic web applications using modern frameworks like React. I enjoy turning ideas into functional, user-friendly digital experiences, and I’m passionate about writing clean, maintainable code. My goal is to deliver solutions that are both efficient and engaging for end-users.`,
  location: "India 🇮🇳",
  yearsExp: "2+",
  email: "basithvadakkan345@gmail.com",
  phone: "7902246520",
  github: "https://github.com/basithvp935",
  linkedin: "https://www.linkedin.com/in/basithvp",
  instagram: "https://www.instagram.com/basith_v_p",
  resume: "#",
};

export const skillsData = {
  knowledge: [
    "Responsive front-end web development",
    "Modern and mobile-friendly UI design",
    "Version control using Git & GitHub",
    "Website hosting and deployment",
    "Logo design and basic branding",
    "UI/UX design principles",
    "Web performance optimization",
    "Debugging and testing web applications"
  ],
  coding: [
    { name: "React", level: 92 },
    { name: "Node.js", level: 88 },
    { name: "Express.js", level: 85 },
    { name: "MongoDB", level: 82 },
    { name: "JavaScript", level: 95 },
    { name: "HTML", level: 98 },
    { name: "Bootstrap", level: 90 }
  ],
  languages: [
    { name: "English", level: 10 },
    { name: "Malayalam", level: 10 },
    { name: "Hindi", level: 9 },
    { name: "Arabic", level: 7 }
  ],
  design: [
    { name: "Web Design", level: 90 },
    { name: "Illustrations", level: 70 },
    { name: "Photoshop", level: 95 },
    { name: "Graphic Design", level: 85 },
    { name: "Animation", level: 80 }
  ]
};

export const projects = [
  {
    id: 1,
    name: "FinBro",
    tagline: "Personal Finance Tracker",
    description:
      "A full-featured personal finance management app that helps users track income, expenses, and savings goals with real-time analytics and budget forecasting.",
    problem:
      "Most people lack visibility into their spending patterns. FinBro solves this with intuitive dashboards and smart categorization.",
    features: [
      "Expense & income tracking with categories",
      "Interactive analytics dashboard with charts",
      "Secure JWT-based authentication",
      "Recurring transaction reminders",
      "CSV export for financial reports",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "JWT"],
    live: "#",
    github: "#",
    color: "#c1ff00",
    featured: true,
  },
  {
    id: 2,
    name: "ShopNest",
    tagline: "E-Commerce Platform",
    description:
      "A scalable full-stack e-commerce platform with product management, cart, checkout, and an admin dashboard for inventory control.",
    problem:
      "Small businesses need affordable, custom storefronts. ShopNest provides a production-ready solution that they can own.",
    features: [
      "Product catalog with search & filter",
      "Shopping cart & Stripe payment integration",
      "Admin dashboard with inventory management",
      "Order tracking & email notifications",
      "Mobile-first responsive design",
    ],
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    live: "#",
    github: "#",
    color: "#ff6584",
    featured: true,
  },
  {
    id: 3,
    name: "Aura Coffee",
    tagline: "Coffee Shop Web",
    description:
      "A premium, responsive web application for a specialty coffee brand focusing on a seamless user experience and modern aesthetics.",
    problem:
      "Local cafes often lack a digital presence that matches their physical atmosphere. Aura Coffee bridges this gap with a high-fidelity web experience.",
    features: [
      "Interactive digital menu with categories",
      "Online table reservation system",
      "Loyalty points dashboard",
      "Seasonal promotion banners",
      "Smooth scroll and reveal animations",
    ],
    tech: ["React", "Vite", "Framer Motion", "Vanilla CSS"],
    live: "#",
    github: "#",
    color: "#d4a373",
    featured: true,
  },
  {
    id: 4,
    name: "CarePulse",
    tagline: "Hospital Management Web",
    description:
      "A robust healthcare administration platform designed to streamline patient intake, appointment scheduling, and staff management.",
    problem:
      "Traditional hospital workflows are often slow and paper-based. CarePulse digitizes the patient experience to improve clinic efficiency.",
    features: [
      "Patient registration & profile management",
      "Doctor appointment scheduling system",
      "Real-time SMS/Email notifications",
      "Administrative dashboard for staff",
      "Secure encrypted health record storage",
    ],
    tech: ["React", "Node.js", "Appwrite", "Tailwind CSS", "Twilio"],
    live: "#",
    github: "#",
    color: "#4361ee",
    featured: true,
  },
];

export const experience = [
  {
    company: "CODO AI INNOVATION",
    role: "Front-End Developer",
    type: "Full-time",
    duration: "2025 – 2026",
    location: "India / Remote",
    description:
      "Specialized in building high-performance web applications with a focus on React and modern UI/UX principles.",
    achievements: [
      "Developed and maintained responsive web applications using HTML, CSS, JavaScript, and React.",
      "Built and delivered three real-world projects with a focus on clean UI and user experience.",
      "Translated design mockups into functional, high-performance web pages.",
      "Debugged and optimized applications to ensure performance and usability.",
      "Collaborated with the development team to deliver solutions on time.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    company: "Professional Space",
    role: "Software Developer",
    type: "Freelance / Self",
    duration: "2024 – 2025",
    location: "India",
    description:
      "Creative and detail-oriented development focusing on JavaScript, CSS, HTML, and MERN stack applications.",
    achievements: [
      "Developed and maintained responsive websites using HTML5, CSS3, JavaScript, React, and MERN.",
      "Created custom, user-friendly web applications for small businesses and personal projects.",
      "Integrated APIs, optimized site performance, and ensured cross-browser compatibility.",
      "Designed intuitive UI/UX layouts to enhance user experience and engagement.",
      "Implemented secure MERN-based backend systems for data handling and content management.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "MERN"],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "AWH Special College Kallai (University of Calicut)",
    duration: "2022 – 2025",
    gpa: "",
    highlights: [],
  },
  {
    degree: "Higher Secondary Education (Biology Science)",
    institution: "PKMMHSS Edarikode, Malappuram",
    duration: "2020 – 2021",
    gpa: "",
    highlights: [],
  },
  {
    degree: "Web Development Intern",
    institution: "Cyber Square",
    duration: "2025",
    highlights: [
      "Assisted in building and updating company websites and internal web tools.",
      "Converted design mockups into functional web pages using HTML, CSS, and JavaScript.",
      "Debugged and tested applications to ensure high performance and usability.",
      "Collaborated with the development team to deliver client-focused solutions on time.",
    ],
  },
];
export const studentData = [
  { id: 1, name: "Arjun Sharma", roll: "22CS01", department: "Computer Science", attendance: 95, status: "Present", lastSeen: "09:00 AM" },
  { id: 2, name: "Sneha Reddy", roll: "22CS02", department: "Computer Science", attendance: 88, status: "Absent", lastSeen: "Yesterday" },
  { id: 3, name: "Vikram Singh", roll: "22CS03", department: "Computer Science", attendance: 92, status: "Present", lastSeen: "08:45 AM" },
  { id: 4, name: "Priya Patel", roll: "22CS04", department: "Electronics", attendance: 97, status: "Present", lastSeen: "09:15 AM" },
  { id: 5, name: "Rohan Gupta", roll: "22CS05", department: "Electronics", attendance: 85, status: "Absent", lastSeen: "Yesterday" },
  { id: 6, name: "Ananya Iyer", roll: "22CS06", department: "Mechanical", attendance: 91, status: "Present", lastSeen: "09:05 AM" },
  { id: 7, name: "Zaid Khan", roll: "22CS07", department: "Mechanical", attendance: 89, status: "Present", lastSeen: "08:30 AM" },
  { id: 8, name: "Ishita Bose", roll: "22CS08", department: "Civil", attendance: 94, status: "Present", lastSeen: "09:10 AM" }
];

export const personalInfo = {
  name: "Peratchi Manikandan",
  headline: "Full Stack Developer | MERN | AWS",
  email: "peratchimanikandan7@gmail.com",
  phone: "+91 8610968634",
  github: "https://github.com/cloud-dev004",
  linkedin: "https://linkedin.com/in/peratchim",
  leetcode: "https://leetcode.com/u/cloudmani",
  portfolio: "https://mpmfolio.netlify.app",
  resumeUrl: "/PERATCHI_MANIKANDAN_M.pdf",
  leetcodeCount: "~90",
  summary:
    "Full Stack Developer with internship experience building MERN stack features and deploying applications on AWS (EC2, S3, RDS). Skilled in REST API development, JWT authentication and database design.",
  availability: "Open to full-time roles in India (hybrid/on-site) and remote",
};

export const skills = {
  languages: [
    {
      name: "JavaScript",
      focus: "ES6+, Async/Await, Web APIs",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    },
    {
      name: "Python",
      focus: "FastAPI, Flask, Scripting",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    {
      name: "C",
      focus: "Data Structures & Core Algorithms",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
    },
  ],
  frontend: [
    {
      name: "React.js",
      focus: "Components, Hooks, State Management",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    },
    {
      name: "HTML5 & CSS3",
      focus: "Semantic markup, Responsive design",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    },
    {
      name: "Tailwind CSS",
      focus: "Utility-first design & modern styling",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    },
  ],
  backend: [
    {
      name: "Node.js & Express.js",
      focus: "RESTful APIs & Middleware",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Flask & FastAPI",
      focus: "Python microservices & APIs",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
    },
    {
      name: "JWT Authentication",
      focus: "Secure auth & session management",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/json/json-plain.svg",
    },
  ],
  databases: [
    {
      name: "MongoDB",
      focus: "Document modeling & aggregations",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "MySQL / SQL",
      focus: "Relational schemas, queries & constraints",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
    },
  ],
  cloud: [
    {
      name: "AWS EC2",
      focus: "Virtual server hosting & management",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    },
    {
      name: "AWS S3",
      focus: "Cloud object storage",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    },
    {
      name: "AWS RDS",
      focus: "Managed relational database services",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    },
  ],
  tools: [
    {
      name: "Git & GitHub",
      focus: "Version control & collaboration",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    },
    {
      name: "Postman",
      focus: "API testing & documentation",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
    },
    {
      name: "Docker (basic)",
      focus: "Containerization fundamentals",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    },
  ],
  core: [
    {
      name: "Data Structures & Algorithms",
      focus: "Problem solving (~90 LeetCode solved)",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    },
  ],
};

export const experience = [
  {
    id: "intern-mist",
    period: "June 2026 – July 2026",
    title: "Full Stack / Cloud Developer Intern",
    organization: "Mist Software Solutions",
    roleType: "Industry Internship",
    isCurrent: false,
    bullets: [
      "Developed full-stack features with the MERN stack, building REST API endpoints connecting the React frontend to the Node.js/Express backend.",
      "Deployed applications on AWS using EC2 for hosting, S3 for storage and RDS for managed database access.",
      "Built and deployed Stocksense during the internship, using MySQL on AWS RDS.",
    ],
  },
];

export const education = [
  {
    id: "mca",
    period: "2025 – 2027",
    degree: "Master of Computer Applications (MCA)",
    institution: "Francis Xavier Engineering College, Tirunelveli",
    grade: "CGPA 8.3",
    isCurrent: true,
  },
  {
    id: "bsc",
    period: "2022 – 2025",
    degree: "B.Sc Computer Science",
    institution: "St. Xavier's College, Tirunelveli",
    grade: "CGPA 7.8",
    isCurrent: false,
  },
  {
    id: "hss",
    period: "2020 – 2022",
    degree: "Higher Secondary (HSS)",
    institution: "Schaffter Higher Secondary School",
    grade: "89.83%",
    isCurrent: false,
  },
];

export const certifications = [
  {
    id: "aws-udemy",
    title: "AWS Cloud Computing",
    issuer: "Udemy",
    year: "2025",
  },
  {
    id: "cloud-nptel",
    title: "Cloud Computing",
    issuer: "NPTEL",
    year: "2026",
  },
];

export const achievements = [
  {
    id: "leetcode",
    title: "LeetCode Problem Solving",
    highlight: "~90 Problems Solved",
    description:
      "Solved around 90 problems on LeetCode focusing on data structures and algorithms.",
    url: "https://leetcode.com/u/cloudmani",
  },
];

/**
 * Curated portfolio Q&A knowledge base with multi-perspective question variants
 * (1st, 2nd, and 3rd person) used to pre-compute semantic embedding vectors.
 */
export const PORTFOLIO_QA = [
  {
    id: "about",
    questions: [
      "Who is Peratchi Manikandan?",
      "Tell me about yourself",
      "Tell me about him",
      "Give me a self introduction",
      "Who is he and what does he do?",
      "Introduce Peratchi Manikandan",
    ],
    answer:
      "Peratchi Manikandan is a Full Stack Developer based in Tirunelveli, India, specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js) and AWS cloud deployments (EC2, S3, RDS). He is currently pursuing an MCA at Francis Xavier Engineering College.",
  },
  {
    id: "skills-overview",
    questions: [
      "What are your technical skills and tech stack?",
      "What is his key skill?",
      "What are his key skills and core strengths?",
      "What technologies does he know?",
      "What is his main expertise?",
      "List his skills and tools",
    ],
    answer:
      "His key skills span full-stack web development and AWS cloud deployment:\n• Languages: JavaScript, Python, C\n• Frontend: React.js, HTML5 & CSS3\n• Backend & APIs: Node.js & Express.js, Flask & FastAPI, JWT Authentication\n• Databases: MongoDB, MySQL\n• Cloud (AWS): EC2, S3, RDS\n• Tools & Core: Git & GitHub, Postman, Data Structures & Algorithms",
  },
  {
    id: "languages",
    questions: [
      "What programming languages do you know?",
      "Which coding languages does he use?",
      "What languages is he proficient in?",
      "Does he know Python or JavaScript?",
    ],
    answer:
      "He programs primarily in JavaScript, Python, and C across full-stack web applications, REST APIs, and problem solving.",
  },
  {
    id: "frontend",
    questions: [
      "What frontend technologies do you use?",
      "What frontend frameworks does he know?",
      "Does he know React.js, HTML, and CSS?",
      "How does he build user interfaces?",
    ],
    answer:
      "He builds responsive user interfaces using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS.",
  },
  {
    id: "backend",
    questions: [
      "What backend frameworks and APIs have you worked with?",
      "What backend technologies does he use?",
      "Does he know Node.js, Express, Flask, or FastAPI?",
      "How does he build APIs and authentication?",
    ],
    answer:
      "He builds RESTful APIs using Node.js with Express.js as well as Python with Flask and FastAPI, secured with JWT authentication.",
  },
  {
    id: "databases",
    questions: [
      "Which databases do you use?",
      "What database systems does he know?",
      "Does he work with SQL or NoSQL databases like MongoDB and MySQL?",
    ],
    answer:
      "He works with MongoDB (NoSQL document database) and MySQL (relational database, including managed MySQL on AWS RDS).",
  },
  {
    id: "aws-cloud",
    questions: [
      "What AWS cloud services do you use?",
      "What cloud platforms or AWS tools does he know?",
      "How does he deploy applications on AWS?",
      "Does he have experience with EC2, S3, or RDS?",
    ],
    answer:
      "He deploys and manages web applications on AWS using EC2 for virtual server hosting, S3 for object storage, and RDS for managed relational databases.",
  },
  {
    id: "experience",
    questions: [
      "What is your work or internship experience?",
      "Where has he worked or interned?",
      "Tell me about his internship at Mist Software Solutions",
      "Does he have industry experience?",
    ],
    answer:
      "He worked as a Full Stack / Cloud Developer Intern at Mist Software Solutions (June 2026 – July 2026), where he:\n• Built MERN stack features and REST API endpoints connecting React to Node.js/Express.\n• Deployed applications on AWS using EC2, S3, and RDS.\n• Built and deployed Stocksense using Python Flask and MySQL on AWS RDS.",
  },
  {
    id: "projects-overview",
    questions: [
      "What projects have you built?",
      "Tell me about his projects",
      "What is in his portfolio?",
      "Show me his notable work",
    ],
    answer:
      "His featured projects include:\n• MockVoice – AI-Powered Mock Interview Platform (React, Express, MongoDB, FastAPI, Faster-Whisper)\n• Stocksense – Cloud-Based Inventory Management System (React, Flask, MySQL, AWS RDS)\n• Uyir – Stray Animal Rescue Platform (MERN stack)\n• LocalLens – Local Business Discovery Platform (JavaScript, Geolocation API)",
  },
  {
    id: "project-mockvoice",
    questions: [
      "Tell me about the MockVoice project",
      "What is MockVoice?",
      "Explain his AI mock interview platform",
      "How does MockVoice work?",
    ],
    answer:
      "MockVoice is a voice-based AI mock interview platform built with React, Node.js/Express, MongoDB, and a Python FastAPI microservice using Faster-Whisper for speech-to-text transcription and a pretrained ML model for answer relevance evaluation.",
  },
  {
    id: "project-stocksense",
    questions: [
      "Tell me about the Stocksense project",
      "What is Stocksense?",
      "Explain his inventory management cloud project",
      "What did he build during his internship?",
    ],
    answer:
      "Stocksense is a cloud-based inventory management system built during his internship at Mist Software Solutions. It uses React, Python Flask, JWT authentication, and MySQL hosted on AWS RDS to track 100+ items with automated low-stock alerts.",
  },
  {
    id: "project-uyir",
    questions: [
      "Tell me about the Uyir project",
      "What is Uyir?",
      "Explain the stray animal rescue platform",
    ],
    answer:
      "Uyir is a full-stack MERN community platform deployed on Netlify that connects citizens and volunteers to report, track, and coordinate stray animal rescues in real time.",
  },
  {
    id: "project-locallens",
    questions: [
      "Tell me about the LocalLens project",
      "What is LocalLens?",
      "Explain the local business discovery web app",
    ],
    answer:
      "LocalLens is a lightweight frontend directory web application built with JavaScript, HTML5, CSS3, and the browser Geolocation API to help users quickly find nearby businesses and services.",
  },
  {
    id: "education",
    questions: [
      "What is your education and CGPA?",
      "Where did he study?",
      "What degrees and grades does he have?",
      "Which college is he attending for MCA or BSc?",
    ],
    answer:
      "• MCA (2025 – 2027): Francis Xavier Engineering College, Tirunelveli — CGPA 8.3\n• B.Sc Computer Science (2022 – 2025): St. Xavier's College, Tirunelveli — CGPA 7.8\n• Higher Secondary (2020 – 2022): Schaffter Higher Secondary School — 89.83%",
  },
  {
    id: "certifications",
    questions: [
      "What certifications do you have?",
      "Does he hold any AWS or cloud certifications?",
      "List his certificates",
    ],
    answer:
      "His certifications include:\n• AWS Cloud Computing — Udemy (2025)\n• Cloud Computing — NPTEL (2026)",
  },
  {
    id: "dsa-leetcode",
    questions: [
      "Do you practice Data Structures and Algorithms or LeetCode?",
      "How many LeetCode problems has he solved?",
      "What is his coding problem-solving profile?",
    ],
    answer:
      "Yes, he practices Data Structures & Algorithms actively and has solved ~90 problems on LeetCode (profile: leetcode.com/u/cloudmani).",
  },
  {
    id: "contact",
    questions: [
      "How can I contact or hire you?",
      "What is his email, GitHub, or LinkedIn?",
      "How do I reach out to Peratchi Manikandan?",
      "Where are his social media links?",
    ],
    answer:
      "You can contact him via the Contact page on this portfolio, or connect through his GitHub and LinkedIn profiles in the navigation menu and hero section.",
  },
  {
    id: "resume",
    questions: [
      "Where can I download your resume or CV?",
      "How do I get his resume PDF?",
      "Can I view his CV?",
    ],
    answer:
      "You can download his latest resume PDF directly using the 'Download Resume' button in the navigation menu or CTA section.",
  },
];

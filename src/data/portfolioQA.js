/**
 * Curated portfolio Q&A knowledge base with multi-perspective question variants,
 * deeper follow-up details (`moreDetails`), and contextual follow-up chips (`followUps`).
 */
export const PORTFOLIO_QA = [
  {
    id: "about",
    questions: [
      "Who is Peratchi Manikandan?",
      "Tell me about Manikandan",
      "Tell me about yourself",
      "Tell me about him",
      "Give me a self introduction",
      "Who is he and what does he do?",
      "Introduce Peratchi Manikandan",
    ],
    answer:
      "Peratchi Manikandan is a Full Stack Developer based in Tirunelveli, India, specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js) and AWS cloud deployments (EC2, S3, RDS). He is currently pursuing an MCA at Francis Xavier Engineering College.",
    moreDetails:
      "Beyond MERN stack development, he builds Python REST APIs using Flask and FastAPI, completed a Full Stack / Cloud internship at Mist Software Solutions, holds AWS & Cloud Computing certifications, and has solved ~90 DSA problems on LeetCode.",
    followUps: [
      "What are his technical skills?",
      "Tell me about his projects",
      "Is he suitable for Full Stack Developer role?",
    ],
  },
  {
    id: "current-status",
    questions: [
      "Where is he now?",
      "Where he is now",
      "Where does he live?",
      "What is his location?",
      "Where is he based?",
      "What is he currently doing?",
      "Is he currently working or studying?",
    ],
    answer:
      "He is currently based in Tirunelveli, Tamil Nadu, India, pursuing his Master of Computer Applications (MCA, 2025 – 2027) at Francis Xavier Engineering College, and is open to Full Stack & Cloud Developer opportunities.",
    moreDetails:
      "He holds an 8.3 CGPA in his MCA program (following a 7.8 CGPA in B.Sc Computer Science) and is actively building full-stack MERN and AWS cloud projects while seeking software developer roles.",
    followUps: [
      "Tell me about his internship",
      "What are his technical skills?",
      "How can I contact him?",
    ],
  },
  {
    id: "skills-overview",
    questions: [
      "What are his technical skills?",
      "What are your technical skills and tech stack?",
      "What is his key skill?",
      "What are his key skills and core strengths?",
      "What technologies does he use?",
      "What technologies does he know?",
      "What is his main expertise?",
      "List his skills and tools",
    ],
    answer:
      "His key skills span full-stack web development and AWS cloud deployment:\n• **Languages:** JavaScript, Python, C\n• **Frontend:** React.js, HTML5 & CSS3\n• **Backend & APIs:** Node.js & Express.js, Flask & FastAPI, JWT Authentication\n• **Databases:** MongoDB, MySQL\n• **Cloud (AWS):** EC2, S3, RDS\n• **Tools & Core:** Git & GitHub, Postman, Data Structures & Algorithms",
    moreDetails:
      "He has applied these skills in production-style projects: React + Node/Express + MongoDB + FastAPI (MockVoice), React + Flask + MySQL on AWS RDS (Stocksense), and MERN on Netlify (Uyir).",
    followUps: [
      "Tell me about his AWS experience",
      "Is he suitable for Full Stack Developer role?",
      "Tell me about his projects",
    ],
  },
  {
    id: "role-fit",
    questions: [
      "Is he suitable for a Full Stack Developer role?",
      "Is he a good fit for software developer or MERN stack roles?",
      "Why should we hire Peratchi Manikandan?",
      "What makes him ready for a developer or cloud role?",
      "Are his skills suitable for backend or frontend jobs?",
    ],
    answer:
      "Yes — he has hands-on industry and project experience across the full stack:\n• **Internship:** Built MERN features and REST APIs at Mist Software Solutions, deploying apps on AWS (EC2, S3, RDS).\n• **Projects:** Developed MockVoice (React, Node/Express, MongoDB, FastAPI) and Stocksense (React, Flask, MySQL on AWS RDS).\n• **Problem Solving:** Solved ~90 Data Structures & Algorithms problems on LeetCode while maintaining an 8.3 CGPA in MCA.",
    moreDetails:
      "He works comfortably across React UIs, Node/Express & Python APIs, SQL/NoSQL schema design, JWT authentication, and AWS deployment — making him well-suited for Full Stack, Backend, or Junior Cloud roles.",
    followUps: [
      "What is MockVoice AI Interview Coach?",
      "Tell me about his internship",
      "How can I contact him?",
    ],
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
      "Yes — he programs primarily in **JavaScript**, **Python**, and **C** across full-stack web applications, REST APIs, and DSA problem solving.",
    moreDetails:
      "JavaScript powers his React frontends and Node.js/Express backends, Python powers his Flask/FastAPI microservices and ML integrations, and C/Python support his algorithmic practice.",
    followUps: [
      "What backend frameworks does he use?",
      "What frontend frameworks does he know?",
      "How many LeetCode problems has he solved?",
    ],
  },
  {
    id: "frontend",
    questions: [
      "What frontend technologies do you use?",
      "What frontend frameworks does he know?",
      "Does he know React.js, HTML, and CSS?",
      "Does he know React?",
      "How does he build user interfaces?",
    ],
    answer:
      "Yes — he builds responsive user interfaces using **React.js**, **JavaScript**, **HTML5**, **CSS3**, and **Tailwind CSS**.",
    moreDetails:
      "In projects like MockVoice, Stocksense, Uyir, and this portfolio, he builds modular functional React components, client-side routing, accessible forms, and smooth Framer Motion interactions.",
    followUps: [
      "What backend frameworks does he use?",
      "Tell me about his projects",
    ],
  },
  {
    id: "backend",
    questions: [
      "What backend frameworks and APIs have you worked with?",
      "What backend technologies does he use?",
      "Does he know Node.js, Express, Flask, or FastAPI?",
      "Does he know Node.js or Express?",
      "How does he build APIs and authentication?",
    ],
    answer:
      "Yes — he builds RESTful APIs using **Node.js with Express.js**, as well as Python with **Flask** and **FastAPI**, secured with **JWT Authentication**.",
    moreDetails:
      "For example, MockVoice pairs a Node.js/Express session API with a Python FastAPI speech-to-text microservice, while Stocksense uses a Python Flask REST API with role-based JWT access control.",
    followUps: [
      "Which databases does he use?",
      "What AWS cloud services does he use?",
      "What is MockVoice AI Interview Coach?",
    ],
  },
  {
    id: "databases",
    questions: [
      "Which databases do you use?",
      "What database systems does he know?",
      "Does he work with SQL or NoSQL databases like MongoDB and MySQL?",
      "Does he know MongoDB or MySQL?",
    ],
    answer:
      "Yes — he works with both **MongoDB** (NoSQL document database) and **MySQL** (relational database, including managed MySQL on AWS RDS).",
    moreDetails:
      "He used MongoDB to persist session history and rescue reports in MockVoice and Uyir, and managed MySQL on AWS RDS for structured inventory tracking in Stocksense.",
    followUps: [
      "Tell me about the Stocksense project",
      "What AWS cloud services does he use?",
    ],
  },
  {
    id: "aws-cloud",
    questions: [
      "What AWS cloud services do you use?",
      "What cloud platforms or AWS tools does he know?",
      "How does he deploy applications on AWS?",
      "Does he have experience with EC2, S3, or RDS?",
      "Tell me about his AWS experience",
    ],
    answer:
      "He deploys and manages web applications on AWS using **EC2** (virtual server hosting), **S3** (cloud object storage), and **RDS** (managed relational databases).",
    moreDetails:
      "During his internship at Mist Software Solutions, he deployed full-stack web applications on EC2, configured S3 storage, and connected Python Flask backends to MySQL on AWS RDS. He also holds AWS & Cloud Computing certifications.",
    followUps: [
      "Tell me about his internship",
      "Tell me about the Stocksense project",
      "What certifications does he have?",
    ],
  },
  {
    id: "experience",
    questions: [
      "Tell me about his internship",
      "What is your work or internship experience?",
      "Where has he worked or interned?",
      "Tell me about his internship at Mist Software Solutions",
      "Does he have industry experience?",
    ],
    answer:
      "He worked as a **Full Stack / Cloud Developer Intern** at **Mist Software Solutions** (June 2026 – July 2026), where he:\n• Built MERN stack features and REST API endpoints connecting React to Node.js/Express.\n• Deployed applications on AWS using EC2, S3, and RDS.\n• Built and deployed Stocksense using Python Flask and MySQL on AWS RDS.",
    moreDetails:
      "In Stocksense during this internship, he implemented JWT authentication, role-based access control, transaction logging, and automated low-stock alerts across 100+ tracked inventory items.",
    followUps: [
      "Tell me about the Stocksense project",
      "What AWS cloud services does he use?",
      "Is he suitable for Full Stack Developer role?",
    ],
  },
  {
    id: "projects-overview",
    questions: [
      "Tell me about his projects",
      "What projects have you built?",
      "What is in his portfolio?",
      "Show me his notable work",
    ],
    answer:
      "His featured portfolio projects include:\n• **MockVoice** – AI-Powered Mock Interview Platform (React, Express, MongoDB, FastAPI, Faster-Whisper)\n• **Stocksense** – Cloud-Based Inventory Management System (React, Flask, MySQL, AWS RDS)\n• **Uyir** – Stray Animal Rescue Platform (MERN stack)\n• **LocalLens** – Local Business Discovery Platform (JavaScript, Geolocation API)",
    moreDetails:
      "You can browse architecture, challenges, and GitHub repositories for each project on the Projects page (github.com/cloud-dev004).",
    followUps: [
      "What is MockVoice AI Interview Coach?",
      "Tell me about the Stocksense project",
      "Tell me about the Uyir project",
    ],
  },
  {
    id: "project-mockvoice",
    questions: [
      "What is MockVoice AI Interview Coach?",
      "Tell me about the MockVoice project",
      "What is MockVoice?",
      "Explain his AI mock interview platform",
      "How does MockVoice work?",
    ],
    answer:
      "**MockVoice** (2025) is a voice-based AI mock interview platform built with **React**, **Node.js/Express**, **MongoDB**, and a **Python FastAPI** microservice using **Faster-Whisper** for speech-to-text transcription and a pretrained ML model for answer relevance evaluation.",
    moreDetails:
      "It supports candidate authentication, practice-session history tracking, role-based interview rounds, and an automated HR/recruiter evaluation workflow. Source code: github.com/cloud-dev004",
    followUps: [
      "Tell me about the Stocksense project",
      "What backend frameworks does he use?",
      "Tell me about his projects",
    ],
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
      "**Stocksense** (2024) is a cloud-based inventory management platform built during his internship at Mist Software Solutions using **React**, **Python Flask**, **JWT authentication**, and **MySQL hosted on AWS RDS**.",
    moreDetails:
      "Key capabilities include real-time inventory and sales dashboards, admin transaction logging, role-based access control, and automated low-stock alerts across 100+ items. GitHub: github.com/cloud-dev004/Stocksense",
    followUps: [
      "What AWS cloud services does he use?",
      "Tell me about his internship",
      "What is MockVoice AI Interview Coach?",
    ],
  },
  {
    id: "project-uyir",
    questions: [
      "Tell me about the Uyir project",
      "What is Uyir?",
      "Explain the stray animal rescue platform",
    ],
    answer:
      "**Uyir** (2024) is a full-stack MERN community platform deployed on Netlify that connects citizens and volunteers to report, track, and coordinate stray animal rescues in real time.",
    moreDetails:
      "Citizens can submit rescue incidents with location and image details, while volunteers use a live coordination dashboard backed by Node.js/Express and MongoDB. Live: uyir-animal-rescue-platform.netlify.app",
    followUps: [
      "Tell me about the LocalLens project",
      "Tell me about his projects",
    ],
  },
  {
    id: "project-locallens",
    questions: [
      "Tell me about the LocalLens project",
      "What is LocalLens?",
      "Explain the local business discovery web app",
    ],
    answer:
      "**LocalLens** (2024) is a lightweight frontend directory web application built with **JavaScript**, **HTML5**, **CSS3**, and the browser **Geolocation API** to help users quickly discover nearby businesses and services.",
    moreDetails:
      "Designed for fast mobile performance without requiring a native app download, featuring category filtering and neighborhood service lookup.",
    followUps: [
      "Tell me about his projects",
      "What frontend frameworks does he know?",
    ],
  },
  {
    id: "education",
    questions: [
      "Tell me about his education",
      "What is your education and CGPA?",
      "Where did he study?",
      "What degrees and grades does he have?",
      "Which college is he attending for MCA or BSc?",
    ],
    answer:
      "• **MCA (2025 – 2027):** Francis Xavier Engineering College, Tirunelveli — CGPA 8.3\n• **B.Sc Computer Science (2022 – 2025):** St. Xavier's College, Tirunelveli — CGPA 7.8\n• **Higher Secondary (2020 – 2022):** Schaffter Higher Secondary School — 89.83%",
    moreDetails:
      "His academic track in Computer Science and Computer Applications complements his practical internship and cloud deployment experience.",
    followUps: [
      "What certifications does he have?",
      "How many LeetCode problems has he solved?",
      "Where is he now?",
    ],
  },
  {
    id: "certifications",
    questions: [
      "What certifications do you have?",
      "Does he hold any AWS or cloud certifications?",
      "List his certificates",
    ],
    answer:
      "His certifications include:\n• **AWS Cloud Computing** — Udemy (2025)\n• **Cloud Computing** — NPTEL (2026)",
    moreDetails:
      "These certifications back up his practical deployment work with AWS EC2, S3, and RDS during his internship and projects.",
    followUps: [
      "What AWS cloud services does he use?",
      "Tell me about his education",
    ],
  },
  {
    id: "dsa-leetcode",
    questions: [
      "Do you practice Data Structures and Algorithms or LeetCode?",
      "How many LeetCode problems has he solved?",
      "What is his coding problem-solving profile?",
    ],
    answer:
      "Yes — he actively practices Data Structures & Algorithms and has solved **~90 problems on LeetCode** (profile: leetcode.com/u/cloudmani).",
    moreDetails:
      "Alongside DSA practice, he applies clean algorithmic problem solving in backend REST APIs and full-stack feature development.",
    followUps: [
      "What programming languages does he use?",
      "Is he suitable for Full Stack Developer role?",
    ],
  },
  {
    id: "contact",
    questions: [
      "How can I contact him?",
      "How can I contact or hire you?",
      "What is his email, GitHub, or LinkedIn?",
      "How do I reach out to Peratchi Manikandan?",
      "Where are his social media links?",
    ],
    answer:
      "You can reach Peratchi Manikandan via the **Contact** page on this portfolio, or connect directly on **GitHub** (`github.com/cloud-dev004`) and **LinkedIn** linked in the navigation menu and hero section.",
    moreDetails:
      "He is currently open to Full Stack Developer (MERN), Backend, and Cloud/AWS roles and internships.",
    followUps: [
      "Where can I download his resume?",
      "Is he suitable for Full Stack Developer role?",
    ],
  },
  {
    id: "resume",
    questions: [
      "Where can I download his resume?",
      "Where can I download your resume or CV?",
      "How do I get his resume PDF?",
      "Can I view his CV?",
    ],
    answer:
      "You can download his latest resume PDF (`PERATCHI_MANIKANDAN_M.pdf`) directly from the **Download Resume** button in the top-right navigation menu or the CTA section.",
    moreDetails:
      "The resume summarizes his MCA education (8.3 CGPA), Mist Software Solutions internship, MockVoice, Stocksense, MERN stack, and AWS certifications.",
    followUps: ["How can I contact him?", "Tell me about his internship"],
  },
];

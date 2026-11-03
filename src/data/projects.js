import UyirImg from "../assets/Uyir.webp";
import StockSenseImg from "../assets/stocksense.webp";
import MockVoiceImg from "../assets/Mockvoice.svg";

export const projects = [
  {
    id: "mockvoice",
    slug: "mockvoice",
    title: "MockVoice – AI-Powered Mock Interview Platform",
    category: "Full-stack",
    year: "2025",
    role: "Full-Stack Developer",
    description:
      "Voice-based interview practice with candidate authentication, practice-session history, role-based interview rounds, and an automated HR/recruiter evaluation workflow.",
    image: MockVoiceImg,
    imgWidth: 1534,
    imgHeight: 897,
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "FastAPI",
      "Python",
      "Faster-Whisper",
    ],
    challenge:
      "Simulating spoken interviews requires fast transcription of spoken candidate responses and consistent scoring without losing session state or audio context.",
    solution:
      "Built a full-stack platform using React for the interface, Node.js and Express for session management, and MongoDB for candidate history. Integrated a separate Python FastAPI service using Faster-Whisper to transcribe spoken answers and a pretrained ML model to evaluate answer relevance.",
    keyFeatures: [
      "Voice-based interview practice with automated speech transcription",
      "Candidate authentication and practice-session history tracking",
      "Role-based interview rounds with HR/recruiter workflow",
      "FastAPI microservice utilizing Faster-Whisper for speech-to-text",
      "Answer relevance evaluation powered by a pretrained ML model",
    ],
    outcome:
      "Created a working voice-based interview practice platform with dual-service architecture connecting React, Express, MongoDB, and FastAPI.",
    liveUrl: null, // TODO(me): add live demo URL when deployed
    githubUrl: "https://github.com/cloud-dev004",
  },
  {
    id: "stocksense",
    slug: "stocksense",
    title: "Stocksense – Cloud-Based Inventory Management System",
    category: "Cloud",
    year: "2024",
    role: "Full Stack / Cloud Intern",
    description:
      "Inventory tracking platform with JWT authentication, inventory and sales dashboards, and managed MySQL on AWS RDS with automated low-stock alerts.",
    image: StockSenseImg,
    imgWidth: 1534,
    imgHeight: 897,
    tags: ["React", "Flask", "Python", "MySQL", "AWS RDS", "JWT", "REST API"],
    challenge:
      "Tracking inventory across 100+ items manually often leads to delayed restocks, discrepancies, and lack of visibility into inventory transactions.",
    solution:
      "Developed a Python Flask REST backend connecting to a MySQL database hosted on AWS RDS. Implemented JWT authentication, role-based controls, inventory dashboards, and automated low-stock notifications.",
    keyFeatures: [
      "JWT authentication and secure role-based session management",
      "RESTful API endpoints for inventory and sales operations",
      "Real-time dashboards for inventory tracking and sales summaries",
      "Automated low-stock threshold alerts for 100+ items",
      "Admin-controlled activity and transaction logging",
      "Managed relational database hosted on AWS RDS",
    ],
    outcome:
      "Built and deployed Stocksense during my internship at Mist Software Solutions, managing 100+ items with automated low-stock alerts on AWS RDS.",
    liveUrl: null, // TODO(me): add live demo URL when deployed
    githubUrl: "https://github.com/cloud-dev004/Stocksense",
  },
  {
    id: "uyir",
    slug: "uyir",
    title: "Uyir – Stray Animal Rescue Platform",
    category: "Full-stack",
    year: "2024",
    role: "Full-Stack Developer",
    description:
      "Community reporting platform connecting citizens and volunteers to report, track, and coordinate stray animal rescues in real time.",
    image: UyirImg,
    imgWidth: 1897,
    imgHeight: 900,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    challenge:
      "Animal rescue reporting is often fragmented across social media without central tracking of incident locations, rescue status, or volunteer availability.",
    solution:
      "Built a full-stack MERN application enabling citizens to submit rescue reports with incident details and location, with a status dashboard for volunteers to coordinate responses.",
    keyFeatures: [
      "Citizen incident submission with image and location details",
      "Volunteer coordination dashboard with rescue status tracking",
      "RESTful API backend built with Node.js and Express",
      "Persistent report storage and status history in MongoDB",
    ],
    outcome:
      "Deployed on Netlify to provide a centralized reporting and coordination interface for local animal rescue volunteers.",
    liveUrl: "https://uyir-animal-rescue-platform.netlify.app/",
    githubUrl: "https://github.com/cloud-dev004/uyir-animal-rescue-system",
    isMoreProject: true,
  },
  {
    id: "locallens",
    slug: "locallens",
    title: "LocalLens – Local Business Discovery Platform",
    category: "Frontend",
    year: "2024",
    role: "Frontend Developer",
    description:
      "Lightweight web application helping users discover nearby businesses and essential services using browser Geolocation.",
    image: null,
    imgWidth: 1400,
    imgHeight: 933,
    tags: ["JavaScript", "HTML5", "CSS3", "Geolocation API", "REST API"],
    challenge:
      "Users on mobile connections need rapid lookup of neighborhood services without downloading large native applications.",
    solution:
      "Created a client-side directory interface utilizing browser Geolocation APIs, category filtering, and responsive CSS styling for fast mobile loading.",
    keyFeatures: [
      "Browser Geolocation lookup for nearby business discovery",
      "Category-based filtering for essential services",
      "Responsive layout optimized for mobile screens",
    ],
    outcome:
      "Delivered a zero-framework responsive directory interface focused on quick local service lookups.",
    liveUrl: null, // TODO(me): add live demo URL
    githubUrl: "https://github.com/cloud-dev004/locallens",
    isMoreProject: true,
  },
];

export const projectMap = projects.reduce((acc, project) => {
  acc[project.slug] = project;
  return acc;
}, {});

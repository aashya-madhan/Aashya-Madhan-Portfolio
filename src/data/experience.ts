import { Experience } from "~/types/data";

export const experience: Experience[] = [
  {
    id: "exp-vendorsaathi",
    company: "Edunet Foundation · AICTE · IBM SkillsBuild",
    role: "Emerging Technologies Intern",
    period: "12 Oct 2026 - 13 Nov 2026",
    location: "Internship",
    website: "https://drive.google.com/file/d/1JV5d0F8DXekm1WaHMAEwxaz-66fG6GPw/view?usp=sharing",
    highlights: [
      "Built VendorSaathi AI, an AI copilot that generates business profiles, promotional content, and local SEO suggestions for street vendors",
      "Implemented retrieval-augmented generation (RAG) over government scheme PDFs using IBM Granite for scheme-related Q&A",
      "Covered Agentic AI, Cyber Security, and Quantum Computing over the four-week program",
    ],
    techUsed: ["Python", "Streamlit", "IBM Granite", "RAG", "SQLite"],
  },
  {
    id: "research-1",
    company: "IEEE ICC-CNS 2026",
    role: "Research Paper Co-Author",
    period: "June 2026",
    location: "Published",
    website: "https://ieeexplore.ieee.org/document/11606036",
    highlights: [
      'Co-authored \u201CA Hybrid TCN\u2013TabTransformer Framework for Multi-Dataset Campus Placement Prediction\u201D',
      "Contributed to a hybrid deep learning model combining TCN, TabTransformer, and BiLSTM to capture feature relationships in placement datasets",
      "The work was evaluated across multiple datasets and blind testing, achieving 91.84% blind-test accuracy",
    ],
    techUsed: ["Python", "TCN", "TabTransformer", "BiLSTM", "Deep Learning"],
  },
  {
    id: "exp-infosys",
    company: "Infosys Springboard",
    role: "Infosys Springboard Internship 6.0 (B3)",
    period: "15 Sep 2025 - 25 Nov 2025",
    location: "Internship",
    website: "https://drive.google.com/file/d/1ZDu3THgVJ6-qU0PevPHMC_uf_mNQQTKE/view?usp=sharing",
    highlights: [
      "Built SkillBridge, a platform connecting volunteers with NGOs, with role-based accounts for volunteers and organizations",
      "Implemented opportunity management, application tracking, and skill/location-based filtering",
      "Added JWT authentication with protected routes and real-time messaging and notifications using Socket.IO",
    ],
    techUsed: ["React.js", "Node.js", "Express.js", "JWT", "Socket.IO"],
  },
  {
    id: "exp-frontend",
    company: "Edunet Foundation · AICTE · IBM SkillsBuild",
    role: "Frontend Web Development Intern",
    period: "21 Aug 2025 - 30 Sep 2025",
    location: "Internship",
    website: "https://drive.google.com/file/d/1uCl9uC7dpSwjjfGXBrwF_NBpsTDsd6qp/view?usp=sharing",
    highlights: [
      "Built Dishcovery, a responsive recipe finder with cuisine/meal-type search, dietary filters, and detailed recipe views",
      "Focused on responsive layouts, accessible UI, and smooth client-side interactions in vanilla JavaScript",
    ],
    techUsed: ["HTML", "CSS", "JavaScript"],
  },
];

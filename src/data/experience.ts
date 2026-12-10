import { Experience } from "~/types/data";

export const experience: Experience[] = [
  {
    id: "research-1",
    company: "IEEE ICC-CNS 2026",
    role: "Research Paper Co-Author",
    period: "June 2026",
    location: "Published",
    website: "https://ieeexplore.ieee.org/document/11606036",
    highlights: [
      "Co-authored “A Hybrid TCN–TabTransformer Framework for Multi-Dataset Campus Placement Prediction”",
      "Contributed to a hybrid deep learning model combining TCN, TabTransformer, and BiLSTM to capture feature relationships in placement datasets",
      "The work was evaluated across multiple datasets and blind testing, achieving 91.84% blind-test accuracy",
    ],
    techUsed: ["Python", "TCN", "TabTransformer", "BiLSTM", "Deep Learning"],
  },
  {
    id: "exp-vendorsaathi",
    company: "Edunet Foundation · AICTE · IBM SkillsBuild",
    role: "Emerging Technologies Intern",
    period: "12 Oct 2026 - 13 Nov 2026",
    location: "Internship",
    website: "https://drive.google.com/file/d/1JV5d0F8DXekm1WaHMAEwxaz-66fG6GPw/view?usp=sharing",
    highlights: [
      "Completed a four-week Emerging Technologies internship covering Agentic AI, Cyber Security, and Quantum Computing",
      "Developed VendorSaathi AI, an AI-assisted application for street-vendor business profiles, promotional content, local SEO suggestions, and digitalization guidance",
      "Used IBM Granite and retrieval over government PDF documents for scheme-related assistance",
    ],
    techUsed: ["Python", "Streamlit", "IBM Granite", "RAG", "SQLite"],
  },
  {
    id: "exp-infosys",
    company: "Infosys Springboard",
    role: "Infosys Springboard Internship 6.0 (B3)",
    period: "15 Sep 2025 - 25 Nov 2025",
    location: "Internship",
    website: "https://drive.google.com/file/d/1ZDu3THgVJ6-qU0PevPHMC_uf_mNQQTKE/view?usp=sharing",
    highlights: [
      "Completed the SkillBridge assignment: development of a platform to connect volunteers with NGOs",
      "Project work included role-based accounts, opportunity management, applications, and tracking",
      "Resume-listed implementation work includes JWT authentication, protected routes, skill/location filtering, and Socket.IO messaging and notifications",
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
      "Completed a six-week Front End Web Development internship",
      "Built Dishcovery, an interactive recipe finder with recipe discovery, cuisine and meal-type search, dietary filters, and recipe details",
      "Focused on responsive frontend implementation and user experience",
    ],
    techUsed: ["HTML", "CSS", "JavaScript"],
  },
];

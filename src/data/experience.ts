import { Experience } from "~/types/data";

export const experience: Experience[] = [
  {
    id: "exp-1",
    company: "IEEE ICC-CNS Conference",
    role: "Research Co-Author",
    period: "June 2026",
    location: "Published",
    website: "https://ieeexplore.ieee.org/document/11606036",
    highlights: [
      "Co-authored 'A Hybrid TCN–TabTransformer Framework for Multi-Dataset Campus Placement Prediction', published at IEEE ICC-CNS",
      "Designed a hybrid architecture combining TCN, TabTransformer and BiLSTM to model placement outcomes across multiple datasets",
      "Reached 91% prediction accuracy",
    ],
    techUsed: ["Deep Learning", "TCN", "TabTransformer", "BiLSTM", "Python", "Machine Learning"],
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
    website: "https://drive.google.com/file/d/1ZDu3THgVJ6-qU0PevPHMC_uf_mNQQTKE/view?usp=drive_link",
    highlights: [
      "Project: NGO Volunteer Management Application",
      "Cut manual data-entry time by 30% by building component-based React.js interfaces integrated end to end with REST APIs",
      "Delivered across 2 Agile sprints using Git/GitHub, code reviews and CI/CD workflows",
    ],
    techUsed: ["React.js", "Node.js", "REST APIs", "Git", "GitHub", "CI/CD", "Agile/Scrum"],
  },
  {
    id: "exp-3",
    company: "IBM SkillsBuild (Edunet Foundation)",
    role: "Frontend Web Development Intern",
    period: "21 Aug 2025 - 30 Sep 2025",
    location: "Internship",
    website: "https://drive.google.com/file/d/1uCl9uC7dpSwjjfGXBrwF_NBpsTDsd6qp/view?usp=drive_link",
    highlights: [
      "Project: Interactive Recipe-Search Web Application",
      "Reduced page load time by 15% while building 5+ responsive web interfaces",
      "Integrated 3 third-party REST APIs to deliver real-time data in production-facing features",
    ],
    techUsed: ["HTML", "CSS", "JavaScript", "React.js", "REST APIs"],
  },
];

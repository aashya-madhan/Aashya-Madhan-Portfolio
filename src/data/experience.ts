import { Experience } from "~/types/data";

export const experience: Experience[] = [
  {
    id: "exp-1",
    company: "Infosys Springboard",
    role: "Full Stack Development Intern",
    period: "Sep 2025 - Nov 2025",
    location: "Remote",
    website: "https://www.infosys.com/",
    highlights: [
      "Built SkillBridge, an NGO–volunteer platform supporting role-based accounts, opportunity management, applications, and tracking",
      "Implemented JWT authentication, protected routes, skill/location filtering, and Socket.IO-powered real-time messaging and notifications",
    ],
    techUsed: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.IO"],
  },
  {
    id: "exp-2",
    company: "Edunet Foundation (IBM SkillsBuild)",
    role: "Emerging Technologies Intern",
    period: "Oct 2026 - Nov 2026",
    location: "Remote",
    website: "https://skillsbuild.org/",
    highlights: [
      "Created VendorSaathi AI to help street vendors generate business profiles, promotional content, local SEO suggestions, and digitalization guidance",
      "Integrated IBM Granite with a RAG pipeline over government PDFs to provide context-grounded scheme information and multilingual assistance",
    ],
    techUsed: ["Python", "Streamlit", "IBM Granite", "RAG", "SQLite"],
  },
];

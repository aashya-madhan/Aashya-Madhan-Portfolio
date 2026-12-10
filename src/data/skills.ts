import { SkillCategory } from "~/types/data";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons";
const SI = "https://cdn.simpleicons.org";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: `${DI}/python/python-original.svg` },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg` },
      // SQL badge uses white MySQL icon for visibility on dark background
      { name: "SQL", icon: `${SI}/mysql/FFFFFF` },
      { name: "HTML", icon: `${DI}/html5/html5-original.svg` },
      { name: "CSS", icon: `${DI}/css3/css3-original.svg` },
    ],
  },
  {
    category: "Development",
    skills: [
      { name: "React.js", icon: `${DI}/react/react-original.svg` },
      { name: "Tailwind CSS", icon: `${DI}/tailwindcss/tailwindcss-original.svg` },
      { name: "Node.js", icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express.js", icon: `${SI}/express/FFFFFF` },
      { name: "Flask", icon: `${SI}/flask/FFFFFF` },
      { name: "REST APIs", icon: `${SI}/swagger/85EA2D` },
      { name: "Streamlit", icon: `${SI}/streamlit/FF4B4B` },
    ],
  },
  {
    category: "Databases & Tools",
    skills: [
      { name: "MongoDB", icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: "MySQL", icon: `${SI}/mysql/FFFFFF` },
      { name: "PostgreSQL", icon: `${DI}/postgresql/postgresql-original.svg` },
      { name: "SQLite", icon: `${SI}/sqlite/FFFFFF` },
      { name: "Git", icon: `${DI}/git/git-original.svg` },
      { name: "GitHub", icon: `${SI}/github/FFFFFF` },
      { name: "Postman", icon: `${SI}/postman/FF6C37` },
    ],
  },
  {
    category: "Technologies & Methodologies",
    skills: [
      { name: "JWT Authentication", icon: `${SI}/jsonwebtokens/D63AFF` },
      { name: "Socket.IO", icon: `${SI}/socketdotio/FFFFFF` },
      {
        name: "IBM watsonx.ai",
        // Using bright white for visibility on dark background
        icon: "https://api.iconify.design/simple-icons/ibm.svg?color=%23ffffff",
      },
      {
        name: "IBM Granite",
        // Using a lighter blue for better contrast on dark background
        icon: "https://api.iconify.design/simple-icons/ibm.svg?color=%2378A9FF",
      },
      { name: "TensorFlow", icon: `${DI}/tensorflow/tensorflow-original.svg` },
      {
        name: "RAG",
        icon: "https://api.iconify.design/lucide/database-zap.svg?color=%23ffffff",
      },
      { name: "Agile/Scrum", icon: `${SI}/jira/0052CC` },
    ],
  },
];

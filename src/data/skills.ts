import { SkillCategory } from "~/types/data";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: `${DI}/python/python-original.svg` },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg` },
      { name: "SQL", icon: `${DI}/mysql/mysql-original.svg` },
      { name: "HTML", icon: `${DI}/html5/html5-original.svg` },
      { name: "CSS", icon: `${DI}/css3/css3-original.svg` },
    ],
  },
  {
    category: "Development",
    skills: [
      { name: "React.js", icon: `${DI}/react/react-original.svg` },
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
      { name: "MySQL", icon: `${DI}/mysql/mysql-original.svg` },
      { name: "SQLite", icon: `${SI}/sqlite/003B57` },
      { name: "Git", icon: `${DI}/git/git-original.svg` },
      { name: "GitHub", icon: `${SI}/github/FFFFFF` },
      { name: "Postman", icon: `${SI}/postman/FF6C37` },
    ],
  },
  {
    category: "Technologies & Methodologies",
skills: [
  { name: "JWT Authentication", icon: `${SI}/jsonwebtokens/D63AFF` },
  { name: "Socket.IO", icon: `${SI}/socketdotio/010101` },

  {
    name: "IBM watsonx.ai",
    icon: "https://api.iconify.design/simple-icons/ibm.svg?color=%23ffffff"
  },
  {
    name: "IBM Granite",
    icon: "https://api.iconify.design/simple-icons/ibm.svg?color=%2300A3E0"
  },

  { name: "RAG", icon: `${DI}/python/python-original.svg` },
  { name: "Agile/Scrum", icon: `${SI}/jira/0052CC` },

  {
    name: "Code Reviews",
    icon: "https://api.iconify.design/lucide/git-pull-request.svg?color=%23ffffff"
  },

  { name: "Version Control", icon: `${DI}/git/git-original.svg` },
    ],
  },
];

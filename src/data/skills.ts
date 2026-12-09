import { SkillCategory } from "~/types/data";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: `${DI}/python/python-original.svg` },
      { name: "Java", icon: `${DI}/java/java-original.svg` },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg` },
      { name: "SQL", icon: `${DI}/mysql/mysql-original.svg` },
      { name: "HTML5", icon: `${DI}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${DI}/css3/css3-original.svg` },
    ],
  },
  {
    category: "Web & Backend",
    skills: [
      { name: "React.js", icon: `${DI}/react/react-original.svg` },
      { name: "Node.js", icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express.js", icon: `${SI}/express/FFFFFF` },
      { name: "Flask", icon: `${SI}/flask/FFFFFF` },
      { name: "REST APIs", icon: `${SI}/swagger/85EA2D` },
      // JWT icon was black (#000000) and invisible on the dark background
      { name: "JWT", icon: `${SI}/jsonwebtokens/D63AFF` },
    ],
  },
  {
    category: "Databases & Tools",
    skills: [
      { name: "MongoDB", icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: "MySQL", icon: `${DI}/mysql/mysql-original.svg` },
      { name: "SQLite", icon: `${SI}/sqlite/44A1D6` },
      { name: "Git", icon: `${DI}/git/git-original.svg` },
      { name: "GitHub", icon: `${SI}/github/FFFFFF` },
      { name: "Postman", icon: `${SI}/postman/FF6C37` },
      { name: "CI/CD", icon: `${DI}/githubactions/githubactions-original.svg` },
    ],
  },
  {
    category: "AI & Computer Vision",
    skills: [
      { name: "JWT Authentication", icon: `${SI}/jsonwebtokens/D63AFF` },
      { name: "Socket.IO", icon: `${SI}/socketdotio/FFFFFF` },
      { name: "IBM watsonx.ai", icon: `https://cdn.jsdelivr.net/npm/simple-icons@9/icons/ibmwatson.svg`, iconClass: "invert" },
      { name: "IBM Granite", icon: `https://cdn.jsdelivr.net/npm/simple-icons@9/icons/ibmwatson.svg`, iconClass: "invert" },
      { name: "RAG", icon: `${DI}/python/python-original.svg` },
      { name: "Agile/Scrum", icon: `${SI}/jira/2D84FF` },
      { name: "Code Reviews", icon: `${SI}/github/FFFFFF` },
      { name: "Version Control", icon: `${DI}/git/git-original.svg` },
    ],
  },
];

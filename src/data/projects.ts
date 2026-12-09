import { Project } from "~/types/data";

export const projects: Project[] = [
  {
    id: "safepulse",
    title: "SafePulse",
    description:
      "A full-stack personal safety application with secure authentication, emergency contact management, and real-time location sharing. A countdown-based emergency-alert workflow uses server-side logic to trigger email notifications to trusted contacts.",
    techStack: ["React.js", "Node.js", "Express.js", "JWT", "bcrypt", "Geolocation API", "Leaflet", "Resend API"],
    githubUrl: "https://github.com/aashya-madhan/SafePulse",
    liveUrl: "https://safe-pulse-chi.vercel.app",
    image: "/projects/safepulse.jpg",
    featured: true,
    highlights: [
      {
        icon: "Shield",
        label: "Secure Authentication",
        detail: "JWT-based authentication with bcrypt password hashing",
      },
      {
        icon: "MapPin",
        label: "Location Sharing",
        detail: "Browser geolocation with an interactive map",
      },
      {
        icon: "Bell",
        label: "Emergency Alerts",
        detail: "Countdown-based alerts sent through the Resend API",
      },
      {
        icon: "Users",
        label: "Contact Management",
        detail: "Manage trusted emergency contacts",
      },
    ],
    screenshots: [
      "/projects/safepulse-1.jpg",
      "/projects/safepulse-2.jpg",
      "/projects/safepulse-3.jpg",
    ],
    modalContent: {
      introduction: "A personal safety check-in application for people who want an automated way to notify trusted contacts if they do not check in on time.",
      problemStatement: "Manually communicating a safety status can be unreliable when someone is travelling, commuting, exercising, or spending time alone.",
      contribution: "Built the application with a React frontend and Node.js/Express backend, including authentication, safety-session workflows, location updates, emergency contact management, and email alerts.",
      features: [
        "JWT-based signup and login with bcrypt password hashing",
        "Safety countdown with check-in and extension workflows",
        "Browser geolocation updates and an interactive map",
        "Emergency alert workflow when a session expires",
        "Panic SOS and trusted-contact email notifications through Resend",
        "Session history and profile management",
      ],
    },
  },
  {
    id: "prepforge",
    title: "PrepForge",
    description:
      "A placement-preparation platform organizing technical and non-technical interview questions across multiple domains. Includes a resume analyzer that matches candidate profiles against job-description keywords and generates personalized feedback.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/aashya-madhan/PrepForge",
    liveUrl: "https://prep-forge-sand.vercel.app",
    image: "/projects/prepforge.jpg",
    featured: true,
    highlights: [
      {
        icon: "BookOpen",
        label: "Interview Preparation",
        detail: "Organized technical and non-technical questions",
      },
      {
        icon: "Target",
        label: "Resume Matching",
        detail: "Compare candidate profiles with job-description keywords",
      },
      {
        icon: "Brain",
        label: "Personalized Feedback",
        detail: "Feedback based on the resume and role match",
      },
    ],
    screenshots: [
      "/projects/prepforge-1.jpg",
      "/projects/prepforge-2.jpg",
      "/projects/prepforge-3.jpg",
    ],
    modalContent: {
      introduction: "A placement-preparation platform that brings interview practice and resume-to-job-description analysis into one application.",
      problemStatement: "Interview preparation resources can be scattered, and candidates may not know which skills or keywords are relevant to a particular job description.",
      contribution: "Built the full-stack platform with a React frontend, Node.js backend, and MongoDB data storage, including the question organization and resume-analysis workflow.",
      features: [
        "Technical and non-technical interview question organization",
        "Question content across multiple domains",
        "Resume analysis against job-description keywords",
        "Personalized feedback based on the match",
      ],
    },
  },
  {
    id: "vendorsaathi-ai",
    title: "VendorSaathi AI",
    description:
      "An AI-powered growth copilot for street vendors that generates business profiles, promotional content, local SEO suggestions, and digitalization checklists. Uses retrieval over government PDFs with IBM Granite to answer scheme-related questions.",
    techStack: ["Python", "Streamlit", "IBM Granite", "RAG", "SQLite"],
    githubUrl: "https://github.com/aashya-madhan/VendorSaathi_AI",
    liveUrl: "https://vendorsaathi-ai.streamlit.app/",
    image: "",
    featured: true,
    highlights: [
      {
        icon: "Store",
        label: "Business Support",
        detail: "Generate profiles and promotional content for vendors",
      },
      {
        icon: "Search",
        label: "Local SEO Suggestions",
        detail: "Suggestions to improve local business discoverability",
      },
      {
        icon: "FileSearch",
        label: "Government Scheme RAG",
        detail: "Retrieve relevant information from government PDFs",
      },
      {
        icon: "Languages",
        label: "Multilingual Assistance",
        detail: "Scheme guidance in multiple languages",
      },
    ],
    screenshots: [],
    modalContent: {
      introduction: "An AI-powered growth copilot designed to help street vendors create a digital business presence and explore relevant government schemes.",
      problemStatement: "Street vendors may need accessible guidance to promote their businesses and understand government support schemes.",
      contribution: "Built a Streamlit application using IBM Granite and retrieval over government PDF documents, alongside tools for business profile generation and promotional content.",
      features: [
        "Business profile generation",
        "Promotional content generation",
        "Local SEO suggestions",
        "Digitalization checklists",
        "Retrieval-augmented answers over government PDFs",
        "Multilingual scheme assistance",
      ],
    },
  },
];

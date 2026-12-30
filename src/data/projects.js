
const projects = [
  // 1. BHUME
  {
    id: 1,
    title: "BhuMe",
    category: "Geospatial AI",
    year: "2026",
    rating: "Featured",
    status: "Completed",

    description:
      "A geospatial boundary-correction project using Python and geospatial processing tools to improve cadastral plot boundary alignment.",

    objective:
      "Improve cadastral plot boundary correction through geospatial data processing, spatial analysis and prediction.",

    features: [
      "Cadastral plot data processing",
      "Geospatial boundary analysis",
      "Prediction generation for plot corrections",
      "Flagging plots for manual review"
    ],

    tech: ["Python", "GeoPandas", "Rasterio", "Shapely"],

    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",

    github: "https://github.com/bhavith-30/bhume-submission",
    demo: null
  },

  // 2. REDPOOL
  {
    id: 2,
    title: "Redpool",
    category: "Open Source",
    year: "2026",
    rating: "Featured",
    status: "Open Source Contribution",

    description:
      "An open-source Redfish API proxy that normalizes hardware management responses across different vendors. My work is based on a fork of the Asama AI Labs project.",

    objective:
      "Contribute to improving cross-vendor consistency in Redfish hardware management API responses.",

    features: [
      "Redfish API proxy",
      "Vendor response normalization",
      "Hardware management API testing",
      "Open-source code contributions"
    ],

    tech: ["Python", "Redfish API", "Testing", "Git"],

    poster:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",

    github: "https://github.com/bhavith-30/redpool",
    demo: null
  },

  // 3. SMART ENERGY
  {
    id: 3,
    title: "Smart Energy",
    category: "Data Analytics",
    year: "2025",
    rating: "Popular",
    status: "Project",

    description:
      "An intelligent electricity consumption analysis and prediction system designed to help understand household energy usage.",

    objective:
      "Analyze household electricity consumption and help users understand and predict energy usage.",

    features: [
      "Electricity bill upload and data extraction",
      "Electricity data cleaning",
      "Appliance-wise consumption analysis",
      "Energy trend visualization",
      "Consumption prediction"
    ],

    tech: ["Python", "Flask", "Machine Learning", "Pandas"],

    poster:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600",

    github: null,
    demo: null
  },

  // 4. STUDYBRAINS
  {
    id: 4,
    title: "StudyBrains",
    category: "Web Development",
    year: "2025",
    rating: "Popular",
    status: "Project",

    description:
      "A study partner finder application that helps students discover compatible study partners and collaborate academically.",

    objective:
      "Help students connect with other learners based on their study preferences and academic interests.",

    features: [
      "User registration and login",
      "Study preference management",
      "Study partner discovery",
      "Subject-based connections",
      "Chat functionality"
    ],

    tech: ["Python", "SQLite", "JavaScript", "HTML", "CSS"],

    poster:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600",

    github: null,
    demo: null
  },

  // 5. SUPER APP
  {
    id: 5,
    title: "Super App",
    category: "Frontend",
    year: "2025",
    rating: "Trending",
    status: "Project",

    description:
      "A multi-feature application combining everyday tools such as weather, news, notes, timers and entertainment.",

    objective:
      "Bring multiple useful digital tools together in a single, convenient application.",

    features: [
      "Weather updates",
      "News updates",
      "Notes management",
      "Timer functionality",
      "Movie information search",
      "Category-based application experience"
    ],

    tech: ["React", "Vite", "JavaScript", "API"],

    poster:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600",

    github: null,
    demo: null
  },

  // 6. UNION BUDGET ANALYSIS
  {
    id: 6,
    title: "Union Budget Analysis",
    category: "Data Analytics",
    year: "Not specified",
    rating: "Featured",
    status: "Tableau Dashboard Project",

    description:
      "A Tableau dashboard project exploring India's Union Budget through data visualization. The repository includes a packaged Tableau workbook.",

    objective:
      "Explore and communicate India's Union Budget information through interactive data visualization.",

    features: [
      "Packaged Tableau workbook",
      "Budget data visualization",
      "Interactive dashboard analysis",
      "Visual presentation of budget information"
    ],

    tech: ["Tableau", "Data Analysis", "Data Visualization"],

    poster:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",

    github:
      "https://github.com/bhavith-30/Union-Budget-Tableau-Project",

    demo: null
  },

  // 7. LANGUAGE TRANSLATOR
  {
    id: 7,
    title: "Language Translator",
    category: "AI / NLP",
    year: "2026",
    rating: "In Development",
    status: "In Development",

    description:
      "A browser-based language translation project using web technologies and a translation API.",

    objective:
      "Explore language translation functionality through a browser-based application.",

    features: [
      "Language translation interface",
      "Multiple-language translation concept",
      "Browser-based application",
      "Translation API integration"
    ],

    tech: ["HTML", "CSS", "JavaScript", "Google Translate API"],

    poster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",

    github:
      "https://github.com/bhavith-30/Language-transalator",

    demo: null
  },

  // 8. HINDI ASR
  {
    id: 8,
    title: "Hindi ASR",
    category: "AI / NLP",
    year: "Not specified",
    rating: "AI Project",
    status: "Project",

    description:
      "A Hindi Automatic Speech Recognition project focused on converting spoken Hindi into text.",

    objective:
      "Explore automatic speech recognition for converting Hindi speech into written text.",

    tech: ["Python", "Speech Recognition", "NLP"],

    poster:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600",

    github: null,
    demo: null
  },

  // 9. MALARIA DETECTION
  {
    id: 9,
    title: "Malaria Detection",
    category: "Machine Learning",
    year: "Not specified",
    rating: "AI Project",
    status: "Project",

    description:
      "A machine-learning-based application developed around malaria detection.",

    objective:
      "Explore the application of machine learning techniques to malaria detection.",

    tech: ["Python", "Machine Learning"],

    poster:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",

    github: null,
    demo: null
  },

  // 10. COLLABORATIVE KANBAN
  {
    id: 10,
    title: "Collaborative Kanban",
    category: "Web Development",
    year: "2026",
    rating: "Development",
    status: "Development Project",

    description:
      "A collaborative task management application with a React frontend and FastAPI backend.",

    objective:
      "Develop a collaborative application for organizing projects and managing tasks.",

    features: [
      "React-based frontend",
      "FastAPI backend",
      "Project management",
      "Task management",
      "REST API integration"
    ],

    tech: ["React", "FastAPI", "Python", "JavaScript"],

    poster:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600",

    github: null,
    demo: null
  },

  // 11. MILITARY ASSET MANAGEMENT
  {
    id: 11,
    title: "Military Asset Management",
    category: "Software Development",
    year: "Not specified",
    rating: "Project",
    status: "Project",

    description:
      "A software application project for managing and organizing military assets.",

    objective:
      "Explore software-based management of military asset information.",

    tech: ["SQLite"],

    poster:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",

    github: null,
    demo: null
  },

  // 12. MARKDOWN NOTES APP
  {
    id: 12,
    title: "Markdown Notes App",
    category: "Web Development",
    year: "Not specified",
    rating: "Project",
    status: "Project",

    description:
      "A Markdown notes application repository organized into backend and frontend directories.",

    objective:
      "Develop an application for creating and managing notes using Markdown.",

    features: [
      "Markdown-based notes",
      "Frontend application",
      "Backend application"
    ],

    tech: ["JavaScript", "Markdown", "Frontend", "Backend"],

    poster:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600",

    github:
      "https://github.com/bhavith-30/markdown-notes-app",

    demo: null
  },

  // 13. RECIPE EXTRACTOR
  {
    id: 13,
    title: "Recipe Extractor",
    category: "Software Development",
    year: "Not specified",
    rating: "Project",
    status: "Project",

    description:
      "A project focused on extracting recipe information from content.",

    objective:
      "Explore automated extraction of useful recipe information.",

    poster:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600",

    tech: [],

    github: null,
    demo: null
  },

  // 14. GATE ALERT
  {
    id: 14,
    title: "Gate Alert",
    category: "Software Development",
    year: "2026",
    rating: "MVP",
    status: "MVP",

    description:
      "A minimum viable product developed around gate alert functionality.",

    objective:
      "Build an initial working version of a gate alert solution.",

    poster:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=600",

    tech: [],

    github: null,
    demo: null
  }
];

export default projects;

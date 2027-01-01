export const PENDING_MESSAGE = "Details coming soon.";

export const projectFilters = [
  "All",
  "Featured",
  "Full-Stack",
  "AI/ML",
  "AI Integration",
  "Blockchain",
];

const projects = [
  {
    slug: "experiml",
    name: "ExperiML",
    category: "Full-Stack + AI/ML",
    status: "Completed · Ongoing improvements",
    featured: true,
    featuredOrder: 1,
    visible: true,
    flagship: true,
    architecture: ["React.js", "Express API", "FastAPI", "Scikit-learn"],
    summary:
      "An experiment-centric machine learning workspace connecting datasets, experiment configurations, artifacts and prediction records, with a dedicated ML execution architecture.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "Prisma ORM",
      "Python",
      "Scikit-learn",
    ],
    features: [
      "Dataset management and organization.",
      "Machine learning experiment configuration and versioning.",
      "Designed model training and performance evaluation workflows.",
      "Model artifact management.",
      "Prediction workflows.",
      "Defined application and machine learning service boundaries.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/ExperiML",
      live: null,
    },
    images: [],
    categories: ["Full-Stack", "AI/ML"],
    type: "Personal project",
    tagline: "From datasets to decisions — a structured workspace for machine learning experimentation.",
  },
  {
    slug: "ratenread",
    name: "RateNRead",
    category: "Full-Stack",
    status: "Completed",
    featured: true,
    featuredOrder: 2,
    visible: true,
    summary:
      "A full-stack book discovery and tracking application that helps readers organize their personal libraries, manage reading progress, and keep track of ratings and notes in one place.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Passport.js",
    ],
    features: [
      "Book discovery with search and pagination.",
      "Personalized library management.",
      "Reading progress, ratings and personal notes.",
      "Library filtering and sorting.",
      "Local authentication and Google OAuth 2.0.",
      "Persistent session management using PostgreSQL.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/RateNRead",
      live: "https://rate-n-read.vercel.app/",
    },
    images: [],
    categories: ["Full-Stack"],
    type: "Personal project",
    tagline: "Discover, organize and rediscover your reading journey.",
    flagship: false,
  },
  {
    slug: "hrms",
    name: "HRMS",
    category: "Full-Stack",
    status: "In development",
    featured: true,
    featuredOrder: 3,
    visible: true,
    summary:
      "A modular MERN-based HR management system designed around a unified employee experience, secure authentication and role-based access, with an extensible architecture for organizational workflows.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
    ],
    features: [
      "Modular frontend and backend architecture.",
      "Unified authentication across organizational roles.",
      "Access and refresh token management with rotation.",
      "Role-based and permission-based authorization.",
      "Employee workflows under development.",
    ],
    links: {
      github: null,
      live: null,
    },
    images: [],
    categories: ["Full-Stack"],
    type: "Professional team project",
    plannedFeatures: ["Attendance and daily work reporting modules as part of the evolving employee scope."],
    tagline: "A modular foundation for modern workforce management.",
    flagship: false,
  },
  {
    slug: "careconnect",
    name: "CareConnect",
    category: "Full-Stack + AI/ML + AI Integration + Blockchain",
    categories: ["Full-Stack", "AI/ML", "AI Integration", "Blockchain"],
    type: "Hackathon team project",
    status: "Prototype",
    featured: false,
    featuredOrder: null,
    flagship: false,
    visible: true,
    tagline:
      "Connecting healthcare management with intelligent assistance and blockchain-based records.",
    summary:
      "An integrated healthcare management platform combining doctor appointment booking, hospital administration, AI-powered lung cancer assistance and blockchain-based patient record management. Developed collaboratively during the ODOOxCHARUSAT Hackathon, the platform explores how emerging technologies can support healthcare workflows.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "MySQL",
      "Python",
      "Machine Learning",
      "Image Analysis",
      "Gemini API",
      "Blockchain",
      "MetaMask",
      "Selenium",
    ],
    features: [
      "Doctor appointment booking and management.",
      "Hospital and patient management workflows.",
      "Lung cancer-focused chatbot powered by Gemini API.",
      "Experimental lung cancer prediction using 14 input parameters; not a clinically validated diagnostic system.",
      "Medical report image analysis.",
      "Blockchain-based patient and medical report management.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/ODOOxCHARUSAT",
      live: null,
    },
    images: [],
  },
  {
    slug: "imagitext",
    name: "ImagiText",
    category: "Full-Stack + AI Integration",
    categories: ["Full-Stack", "AI Integration"],
    type: "Personal project",
    status: "Completed",
    featured: false,
    featuredOrder: null,
    flagship: false,
    visible: true,
    tagline: "Turning words into visuals through AI.",
    summary:
      "An AI-powered SaaS application that transforms text prompts into images through an intuitive interface, featuring a credit-based usage system and integrated payments for purchasing additional generation credits.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clipdrop API",
      "Razorpay",
    ],
    features: [
      "AI-powered text-to-image generation using Clipdrop.",
      "User registration and authentication.",
      "Five complimentary credits for new users.",
      "Credit-based image generation.",
      "Additional credit purchases through Razorpay.",
      "Full-stack SaaS application architecture.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/ImagiText",
      live: "https://imagi-text-eight.vercel.app/",
    },
    images: [],
  },
  {
    slug: "bggone",
    name: "Bg Gone",
    category: "Full-Stack + AI Integration",
    categories: ["Full-Stack", "AI Integration"],
    type: "Personal project",
    status: "Completed",
    featured: false,
    featuredOrder: null,
    flagship: false,
    visible: true,
    tagline: "Remove backgrounds. Keep what matters.",
    summary:
      "An AI-powered SaaS application that simplifies image background removal through an intuitive interface, combining automated image processing with a credit-based usage system and integrated payments.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clipdrop API",
      "Razorpay",
    ],
    features: [
      "Automated image background removal using Clipdrop.",
      "Image upload and processing workflow.",
      "User registration and authentication.",
      "Five complimentary credits for new users.",
      "Credit-based image processing.",
      "Razorpay integration for purchasing additional credits.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/Bg-Gone",
      live: "https://bg-gone-front.vercel.app/",
    },
    images: [],
  },
  {
    slug: "meal-matrix",
    name: "Meal Matrix",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    type: "Personal project",
    status: "Completed",
    featured: false,
    featuredOrder: null,
    flagship: false,
    visible: true,
    tagline: "Connecting food discovery, ordering and restaurant management.",
    summary:
      "A full-stack food delivery application that connects customers with restaurant management through an integrated platform for menu browsing, cart management, online payments and order administration.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe"],
    features: [
      "Food discovery and menu browsing.",
      "Shopping cart management.",
      "Online ordering workflow.",
      "Stripe payment integration.",
      "Administrative dashboard.",
      "Food item and menu management.",
      "Order tracking and administration.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/Meal-Matrix",
      live: "https://meal-matrix-fontend.vercel.app/",
    },
    images: [],
  },
  {
    slug: "tickety",
    name: "Tickety",
    category: "Full-Stack + Blockchain",
    categories: ["Full-Stack", "Blockchain"],
    type: "Academic team project",
    status: "Prototype",
    featured: false,
    featuredOrder: null,
    flagship: false,
    visible: true,
    tagline: "Movie ticket booking with blockchain-backed authenticity.",
    summary:
      "A full-stack movie ticket booking platform that combines conventional online booking workflows with blockchain-based ticket verification. The application explores how decentralized verification can establish ticket authenticity and reduce the risk of ticket duplication and fraud.",
    technologies: [
      "React.js",
      "Java",
      "Spring Boot",
      "MySQL",
      "Blockchain",
      "MetaMask",
      "Selenium",
    ],
    features: [
      "Movie discovery and browsing.",
      "Movie ticket booking workflows.",
      "Booking and ticket management.",
      "Blockchain-based ticket authenticity verification.",
      "Mechanisms designed to reduce ticket duplication and fraud.",
    ],
    links: {
      github: "https://github.com/Dhairya-Dave-0204/Tickety",
      live: null,
    },
    images: [],
  },
  {
    slug: "aqi",
    name: "AQI Smart Route Prediction",
    category: "AI/ML",
    status: "In development",
    featured: false,
    featuredOrder: null,
    visible: true,
    summary:
      "A data-driven project exploring air quality prediction and pollution-aware route planning through exploratory data analysis, regression model comparison, hyperparameter tuning and leakage-aware evaluation.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-learn",
      "Linear Regression",
      "Random Forest",
      "XGBoost",
    ],
    features: [
      "Exploratory analysis of air quality datasets.",
      "Data preprocessing and feature engineering.",
      "Linear Regression, Random Forest and XGBoost model comparison.",
      "Hyperparameter optimization.",
      "Data leakage prevention.",
      "Evaluation using MAE, MSE, RMSE and R².",

    ],
    links: {
      github: null,
      live: null,
    },
    images: [],
    categories: ["AI/ML"],
    type: "Professional project",
    plannedFeatures: ["Explore pollution-aware route recommendation; an operational route system is not yet confirmed."],
    tagline: "Exploring smarter routes through air quality intelligence.",
    flagship: false,
  },
];

export const getVisibleProjects = () => projects.filter((p) => p.visible);

export const getFeaturedProjects = () =>
  getVisibleProjects()
    .filter((p) => p.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);

export const getProjectBySlug = (slug) =>
  getVisibleProjects().find((p) => p.slug === slug);

export const getCategories = () => projectFilters.slice(2);

export const getFilteredProjects = (filter = "All") => {
  if (filter === "All") return getVisibleProjects();
  if (filter === "Featured") return getFeaturedProjects();
  return getVisibleProjects().filter((p) => p.categories.includes(filter));
};

export const getNextProject = (slug) => {
  const list = getVisibleProjects();
  return list[(list.findIndex((p) => p.slug === slug) + 1) % list.length];
};

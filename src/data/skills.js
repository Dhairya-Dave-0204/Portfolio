export const disciplines = [
  {
    title: "Full-Stack Development",
    text: "Building complete web applications, from responsive interfaces and secure APIs to databases, authentication and maintainable backend systems.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    text: "Turning data into practical solutions through exploratory analysis, model development, evaluation, optimization and application integration.",
  },
];

export const coreDisciplines = [
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description:
      "Building complete applications across interfaces, APIs, databases, authentication and business logic.",
    ecosystem: "MERN · PERN",
    projects: "RateNRead · HRMS · ExperiML",
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Working with data, developing predictive models, evaluating performance and integrating machine learning into applications.",
    ecosystem: "Python · Scikit-learn",
    projects: "ExperiML · AQI Smart Route Prediction",
  },
];

export const fullStackSkills = [
  {
    id: "frontend",
    title: "Frontend development",
    description:
      "Building responsive, interactive and maintainable user interfaces.",
    technologies: [
      "React.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React Router",
      "Framer Motion",
      "Responsive Design",
    ],
    projects: "RateNRead · ExperiML · HRMS · Portfolio",
  },
  {
    id: "backend",
    title: "Backend development",
    description:
      "Developing structured APIs, server-side functionality and application business logic.",
    technologies: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Middleware",
      "Prisma ORM",
      "Spring Boot",
    ],
    projects: "ExperiML · RateNRead · HRMS · CareConnect · Tickety",
  },
  {
    id: "databases",
    title: "Databases & data modelling",
    description:
      "Designing relational and document-based databases for application requirements.",
    technologies: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL",
      "Relational Modelling",
      "Schema Design",
    ],
    projects: "RateNRead · ExperiML · HRMS · CareConnect",
  },
  {
    id: "auth",
    title: "Authentication & authorization",
    description:
      "Implementing secure user authentication, session management and access control.",
    technologies: [
      "JWT",
      "Access & Refresh Tokens",
      "Passport.js",
      "Google OAuth 2.0",
      "Session Authentication",
      "RBAC",
    ],
    projects: "HRMS · RateNRead",
  },
  {
    id: "integrations",
    title: "Application & payment integrations",
    description:
      "Connecting applications with external services, payment gateways and third-party APIs.",
    technologies: ["Third-party APIs", "Razorpay", "Stripe"],
    projects: "ImagiText · Bg Gone · Meal Matrix",
  },
  {
    id: "blockchain",
    title: "Applied blockchain integration",
    description:
      "Practical exposure to blockchain-based record management and ticket verification through collaborative prototypes.",
    technologies: [
      "Blockchain Fundamentals",
      "MetaMask",
      "Blockchain-based Verification",
    ],
    projects: "CareConnect · Tickety",
  },
];

export const machineLearningSkills = [
  {
    id: "analysis",
    title: "Data analysis & visualization",
    description:
      "Understanding datasets, identifying patterns and communicating insights through exploratory analysis.",
    technologies: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis",
      "Statistical Analysis",
    ],
  },
  {
    id: "preprocessing",
    title: "Data preprocessing & feature engineering",
    description:
      "Preparing raw datasets for reliable machine learning workflows.",
    technologies: [
      "Missing Value Handling",
      "Categorical Encoding",
      "Feature Scaling",
      "Feature Selection",
      "Data Transformation",
      "Train-Test Splitting",
    ],
  },
  {
    id: "models",
    title: "Machine learning",
    description:
      "Developing predictive models for regression, classification and clustering problems.",
    technologies: [
      "Scikit-learn",
      "Linear Regression",
      "Logistic Regression",
      "Decision Trees",
      "Random Forest",
      "XGBoost",
      "Ridge & Lasso",
      "KNN",
      "SVM",
      "K-Means",
    ],
  },
  {
    id: "evaluation",
    title: "Model evaluation & optimization",
    description:
      "Comparing models, improving performance and establishing reliable evaluation practices.",
    technologies: [
      "Cross-validation",
      "Hyperparameter Tuning",
      "Grid Search",
      "Randomized Search",
      "Regression Metrics",
      "Classification Metrics",
      "Data Leakage Prevention",
    ],
  },
  {
    id: "workflows",
    title: "ML workflows & application integration",
    description:
      "Bringing machine learning functionality into structured and usable software applications.",
    technologies: [
      "ML Pipelines",
      "Model Serialization",
      "Experiment Tracking",
      "Dataset Management",
      "Model Artifacts",
      "Prediction Workflows",
      "FastAPI",
    ],
  },
  {
    id: "ai-services",
    title: "AI service integration",
    description:
      "Integrating existing AI services for conversational assistance, image generation and automated image processing.",
    technologies: [
      "Gemini API",
      "Clipdrop API",
      "AI-powered Chatbots",
      "Text-to-Image Integration",
      "Image Background Removal",
    ],
    projects: "CareConnect · ImagiText · Bg Gone",
  },
];

export const developerToolkit = [
  {
    id: "languages",
    title: "Programming languages",
    description: "",
    technologies: ["JavaScript (ES6+)", "Python", "Java", "SQL"],
  },
  {
    id: "version-control",
    title: "Version control & collaboration",
    description: "",
    technologies: ["Git", "GitHub"],
  },
  {
    id: "development",
    title: "Development & testing",
    description: "",
    technologies: ["VS Code", "Postman", "Jupyter Notebook", "Vite", "npm"],
  },
  {
    id: "deployment",
    title: "Deployment & hosting",
    description: "",
    technologies: ["Vercel", "Render", "Netlify"],
  },
];

export const skillsInPractice = [
  {
    slug: "experiml",
    name: "ExperiML",
    category: "Full-stack + Machine Learning",
    description:
      "Bringing software engineering and machine learning together through dataset management, experiment tracking, model artifacts and prediction workflows.",
    technologies: "React.js · FastAPI · PostgreSQL · Python · Scikit-learn",
  },
  {
    slug: "ratenread",
    name: "RateNRead",
    category: "Full-stack development",
    description:
      "Building an end-to-end book discovery and tracking application with authentication, database management and interactive user interfaces.",
    technologies: "React.js · Express.js · PostgreSQL · Passport.js",
  },
  {
    slug: "hrms",
    name: "HRMS",
    category: "Software architecture & backend engineering",
    description:
      "Developing a modular organizational management system with secure authentication, authorization and employee workflows.",
    technologies: "React.js · Node.js · MongoDB · JWT · RBAC",
  },
  {
    slug: "aqi",
    name: "AQI Smart Route Prediction",
    category: "Applied machine learning",
    description:
      "Exploring air quality data, comparing regression models and optimizing predictions for pollution-aware route planning.",
    technologies: "Python · Pandas · Scikit-learn · XGBoost",
  },
  {
    slug: "careconnect",
    name: "CareConnect",
    category: "AI integration & collaborative engineering",
    description:
      "Collaborating on a healthcare prototype combining application workflows, experimental machine learning, AI-assisted interaction and blockchain-based records.",
    technologies: "Spring Boot · Python · Gemini API · MySQL",
  },
  {
    slug: "imagitext",
    name: "ImagiText",
    related: [{ slug: "bggone", name: "Bg Gone" }],
    category: "AI-powered SaaS development",
    description:
      "Integrating external image-processing services with authentication, credit-based usage and payment workflows.",
    technologies: "React.js · Node.js · Clipdrop API · Razorpay",
  },
  {
    slug: "tickety",
    name: "Tickety",
    category: "Applied blockchain integration",
    description:
      "Exploring blockchain-based ticket verification within a collaborative movie ticket booking prototype.",
    technologies: "React.js · Spring Boot · MySQL · MetaMask",
  },
];

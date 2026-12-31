export const disciplines = [
  {
    title: "Full-Stack Development",
    text: "Building complete web applications, from responsive interfaces and secure APIs to databases, authentication and maintainable backend systems.",
  },
  {
    title: "Artificial Intelligence & ML",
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
    title: "Artificial Intelligence & ML",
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
    ],
    projects: "ExperiML · RateNRead · HRMS",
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
    projects: "RateNRead · ExperiML · HRMS",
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
    title: "Application integrations",
    description: "Connecting applications with external services and APIs.",
    technologies: ["Third-party APIs", "Razorpay Integration", "Google OAuth"],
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
    technologies: "React · FastAPI · PostgreSQL · Python · Scikit-learn",
  },
  {
    slug: "ratenread",
    name: "RateNRead",
    category: "Full-stack development",
    description:
      "Building an end-to-end book discovery and tracking application with authentication, database management and interactive user interfaces.",
    technologies: "React · Express · PostgreSQL · Passport.js",
  },
  {
    slug: "hrms",
    name: "HRMS",
    category: "Software architecture & backend engineering",
    description:
      "Developing a modular organizational management system with secure authentication, authorization and employee workflows.",
    technologies: "React · Node.js · MongoDB · JWT · RBAC",
  },
  {
    slug: "aqi",
    name: "AQI Smart Route Prediction",
    category: "Applied machine learning",
    description:
      "Exploring air quality data, comparing regression models and optimizing predictions for pollution-aware route planning.",
    technologies: "Python · Pandas · Scikit-learn · XGBoost",
  },
];

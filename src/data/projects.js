export const PENDING_MESSAGE = "Details coming soon.";

// Order here is the order on the Projects page. Filter buttons follow CATEGORY_ORDER.
const CATEGORY_ORDER = [
  "Full-Stack",
  "AI/ML",
  "Full-Stack + AI/ML",
  "Database Engineering",
];

const projects = [
  {
    slug: "experiml",
    name: "ExperiML",
    category: "Full-Stack + AI/ML",
    status: "Personal project",
    featured: true,
    featuredOrder: 1,
    visible: true,
    flagship: true,
    architecture: ["React", "Express API", "FastAPI", "Scikit-learn"],
    summary:
      "A full-stack platform that brings datasets, machine learning experiments, model artifacts and predictions into one structured workflow, bridging software engineering and practical machine learning.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "Python",
      "Scikit-learn",
    ],
    features: [
      "Experiment management and versioning",
      "Dataset management",
      "Model artifact tracking",
      "Python ML pipelines and prediction workflows",
    ],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "ratenread",
    name: "RateNRead",
    category: "Full-Stack",
    status: "Personal project",
    featured: true,
    featuredOrder: 2,
    visible: true,
    summary:
      "A full-stack book discovery and tracking application that helps readers organize their personal libraries, manage reading progress, and keep track of ratings and notes in one place.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Passport.js",
    ],
    features: [
      "Local and Google sign-in with sessions",
      "Debounced search and pagination",
      "Reading status, ratings and notes",
      "Filtering, sorting and REST APIs",
    ],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "hrms",
    name: "HRMS",
    category: "Full-Stack",
    status: "In development, professional team project",
    featured: true,
    featuredOrder: 3,
    visible: true,
    summary:
      "A modular MERN-based HR management system designed around a unified employee experience, secure authentication and role-based access, with an extensible architecture for organizational workflows.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    features: [
      "Shared authentication and role-based access",
      "Access and refresh tokens with rotation",
      "Employee modules, leave and attendance",
    ],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "imagitext",
    name: "Imagitext",
    category: null,
    status: null,
    featured: false,
    featuredOrder: null,
    visible: true,
    summary: "",
    technologies: [],
    features: [],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "bggone",
    name: "Bggone",
    category: null,
    status: null,
    featured: false,
    featuredOrder: null,
    visible: true,
    summary: "",
    technologies: [],
    features: [],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "meal-matrix",
    name: "Meal Matrix",
    category: null,
    status: null,
    featured: false,
    featuredOrder: null,
    visible: true,
    summary: "",
    technologies: [],
    features: [],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "aqi",
    name: "AQI Smart Route Prediction",
    category: "AI/ML",
    status: "Experimental, in development",
    featured: false,
    featuredOrder: null,
    visible: true,
    summary:
      "Air quality analysis and regression model comparison with leakage-aware evaluation.",
    technologies: ["Python", "Linear Regression", "Random Forest", "XGBoost"],
    features: [
      "Exploratory analysis and preprocessing",
      "Hyperparameter tuning",
      "MAE, MSE, RMSE and R² as metrics",
    ],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "ecommerce-db",
    name: "E-commerce Database",
    category: "Database Engineering",
    status: "Database project",
    featured: false,
    featuredOrder: null,
    visible: false,
    summary:
      "MySQL modelling, data generation and performance work aimed at million-record datasets.",
    technologies: ["MySQL", "SQL"],
    features: [
      "Product, order and user schema",
      "Referential integrity",
      "Bulk insertion, query performance and concurrency",
    ],
    links: { github: null, live: null },
    images: [],
  },
  {
    slug: "lms-db",
    name: "LMS Database",
    category: "Database Engineering",
    status: "Database project",
    featured: false,
    featuredOrder: null,
    visible: false,
    summary: "A relational model of a learning management platform.",
    technologies: ["SQL", "relational modelling"],
    features: [
      "Students, instructors, courses and lessons",
      "Enrollments and progress",
      "Examinations and certificate eligibility",
    ],
    links: { github: null, live: null },
    images: [],
  },
];

export const getVisibleProjects = () => projects.filter((p) => p.visible);

export const getFeaturedProjects = () =>
  getVisibleProjects()
    .filter((p) => p.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);

export const getProjectBySlug = (slug) =>
  getVisibleProjects().find((p) => p.slug === slug);

export const getCategories = () => {
  const used = new Set(
    getVisibleProjects()
      .map((p) => p.category)
      .filter(Boolean),
  );
  const extra = [...used].filter((c) => !CATEGORY_ORDER.includes(c));
  return [...CATEGORY_ORDER.filter((c) => used.has(c)), ...extra];
};

export const getNextProject = (slug) => {
  const list = getVisibleProjects();
  return list[(list.findIndex((p) => p.slug === slug) + 1) % list.length];
};

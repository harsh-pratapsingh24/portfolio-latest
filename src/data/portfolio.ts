export const personal = {
  name: "Harsh Pratap Singh",
  initials: "HPS",
  role: "Software Engineer · Full-Stack Developer · AI/ML",
  email: "harshpsingh2005@gmail.com",
  location: "Gurugram, Haryana, India",
  linkedin: "https://www.linkedin.com/in/harshpsingh676767/",
  leetcode: "https://leetcode.com/u/harshps/",
  github: "https://github.com/harsh-pratapsingh24",
  resume: "/resume/harsh-pratap-singh-resume.pdf",
};

export const experience = [
  {
    organization: "Dotnitron Technologies",
    role: "Software Development Engineer Intern",
    period: "Jul 2026 — Aug 2026",
    tag: "SDE / AI Research",
    description:
      "Contributed to software development, research and testing, including exploration of Retrieval-Augmented Generation approaches, product features and application quality.",
    skills: ["RAG", "AI engineering", "Full-stack", "Testing"],
  },
  {
    organization: "VentureX",
    role: "Tech Intern",
    period: "Jun 2026 — Jul 2026",
    tag: "Product Engineering",
    description:
      "Contributed to TicketSync, a full-stack institutional complaint-management platform, with a focus on frontend experience and application functionality.",
    skills: ["Frontend", "UX", "Web platform"],
  },
  {
    organization: "Alumni Association · BML Munjal University",
    role: "Technical Intern",
    period: "Jun 2025 — Jul 2025",
    tag: "Data Engineering",
    description:
      "Digitized and organized 7,000+ alumni records using Python and MySQL, improving data accessibility for engagement initiatives.",
    skills: ["Python", "MySQL", "Data operations"],
  },
  {
    organization: "ACM BMU Student Chapter",
    role: "Extended Executive Committee Member",
    period: "Aug 2024 — Jun 2025",
    tag: "Community",
    description:
      "Participated in organizing technical events, workshops and student engagement initiatives.",
    skills: ["Events", "Technical community"],
  },
];

export const projects = [
  {
    id: "01",
    title: "AegisMind",
    subtitle: "AI mental wellness platform",
    category: "AI/ML",
    description:
      "A comprehensive mental wellness platform combining an AI companion, clinical assessments, and DPI tracking with private journaling, crisis detection, counselor access, and an anonymous peer community.",
    features: [
      "AI companion & real-time crisis detection",
      "DPI tracking, journaling & wellness assessments",
      "Counselor support & anonymous community",
    ],
    stack: [
      "Python",
      "Flask",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "Google OAuth",
      "Random Forest",
    ],
    status: "Local Build",
    accent: "blue",
    repository: "https://github.com/harsh-pratapsingh24/ai-mental-health-surveillance-app",
  },
  {
    id: "02",
    title: "TicketSync",
    subtitle: "Complaint intelligence",
    category: "Full-Stack",
    description:
      "A multi-tenant grievance-resolution workflow connecting students and campus administrators in one responsive system with role-based access and SLA tracking.",
    features: ["Live ticket tracking", "Role-based access", "SLA visibility"],
    stack: ["JavaScript", "Vite", "Firebase", "Firestore", "Tailwind CSS"],
    status: "Live",
    accent: "white",
    live: "https://ticketsync.netlify.app/",
    repository: "https://github.com/harsh-pratapsingh24/TICKETSYNC",
  },
  {
    id: "03",
    title: "DataDetective",
    subtitle: "End-to-end ML workbench",
    category: "AI/ML",
    description:
      "An interactive machine learning workspace unifying automated EDA, data cleaning, feature engineering, multi-algorithm model training with hyperparameter tuning, and experiment tracking.",
    features: [
      "Data Explorer (EDA) & Data Doctor preprocessing",
      "Feature engineering, PCA & polynomial transforms",
      "Model Lab (GridSearchCV, RandomizedSearchCV, Optuna) & experiment exports",
    ],
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Supabase",
    ],
    status: "In Development",
    accent: "blue",
    repository: "https://github.com/harsh-pratapsingh24/datadetective",
  },
  {
    id: "04",
    title: "Stocks Prediction Model",
    subtitle: "Forecasting intelligence",
    category: "AI/ML",
    description:
      "A data application bringing market history, time-series forecasting, and news sentiment analysis into a single research-oriented dashboard.",
    features: [
      "Time-series forecasts",
      "Candlestick views",
      "Sentiment analysis",
    ],
    stack: ["Python", "Streamlit", "Prophet", "yfinance", "VADER"],
    status: "Live",
    accent: "white",
    live: "https://stock-forecasting-harsh-pratapsingh24.streamlit.app/",
    repository: "https://github.com/harsh-pratapsingh24/STOCK-FORECASTING",
  },
];

export const skills = [
  ["Programming", ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"]],
  ["Frontend", ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"]],
  ["Backend & APIs", ["FastAPI", "Flask", "Node.js", "REST APIs", "WebSockets", "JWT", "Google OAuth"]],
  ["Databases & Cloud", ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Firebase", "Cloud Firestore"]],
  [
    "AI / ML & Data",
    ["Scikit-learn", "XGBoost", "Random Forest", "Optuna", "Prophet", "RAG & LLMs", "Pandas / NumPy", "Sentiment Analysis"],
  ],
  ["Tools & CS Core", ["Git & GitHub", "Docker", "Linux", "Streamlit", "Netlify", "DSA & OOP"]],
] as const;

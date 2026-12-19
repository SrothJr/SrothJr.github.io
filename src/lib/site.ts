// Single source of truth for personal info. Swap placeholder values here.
export const site = {
  name: "Md Nazim Hossain",
  shortName: "Nazim",
  role: "Software Development Engineer",
  tagline: "CSE Graduate · Brac University · Full-Stack · AI/NLP",
  location: "Dhaka, Bangladesh",
  pitch:
    "Software engineer building full-stack products and practical AI systems — from a live, Bangla-first campaign platform to RAG agents, price-forecasting pipelines and Bangla NLP.",
  resumeUrl: "/Reformated_Single_Page_CV_Md_Nazim_Hossain.pdf",
  cvUrl: "/Reformated_Multi_page_CV_Md_Nazim_Hossain.pdf",
  url: "https://SrothJr.github.io",
  email: "nazimhossain14602@gmail.com",
  phone: "+8801878912707",
  socials: {
    github: "https://github.com/SrothJr",
    linkedin: "https://www.linkedin.com/in/md-nazim-hossain/",
  },
} as const;

// Per-page <title>, description and share-preview text. Used by the router at
// runtime and baked into static HTML files at build time (see vite.config.ts).
export type PageMeta = { title: string; description: string; ogTitle?: string; ogDescription?: string };

export const pageMeta = {
  "/": {
    title: "Md Nazim Hossain — Software Development Engineer",
    description:
      "Software engineer and CSE graduate from Brac University building full-stack products and practical AI systems: Bangla NLP, RAG agents, forecasting pipelines and web apps.",
    ogTitle: "Md Nazim Hossain — Software Engineer",
    ogDescription:
      "Portfolio, projects, and photography from Md Nazim Hossain — Dhaka-based software engineer.",
  },
  "/about": {
    title: "About — Md Nazim Hossain",
    description:
      "About Md Nazim Hossain — CSE Graduate at Brac University (CGPA 3.78), freelance full-stack developer, and youth-development advocate.",
    ogDescription: "Education, experience, and the story behind a Dhaka-based engineer and photographer.",
  },
  "/projects": {
    title: "Projects — Md Nazim Hossain",
    description:
      "Projects by Md Nazim Hossain: Bangla NLP research, RAG and MCP agents, food price forecasting, offline AI security tooling, and full-stack web apps.",
    ogDescription: "AI/NLP research, LLM systems, data science pipelines, full-stack apps, and learning projects.",
  },
  "/photography": {
    title: "Photography — Md Nazim Hossain",
    description: "A visual diary by Md Nazim Hossain — frames from Dhaka and beyond.",
    ogDescription: "Frames, light, and stories — a visual side project.",
  },
  "/contact": {
    title: "Contact — Md Nazim Hossain",
    description: "Get in touch with Md Nazim Hossain — email, phone, LinkedIn, and GitHub.",
    ogDescription: "Reach out for collaborations, freelance work, or a friendly conversation.",
  },
} satisfies Record<string, PageMeta>;

export type PagePath = keyof typeof pageMeta;

/** Meta tags for a page, in the shape TanStack Router's `head` expects. */
export type MetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

export function metaTags(path: PagePath): MetaTag[] {
  const m: PageMeta = pageMeta[path];
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return [
    { title: m.title },
    { name: "description", content: m.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:title", content: m.ogTitle ?? m.title },
    { property: "og:description", content: m.ogDescription ?? m.description },
    { property: "og:image", content: `${site.url}/og-portrait.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: `${site.url}/og-portrait.jpg` },
  ];
}

export type Project = {
  name: string;
  description: string;
  tools: string[];
  link?: string;
  demo?: string;
  demoLabel?: string;
  award?: {
    title: string;
    link: string;
  };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "NLP-Based Mental Health Detection",
    description:
      "Undergraduate thesis at Brac University. Engineered a low-resource Bangla NLP framework achieving 87.20% weighted F1-score for depression severity classification. Designed a decoupled LLM synthetic augmentation scheme (Qwen3-32B) during DAPT/TAPT, built a SigLIP cross-attention multimodal extension, and validated with LIME/SHAP explainability.",
    tools: ["Python", "PyTorch", "Hugging Face", "Qwen3-32B", "SigLIP", "DAPT/TAPT", "LIME", "SHAP"],
    link: "https://github.com/SrothJr/bangla-mh-nlp-thesis",
    demo: "https://huggingface.co/spaces/SrothJr/bangla-depression-severity-classifier",
    featured: true,
  },
  {
    name: "Pathway Atlas",
    description:
      "A local-first, evidence-grounded career assistant: paste a job posting and get a cited skill-gap analysis, an ordered learning path and practice links over 970 ESCO/O*NET skill, tool and occupation cards. Hybrid retrieval (bge-m3 dense + sparse in Qdrant, weighted RRF) reaches hit@5 0.94 and MRR 0.84; 6 LLM-free tools are exposed through an MCP server, and a ReAct agent (Qwen3 via Ollama) has its citations verified in code.",
    tools: ["Python", "RAG", "MCP", "Qdrant", "Ollama", "bge-m3", "Qwen3", "SQLite", "Docker"],
    link: "https://github.com/SrothJr/pathway-atlas",
    featured: true,
  },
  {
    name: "Bangladesh Food Price Forecast",
    description:
      "End-to-end forecasting pipeline for 222 food items across every division of Bangladesh, built from daily prices of about 120 government (DAM) markets. A gradient-boosted model with calibrated 80% ranges beat the naive baseline 1–2 weeks ahead when backtested on 1,606 unseen series. GitHub Actions downloads, tests, retrains and redeploys a bilingual (English/Bangla) dashboard twice a week.",
    tools: ["Python", "Pandas", "Scikit-learn", "NumPy", "JavaScript", "GitHub Actions"],
    link: "https://github.com/SrothJr/bd-crop-price-forecast",
    demo: "https://srothjr.github.io/bd-crop-price-forecast/",
    demoLabel: "dashboard",
    featured: true,
  },
  {
    name: "AI Log Analyzer",
    description:
      "An offline security analyzer that combines deterministic checks with a local LLM to flag brute force, account compromise, SQL injection, endpoint scans, path traversal and abnormal request rates. Uses tokenizer-aware, line-preserving chunking, cross-chunk correlation, evidence validation and prompt-injection safeguards, all on CPU-only llama.cpp.",
    tools: ["Python", "FastAPI", "React", "SQLite", "llama.cpp", "Qwen3.5"],
    link: "https://github.com/SrothJr/ai-log-analyzer",
    featured: true,
  },
  {
    name: "Vote for Komol",
    description:
      "Freelance build: the official Bangla-first, mobile-first campaign website for a Union Parishad chairman candidate, fast on cheap phones and slow networks. Includes an in-browser supporter poster maker using on-device AI (MediaPipe face detection and selfie segmentation), a moderated login-free supporter wall, role-based staff admin panels and shareable quote photocards.",
    tools: ["Next.js", "TypeScript", "Cloudflare Workers", "D1", "Drizzle ORM", "MediaPipe", "Tailwind CSS", "Playwright"],
    link: "https://github.com/SrothJr/voteforkomol",
    demo: "https://voteforkomol.srjr.workers.dev",
    demoLabel: "live site",
    featured: true,
  },
  {
    name: "GardeniAR",
    description:
      "A cross-platform AI-enriched gardening assistant with integrated AR features and dual-mode AR Weed Identification (Gemini Multimodal + React-Webcam) for real-time invasive species detection. Awarded 2nd Runners Up at the CSE471 Project Demonstration, Brac University.",
    tools: ["React Native", "Expo", "MERN", "MongoDB", "Gemini Multimodal", "MVC"],
    link: "https://github.com/SrothJr/gardeniAR",
    award: {
      title: "2nd Runners Up — CSE471 Project Demonstration",
      link: "https://www.bracu.ac.bd/news/brac-university-hosts-cse471-project-showcase-fall-2025",
    },
    featured: true,
  },
  {
    name: "Song-Lyrics Genre Classification",
    description:
      "Built a 3-model soft-voting transformer ensemble (BERT, RoBERTa) in PyTorch and Hugging Face to classify 53K+ lyrics across 6 genres. Implemented class-weighted cross-entropy loss, achieving 0.56 Macro F1 at 0.66 accuracy. Deployed a live interactive demo on Hugging Face Spaces.",
    tools: ["Python", "PyTorch", "Hugging Face", "BERT", "RoBERTa", "Scikit-learn"],
    link: "https://github.com/SrothJr/song-lyrics-genre-nlp",
    demo: "https://huggingface.co/spaces/SrothJr/lyrics-genre-predictor",
  },
  {
    name: "E-Commerce Shipping Delay Prediction",
    description:
      "CSE422 course project comparing Logistic Regression, Decision Tree, Neural Network, KNN and K-Means for predicting late deliveries on 10,999 shipping records, with outlier removal, encoding, scaling and class-imbalance handling. Tuned with GridSearchCV and 5-fold cross-validation; the Decision Tree performed best (0.73 ROC-AUC).",
    tools: ["Python", "Scikit-learn", "TensorFlow/Keras", "Pandas", "Seaborn"],
    link: "https://github.com/SrothJr/ml-performance-ecommerce-shipping",
  },
  {
    name: "hyprGesture",
    description:
      "A touchless gesture control system integrating an Arduino UNO and PAJ7620 sensor to seamlessly control a Linux desktop environment (Hyprland) across 3 operational modes. Built a continuous Python daemon running asynchronous shell subprocesses.",
    tools: ["Python", "C++", "Arduino", "PAJ7620", "PySerial", "Hyprland", "Linux"],
    link: "https://github.com/SrothJr/hyprGesture",
  },
  {
    name: "Meal Sync",
    description:
      "A dynamic meal subscription platform connecting conscious consumers and bachelors with talented home chefs for regular homemade meals, providing skilled cooks a platform to turn their craft into secure earnings.",
    tools: ["MERN", "MongoDB", "Express.js", "React", "Node.js", "MVC"],
    link: "https://github.com/SrothJr/meal-sync",
  },
  {
    name: "Student Help Desk",
    description:
      "A university help-desk platform for students — academic resources, course reviews, and peer Q&A. Led the development team for this university project.",
    tools: ["HTML", "CSS", "PHP", "MySQL"],
    link: "https://github.com/SrothJr/student-help-desk",
  },
  {
    name: "Drive Scraper",
    description:
      "Software to scrape a selected Google Drive folder for file updates in real time and automatically dispatch alerts to a Discord channel.",
    tools: ["JavaScript", "Google Drive API v3", "Discord Bot"],
    link: "https://github.com/SrothJr/Drive-Scraper",
  },
  {
    name: "Another NoteApp",
    description:
      "A sleek note-taking web application with a clean UI, fully deployed on Render. Built as a focused implementation of the MERN stack and MVC architecture.",
    tools: ["MERN", "TailwindCSS", "MVC"],
    link: "https://github.com/SrothJr/another-noteApp",
  },
  {
    name: "Pig Game",
    description:
      "A small dice game built while learning JavaScript. Followed a tutorial and applied my own optimizations afterward.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/SrothJr/Pig-Game",
  },
  {
    name: "My First Website",
    description:
      "The personal site I built for myself back in 2020 using raw HTML and CSS — where it all started.",
    tools: ["HTML", "CSS"],
    link: "https://github.com/SrothJr/My-Website",
  },
];

export const skills = [
  {
    title: "AI & Machine Learning",
    body: "NLP, transformer models (BERT, LLMs), DAPT/TAPT pretraining, explainable AI (LIME, SHAP), PyTorch, Hugging Face, scikit-learn and TensorFlow/Keras.",
  },
  {
    title: "LLM Systems & Data",
    body: "RAG with hybrid search (dense + sparse, RRF), AI agents, MCP servers, Qdrant, Ollama, llama.cpp. Time-series forecasting and analysis with Pandas and NumPy.",
  },
  {
    title: "Web Development",
    body: "Next.js, React, TypeScript, Node.js/Express and FastAPI with MongoDB, MySQL and SQLite. React Native and Expo for mobile; deployed on Cloudflare Workers, Render and Vercel.",
  },
  {
    title: "Media",
    body: "Advanced photography and cinematography with professional photo and video editing experience.",
  },
];

export const technologies = [
  "Python",
  "TypeScript",
  "JavaScript",
  "Java",
  "C++",
  "C",
  "SQL",
  "PHP",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "React Native",
  "Expo",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "SQLite",
  "PyTorch",
  "Hugging Face",
  "Scikit-learn",
  "Pandas",
  "Qdrant",
  "Ollama",
  "Docker",
  "Git",
  "GitHub Actions",
  "Cloudflare Workers",
  "Linux",
];

export type Role = {
  role: string;
  org: string;
  orgLink?: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Vote for Komol — Election Campaign",
    orgLink: "https://voteforkomol.srjr.workers.dev",
    location: "Bangladesh",
    period: "Dec 2026 — Present",
    points: [
      "Gathered requirements, then built and deployed the official Bangla-first, mobile-first campaign website for a chairman candidate, fast on cheap phones and slow networks.",
      "Built an in-browser supporter poster maker using on-device AI (MediaPipe face detection and selfie segmentation with guided-filter edge refinement) that removes photo backgrounds with no server.",
      "Implemented a moderated, login-free supporter wall (Turnstile spam checks, salted-hash IP rate limiting), staff authentication with role-based admin and moderation panels, and shareable quote photocards.",
      "Stack: Next.js 16, React 19, TypeScript, Tailwind CSS, Cloudflare Workers & D1, Drizzle ORM, MediaPipe, Playwright.",
    ],
  },
];

export const leadership: Role[] = [
  {
    role: "General Secretary",
    org: "Revolution — Youth Development",
    location: "Bangladesh",
    period: "Oct 2022 — Now",
    points: [
      "Encouraging youth to participate in social work to develop their personality and mindset.",
      "Organized programs around the welfare of street children.",
    ],
  },
  {
    role: "Advisor (S-5), General Secretary (S-4)",
    org: "Photography Club of Rouf College",
    location: "Dhaka, BD",
    period: "Nov 2019 — Dec 2022",
    points: [
      "Led a pack of enthusiasts as a photography mentor; managed and hosted many events.",
      "Oversaw club administration and funds; bridged students with college authorities.",
    ],
  },
  {
    role: "Co-Founder",
    org: "Spread Love for Street Children (SLFC)",
    location: "Dhaka, BD",
    period: "Feb 2021 — Jul 2022",
    points: [
      "Founded an organization with college friends to reach unprivileged street children and families in Bangladesh.",
      "Created a platform for talented youth to engage in non-political social work.",
    ],
  },
];

export const education = {
  school: "Brac University",
  degree: "B.Sc. in Computer Science and Engineering",
  period: "Sept 2022 — Oct 2026",
  cgpa: "3.78 / 4.00",
  majorCgpa: "3.90 / 4.00",
  status: "Graduated: Summer 2026",
  coursework: [
    "Data Structures",
    "Algorithm Analysis & Design",
    "Operating Systems",
    "Computer Architecture",
    "Digital Logic Design",
    "Data Communications",
    "Computer Networks",
    "Database Systems",
    "Software Engineering",
    "Artificial Intelligence",
    "Natural Language Processing II",
    "Compiler Design",
    "VLSI Design",
    "Computer Interfacing",
    "Introduction to Robotics",
  ],
};

export const priorEducation = [
  {
    school: "Birshreshtha Munshi Abdur Rouf Public College",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2019 — 2021",
    gpa: "5.00 / 5.00",
    group: "Science",
    location: "Peelkhana, Dhaka",
  },
  {
    school: "Willes Little Flower School And College",
    degree: "Secondary School Certificate (SSC)",
    period: "2017 — 2019",
    gpa: "5.00 / 5.00",
    group: "Science",
    location: "Kakrail, Dhaka",
  },
];

export const awards = [
  {
    title: "2nd Runners Up — CSE471 Project Demonstration",
    organization: "Brac University",
    date: "Fall 2025",
    description:
      "Awarded for 'GardeniAR', an AI-enriched cross-platform gardening assistant featuring dual-mode AR Weed Identification using Gemini Multimodal.",
    link: "https://www.bracu.ac.bd/news/brac-university-hosts-cse471-project-showcase-fall-2025",
  },
];

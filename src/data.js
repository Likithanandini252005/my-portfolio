// Edit this file to update your portfolio. Content matches the resume PDF in /public/resume.pdf.
export const profile = {
  name: "Likitha Nandini Kanderi",
  role: "Generative AI and backend engineer",
  intro:
    "I'm a B.Tech CSE student graduating in 2027. I build AI agents and backend services, and I'm looking for an entry-level Generative AI Engineer role.",
  about: [
    "I work with LLMs, prompt engineering and function calling in Python, and I build the backend services around them with FastAPI, PostgreSQL and Docker.",
    "At Neuralogyx I develop Python microservices for AI-agent workflows in rail freight supply chain, and I prototyped a Java and Spring Boot push-notification service. Before that, at Vistalane Dynamic Solutions, I built APIs for an AI-powered educational platform.",
    "My projects include an agent that turns goals into task plans, a full-stack expense analyzer with machine learning, and an e-commerce app with product recommendations.",
  ],
  location: "Chittoor, Andhra Pradesh, India",
  github: "https://github.com/Likithanandini252005",
  linkedin: "https://www.linkedin.com/in/likitha-nandini-kanderi-50167b2b0/",
  email: "kanderilikithanandini@gmail.com",
  resume: "/resume.pdf",
};

export const skills = [
  { group: "Languages", items: ["Python", "Java", "SQL", "C"] },
  { group: "Generative AI", items: ["LLMs", "Prompt engineering", "Gemini API", "AI agents", "Function calling"] },
  { group: "ML and data", items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"] },
  { group: "Backend", items: ["FastAPI", "REST APIs", "SQLAlchemy"] },
  { group: "Web", items: ["React.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "SQLite"] },
  { group: "Tools", items: ["Git and GitHub", "Docker", "Postman", "VS Code"] },
];

export const education = [
  { title: "B.Tech, Computer Science and Engineering", where: "Mohan Babu University, Tirupati", period: "2023 to 2027", note: "91%" },
  { title: "Intermediate (PCM)", where: "Mangal Vidyalayam", period: "2021 to 2023", note: "82.6%" },
];

export const certifications = ["Machine Learning, L&T", "Python, HackerRank", "Java, HackerRank"];

export const internships = [
  {
    company: "Neuralogyx",
    role: "Backend Development Intern",
    period: "August 2026 to present, remote",
    summary: "Cloud-hosted product supporting AI-agent workflows in rail freight supply chain.",
    points: [
      "Develop Python microservices with FastAPI, SQLAlchemy and PostgreSQL.",
      "Prototyped a Java and Spring Boot push-notification service, matching the existing service architecture.",
      "Debug across Python and Java to improve service reliability, and ship through Git feature branches and code reviews.",
    ],
  },
  {
    company: "Vistalane Dynamic Solutions Pvt. Ltd.",
    role: "Backend Developer Intern",
    period: "May 2026 to August 2026, remote",
    summary: "An AI-powered educational platform.",
    points: [
      "Developed RESTful APIs in Python and FastAPI.",
      "Built backend functionality for AI-based question generation, smart feedback and adaptive quiz modules.",
      "Integrated MySQL operations, request validation and secure internal API endpoints.",
      "Tested and debugged APIs with Postman, and collaborated through Git and GitHub.",
    ],
  },
];

export const projects = [
  {
    name: "SmartTask Agent",
    blurb: "An AI agent that converts natural language goals into structured tasks. It breaks a complex goal into steps with LLM task decomposition and creates tasks through Python tool calling.",
    stack: ["Python", "Gemini API", "Function calling"],
    repo: "https://github.com/Likithanandini252005/smarttask-agent",
  },
  {
    name: "Smart Expense Intelligence",
    blurb: "A full-stack expense management app with spending analysis and financial insights, using machine learning and data processing. Backend tests are automated with Pytest.",
    stack: ["Python", "React", "TypeScript", "FastAPI", "Scikit-learn"],
    repo: "https://github.com/Likithanandini252005/smart-expense-intelligence",
  },
  {
    name: "ShopSphere",
    blurb: "An e-commerce app with REST APIs for product management, PostgreSQL storage, Pytest tests, and a TF-IDF engine that suggests relevant products.",
    stack: ["React", "FastAPI", "PostgreSQL", "TF-IDF"],
    repo: "https://github.com/Likithanandini252005/ShopSphere",
  },
  {
    name: "30-Day Crop Yield Prediction and Alert System",
    blurb: "Estimates crop yield trends over 30 days from agricultural and environmental data, and sends alerts about predicted risks.",
    stack: ["Python", "Pandas", "NumPy", "Machine learning"],
    repo: "", // TODO: add the GitHub link if this repo is public
  },
];

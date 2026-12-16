// Quiz questions: each option adds weight to one or more interest tags.
export const questions = [
  {
    q: "Which activity sounds most enjoyable?",
    options: [
      { label: "Building apps or solving logic puzzles", tags: { tech: 2, data: 1, cyber: 1 } },
      { label: "Analysing numbers and finding patterns", tags: { data: 2, finance: 1 } },
      { label: "Designing posters, videos or interfaces", tags: { design: 2, media: 1 } },
      { label: "Helping people learn or solve their problems", tags: { teaching: 2, health: 1 } },
      { label: "Fixing machines, wiring or building things with my hands", tags: { trades: 3 } },
    ],
  },
  {
    q: "Pick the kind of workplace you'd enjoy.",
    options: [
      { label: "A startup or product team", tags: { tech: 2, design: 1 } },
      { label: "A bank, firm or research lab", tags: { finance: 2, data: 1 } },
      { label: "A school, clinic or NGO", tags: { teaching: 2, health: 2 } },
      { label: "A studio, newsroom or agency", tags: { media: 2, design: 1 } },
      { label: "A factory, power plant or field site", tags: { trades: 2 } },
      { label: "A security team protecting systems and data", tags: { cyber: 3, tech: 1 } },
    ],
  },
  {
    q: "Which school subject did you like most?",
    options: [
      { label: "Maths / Computer Science", tags: { tech: 2, data: 2, cyber: 1 } },
      { label: "Physics / Workshop / ITI trades", tags: { trades: 2 } },
      { label: "Economics / Commerce", tags: { finance: 2 } },
      { label: "Biology / Chemistry", tags: { health: 2 } },
      { label: "Languages / Arts", tags: { media: 2, teaching: 1, design: 1 } },
    ],
  },
  {
    q: "How do you prefer to learn new skills?",
    options: [
      { label: "Build projects hands-on", tags: { tech: 2, design: 1, trades: 1, cyber: 1 } },
      { label: "Study theory and case studies", tags: { finance: 1, data: 1, health: 1 } },
      { label: "Teach or discuss with others", tags: { teaching: 2 } },
      { label: "Create and publish content", tags: { media: 2, design: 1 } },
    ],
  },
  {
    q: "What matters most in your first job?",
    options: [
      { label: "Learning cutting-edge technology", tags: { tech: 2, data: 1, cyber: 1 } },
      { label: "Stable growth and good pay", tags: { finance: 2 } },
      { label: "Making a social impact", tags: { teaching: 2, health: 2 } },
      { label: "Creative freedom", tags: { design: 2, media: 2 } },
    ],
  },
];

export const careers = {
  tech: {
    title: "Full-Stack Software Developer",
    blurb: "Build web and mobile products used by millions. Demand is high across startups, IT services and government digital programs.",
    salary: "Rs 4 - 18 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["HTML, CSS, JavaScript", "Git and GitHub", "Basic problem solving"] },
      { stage: "Core (2-5 months)", skills: ["React or similar framework", "Node.js and REST APIs", "SQL and MongoDB"] },
      { stage: "Job-ready (5-8 months)", skills: ["2-3 deployed projects", "Data structures", "System design basics"] },
    ],
    courses: [
      { name: "CS50x Introduction to Computer Science", by: "Harvard (free)", url: "https://cs50.harvard.edu/x/" },
      { name: "The Odin Project", by: "Open source (free)", url: "https://www.theodinproject.com/" },
      { name: "NPTEL Programming and Data Structures", by: "NPTEL / IITs (free)", url: "https://nptel.ac.in/" },
    ],
  },
  data: {
    title: "Data Analyst / ML Engineer",
    blurb: "Turn raw data into decisions. Analysts and ML engineers are needed in every sector, from agriculture to fintech.",
    salary: "Rs 4 - 20 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Excel and statistics basics", "Python", "SQL"] },
      { stage: "Core (2-5 months)", skills: ["Pandas, NumPy, visualisation", "Dashboards (Power BI / Tableau)", "Intro to machine learning"] },
      { stage: "Job-ready (5-8 months)", skills: ["End-to-end portfolio project", "Kaggle practice", "Model deployment basics"] },
    ],
    courses: [
      { name: "Kaggle Learn: Python, Pandas, ML", by: "Kaggle (free)", url: "https://www.kaggle.com/learn" },
      { name: "NPTEL Data Science for Engineers", by: "NPTEL / IIT Madras (free)", url: "https://nptel.ac.in/" },
      { name: "Google Data Analytics Certificate", by: "Coursera (financial aid available)", url: "https://www.coursera.org/" },
    ],
  },
  design: {
    title: "UI/UX Designer",
    blurb: "Design products people love to use. Combines creativity, research and prototyping.",
    salary: "Rs 3.5 - 15 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Design principles, colour, typography", "Figma basics", "User research basics"] },
      { stage: "Core (2-5 months)", skills: ["Wireframes and prototypes", "Design systems", "Usability testing"] },
      { stage: "Job-ready (5-8 months)", skills: ["3 case studies in a portfolio", "Developer handoff", "Accessibility"] },
    ],
    courses: [
      { name: "Figma Learn", by: "Figma (free)", url: "https://help.figma.com/hc/en-us/categories/360002051613" },
      { name: "Google UX Design Certificate", by: "Coursera (financial aid available)", url: "https://www.coursera.org/" },
      { name: "Refactoring UI resources", by: "Community (free/low cost)", url: "https://www.refactoringui.com/" },
    ],
  },
  finance: {
    title: "Finance and Banking Professional",
    blurb: "Careers in banking, accounting, investment analysis and fintech, with strong government and private sector demand.",
    salary: "Rs 3.5 - 16 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Accounting basics", "Excel", "Basic economics"] },
      { stage: "Core (2-5 months)", skills: ["Financial statements analysis", "Banking and insurance basics", "Tally / GST"] },
      { stage: "Job-ready (5-8 months)", skills: ["CFA / CA / bank exam prep path", "Financial modelling", "Data tools for finance"] },
    ],
    courses: [
      { name: "NSE Academy certifications", by: "NSE (low cost)", url: "https://www.nseindia.com/" },
      { name: "NPTEL Financial Accounting", by: "NPTEL (free)", url: "https://nptel.ac.in/" },
      { name: "SWAYAM Commerce courses", by: "Govt. of India (free)", url: "https://swayam.gov.in/" },
    ],
  },
  health: {
    title: "Health Informatics / Allied Health",
    blurb: "Support healthcare delivery as a lab technician, health informatics specialist or community health worker, a growing need in rural India.",
    salary: "Rs 2.5 - 12 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Human biology basics", "First aid and patient care", "Medical terminology"] },
      { stage: "Core (2-5 months)", skills: ["Diagnostics or lab basics", "Health records and Ayushman Bharat Digital Mission", "Public health fundamentals"] },
      { stage: "Job-ready (5-8 months)", skills: ["Skill India / NSDC certification", "Internship at a clinic", "Health data tools"] },
    ],
    courses: [
      { name: "Skill India Digital Hub", by: "Govt. of India (free)", url: "https://www.skillindiadigital.gov.in/" },
      { name: "SWAYAM health courses", by: "Govt. of India (free)", url: "https://swayam.gov.in/" },
      { name: "NPTEL Biology and Health courses", by: "NPTEL (free)", url: "https://nptel.ac.in/" },
    ],
  },
  teaching: {
    title: "Educator / EdTech Content Creator",
    blurb: "Teach in classrooms or online. Mother-tongue and vocational education creators are in particular demand.",
    salary: "Rs 2.5 - 12 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Subject mastery", "Communication skills", "Basics of pedagogy"] },
      { stage: "Core (2-5 months)", skills: ["Lesson planning", "Digital teaching tools", "Assessment design"] },
      { stage: "Job-ready (5-8 months)", skills: ["CTET / TET preparation", "Build a teaching channel or portfolio", "Regional-language content"] },
    ],
    courses: [
      { name: "DIKSHA platform", by: "Govt. of India (free)", url: "https://diksha.gov.in/" },
      { name: "SWAYAM education courses", by: "Govt. of India (free)", url: "https://swayam.gov.in/" },
      { name: "Khan Academy", by: "Khan Academy (free)", url: "https://www.khanacademy.org/" },
    ],
  },
  media: {
    title: "Digital Content and Media Creator",
    blurb: "Write, shoot and edit content for brands, news and social platforms.",
    salary: "Rs 2.5 - 12 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Storytelling and writing", "Mobile photography and video", "Basic editing"] },
      { stage: "Core (2-5 months)", skills: ["Video editing (DaVinci Resolve)", "SEO and social analytics", "Scripting"] },
      { stage: "Job-ready (5-8 months)", skills: ["Portfolio of 10 pieces", "Freelance or agency internship", "Personal brand channel"] },
    ],
    courses: [
      { name: "Google Digital Garage", by: "Google (free)", url: "https://learndigital.withgoogle.com/digitalgarage" },
      { name: "DaVinci Resolve training", by: "Blackmagic (free)", url: "https://www.blackmagicdesign.com/products/davinciresolve/training" },
      { name: "SWAYAM media courses", by: "Govt. of India (free)", url: "https://swayam.gov.in/" },
    ],
  },
  cyber: {
    title: "Cybersecurity Analyst",
    blurb: "Protect websites, banks and government systems from hackers. India has a large shortage of trained security professionals.",
    salary: "Rs 4 - 20 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Computer networks basics", "Linux command line", "Python basics"] },
      { stage: "Core (2-5 months)", skills: ["Web security and OWASP Top 10", "Security tools (Wireshark, Nmap)", "Cryptography basics"] },
      { stage: "Job-ready (5-8 months)", skills: ["Practice labs and CTF games", "CompTIA Security+ or CEH preparation", "Incident response basics"] },
    ],
    courses: [
      { name: "TryHackMe learning paths", by: "TryHackMe (free tier)", url: "https://tryhackme.com/" },
      { name: "Google Cybersecurity Certificate", by: "Coursera (financial aid available)", url: "https://www.coursera.org/" },
      { name: "NPTEL Information Security courses", by: "NPTEL / IITs (free)", url: "https://nptel.ac.in/" },
    ],
  },
  trades: {
    title: "Skilled Technician (Electrical, Solar, Mechanical)",
    blurb: "Hands-on technical careers in power, solar, automobile and manufacturing. High demand, quick entry through ITI and Skill India courses, and a clear path to run your own business.",
    salary: "Rs 2.4 - 10 LPA (entry to mid)",
    roadmap: [
      { stage: "Foundation (0-2 months)", skills: ["Workshop safety", "Basic electrical and mechanical concepts", "Reading technical drawings"] },
      { stage: "Core (2-5 months)", skills: ["ITI trade or NSDC certified course", "Tools, measuring instruments, wiring", "Solar installation or machine maintenance"] },
      { stage: "Job-ready (5-8 months)", skills: ["Apprenticeship through NAPS", "Industry safety certificate", "Customer handling and basic billing"] },
    ],
    courses: [
      { name: "Skill India Digital Hub courses", by: "Govt. of India (free)", url: "https://www.skillindiadigital.gov.in/" },
      { name: "National Apprenticeship Promotion Scheme (NAPS)", by: "Govt. of India", url: "https://www.apprenticeshipindia.gov.in/" },
      { name: "SWAYAM engineering and vocational courses", by: "Govt. of India (free)", url: "https://swayam.gov.in/" },
    ],
  },
};

// Extra details shown on each career card.
export const careerExtras = {
  tech:     { roles: ["Frontend Developer", "Backend Developer", "Mobile App Developer"], sectors: ["IT services", "Startups", "e-Governance"], demand: "Very high" },
  data:     { roles: ["Data Analyst", "Business Analyst", "ML Engineer"], sectors: ["Fintech", "Agriculture", "Healthcare", "E-commerce"], demand: "Very high" },
  design:   { roles: ["UI Designer", "UX Researcher", "Product Designer"], sectors: ["Product companies", "Agencies", "EdTech"], demand: "High" },
  finance:  { roles: ["Banking Associate", "Accounts Executive", "Financial Analyst"], sectors: ["Banks", "Insurance", "Fintech", "Government"], demand: "High" },
  health:   { roles: ["Lab Technician", "Health Informatics Assistant", "Community Health Worker"], sectors: ["Hospitals", "Diagnostics", "Public health programs"], demand: "High" },
  teaching: { roles: ["School Teacher", "Online Tutor", "Course Content Creator"], sectors: ["Schools", "EdTech", "Training institutes"], demand: "Steady" },
  media:    { roles: ["Video Editor", "Content Writer", "Social Media Manager"], sectors: ["Agencies", "News and media", "Brands"], demand: "High" },
  cyber:    { roles: ["SOC Analyst", "Security Tester", "Network Security Associate"], sectors: ["Banks", "IT services", "Government and defence"], demand: "Very high" },
  trades:   { roles: ["Electrician", "Solar Technician", "Maintenance Technician"], sectors: ["Renewable energy", "Manufacturing", "Construction", "Automobile"], demand: "High" },
};

export const steps = [
  { title: "Answer 5 questions", text: "Tell us what you enjoy, how you like to learn and what you want from a job." },
  { title: "Get matched", text: "We score your answers against 9 career tracks and show your top 3." },
  { title: "Follow the roadmap", text: "Each match comes with a step-by-step 8-month skill plan." },
  { title: "Start learning free", text: "Open the linked courses from NPTEL, SWAYAM, Skill India and more." },
];

export const schemes = [
  { name: "Skill India Digital Hub", text: "Government portal for skilling courses, certificates and job links.", url: "https://www.skillindiadigital.gov.in/" },
  { name: "PMKVY", text: "Pradhan Mantri Kaushal Vikas Yojana: short-term skill training with certification.", url: "https://www.pmkvyofficial.org/" },
  { name: "National Career Service", text: "Government job portal with career counselling and job listings.", url: "https://www.ncs.gov.in/" },
  { name: "NAPS Apprenticeship", text: "Find apprenticeships and earn while you learn on the job.", url: "https://www.apprenticeshipindia.gov.in/" },
  { name: "SWAYAM and NPTEL", text: "Free online university courses from IITs, IIMs and central universities.", url: "https://swayam.gov.in/" },
  { name: "DIKSHA", text: "National platform for school and teacher learning content.", url: "https://diksha.gov.in/" },
];

export const faqs = [
  { q: "Is SkillPath free?", a: "Yes. The app is free, and the courses we link to are free or have free options or financial aid." },
  { q: "Does it replace a career counsellor?", a: "No. It is a starting point that helps you explore options. Please also talk to teachers, mentors and working professionals before deciding." },
  { q: "How accurate are the salary ranges?", a: "They are rough entry-to-mid-level estimates for India and vary by city, company and skills. Treat them as a guide, not a promise." },
  { q: "Can I retake the quiz?", a: "Yes, as many times as you like. Your answers are not stored anywhere." },
  { q: "What if I have no computer?", a: "The site works on a phone browser. The technician track in particular needs no coding or laptop at the start." },
];

export const impact = [
  { value: "9", label: "career tracks" },
  { value: "27", label: "free learning links" },
  { value: "8", label: "month roadmaps" },
  { value: "6", label: "govt. schemes listed" },
];

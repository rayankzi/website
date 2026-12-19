export const siteMetadata = {
  title: "Rayan Kazi",
  description: "University student, software engineer, passionate builder",
  url: "https://rayankazi.dev",
};

export const personalInfo = {
  name: {
    first: "Rayan",
    last: "Kazi",
  },
  title: "Software Engineer",
  description: "University student, software engineer, passionate builder.",
  location: "Phoenix, AZ",
  availability: {
    status: "Available for work",
    isAvailable: true,
  },
  email: "rkazi1@asu.edu",
  resumeUrl:
    "https://drive.google.com/file/d/1Iy21f8SgFow1BJd072kYyjVtAKlYwN96/view?usp=sharing",
  portfolioYear: new Date().getFullYear().toString(),
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/rayankzi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rayan-kazi-dev/" },
  { label: "Email", href: `mailto:${personalInfo.email}` },
] as const;

export const skills = [
  "Next JS",
  "Tailwind CSS",
  "Python",
  "TypeScript",
  "Databases",
];

export interface WorkExperience {
  /** Year and month the role started, formatted as YYYY-MM */
  start: string;
  /** Year and month the role ended (YYYY-MM); omit for current roles */
  end?: string;
  role: string;
  company: string;
  location: string;
  logo?: string;
  /** One sentence for the home page, shown while the role is current */
  summary?: string;
  longBullets: string[];
}

export const workExperience: WorkExperience[] = [
  {
    company: "Data Mining and Reinforcement Learning Group @ ASU",
    role: "Undergraduate Research Assistant",
    location: "Tempe, AZ",
    start: "2026-04",
    logo: "/images/logos/asu.png",
    summary:
      "Improving AI-assisted lecture slide generation and video generation pipelines on lab projects",
    longBullets: [
      "Expanded the slide-generation pipeline for the *Instructional Agents* paper (EACL 2026) to **30+** HTML/CSS presentation styles by adding an agent step that picks a style from course content and user preferences",
      "Enabled offline HTML, PDF, and PPTX exports of LLM-generated Beamer (LaTeX) slides by engineering a Python renderer with Playwright-based export, verified by **180+** unit tests",
      "Co-authored **AAAI 2027 Demo Track** paper *EduCAST*, a multi-agent LLM system that generates narrated educational videos, by building a shared Manim base scene that unified the look of lecture scenes and by rating generated videos for evaluation",
    ],
  },
  {
    company: "ASU Enterprise Technology",
    role: "Technology Consultant",
    location: "Tempe, AZ",
    start: "2026-08",
    logo: "/images/logos/asu.png",
    summary:
      "Assist and advise ASU students and faculty with their tech issues and concerns",
    longBullets: [
      "Resolve software, account, and network issues for users of all technical levels by diagnosing root causes and explaining fixes in plain language",
      "Help **15+** students and faculty each week get the right tools running by advising on software installation, technology selection, and best practices",
      "Prepared the knowledge base for an in-development RAG support chatbot by cleaning and structuring **50+** past support tickets",
    ],
  },
  {
    company: "Ira A. Fulton Schools of Engineering, ASU",
    role: "Undergraduate Learning Assistant (UGLA), FSE 100",
    location: "Tempe, AZ",
    start: "2026-08",
    logo: "/images/logos/asu.png",
    summary:
      "Mentor 40+ first year engineering students on what engineering is about and their coding and hardware projects",
    longBullets: [
      "Mentor **40+** first-year engineering students across 2 sections of FSE 100 through hands-on team design projects",
      "Guide students in debugging their Arduino builds by working with them through their sensor and motor circuits and C++ code",
      "Planned **5** in-class sessions throughout the semester, including a stakeholder simulation, a campus/lab resource tour, and a resume workshop",
    ],
  },
  {
    company: "Mathnasium",
    role: "Mathematics Tutor",
    location: "Chandler, AZ",
    start: "2025-05",
    end: "2026-08",
    longBullets: [
      "Tutored 30+ students per week, from pre-algebra to advanced calculus, by adapting drop-in instruction to each student's learning style",
      "Raised students' standardized test scores by 65% on average by running small-group review sessions",
      "Ensured accurate Empowerment Scholarship Account (ESA) billing by verifying session and student details in spreadsheets before submitting invoices",
      "Aligned instruction with state and school curriculum goals by developing and revising instructional materials and individualized learning plans, coordinating with center leadership and parents to track progress",
    ],
  },
  {
    company: "EPICS @ ASU, Campus Maps",
    role: "Backend Engineer",
    location: "Tempe, AZ",
    start: "2026-01",
    end: "2026-05",
    longBullets: [
      "Delivered a campus navigation app to the ASU mobile app team to improve the visitor experience, by building its Python/FastAPI backend",
      "Cut 3 weeks from the team's onboarding timeline by moving the backend from a broken Docker setup, whose database copy was missing, to Neon (PostgreSQL) and Render",
      "Wrote end-to-end documentation covering 100% of the Python/FastAPI backend",
    ],
  },
  {
    company: "Grand Canyon University",
    role: "Research Intern",
    location: "Phoenix, AZ",
    start: "2024-08",
    end: "2025-05",
    longBullets: [
      "Tested whether people can spot AI-generated phishing emails by designing and running an independent, randomized survey experiment with 60 participants, then presenting the findings to 30+ attendees",
      "Produced a pool of 3,000 phishing emails from GPT-4o, Claude 3.7 Sonnet, and Gemini 2.0 Flash by batch-requesting their APIs in Python with jailbreak prompts, keeping the most human-like by BLEU and ROUGE-1 score",
      "Randomly assigned participants to 1 of 4 survey conditions (3 AI-generated emails, 1 human-written control) by building and deploying a routing website in front of Google Forms",
      "Found that participants detected AI-written phishing emails only 62.5% of the time, not significantly better than chance (p = 0.114), with no difference across models (p = 0.808), using chi-square tests",
    ],
  },
  {
    company: "We Care Act NYC",
    role: "Software Engineering Intern",
    location: "Remote",
    start: "2024-06",
    end: "2024-12",
    longBullets: [
      "Shipped 5+ CRM features for the nonprofit's college consulting services, including authentication, task management, a kanban board, and real-time tutor–tutee syncing, by building them on Firebase",
      "Maintained the EcoAccess website for 500+ students and donors using Next.js and Tailwind CSS",
      "Led development of an internal tool that tracks 50+ donation and student computer requests daily",
    ],
  },
  {
    company: "SitePoint",
    role: "Content Intern",
    location: "Remote",
    start: "2023-06",
    end: "2023-08",
    longBullets: [
      "Reached 10,000+ developers by pitching, writing, and publishing web development articles, several of which reached trending status on the platform",
      "Aligned articles with SitePoint's SEO strategy by partnering with the editorial team on keywords and structure",
    ],
  },
];

export const education = [
  {
    year: "May 2028",
    degree: "Bachelor of Science, Computer Science (Artificial Intelligence)",
    university: "Arizona State University",
    logo: "/images/logos/asu.png",
    highlighted: {
      text: "Honors",
      description: "Barrett, the Honors College",
    },
    coursework: [
      "Data Structures and Algorithms",
      "Cybersecurity",
      "Computing in C/C++ and Assembly",
      "Applied Linear Algebra",
    ],
  },
];

export interface Project {
  title: string;
  dates: string;
  description: string;
  image: { url: string; alt: string; width: number; height: number };
  tech: string[];
  role?: string;
  location?: string;
  bullets: string[];
}

export const projects: Project[] = [
  {
    title: "Pennyshelf",
    dates: "Nov 2026",
    description: "An AI invoice reader that double-checks totals and dates.",
    image: {
      url: "/images/projects/pennyshelf-receipt.webp",
      alt: "A stained sample receipt next to the lines Pennyshelf read from it, with the unreadable line flagged",
      width: 769,
      height: 481,
    },
    tech: ["Python", "FastAPI", "React JS", "Typescript"],
    bullets: [
      "Built an AI invoice reader that matched every line total on **94%** of **50** messy receipt photos by pairing Claude Sonnet 5.5 with total and date checks",
      "Held AI reading cost to **$0.02** per document by benchmarking Claude Sonnet and Haiku models on **62** sample invoices across 7 vendor formats",
      "Removed **100%** of manual invoice entry for store owners by launching per-store invoice email inboxes with Postmark and Cloudflare R2",
    ],
  },
  {
    title: "Meshtastic Weather Dashboard",
    dates: "Aug 2026 to Present",
    description: "Compares Meshtastic weather readings with government data.",
    image: {
      url: "/images/projects/meshtastic-chart.webp",
      alt: "A chart from the dashboard that groups weather nodes by how far their temperature readings are off",
      width: 1500,
      height: 938,
    },
    tech: ["Python", "Numpy", "Pandas", "Streamlit"],
    role: "Team Lead & Lead Engineer",
    location: "Tempe, AZ",
    bullets: [
      "Led a team of **5** developers to build a dashboard that analyzes over **60,000** weather readings from Meshtastic nodes and compares them with government data",
      "Pivoted project from a hardware build to a software dashboard to clearly diagnose issues with current Meshtastic nodes' weather data collection capabilities",
    ],
  },
];

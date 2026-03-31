export const commands = [
  "help",
  "about",
  "projects",
  "skills",
  "contact",
  "clear",
] as const;

export type CommandName = (typeof commands)[number];

type Project = {
  name: string;
  summary: string;
  language: string;
  updated: string;
  repoUrl: string;
  liveUrl?: string;
};

export const terminalPrompt = "visitor@parvans:~$";

export const asciiBanner = [
  "PPPP   AAA   RRRR   V   V   AAA   N   N      SSSS",
  "P   P A   A  R   R  V   V  A   A  NN  N     S",
  "PPPP  AAAAA  RRRR    V V   AAAAA  N N N       SSS",
  "P     A   A  R  R     V    A   A  N  NN          S",
  "P     A   A  R   R    V    A   A  N   N     SSSS",
] as const;

// export const asciiBanner = [
//   "####   ###   ####   #   #   ###   #   #      ####",
//   "#   # #   #  #   #  #   #  #   #  ##  #     #",
//   "####  #####  ####    # #   #####  # # #       ###",
//   "#     #   #  #  #     #    #   #  #  ##          #",
//   "#     #   #  #   #    #    #   #  #   #     ####",
// ] as const;


export const profile = {
  name: "Parvan S",
  role: "Full Stack Developer",
  location: "Kozhikode, Kerala, India",
  phone: "+91-7356247844",
  email: "parvansajeevan@gmail.com",
  linkedin: "https://linkedin.com/in/parvans",
  github: "https://github.com/parvans",
  summary:
    "Full Stack Developer with 2.5+ years of experience building scalable web applications, ERP systems, and realtime communication platforms using React.js, Next.js, Node.js, Python, MongoDB and PostgreSQL.",
  githubSnapshot: {
    publicRepos: 64,
    followers: 17,
    following: 23,
  },
} as const;

export const experience = [
  {
    title: "Software Engineer",
    company: "Netsonic Solutions LLC",
    mode: "Remote",
    period: "Nov 2024 - Oct 2025",
    highlights: [
      "Engineered an ERP platform covering HR, payroll, and rental management workflows.",
      "Reduced manual operational work by 90% through automation-driven product modules.",
      "Built backend services with Node.js, Python (Py4Web), and PostgreSQL while shipping responsive React.js and Next.js interfaces.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Connected Digital Systems Private Limited",
    mode: "On-site | Chennai, India",
    period: "Jun 2023 - Oct 2024",
    highlights: [
      "Delivered full-stack web applications with the PERN stack and MongoDB.",
      "Built Dimmenxion, a realtime chat application powered by Socket.IO.",
      "Shipped an HRMS platform and handled production debugging, integrations, and ongoing stability work.",
    ],
  },
] as const;

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "RVS College of Arts and Science, Coimbatore",
    period: "2021 - 2023",
    note: "CGPA: 9.1",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Mahe Co-operative College of Higher Education and Technology",
    period: "2018 - 2021",
    note: "CGPA: 7.2",
  },
] as const;

export const certifications = [
  "The Complete Web Development Bootcamp - Udemy",
] as const;

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Redux",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "Py4Web",
      "RESTful APIs",
      "Socket.IO",
      "Redis",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "Neon"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Vercel", "Cloudinary", "Git", "GitHub", "Postman"],
  },
  {
    label: "Architecture",
    items: [
      "MVC",
      "Authentication & Authorization",
      "API Integration",
      "Performance Optimization",
      "Agile Development",
    ],
  },
  {
    label: "AI-Assisted Development",
    items: ["GitHub Copilot", "ChatGPT"],
  },
] as const;

export const projects: readonly Project[] = [
  {
    name: "circl",
    summary:
      "Latest public TypeScript repository in the GitHub activity feed, updated on March 31, 2026.",
    language: "TypeScript",
    updated: "Mar 31, 2026",
    repoUrl: "https://github.com/parvans/circl",
    liveUrl: "https://circl-five.vercel.app/",
  },
  {
    name: "dsar-portalv1",
    summary: "Portal-style TypeScript application with a public Vercel deployment.",
    language: "TypeScript",
    updated: "Jan 29, 2026",
    repoUrl: "https://github.com/parvans/dsar-portalv1",
    liveUrl: "https://dsar-portalv1.vercel.app",
  },
  {
    name: "TALKLIA",
    summary: "Public chat product with a live demo.",
    language: "JavaScript",
    updated: "Jan 21, 2026",
    repoUrl: "https://github.com/parvans/TALKLIA",
    liveUrl: "https://talklia.vercel.app",
  },
  {
    name: "temp_chat",
    summary: "TypeScript chat project deployed on Vercel.",
    language: "TypeScript",
    updated: "Jan 21, 2026",
    repoUrl: "https://github.com/parvans/temp_chat",
    liveUrl: "https://temp-chat-green.vercel.app",
  },
  {
    name: "bloggerr",
    summary: "Blog-focused TypeScript app with a public deployment.",
    language: "TypeScript",
    updated: "Dec 26, 2025",
    repoUrl: "https://github.com/parvans/bloggerr",
    liveUrl: "https://bloggerr-lovat.vercel.app",
  },
  {
    name: "node-ecom-api",
    summary: "Node-based e-commerce API project from the current GitHub portfolio.",
    language: "JavaScript",
    updated: "Feb 4, 2026",
    repoUrl: "https://github.com/parvans/node-ecom-api",
  },
  {
    name: "game-leaderboard",
    summary: "Leaderboard interface with a public live demo.",
    language: "JavaScript",
    updated: "Oct 27, 2024",
    repoUrl: "https://github.com/parvans/game-leaderboard",
    liveUrl: "https://game-leaderboard.vercel.app",
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: "tel:+917356247844",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/parvans",
    href: profile.linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/parvans",
    href: profile.github,
  },
] as const;

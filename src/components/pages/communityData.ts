export type CommunityProfile = {
  eyebrow: string;
  title: string;
  status: string;
  summary: string;
  body: string;
  listHeading: string;
  items: string[];
};

export const communityProfiles: Record<string, CommunityProfile> = {
  "wa-community": {
    eyebrow: "WhatsApp Community",
    title: "VEXNOVA LABS Community",
    status: "Technology, Artificial Intelligence, Research & Innovation · Handle to be confirmed",
    summary:
      "A space for developers, researchers, students, technology enthusiasts, designers and independent thinkers to share knowledge, showcase projects, exchange resources and collaborate.",
    body: "Welcome to the VEXNOVA LABS Community, a space for developers, researchers, students, technology enthusiasts, designers and independent thinkers.\n\nConnect with people interested in artificial intelligence, software engineering, cybersecurity, automation, emerging technologies and research. Share knowledge, discuss ideas, showcase projects, exchange resources and explore opportunities to collaborate.",
    listHeading: "Community topics",
    items: [
      "Artificial Intelligence and Machine Learning",
      "Software Engineering and Development",
      "Cybersecurity and Digital Protection",
      "Automation and AI Agents",
      "Research and Emerging Technologies",
      "Digital Transformation and Innovation",
      "Developer Tools and Open Source",
    ],
  },
  "wa-updates": {
    eyebrow: "WhatsApp Announcements",
    title: "VEXNOVA LABS | Official Updates",
    status: "Dedicated announcements channel · Handle to be confirmed",
    summary:
      "Follow official updates from VEXNOVA LABS including company announcements, research insights, engineering updates, project progress, technology discussions and confirmed community opportunities.",
    body: "Follow official updates from VEXNOVA LABS. Receive company announcements, research insights, engineering updates, project progress, technology discussions and confirmed community opportunities.",
    listHeading: "Content categories",
    items: [
      "Official announcements",
      "Research and development updates",
      "Project progress",
      "Technology insights",
      "New initiatives",
      "Community announcements",
    ],
  },
  discord: {
    eyebrow: "Discord Community (Future Platform)",
    title: "VEXNOVA LABS Tech Hub",
    status: "Planned — publish only after the server is created and moderated",
    summary:
      "A technical collaboration space for developers, engineers, AI enthusiasts, researchers and technology professionals to discuss challenges and collaborate on projects.",
    body: "A technical collaboration space for developers, engineers, AI enthusiasts, researchers and technology professionals. Discuss technical challenges, exchange knowledge, explore emerging technologies and collaborate on ideas and projects.",
    listHeading: "Proposed channels",
    items: [
      "#announcements",
      "#introductions",
      "#general-discussion",
      "#artificial-intelligence",
      "#software-development",
      "#cybersecurity",
      "#research-and-innovation",
      "#projects-and-showcase",
      "#resources-and-learning",
      "#collaboration",
    ],
  },
  linkedin: {
    eyebrow: "LinkedIn",
    title: "VEXNOVA LABS",
    status: "Research Services / Technology, Information and Internet · Handle to be confirmed",
    summary:
      "Engineering Intelligence. Independent AI research and engineering laboratory exploring intelligent systems and emerging technologies.",
    body: "Engineering Intelligence.\n\nVEXNOVA LABS is an independent AI research and engineering laboratory exploring intelligent systems and emerging technologies. Our work brings together artificial intelligence, software engineering, cybersecurity, intelligent automation, research and digital transformation.\n\nWe investigate emerging ideas, engineer prototypes and develop practical systems designed to address complex challenges.",
    listHeading: "Specialties",
    items: [
      "Artificial Intelligence",
      "Software Engineering",
      "Intelligent Automation",
      "Cybersecurity",
      "Research and Innovation",
      "Digital Transformation",
      "Emerging Technologies",
      "Intelligent Systems",
    ],
  },
  x: {
    eyebrow: "X (Twitter)",
    title: "VEXNOVA LABS",
    status: "Tagline: Engineering Intelligence. · Handle to be confirmed",
    summary:
      "Independent AI research and engineering laboratory exploring intelligent systems, emerging technologies, software, cybersecurity and innovation.",
    body: "Independent AI research and engineering laboratory. Exploring intelligent systems, emerging technologies, software, cybersecurity and innovation. Beyond Intelligence.",
    listHeading: "Primary content",
    items: [
      "Short technology insights",
      "AI and engineering discussions",
      "Research observations",
      "Project development updates",
      "Company announcements",
      "Emerging technology commentary",
    ],
  },
  instagram: {
    eyebrow: "Instagram",
    title: "VEXNOVA LABS",
    status: "Display tagline: Beyond Intelligence. · Handle to be confirmed",
    summary:
      "Engineering Intelligence. AI Research | Software | Cybersecurity | Innovation. Researching what comes next.",
    body: "Engineering Intelligence.\nAI Research | Software | Cybersecurity | Innovation.\nResearching what comes next.",
    listHeading: "Primary content",
    items: [
      "Cinematic technology reels",
      "Project demonstrations",
      "AI and software concepts",
      "Research highlights",
      "Engineering visuals",
      "Behind-the-scenes development",
      "Company announcements",
    ],
  },
  youtube: {
    eyebrow: "YouTube",
    title: "VEXNOVA LABS",
    status: "Official video channel · Handle to be confirmed",
    summary:
      "Project demonstrations, technical explanations, research discussions and engineering experiments exploring what comes next.",
    body: "Welcome to VEXNOVA LABS. This channel explores artificial intelligence, software engineering, cybersecurity, intelligent automation and emerging technologies. Watch project demonstrations, technical explanations, research discussions, engineering experiments and insights into the technologies shaping what comes next.",
    listHeading: "Proposed playlists",
    items: [
      "AI & Intelligent Systems",
      "Software Engineering",
      "Cybersecurity & Digital Protection",
      "Research & Innovation",
      "Project Demonstrations",
      "Technology Explained",
      "VEXNOVA LABS Updates",
    ],
  },
  github: {
    eyebrow: "GitHub Organisation",
    title: "VEXNOVA LABS",
    status: "Proposed organisation profile · Handle to be confirmed",
    summary:
      "Independent AI research and engineering laboratory exploring intelligent systems, software, automation and emerging technologies.",
    body: "VEXNOVA LABS explores and develops practical technology through research, experimentation and engineering across artificial intelligence, intelligent automation, software engineering, cybersecurity and developer tools.",
    listHeading: "Repository categories",
    items: [
      "AI and Machine Learning",
      "Software and Applications",
      "Automation and Agents",
      "Security and Research",
      "Developer Tools",
      "Experiments and Prototypes",
    ],
  },
};

export const contentPillars = [
  [
    "Artificial Intelligence",
    "AI developments, intelligent systems, agent architectures, experiments and technical insights.",
  ],
  [
    "Engineering and Software",
    "Software projects, development demonstrations, engineering concepts and technical lessons.",
  ],
  [
    "Cybersecurity",
    "Digital protection, security awareness, defensive security, responsible research and secure engineering.",
  ],
  [
    "Research and Innovation",
    "Research questions, experiments, emerging technologies, prototypes and observations.",
  ],
  [
    "Company and Community",
    "Introduce VEXNOVA LABS, share project progress, communicate announcements and highlight community contributions.",
  ],
] as const;

export const publishingTargets = [
  ["LinkedIn", "2–3 posts / week"],
  ["X (Twitter)", "3–5 posts / week"],
  ["Instagram", "2–3 posts / week"],
  ["YouTube", "1–2 videos / month"],
  ["GitHub", "As development progresses"],
  ["WhatsApp", "Key updates & discussions"],
] as const;

export const accountDirectory = [
  ["WhatsApp Community", "VEXNOVA LABS Community", "To be confirmed"],
  ["WhatsApp Channel", "VEXNOVA LABS Updates", "To be confirmed"],
  ["Discord", "VEXNOVA LABS Tech Hub", "To be created"],
  ["LinkedIn", "VEXNOVA LABS", "To be confirmed"],
  ["X", "VEXNOVA LABS", "To be confirmed"],
  ["Instagram", "VEXNOVA LABS", "To be confirmed"],
  ["YouTube", "VEXNOVA LABS", "To be confirmed"],
  ["GitHub", "VEXNOVA LABS", "To be confirmed"],
] as const;

export type SolutionDivision = {
  title: string;
  description: string;
  solutions: string[];
  products: string[];
  keywords: string;
};

export const solutionDivisions: SolutionDivision[] = [
  {
    title: "Software Engineering & Development",
    description:
      "We design and build digital platforms, e-commerce experiences, customer portals, and APIs that connect business systems.",
    solutions: [
      "Custom website design and development",
      "E-commerce platforms and online stores",
      "Full-stack web applications and customer portals",
      "REST & GraphQL API architecture and integrations",
    ],
    products: [
      "VEX Commerce — E-commerce management platform",
      "VEX Studio — Modular business site starter kits",
      "VEX Sync — Unified inventory and order API hub",
    ],
    keywords:
      "software engineering development custom website web apps ecommerce online stores vex commerce client portal mobile api",
  },
  {
    title: "Intelligent Automation & AI",
    description:
      "We engineer AI-assisted workflows, private knowledge systems, and operational automations that connect teams, tools, and information.",
    solutions: [
      "AI workflow automation and multi-step orchestration",
      "Private RAG knowledge bases and internal copilots",
      "WhatsApp, email, and support desk automation",
      "Team AI literacy and applied prompt engineering training",
    ],
    products: [
      "VEX Intelligence — Local-first company RAG assistant",
      "VEX Flow — Ready-to-run business automation templates",
      "VEX Desk — Automated client intake and triage engine",
    ],
    keywords:
      "intelligent automation ai workflows agents rag knowledge base whatsapp crm chatbots document processing training",
  },
  {
    title: "Cybersecurity & Digital Protection",
    description:
      "We assess applications and infrastructure, strengthen identity and endpoint controls, and help organizations prepare for disruption.",
    solutions: [
      "Web application and infrastructure security assessments",
      "Network hardening, firewalling, and endpoint protection",
      "Automated backup, disaster recovery, and uptime monitoring",
      "Identity, access control, and security hygiene audits",
    ],
    products: [
      "VEX Shield — Continuous website and SSL health monitor",
      "VEX Vault — Encrypted backup and recovery checklists",
    ],
    keywords:
      "cybersecurity digital protection audits network hardening endpoint security backup recovery compliance zero trust",
  },
  {
    title: "Research & Innovation",
    description:
      "We experiment with compact language models, technical prototypes, and benchmarks for edge and low-bandwidth environments.",
    solutions: [
      "Small language model (SLM) experimentation and quantization",
      "Rapid technical prototyping and feasibility sprints",
      "Applied benchmarks for edge and low-bandwidth deployments",
    ],
    products: [
      "VXLM Tiny — Ultra-compact byte-level experimental LM",
      "VEX Lab Notes — Open engineering benchmarks and guides",
    ],
    keywords:
      "research innovation vxlm tiny language models edge ai benchmarks prototyping experiments",
  },
  {
    title: "Digital Transformation & Advisory",
    description:
      "We help organizations plan technology changes, improve cloud operations, and bring critical systems together.",
    solutions: [
      "Technology roadmaps and systems consolidation audits",
      "Cloud migration, hosting optimization, and speed tuning",
      "Ongoing IT support, maintenance, and staff onboarding",
    ],
    products: [
      "VEX Care — Monthly IT support and performance retainers",
      "VEX Pulse — Executive operations and KPI dashboard kit",
    ],
    keywords:
      "digital transformation advisory it support cloud migration operations strategy training analytics",
  },
];

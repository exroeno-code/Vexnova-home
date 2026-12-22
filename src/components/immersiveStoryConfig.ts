export type StoryStep = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  nextLabel: string;
  closingStatement?: string;
};

export const immersiveStorySteps: StoryStep[] = [
  {
    id: "mission-story",
    eyebrow: "Our mission",
    title: "Work smarter. Operate stronger. Grow with confidence.",
    description:
      "To explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation, developing intelligent systems and solutions that expand human capabilities and address complex real-world challenges.",
    nextLabel: "Mission",
  },
  {
    id: "vision-story",
    eyebrow: "Our vision",
    title: "Advancing what intelligence makes possible.",
    description:
      "We explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation. Our work focuses on developing intelligent systems and solutions that expand human capabilities and address complex real-world challenges.",
    nextLabel: "Vision",
    closingStatement: "Researching what comes next.",
  },
  {
    id: "technologies-story",
    eyebrow: "Our technologies",
    title: "Technology shaped around real organizations and real needs.",
    description:
      "Our proposed and available work spans AI and business automation, school and hotel systems, business websites, financial and payment systems, computer setup, networking, repairs, cloud support, and sector solutions for schools, hotels, businesses, and financial service providers.",
    nextLabel: "Technologies",
  },
];

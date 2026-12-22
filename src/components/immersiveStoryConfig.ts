export type StoryStep = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  closingStatement?: string;
  nextLabel: string;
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
      "We envision a future where intelligent systems help people and institutions solve increasingly complex challenges, unlock new possibilities and achieve what was once beyond reach. Through responsible research, advanced engineering and technological innovation, we aim to help shape that future.",
    closingStatement: "A future without limits to what intelligence can achieve.",
    nextLabel: "Vision",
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

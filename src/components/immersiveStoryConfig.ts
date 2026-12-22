export type StoryStep = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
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
    title: "A future shaped by intelligence, discovery, and engineering.",
    description:
      "To become an internationally respected Artificial Intelligence Research and Engineering Laboratory, advancing the frontiers of intelligent systems through scientific discovery, technological innovation, and engineering excellence — shaping a future where intelligence expands human capabilities and helps solve humanity's most complex challenges. Core idea: Build what comes next. Push the boundaries of intelligence. Engineer the future.",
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

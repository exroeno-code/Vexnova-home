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
      "To help organizations in Kenya and beyond work smarter, operate stronger, and grow with confidence through practical AI, intelligent automation, reliable IT infrastructure, and dependable technology services.",
    nextLabel: "Mission",
  },
  {
    id: "vision-story",
    eyebrow: "Our vision",
    title: "A future where every organization can grow with confidence.",
    description:
      "We deliver next-generation AI, automation, and business technology solutions for organizations in Kenya and beyond, including intelligent workflow systems, websites, software integration, financial management, cloud services, and cybersecurity support.",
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

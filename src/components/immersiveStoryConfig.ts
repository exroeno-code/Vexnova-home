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
    title: "Researching what comes next.",
    description:
      "We explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation. Our work focuses on developing intelligent systems and practical solutions that extend human capabilities and address complex challenges in the real world.",
    nextLabel: "Mission",
  },
  {
    id: "vision-story",
    eyebrow: "Our vision",
    title: "Advancing what intelligence makes possible.",
    description:
      "We envision a future where intelligent systems help people and institutions solve increasingly complex challenges, unlock new possibilities and achieve what was once beyond reach. Through responsible research, advanced engineering and technological innovation, we aim to help shape that future.",
    nextLabel: "Vision",
  },
  {
    id: "technologies-story",
    eyebrow: "Our solutions",
    title: "Building, automating, and protecting better systems.",
    description:
      "Our work spans software engineering, intelligent automation, cybersecurity, research and innovation, and digital transformation. We design and develop digital platforms, intelligent workflows, secure infrastructure, connected systems and experimental technologies that help organizations solve technical challenges and prepare for what comes next.",
    nextLabel: "Solutions",
  },
];

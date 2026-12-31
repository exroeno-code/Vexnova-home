const focusAreas = [
  {
    title: "Software Engineering & Development",
    description:
      "Designing and developing applications, digital platforms, websites, and connected systems.",
  },
  {
    title: "Intelligent Automation & AI",
    description: "Exploring AI agents, intelligent workflows, knowledge systems, and automation.",
  },
  {
    title: "Cybersecurity & Digital Protection",
    description:
      "Studying and engineering ways to protect applications, networks, infrastructure, and digital information.",
  },
  {
    title: "Research & Innovation",
    description:
      "Experimenting with emerging technologies, language models, prototypes, and new computing approaches.",
  },
  {
    title: "Digital Transformation & Advisory",
    description:
      "Helping organisations evaluate technology, modernise operations, and improve their digital infrastructure.",
  },
];

const principles = [
  {
    title: "Understand the problem",
    image: "/images/how-we-work-understand-problem.png",
    description:
      "We begin by understanding the challenge, the people involved, and the environment in which a solution must operate.",
  },
  {
    title: "Research and engineer",
    image: "/images/how-we-work-research-engineer.jpg",
    description:
      "We investigate possible approaches, evaluate technologies, and develop systems or prototypes suited to the problem.",
  },
  {
    title: "Test, refine and deliver",
    image: "/images/how-we-work-test-refine-deliver.png",
    description:
      "We evaluate the results, address weaknesses, consider security and reliability, and define clear next steps.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative bg-background py-20 text-foreground sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6B5000]">
            About VEXNOVA LABS
          </p>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Engineering Intelligence.
          </p>
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <article className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
              Beyond Intelligence.
            </p>
            <h2
              id="about-heading"
              className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]"
            >
              Researching what comes next.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              VEXNOVA LABS is an independent AI research and engineering laboratory exploring
              intelligent systems and emerging technologies. We investigate new ideas, engineer
              prototypes, and develop practical systems designed to address complex challenges.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Founded by Enosh Yeswa in Kenya, VEXNOVA LABS brings together artificial intelligence,
              software engineering, cybersecurity, automation, and applied research.
            </p>

            <div className="mt-10 border-t border-border pt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
                Why we exist
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Technology is changing what people and organisations can achieve. Artificial
                intelligence is opening new possibilities in how we think, build, work, and solve
                problems.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                We exist to explore those possibilities through research, experimentation, and
                engineering. Our focus is on understanding emerging technologies and turning
                promising ideas into systems with practical applications.
              </p>
            </div>
          </article>

          <article className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              How we work
            </p>
            <ol className="mt-4 grid gap-3">
              {principles.map((principle) => (
                <li
                  key={principle.title}
                  className="flex items-start gap-4 py-4"
                >
                  <img
                    src={principle.image}
                    alt={`${principle.title}: ${principle.description}`}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>

        <section
          className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12"
          aria-labelledby="exploration-heading"
        >
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
                What we work on
              </p>
              <h3
                id="exploration-heading"
                className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
              >
                Research, engineering, and practical systems.
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
              We bring together technical exploration and practical delivery across the systems and
              technologies shaping what comes next.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5">
            {focusAreas.map((area, index) => (
              <article
                key={area.title}
                className="border-t border-border py-5 sm:px-5 sm:first:pl-0 xl:px-4 xl:first:pl-0"
              >
                <span className="font-mono text-[11px] font-semibold text-[#6B5000]">
                  0{index + 1}
                </span>
                <h4 className="mt-3 text-sm font-semibold text-foreground">{area.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12"
          aria-labelledby="direction-heading"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
            Our direction
          </p>
          <h3
            id="direction-heading"
            className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
          >
            Beyond Intelligence.
          </h3>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            We are interested in what becomes possible when research, engineering, and human
            ingenuity come together. Our work continues through experimentation, learning, and the
            development of intelligent systems that can serve real-world needs.
          </p>
          <p className="mt-8 text-base font-semibold text-foreground sm:text-lg">
            Let's explore what's possible.
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Have a challenge, research idea, or technology project worth exploring?
          </p>
          <a href="/work-with-us" className="mt-4 inline-flex text-sm font-semibold uppercase tracking-[0.12em] text-[#6B5000] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B5000]">
            Start a Conversation with VEXNOVA LABS.
          </a>
        </section>
      </div>
    </section>
  );
}

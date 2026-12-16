import { mediaUrl } from "@/lib/media";

const explorationAreas = [
  {
    title: "AI and useful software",
    description: "Assistants, workflows, and product ideas.",
  },
  {
    title: "Immersive learning",
    description: "VR and AR for training and demonstrations.",
  },
  {
    title: "Business operations",
    description: "Digital tools for hospitality, healthcare, and commerce.",
  },
  {
    title: "Secure digital services",
    description: "Privacy-minded mobile and financial technology.",
  },
];

const principles = [
  {
    title: "Start with a real need",
    description:
      "Understand the people, problem, and current way of working before proposing technology.",
    image: "/images/services/digital-skills-training-featured.jpg",
    imageAlt:
      "Illustrative photo of an instructor guiding adult learners during digital-skills training.",
  },
  {
    title: "Keep the scope clear",
    description: "Agree what will be delivered, what it costs, and each side’s responsibilities.",
    image: "/images/services/computer-network-support-featured.jpg",
    imageAlt: "Illustrative photo of a technician setting up a computer network in a small office.",
  },
  {
    title: "Build with care",
    description:
      "Test the work, consider privacy and safety, and hand it over with clear next steps.",
    image: "/images/services/hotel-management-featured.jpg",
    imageAlt: "Illustrative photo of hotel staff reviewing operations at a reception desk.",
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
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <article className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
              Useful ideas. Real-world progress.
            </p>
            <h2
              id="about-heading"
              className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]"
            >
              Helping organizations work smarter, operate stronger, and grow with confidence.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              To help organizations in Kenya and beyond work smarter, operate stronger, and grow
              with confidence through practical AI, intelligent automation, reliable IT
              infrastructure, and dependable technology services.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Founded by Enosh Yeswa in Kakamega, Kenya, VEXNOVA LABS puts this mission into
              practice through computer and network support, business technology, and AI workflow
              audits.
            </p>
          </article>

          <article className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              How we work
            </p>
            <div className="mt-4 grid gap-3">
              {principles.map((principle) => (
                <article
                  key={principle.title}
                  className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 rounded-3xl bg-[#F7F6F2] p-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-5 sm:p-5"
                >
                  <img
                    src={mediaUrl(principle.image)}
                    alt={principle.imageAlt}
                    width={96}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </div>

        <section
          className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12"
          aria-labelledby="exploration-heading"
        >
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B5000]">
                Our direction
              </p>
              <h3
                id="exploration-heading"
                className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
              >
                What we’re exploring
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
              Some solutions are available on request; these areas show what we’re exploring next.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {explorationAreas.map((area, index) => (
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
      </div>
    </section>
  );
}

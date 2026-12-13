const explorationAreas = [
  {
    title: 'AI and useful software',
    description: 'Assistants, workflow tools, and ways to test product ideas.',
  },
  {
    title: 'Immersive learning',
    description: 'VR and AR experiences for training, demonstration, and testing.',
  },
  {
    title: 'Business operations',
    description: 'Digital tools for hospitality, healthcare administration, and commerce.',
  },
  {
    title: 'Secure digital services',
    description: 'Privacy-minded mobile tools and financial technology directions.',
  },
]

const principles = [
  {
    number: '01',
    title: 'Start with a real need',
    description: 'Understand the people, problem, and current way of working before proposing technology.',
  },
  {
    number: '02',
    title: 'Keep the scope clear',
    description: 'Agree what will be delivered, what it costs, and each side’s responsibilities.',
  },
  {
    number: '03',
    title: 'Build with care',
    description: 'Test the work, consider privacy and safety, and hand it over with clear next steps.',
  },
]

export function About() {
  return (
    <section id="about" className="relative bg-background py-20 text-foreground sm:py-28" aria-labelledby="about-heading">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-emerald">
            About VEXNOVA LABS
          </p>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
            Kenya-based technology company
          </span>
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <article className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-emerald">
              Useful ideas. Real-world progress.
            </p>
            <h2 id="about-heading" className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Technology for everyday business needs.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Founded by Enosh Yeswa in Kakamega, Kenya, VEXNOVA LABS focuses on practical
              technology for everyday business needs.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We help with computer and network support, business technology, and AI workflow audits. Our direction is to turn useful ideas into tools people can put to work.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex items-center border-b border-foreground pb-2 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue hover:text-accent-blue focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              Explore our services <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </article>

          <article className="border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              How we work
            </p>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {principles.map((principle) => (
                <div key={principle.number} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-5">
                  <span className="pt-1 font-mono text-sm font-semibold text-accent-emerald">{principle.number}</span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <section className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12" aria-labelledby="exploration-heading">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-emerald">
                Our direction
              </p>
              <h3 id="exploration-heading" className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Areas we are exploring
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
              Research and product directions—not launched VEXNOVA products or current service promises.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {explorationAreas.map((area, index) => (
              <article key={area.title} className="border-t border-border py-5 sm:px-5 sm:first:pl-0 xl:px-4 xl:first:pl-0">
                <span className="font-mono text-[11px] font-semibold text-accent-emerald">0{index + 1}</span>
                <h4 className="mt-3 text-sm font-semibold text-foreground">{area.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

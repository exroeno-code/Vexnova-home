import { teamRoles } from './teamRoles'

export function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="relative bg-secondary px-6 py-20 text-foreground sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-6 border-b border-border pb-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent-blue">The team</p>
            <h2 id="team-heading" className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              The right people for the right problem.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every project needs clear ownership from the first conversation to the final handover. Our team approach brings the work together around the problem, the technology, and the people who will use it.
          </p>
        </header>

        <div className="mt-2 divide-y divide-border border-b border-border md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {teamRoles.map((role) => (
            <article key={role.number} className="py-7 md:border-r md:border-border md:px-6 md:py-8 md:last:border-r-0 md:first:pl-0 md:last:pr-0">
              <span className="font-mono text-sm font-semibold text-accent-blue">{role.number}</span>
              <h3 className="mt-5 text-2xl font-bold leading-snug text-foreground">{role.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{role.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            We keep roles clear and bring in the skills a project needs. Tell us what you are working on and we will discuss the right next step.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="/team" className="inline-flex w-fit shrink-0 items-center border-b border-foreground/30 pb-2 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue hover:text-accent-blue focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2">
              Meet the team <span className="ml-2" aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="inline-flex w-fit shrink-0 items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent-blue focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2">
              Start a conversation <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

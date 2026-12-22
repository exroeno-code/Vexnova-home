import { solutionDivisions } from "@/data/solutionPortfolio";

export function Portfolio() {
  return (
    <section className="relative bg-background py-20 sm:py-28" aria-label="VEXNOVA LABS solution portfolio">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutionDivisions.map((division, index) => (
            <article
              key={division.title}
              className="rounded-2xl border border-white/10 bg-card p-6 shadow-lg shadow-black/20 sm:p-7"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-xl font-bold text-foreground">{division.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {division.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { immersiveStorySteps } from "./immersiveStoryConfig";

export function ImmersiveStory() {
  const reducedMotion = usePrefersReducedMotion();

  const scrollToStep = (index: number) => {
    document.getElementById(immersiveStorySteps[index]?.id ?? "")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const scrollToSolutions = () => {
    document
      .getElementById("solutions")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="immersive-story"
      className="relative z-10 isolate min-h-[300svh] bg-transparent text-white"
      aria-label="AI and business technology overview"
    >
      <div
        className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden bg-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 -mt-[100vh]">
        {immersiveStorySteps.map((step, index) => {
          const isLastStep = index === immersiveStorySteps.length - 1;
          const headingId = `${step.id}-heading`;

          return (
            <article
              key={step.id}
              id={step.id}
              aria-labelledby={headingId}
              className="flex min-h-screen items-center justify-center px-6 sm:px-10 lg:px-16"
            >
              <div
                className={`mx-auto w-full text-center ${isLastStep ? "max-w-5xl" : "max-w-4xl"}`}
              >
                <h2
                  id={headingId}
                  className={`mx-auto mt-5 font-black leading-[1.02] tracking-[-0.045em] ${isLastStep ? "max-w-6xl" : "max-w-5xl"} text-[clamp(1.875rem,3.5vw,3rem)]`}
                >
                  {step.title}
                </h2>
                <p
                  className={`mx-auto mt-6 text-sm leading-relaxed text-white/80 sm:text-base ${isLastStep ? "max-w-2xl" : "max-w-xl"}`}
                >
                  {step.description}
                </p>
                {step.closingStatement && (
                  <p className="mx-auto mt-5 max-w-xl text-sm font-bold leading-relaxed text-white sm:text-base">
                    {step.closingStatement}
                  </p>
                )}
                {index === 0 ? (
                  <a
                    href="/mission-vision"
                    className="mt-9 inline-flex min-h-12 items-center rounded-full border border-transparent px-6 py-3 text-sm font-bold transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base bg-[#D4A017] text-black hover:brightness-95"
                  >
                    {step.nextLabel}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => (isLastStep ? scrollToSolutions() : scrollToStep(index + 1))}
                    className="mt-9 inline-flex min-h-12 items-center rounded-full border border-transparent px-6 py-3 text-sm font-bold transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base bg-[#D4A017] text-black hover:brightness-95"
                  >
                    {step.nextLabel}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Footer } from "@/components/Footer";
import { mediaUrl } from "@/lib/media";

const chapters = [
  {
    id: "mission",
    headingId: "mission-heading",
    title: "Our Mission",
    description:
      "To explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation, developing intelligent systems and solutions that expand human capabilities and address complex real-world challenges.",
    video: "/mission-vision-background.mp4",
    action: true,
  },
  {
    id: "vision",
    headingId: "vision-heading",
    title: "Our Vision",
    description:
      "To become an internationally respected Artificial Intelligence Research and Engineering Laboratory, advancing the frontiers of intelligent systems through scientific discovery, technological innovation, and engineering excellence — shaping a future where intelligence expands human capabilities and helps solve humanity's most complex challenges.",
    coreIdea: "Build what comes next. Push the boundaries of intelligence. Engineer the future.",
    visionStatement: "A future shaped by intelligence, discovery, and engineering.",
    video: "/vision-background.mp4",
    action: false,
  },
] as const;

function ChapterBackgroundVideo({ src, eager }: { src: string; eager: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    if (shouldLoad || typeof IntersectionObserver === "undefined") {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="absolute inset-0 bg-black" aria-hidden="true">
      {shouldLoad ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source src={mediaUrl(src)} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}

export function MissionVisionPage() {
  return (
    <>
      <main className="relative isolate bg-black text-white">
        <header className="fixed inset-x-0 top-0 z-[110] border-b border-white/15 bg-black/45 shadow-sm backdrop-blur-lg">
          <nav
            aria-label="Mission and Vision page navigation"
            className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
          >
            <a
              href="/"
              className="font-bagel text-sm tracking-wide text-white transition-colors hover:text-[#D4A017] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017] sm:text-base"
            >
              VEXNOVA LABS
            </a>
            <div className="flex items-center gap-3 text-xs font-medium text-white sm:gap-6 sm:text-sm">
              <a
                href="/"
                className="transition-colors hover:text-[#D4A017] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                Home
              </a>
              <a
                href="#mission"
                className="transition-colors hover:text-[#D4A017] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                Mission
              </a>
              <a
                href="#vision"
                className="transition-colors hover:text-[#D4A017] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                Vision
              </a>
            </div>
          </nav>
        </header>

        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={chapter.headingId}
            className="relative isolate min-h-[145svh] bg-black"
          >
            <div className="sticky top-0 h-[100svh] overflow-hidden bg-black pt-16">
              <ChapterBackgroundVideo src={chapter.video} eager={chapter.id === "mission"} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/65"
              />
              <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-6 pb-12 pt-16 text-center sm:px-10">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#D4A017] sm:text-sm">
                  VEXNOVA LABS
                </p>
                {chapter.id === "mission" ? (
                  <h1
                    id={chapter.headingId}
                    className="font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-white"
                  >
                    {chapter.title}
                  </h1>
                ) : (
                  <h2
                    id={chapter.headingId}
                    className="font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-white"
                  >
                    {chapter.title}
                  </h2>
                )}
                <p className="mx-auto mt-7 max-w-5xl text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold leading-snug tracking-[-0.025em] text-white/95">
                  {chapter.description}
                </p>
                {"coreIdea" in chapter && (
                  <div className="mt-7 max-w-4xl space-y-3 text-sm font-semibold tracking-wide text-white/90 sm:text-base">
                    <p><span className="text-[#D4A017]">Core idea:</span> {chapter.coreIdea}</p>
                    <p><span className="text-[#D4A017]">Vision statement:</span> {chapter.visionStatement}</p>
                  </div>
                )}
                {chapter.action && (
                  <a
                    href="/"
                    aria-label="Return to the VEXNOVA LABS homepage"
                    className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full border border-transparent bg-[#D4A017] px-7 py-3 text-sm font-bold text-black transition hover:brightness-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base"
                  >
                    Home
                  </a>
                )}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}

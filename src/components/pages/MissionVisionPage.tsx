import { Footer } from "@/components/Footer";
import { SiteNavbar } from "@/components/SiteNavbar";

const chapters = [
  {
    id: "mission",
    headingId: "mission-heading",
    title: "Our Mission",
    description:
      "We explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation. Our work focuses on developing intelligent systems and practical solutions that extend human capabilities and address complex challenges in the real world.",
    action: true,
  },
  {
    id: "vision",
    headingId: "vision-heading",
    title: "Advancing what intelligence makes possible.",
    description:
      "We envision a future where intelligent systems help people and institutions solve increasingly complex challenges, unlock new possibilities and achieve what was once beyond reach. Through responsible research, advanced engineering and technological innovation, we aim to help shape that future. A future without limits to what intelligence can achieve.",
    action: false,
  },
] as const;

function ChapterBackground({ eager }: { eager: boolean }) {
  return (
    <div
      className="absolute inset-0 bg-[#171a1e] bg-cover bg-center"
      style={{ backgroundImage: "url('/images/vexnova-labs-solid-watermark.jpg')" }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[#111418]/55" />
      {!eager ? <div className="absolute inset-0 bg-[#111418]/10" /> : null}
    </div>
  );
}

export function MissionVisionPage() {
  return (
    <>
      <main className="relative isolate bg-black text-white">
        <SiteNavbar forceSolid />

        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={chapter.headingId}
            className="relative isolate min-h-[145svh] bg-black"
          >
            <div className="sticky top-0 h-[100svh] overflow-hidden bg-black pt-16">
              <ChapterBackground eager={chapter.id === "mission"} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111418]/35 via-[#111418]/45 to-[#111418]/75"
              />
              <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-6 pb-12 pt-16 text-center sm:px-10">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d6a756] sm:text-sm">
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
                    className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-[#d6a756] px-7 py-3 text-sm font-bold text-[#171a1e] transition hover:bg-[#f0c77c] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#171a1e] sm:text-base"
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

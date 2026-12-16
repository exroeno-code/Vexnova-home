import { mediaUrl } from "@/lib/media";

export function MissionVisionPage() {
  return (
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

      <section
        id="mission"
        aria-labelledby="mission-heading"
        className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-black"
      >
        <video
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src={mediaUrl("/mission-vision-background.mp4")} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/50 to-black/60"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-28 text-center sm:px-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#D4A017] sm:text-sm">
            VEXNOVA LABS
          </p>
          <h1
            id="mission-heading"
            className="font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-white"
          >
            Our Mission
          </h1>
          <p className="mx-auto mt-7 max-w-5xl text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold leading-snug tracking-[-0.025em] text-white/95">
            To help organizations in Kenya and beyond work smarter, operate stronger, and grow with
            confidence through practical AI, intelligent automation, reliable IT infrastructure, and
            dependable technology services.
          </p>
          <a
            href="/"
            aria-label="Return to the VEXNOVA LABS homepage"
            className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full border border-transparent bg-[#D4A017] px-7 py-3 text-sm font-bold text-black transition hover:brightness-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base"
          >
            Home
          </a>
        </div>
      </section>

      <section
        id="vision"
        aria-labelledby="vision-heading"
        className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-black"
      >
        <video
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src={mediaUrl("/vision-background.mp4")} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/50 to-black/60"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-28 text-center sm:px-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#D4A017] sm:text-sm">
            VEXNOVA LABS
          </p>
          <h2
            id="vision-heading"
            className="font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-white"
          >
            Our Vision
          </h2>
          <p className="mx-auto mt-7 max-w-5xl text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold leading-snug tracking-[-0.025em] text-white/95">
            A future where every organization can use trusted AI and next-generation technology to
            reach its potential, serve people better, and create lasting progress.
          </p>
        </div>
      </section>
    </main>
  );
}

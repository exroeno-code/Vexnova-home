import teamPortrait from "../assets/team-member-1.png";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-white px-6 py-12 text-[#171411] sm:px-8 sm:py-16 md:py-20 lg:px-12"
    >
      <div className="mx-auto grid max-w-[805px] items-center gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,386px)] md:gap-[clamp(2rem,10.75vw,6.375rem)]">
        <div className="max-w-[315px]">
          <h2 id="team-heading" className="text-2xl font-medium leading-[30px] tracking-tight">
            Meet our leadership
          </h2>
          <p className="mt-2 max-w-[315px] text-[13px] leading-[19px] text-[#343434]">
            Our leaders guide Vexnova Labs as practical technology evolves, helping businesses solve
            everyday challenges and work smarter.
          </p>
          <a
            href="/team"
            className="mt-5 inline-flex h-[29px] w-[160px] items-center justify-center rounded-full bg-[#967000] text-[11px] font-bold leading-none text-white transition-colors hover:bg-[#805f00] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#967000] focus-visible:ring-offset-4"
          >
            Get to know our leadership
          </a>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[19px] bg-[#e8ded2] md:aspect-square md:max-w-[386px] md:justify-self-end">
          <img
            src={teamPortrait}
            alt="A member of the Vexnova Labs team"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

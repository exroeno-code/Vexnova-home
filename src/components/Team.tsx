import teamPortrait from "../assets/team-leadership.jpg";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-white px-5 py-14 text-[#171411] sm:px-8 sm:py-16 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-[920px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-12">
        <div className="max-w-[380px] lg:pt-12">
          <h2
            id="team-heading"
            className="text-[28px] font-medium leading-[1.12] tracking-tight sm:text-[30px] lg:text-[34px]"
          >
            Meet our leadership
          </h2>
          <p className="mt-3 max-w-[360px] text-[15px] leading-6 text-[#343434] sm:text-base sm:leading-[26px]">
            Our leaders guide Vexnova Labs as practical technology evolves, helping businesses solve
            everyday challenges and work smarter.
          </p>
          <a
            href="/team"
            className="mt-5 inline-flex h-[34px] w-[184px] items-center justify-center rounded-full bg-[#967000] text-xs font-bold leading-none text-white transition-colors hover:bg-[#805f00] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#967000] focus-visible:ring-offset-4"
          >
            Get to know our leadership
          </a>
        </div>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-[19px] bg-[#e8ded2] lg:justify-self-end">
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

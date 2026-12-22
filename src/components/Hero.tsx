"use client";

import { SiteNavbar } from "./SiteNavbar";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-transparent">
      <SiteNavbar isHome />

      {/* Centered hero statement */}
      <div className="absolute inset-x-0 top-1/2 z-40 -translate-y-1/2 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <h1
            aria-label="Engineering intelligence for a world beyond limits."
            className="text-center font-sans text-[21px] max-[379px]:text-[18px] min-[768px]:max-[1023px]:text-[28px] min-[1024px]:max-[1439px]:text-[36px] min-[1440px]:text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
          >
            Engineering intelligence for a world beyond limits.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-center font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            We explore emerging technologies and engineer intelligent systems that expand human capabilities, solve complex challenges, and shape what comes next.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { SiteNavbar } from "./SiteNavbar";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-transparent">
      <SiteNavbar isHome />

      {/* Big Studio Title - Lower Left */}
      <div className="absolute bottom-8 left-5 right-5 z-40 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
        <div className="mx-auto max-w-6xl">
          <h1
            aria-label="Building intelligent systems for a more capable world."
            className="text-center font-sans text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
          >
            <span className="block">Building intelligent systems</span>
            <span className="block">for a more capable world.</span>
          </h1>
        </div>
      </div>
    </div>
  );
}

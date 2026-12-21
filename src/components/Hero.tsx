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
            aria-label="Building intelligent systems for a more capable world."
            className="text-center font-sans text-[clamp(1.125rem,2vw,2rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
          >
            <span className="block">Building intelligent systems</span>
            <span className="block">for a more capable world.</span>
          </h1>
        </div>
      </div>
    </div>
  );
}

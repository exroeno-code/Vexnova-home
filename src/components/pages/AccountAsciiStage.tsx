import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const GLYPHS = ".,:;irsXA253hMHGS#9B&@";

export function AccountAsciiStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseForPreference = () => {
      if (preference.matches) setIsPlaying(false);
    };
    pauseForPreference();
    preference.addEventListener("change", pauseForPreference);
    return () => preference.removeEventListener("change", pauseForPreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let elapsed = 0;
    let frame = 0;
    let lastPaint = 0;

    const paint = (time: number) => {
      if (!width || !height) return;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const backdrop = context.createLinearGradient(0, 0, 0, height);
      backdrop.addColorStop(0, "#050505");
      backdrop.addColorStop(0.58, "#0c0a08");
      backdrop.addColorStop(1, "#1b1711");
      context.fillStyle = backdrop;
      context.fillRect(0, 0, width, height);

      const halo = context.createRadialGradient(
        width * 0.5,
        height * 0.48,
        4,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.48,
      );
      halo.addColorStop(0, "rgba(199, 151, 77, 0.14)");
      halo.addColorStop(1, "rgba(199, 151, 77, 0)");
      context.fillStyle = halo;
      context.fillRect(0, 0, width, height);

      const cellWidth = width < 500 ? 8 : width < 820 ? 9 : 10;
      const cellHeight = Math.round(cellWidth * 1.55);
      const columns = Math.ceil(width / cellWidth);
      const rows = Math.ceil(height / cellHeight);
      const flap = 0.76 + 0.24 * Math.cos(time * 2.1);
      context.font = `500 ${Math.max(8, Math.round(cellHeight * 0.72))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let row = 0; row < rows; row += 1) {
        const y = (row + 0.5) * cellHeight;
        const vertical = (y - height * 0.5) / (height * 0.39);
        for (let column = 0; column < columns; column += 1) {
          const x = (column + 0.5) * cellWidth;
          const horizontal = (x - width * 0.5) / (width * 0.42);
          const wingX = Math.abs(horizontal) / Math.max(0.43, flap);
          const upperWing = Math.exp(
            -(((wingX - 0.46) / 0.42) ** 2 + ((vertical + 0.25) / 0.36) ** 2) * 1.25,
          );
          const lowerWing =
            0.72 * Math.exp(-(((wingX - 0.4) / 0.34) ** 2 + ((vertical - 0.34) / 0.3) ** 2) * 1.2);
          const body = 0.82 * Math.exp(-((horizontal / 0.055) ** 2 + (vertical / 0.43) ** 2) * 1.2);
          const intensity = Math.min(1, upperWing + lowerWing + body);
          if (intensity < 0.1) continue;

          const shimmer = 0.88 + 0.12 * Math.sin(time * 2.3 + column * 0.17 + row * 0.11);
          const glyphIndex = Math.min(
            GLYPHS.length - 1,
            Math.floor(intensity * shimmer * (GLYPHS.length - 1)),
          );
          const opacity = Math.min(0.95, 0.2 + intensity * 0.78) * shimmer;
          context.fillStyle = `rgba(235, ${Math.round(180 + 55 * intensity)}, ${Math.round(107 + 90 * intensity)}, ${opacity.toFixed(3)})`;
          context.fillText(GLYPHS.charAt(glyphIndex), x, y);
        }
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      pixelRatio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      paint(elapsed);
    };

    const animate = (now: number) => {
      if (now - lastPaint >= 1000 / 30) {
        if (lastPaint) elapsed += Math.min((now - lastPaint) / 1000, 0.08);
        lastPaint = now;
        paint(elapsed);
      }
      frame = window.requestAnimationFrame(animate);
    };

    const syncAnimation = () => {
      window.cancelAnimationFrame(frame);
      if (isPlaying && !document.hidden) {
        lastPaint = 0;
        frame = window.requestAnimationFrame(animate);
      } else {
        paint(elapsed);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", syncAnimation);
    resize();
    syncAnimation();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncAnimation);
    };
  }, [isPlaying]);

  return (
    <section
      aria-label="Vexnova account artwork"
      className="relative min-h-[15rem] overflow-hidden bg-[#050505] text-[#f4d49b] sm:min-h-[18rem] lg:sticky lg:top-0 lg:h-screen lg:min-h-0"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(238,199,132,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(238,199,132,0.025)_1px,transparent_1px)] bg-size-[28px_28px]"
      />
      <p className="sr-only">
        A warm gold ASCII butterfly gently beats its wings on a dark Vexnova account screen.
      </p>

      <div className="absolute left-5 right-5 top-5 flex items-start justify-between font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-[#f4d49b]/65 sm:left-8 sm:right-8 sm:top-8">
        <div>
          <p>VEXNOVA / IDENTITY</p>
          <p className="mt-1 text-[#f4d49b]/40">ACCOUNT SPACE — 01</p>
        </div>
        <p className="text-right">
          PRIVATE
          <br />
          PROFILE
        </p>
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
        <div className="max-w-xs">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#d3a65f]">
            Vexnova Labs
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
            A considered space for your profile and account.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={isPlaying ? "Pause butterfly animation" : "Play butterfly animation"}
          aria-pressed={!isPlaying}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#f4d49b]/35 bg-black/40 px-4 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#f4d49b] backdrop-blur transition hover:border-[#f4d49b]/70 hover:bg-black/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#f4d49b]"
        >
          {isPlaying ? (
            <Pause size={14} aria-hidden="true" />
          ) : (
            <Play size={14} aria-hidden="true" />
          )}
          <span>{isPlaying ? "Pause" : "Play"}</span>
        </button>
      </div>
    </section>
  );
}

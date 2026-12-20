import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const HIGH_QUALITY_MIN_DOWNLINK_MBPS = 3;
const HERO_VIDEO_START_DELAY_MS = 300;

type CinematicExperienceProps = {
  children: ReactNode;
};

export function CinematicExperience({ children }: CinematicExperienceProps) {
  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoStartAllowedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const startVideo = useCallback(() => {
    const video = videoRef.current;
    const sequence = sequenceRef.current;
    if (!video || !sequence || sequence.getBoundingClientRect().bottom <= 0) return;

    const playWhenReady = () => {
      if (video.paused) void video.play().catch(() => undefined);
    };

    if (!video.hasAttribute("src")) {
      const connection = (
        navigator as Navigator & { connection?: { downlink?: number; saveData?: boolean } }
      ).connection;
      const downlink = connection?.downlink;
      const smallViewport = window.matchMedia("(max-width: 1023px)").matches;
      const useLowBandwidthRendition =
        Boolean(video.dataset["lowBandwidthSrc"]) &&
        (smallViewport ||
          connection?.saveData === true ||
          typeof downlink !== "number" ||
          downlink < HIGH_QUALITY_MIN_DOWNLINK_MBPS);
      const deferredSrc = useLowBandwidthRendition
        ? video.dataset["lowBandwidthSrc"]
        : video.dataset["desktopSrc"];
      if (!deferredSrc) return;
      video.addEventListener("loadeddata", playWhenReady, { once: true });
      video.addEventListener("canplay", playWhenReady, { once: true });
      video.src = deferredSrc;
      video.load();
      playWhenReady();
      return;
    }

    playWhenReady();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = 0;
    video.muted = true;
    video.defaultMuted = true;

    if (reducedMotion) return;

    const videoStartTimer = window.setTimeout(() => {
      videoStartAllowedRef.current = true;
      startVideo();
    }, HERO_VIDEO_START_DELAY_MS);

    return () => {
      window.clearTimeout(videoStartTimer);
      video.pause();
    };
  }, [reducedMotion, startVideo]);

  useEffect(() => {
    const video = videoRef.current;
    const sequence = sequenceRef.current;
    const mediaFrame = mediaFrameRef.current;
    if (!video || !sequence || !mediaFrame) return;

    const syncPlaybackToSequence = () => {
      const bounds = sequence.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sequenceHeight = sequence.offsetHeight;
      const releaseTop = Math.max(0, sequenceHeight - viewportHeight);
      const shouldPin = bounds.top <= 0 && bounds.bottom > viewportHeight;

      mediaFrame.style.position = shouldPin ? "fixed" : "absolute";
      mediaFrame.style.top = shouldPin ? "0px" : `${bounds.top > 0 ? 0 : releaseTop}px`;
      mediaFrame.style.bottom = "auto";
      mediaFrame.style.left = "0px";
      mediaFrame.style.width = shouldPin ? "100vw" : "100%";
      mediaFrame.style.height = `${viewportHeight}px`;

      if (bounds.bottom <= 0) {
        video.pause();
        return;
      }

      if (reducedMotion) return;
      if (!video.hasAttribute("src")) {
        if (videoStartAllowedRef.current) startVideo();
      } else if (video.paused) {
        void video.play().catch(() => undefined);
      }
    };

    syncPlaybackToSequence();
    window.addEventListener("scroll", syncPlaybackToSequence, { passive: true });
    window.addEventListener("resize", syncPlaybackToSequence);
    return () => {
      window.removeEventListener("scroll", syncPlaybackToSequence);
      window.removeEventListener("resize", syncPlaybackToSequence);
    };
  }, [reducedMotion, startVideo]);

  return (
    <div ref={sequenceRef} className="relative isolate z-[110]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div
          ref={mediaFrameRef}
          className="absolute left-0 top-0 h-screen w-full overflow-hidden bg-[#10191e]"
        >
          <img
            src="/hero-poster.webp"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "100% center" }}
          />
          <video
            id="hero-background-video"
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "100% center", backgroundColor: "transparent" }}
            poster="/hero-poster.webp"
            preload="none"
            muted
            loop
            playsInline
            aria-hidden="true"
            data-desktop-src="/hero-high.mp4"
            data-low-bandwidth-src="/hero-mobile.mp4"
          >
            Your browser does not support the video tag.
          </video>
          <div className="pointer-events-none absolute inset-0 bg-black/10 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

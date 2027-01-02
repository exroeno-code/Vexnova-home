import { Camera, Eye, EyeOff, LogOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  DISPLAY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  initialsFor,
  isValidEmail,
  normalizeDisplayName,
  normalizeEmail,
  suggestDisplayName,
} from "@/lib/profile";
import { getSupabase } from "@/lib/supabase";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type View = "loading" | "unavailable" | "error" | "signed-out" | "signed-in";
type Notice = { tone: "ok" | "error"; text: string } | null;
type AccountUser = { id: string; email: string; suggestedName: string; avatarUrl?: string | undefined };

const COOLDOWN_SECONDS = 60;
const SESSION_CHECK_TIMEOUT_MS = 8_000;
const whatsappUrl =
  "https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%20need%20help%20with%20my%20account.";

const cutoraStyles = `
  .cutora-page, .cutora-page * { box-sizing: border-box; }
  .cutora-page { --u: max(.62px, min(100vw / 1672, 100dvh / 941)); --ink: #14171b; --secondary: #3f4852; --muted: #55616d; --placeholder: #5d6873; --line: #d8dde2; --line-soft: #e7eaed; --card: #fefefe; --button: #171b20; --amber: #b77718; --amber-light: #9a6413; min-height: 100dvh; overflow: hidden; background: #1b1f23; color: var(--ink); font-family: "Lexend", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
  .cutora-page a, .cutora-page button, .cutora-page input { font: inherit; }
  .cutora-stage { position: relative; display: flex; height: 100dvh; min-height: 100dvh; width: 100%; overflow: hidden; background: #10191e url("/hero-poster.webp") center / cover no-repeat; }
  .cutora-video { position: absolute; inset: 0; z-index: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; pointer-events: none; transition: opacity .8s ease; }
  .cutora-video.ready { opacity: 1; }
  .cutora-scrim { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(to right, rgba(0,0,0,.42), rgba(0,0,0,0) calc(150 * var(--u))), linear-gradient(to bottom, rgba(0,0,0,.46), rgba(0,0,0,0) calc(140 * var(--u))), linear-gradient(to top, rgba(20,10,0,.38), rgba(20,10,0,0) calc(420 * var(--u))); }
  .cutora-hero { position: relative; z-index: 2; display: flex; min-width: 0; flex: 1 1 auto; min-height: 100dvh; flex-direction: column; justify-content: space-between; padding: calc(57 * var(--u)) calc(54 * var(--u)) calc(64 * var(--u)) calc(92.5 * var(--u)); color: #fff; }
  .cutora-topbar { display: flex; align-items: center; justify-content: space-between; gap: calc(20 * var(--u)); }
  .cutora-brand { display: inline-flex; align-items: center; gap: calc(14 * var(--u)); color: #fff; text-decoration: none; animation: cutora-fade-up .65s cubic-bezier(.22,1,.36,1) .05s backwards; }
  .cutora-brand-tile { display: grid; width: calc(48 * var(--u)); height: calc(48 * var(--u)); flex-shrink: 0; place-items: center; border-radius: calc(12 * var(--u)); }
  .cutora-brand-tile svg, .cutora-brand-tile img { width: calc(28 * var(--u)); height: calc(28 * var(--u)); }
  .cutora-brand-name { font-size: calc(27 * var(--u)); font-weight: 800; letter-spacing: calc(-.5 * var(--u)); line-height: 1; }
  .cutora-back { color: var(--amber-light); font-size: calc(17.4 * var(--u)); font-weight: 520; text-decoration: none; white-space: nowrap; animation: cutora-fade-up .65s cubic-bezier(.22,1,.36,1) .14s backwards; }
  .cutora-back:hover, .cutora-card a:hover { opacity: .78; }
  .cutora-pitch { max-width: calc(820 * var(--u)); }
  .cutora-headline { color: #fff; font-size: calc(62 * var(--u)); font-weight: 600; line-height: calc(70 * var(--u)); letter-spacing: calc(-2.6 * var(--u)); text-shadow: 0 calc(2 * var(--u)) calc(24 * var(--u)) rgba(0,0,0,.22); }
  .cutora-headline-line { display: block; white-space: nowrap; animation: cutora-wipe-up .78s cubic-bezier(.22,1,.36,1) backwards; }
  .cutora-headline-line:nth-child(1) { animation-delay: .22s; }
  .cutora-headline-line:nth-child(2) { animation-delay: .34s; }
  .cutora-subline { margin-top: calc(19 * var(--u)); color: rgba(255,255,255,.92); font-size: calc(20 * var(--u)); font-weight: 460; line-height: calc(27.5 * var(--u)); text-shadow: 0 calc(1 * var(--u)) calc(14 * var(--u)) rgba(0,0,0,.28); animation: cutora-fade-up .72s cubic-bezier(.22,1,.36,1) .48s backwards; }
  .cutora-dots { display: flex; align-items: center; gap: calc(9 * var(--u)); margin-top: calc(35.5 * var(--u)); animation: cutora-fade-up .65s cubic-bezier(.22,1,.36,1) .62s backwards; }
  .cutora-dot { width: calc(9 * var(--u)); height: calc(9 * var(--u)); padding: 0; border: 0; border-radius: 999px; background: rgba(255,255,255,.55); cursor: pointer; transition: width .28s cubic-bezier(.22,1,.36,1), background-color .24s ease; }
  .cutora-dot.active { width: calc(34.5 * var(--u)); background: var(--amber); }
  .cutora-card-panel { position: relative; z-index: 2; display: flex; flex: 0 0 calc(742.4 * var(--u)); margin: calc(18 * var(--u)) calc(18 * var(--u)) calc(22.5 * var(--u)) 0; }
  .cutora-card { display: flex; width: 100%; height: 100%; min-height: 0; align-items: center; overflow: auto; padding: calc(40 * var(--u)) calc(40 * var(--u)) calc(40 * var(--u)) calc(96.2 * var(--u)); border: 1px solid rgba(255,255,255,.42); border-radius: calc(20 * var(--u)); background: rgba(255,255,255,.62); box-shadow: 0 calc(24 * var(--u)) calc(64 * var(--u)) rgba(0,0,0,.18); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); animation: cutora-card-settle .72s cubic-bezier(.22,1,.36,1) .1s backwards; }
  .cutora-form-wrap { width: calc(559 * var(--u)); max-width: 100%; }
  .cutora-card h1 { margin: 0; color: var(--ink); font-size: calc(50.6 * var(--u)); font-weight: 660; line-height: 1.08; letter-spacing: calc(-1.9 * var(--u)); }
  .cutora-card-subline { margin: calc(10 * var(--u)) 0 0; color: var(--secondary); font-size: calc(19 * var(--u)); line-height: 1.4; }
  .cutora-form { display: grid; gap: calc(20 * var(--u)); margin-top: calc(36 * var(--u)); }
  .cutora-field { display: grid; gap: calc(9 * var(--u)); }
  .cutora-field label { color: var(--ink); font-size: calc(17.4 * var(--u)); font-weight: 560; }
  .cutora-input { width: 100%; height: calc(66 * var(--u)); padding: 0 calc(20 * var(--u)); border: max(1px, calc(1 * var(--u))) solid var(--line); border-radius: calc(10 * var(--u)); outline: none; background: #fff; color: var(--ink); font-size: calc(17 * var(--u)); }
  .cutora-input::placeholder { color: var(--placeholder); }
  .cutora-input:focus { border-color: var(--amber); box-shadow: 0 0 0 calc(3 * var(--u)) rgba(245,154,8,.16); }
  .cutora-captcha { min-height: calc(65 * var(--u)); }
  .cutora-options { display: flex; align-items: center; justify-content: space-between; gap: calc(12 * var(--u)); color: var(--secondary); font-size: calc(16.6 * var(--u)); }
  .cutora-remember { display: inline-flex; align-items: center; gap: calc(11 * var(--u)); cursor: pointer; }
  .cutora-remember input { width: calc(26 * var(--u)); height: calc(26 * var(--u)); accent-color: var(--button); }
  .cutora-link { color: var(--amber); font-weight: 560; text-decoration: none; }
  .cutora-primary, .cutora-google { display: inline-flex; width: 100%; min-height: calc(66 * var(--u)); align-items: center; justify-content: center; gap: calc(13 * var(--u)); border-radius: 999px; cursor: pointer; font-size: calc(18 * var(--u)); font-weight: 620; transition: background-color .2s ease, box-shadow .22s ease, transform .15s ease; }
  .cutora-primary { margin-top: calc(18 * var(--u)); border: 0; background: var(--button); color: var(--amber); }
  .cutora-primary:hover { background: #000; box-shadow: 0 calc(10 * var(--u)) calc(26 * var(--u)) rgba(0,0,0,.22); }
  .cutora-primary:disabled, .cutora-google:disabled { cursor: not-allowed; opacity: .6; }
  .cutora-google { border: max(1px, calc(1 * var(--u))) solid var(--line); background: #fff; color: var(--ink); }
  .cutora-google:hover { background: #f7f8f9; border-color: #d2d5da; box-shadow: 0 calc(6 * var(--u)) calc(18 * var(--u)) rgba(0,0,0,.05); }
  .cutora-divider { display: flex; align-items: center; gap: calc(16 * var(--u)); margin: calc(28 * var(--u)) 0; color: var(--muted); font-size: calc(15.6 * var(--u)); }
  .cutora-divider::before, .cutora-divider::after { content: ""; height: 1px; flex: 1; background: var(--line-soft); }
  .cutora-status { min-height: calc(20 * var(--u)); margin-top: calc(10 * var(--u)); font-size: calc(15 * var(--u)); line-height: 1.35; }
  .cutora-status.ok { color: #76582f; } .cutora-status.error { color: #a02c1f; }
  .cutora-footer { margin: calc(28 * var(--u)) 0 0; color: var(--secondary); font-size: calc(16.6 * var(--u)); line-height: 1.45; text-align: center; }
  .cutora-footer a { color: var(--amber); font-weight: 620; text-decoration: none; }
  .cutora-profile { display: grid; gap: calc(20 * var(--u)); margin-top: calc(28 * var(--u)); }
  .cutora-profile-row { display: flex; align-items: center; gap: calc(14 * var(--u)); min-width: 0; }
  .cutora-avatar-wrap { position: relative; width: calc(72 * var(--u)); height: calc(72 * var(--u)); flex-shrink: 0; }
  .cutora-avatar { display: inline-flex; width: 100%; height: 100%; align-items: center; justify-content: center; overflow: hidden; border-radius: 50%; background: var(--button); color: #fff; font-size: calc(18 * var(--u)); font-weight: 700; }
  .cutora-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .cutora-avatar-camera { position: absolute; right: calc(-3 * var(--u)); bottom: calc(-3 * var(--u)); display: grid; width: calc(30 * var(--u)); height: calc(30 * var(--u)); place-items: center; border: 2px solid rgba(255,255,255,.9); border-radius: 50%; background: var(--button); color: var(--amber); cursor: pointer; box-shadow: 0 calc(3 * var(--u)) calc(10 * var(--u)) rgba(0,0,0,.25); }
  .cutora-avatar-camera:hover { background: #000; }
  .cutora-avatar-input { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; clip-path: inset(50%); }
  .cutora-eyebrow { margin: 0; color: #80663d; font-size: calc(12 * var(--u)); font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
  .cutora-email { margin: calc(5 * var(--u)) 0 0; overflow: hidden; font-size: calc(16 * var(--u)); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
  .cutora-profile-button { display: inline-flex; min-height: calc(54 * var(--u)); align-items: center; justify-content: center; gap: calc(10 * var(--u)); width: 100%; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--ink); cursor: pointer; font-weight: 600; }
  @keyframes cutora-fade-up { from { opacity: 0; transform: translateY(calc(16 * var(--u))); } to { opacity: 1; transform: translateY(0); } }
  @keyframes cutora-wipe-up { from { transform: translateY(105%); } to { transform: translateY(0); } }
  @keyframes cutora-card-settle { from { opacity: 0; transform: translateY(calc(20 * var(--u))) scale(.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
  @media (orientation: portrait) and (max-width: 900px) { .cutora-stage { flex-direction: column; } .cutora-scrim { background: linear-gradient(to bottom, rgba(0,0,0,.5), rgba(0,0,0,.08) 45%, rgba(20,10,0,.55)); } .cutora-hero { min-height: calc(250 * var(--u)); padding: calc(20 * var(--u)); gap: calc(26 * var(--u)); } .cutora-brand-tile { width: calc(34 * var(--u)); height: calc(34 * var(--u)); border-radius: calc(9 * var(--u)); } .cutora-brand-tile svg { width: calc(20 * var(--u)); height: calc(20 * var(--u)); } .cutora-brand-name { font-size: calc(22 * var(--u)); } .cutora-back { font-size: calc(13 * var(--u)); } .cutora-headline { font-size: calc(28 * var(--u)); line-height: calc(32 * var(--u)); letter-spacing: calc(-1.1 * var(--u)); } .cutora-subline { margin-top: calc(8 * var(--u)); font-size: calc(12.5 * var(--u)); line-height: calc(17 * var(--u)); } .cutora-dots { margin-top: calc(14 * var(--u)); gap: calc(6 * var(--u)); } .cutora-dot { width: calc(6.5 * var(--u)); height: calc(6.5 * var(--u)); } .cutora-dot.active { width: calc(24 * var(--u)); } .cutora-card-panel { flex: 1 1 auto; margin: 0 calc(12 * var(--u)) calc(12 * var(--u)); } .cutora-card { padding: calc(22 * var(--u)); border-radius: calc(18 * var(--u)); } .cutora-card h1 { font-size: calc(28 * var(--u)); letter-spacing: calc(-.9 * var(--u)); } .cutora-card-subline { font-size: calc(13 * var(--u)); } .cutora-form { gap: calc(12 * var(--u)); margin-top: calc(18 * var(--u)); } .cutora-field { gap: calc(6 * var(--u)); } .cutora-field label { font-size: calc(13 * var(--u)); } .cutora-input { height: calc(46 * var(--u)); border-radius: calc(9 * var(--u)); padding: 0 calc(14 * var(--u)); font-size: calc(14 * var(--u)); } .cutora-options { font-size: calc(12.5 * var(--u)); } .cutora-remember input { width: calc(20 * var(--u)); height: calc(20 * var(--u)); } .cutora-primary, .cutora-google { min-height: calc(46 * var(--u)); font-size: calc(14 * var(--u)); } .cutora-divider { margin: calc(14 * var(--u)) 0; font-size: calc(12 * var(--u)); } .cutora-footer { margin-top: calc(14 * var(--u)); font-size: calc(12.5 * var(--u)); } }
  @media (orientation: portrait) and (max-width: 900px) and (max-height: 700px) { .cutora-subline { display: none; } .cutora-hero { min-height: calc(185 * var(--u)); gap: calc(18 * var(--u)); } }
  @media (orientation: landscape) and (max-height: 520px) { .cutora-hero { padding: calc(18 * var(--u)) calc(18 * var(--u)) calc(20 * var(--u)) calc(22 * var(--u)); } .cutora-brand-name { font-size: calc(18 * var(--u)); } .cutora-brand-tile { width: calc(28 * var(--u)); height: calc(28 * var(--u)); } .cutora-brand-tile svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); } .cutora-back { font-size: calc(11 * var(--u)); } .cutora-headline { font-size: calc(24 * var(--u)); line-height: calc(28 * var(--u)); } .cutora-subline { display: none; } .cutora-card-panel { flex-basis: calc(320 * var(--u)); margin: calc(10 * var(--u)) calc(10 * var(--u)) calc(10 * var(--u)) 0; } .cutora-card { padding: calc(14 * var(--u)) calc(22 * var(--u)); border-radius: calc(14 * var(--u)); } .cutora-card h1 { font-size: calc(22 * var(--u)); } .cutora-card-subline { font-size: calc(10.5 * var(--u)); } .cutora-form { gap: calc(9 * var(--u)); margin-top: calc(12 * var(--u)); } .cutora-field { gap: calc(4 * var(--u)); } .cutora-field label { font-size: calc(10.5 * var(--u)); } .cutora-input { height: calc(34 * var(--u)); border-radius: calc(7 * var(--u)); padding: 0 calc(11 * var(--u)); font-size: calc(11 * var(--u)); } .cutora-options { font-size: calc(10 * var(--u)); } .cutora-primary, .cutora-google { min-height: calc(34 * var(--u)); font-size: calc(11px); } .cutora-divider { margin: calc(9 * var(--u)) 0; font-size: calc(9.5 * var(--u)); } .cutora-footer { margin-top: calc(9 * var(--u)); font-size: calc(10 * var(--u)); } }
  @media (prefers-reduced-motion: reduce) { .cutora-page *, .cutora-page *::before, .cutora-page *::after { animation-duration: .001ms !important; animation-delay: 0ms !important; transition-duration: .001ms !important; } .cutora-video { display: none; } }
`;

function GoogleMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.46H12v4.66h6.46c-.28 1.5-1.12 2.77-2.39 3.62v3h3.87c2.26-2.08 3.58-5.15 3.58-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.21 7.21 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.87 8.87 4.76 12 4.76z"
      />
    </svg>
  );
}

function VexnovaLogo() {
  return (
    <span className="cutora-brand-tile" aria-hidden="true">
      <img src="/vexnova-oauth-logo-120.png" alt="" />
    </span>
  );
}

function StatusLine({ notice }: { notice: Notice }) {
  return (
    <p
      className={`cutora-status ${notice?.tone ?? ""}`}
      role={notice?.tone === "error" ? "alert" : "status"}
      aria-live="polite"
    >
      {notice?.text ?? ""}
    </p>
  );
}

function Shell({ children, onBack }: { children: ReactNode; onBack: () => void }) {
  const [slide, setSlide] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const slideContent = [
    [
      "Build Clearly. Operate Reliably.",
      "Move Beyond Limits.",
      "VEXNOVA LABS helps teams turn complex ideas into practical systems",
      "with accountable intelligence, dependable software, and human oversight.",
    ],
    [
      "Research Deeply. Engineer Carefully.",
      "Make Progress Visible.",
      "Explore AI, automation, and software engineering through focused work",
      "that keeps real-world needs and clear decisions in view.",
    ],
    [
      "Start with the Problem.",
      "Deliver with Care.",
      "From first brief to working review, keep scope, security, and next steps",
      "clear before anything goes live.",
    ],
  ] as const;
  const slides = slideContent[slide] ?? slideContent[0];
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    video.muted = true;
    video.defaultMuted = true;
    const play = () => {
      const result = video.play?.();
      if (result && typeof result.catch === "function") void result.catch(() => undefined);
    };
    video.addEventListener("loadeddata", play, { once: true });
    video.addEventListener("canplay", play, { once: true });
    play();
    return () => {
      video.pause();
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
    };
  }, [reducedMotion]);
  return (
    <main className="cutora-page">
      <style>{cutoraStyles}</style>
      <div className="cutora-stage">
        <video
          ref={videoRef}
          className={`cutora-video ${videoReady ? "ready" : ""}`}
          src={reducedMotion ? undefined : "/hero-mobile.mp4"}
          poster="/hero-poster.webp"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="cutora-scrim" aria-hidden="true" />
        <section className="cutora-hero" aria-label="VEXNOVA LABS highlights">
          <header className="cutora-topbar">
            <a className="cutora-brand" href="/" aria-label="VEXNOVA LABS home">
              <VexnovaLogo />
            </a>
            <button className="cutora-back" type="button" onClick={onBack}>
              ← Back to Website
            </button>
          </header>
          <div className="cutora-pitch">
            <h1 className="cutora-headline">
              <span className="cutora-headline-line">{slides[0]}</span>
              <span className="cutora-headline-line">{slides[1]}</span>
            </h1>
            <p className="cutora-subline">
              <span>{slides[2]}</span>
              <br />
              <span>{slides[3]}</span>
            </p>
            <div className="cutora-dots" role="tablist" aria-label="Feature slides">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  className={`cutora-dot ${slide === index ? "active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={slide === index}
                  aria-label={`Feature slide ${index + 1}`}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
          </div>
        </section>
        <section className="cutora-card-panel" aria-label="Log in form">
          <div className="cutora-card">
            <div className="cutora-form-wrap">{children}</div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function AccountPage() {
  const [view, setView] = useState<View>("loading");
  const [user, setUser] = useState<AccountUser | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [cooldown, setCooldown] = useState(0);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetIdRef = useRef<string | null>(null);
  const turnstileSiteKey =
    (import.meta.env as Record<string, string | undefined>)["VITE_TURNSTILE_SITE_KEY"] ?? "";
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [profileReady, setProfileReady] = useState(false);
  const [profileLoadError, setProfileLoadError] = useState(false);
  const [profileRetryCount, setProfileRetryCount] = useState(0);

  useEffect(() => {
    const client = getSupabase();
    if (!client) {
      setView("signed-out");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    if (params.has("error") || params.has("error_code")) {
      setNotice({ tone: "error", text: "Sign-in did not complete. Please try again." });
      window.history.replaceState(null, "", window.location.pathname);
    }
    let active = true;
    const applySession = (
      session: Awaited<ReturnType<typeof client.auth.getSession>>["data"]["session"],
    ) => {
      if (!active) return;
      if (!session) {
        setUser(null);
        setView("signed-out");
        return;
      }
      setUser({
        id: session.user.id,
        email: session.user.email ?? "",
        suggestedName: suggestDisplayName(session.user.user_metadata),
        avatarUrl: typeof session.user.user_metadata?.["avatar_url"] === "string" ? session.user.user_metadata["avatar_url"] : undefined,
      });
      setView("signed-in");
    };
    const sessionCheck = client.auth.getSession();
    const timeout = new Promise<never>((_, reject) => {
      window.setTimeout(
        () => reject(new Error("session check timed out")),
        SESSION_CHECK_TIMEOUT_MS,
      );
    });
    void Promise.race([sessionCheck, timeout])
      .then(({ data, error }) => {
        if (error) throw error;
        applySession(data.session);
      })
      .catch(() => {
        if (active) {
          setNotice({
            tone: "error",
            text: "We could not load your account. Check your connection and try again.",
          });
          setView("error");
        }
      });
    const { data } = client.auth.onAuthStateChange((_event, session) => applySession(session));
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const userId = user?.id;
  const suggestedName = user?.suggestedName ?? "";
  useEffect(() => {
    const client = getSupabase();
    if (!client || !userId) {
      setProfileReady(false);
      return;
    }
    let active = true;
    setProfileReady(false);
    void Promise.resolve(
      client.from("profiles").select("display_name").eq("user_id", userId).maybeSingle(),
    )
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setNotice({ tone: "error", text: "We could not load your profile. Please try again." });
          return;
        }
        setDisplayName(data?.display_name ?? suggestedName);
        setAvatarUrl(user?.avatarUrl ?? "");
        setProfileReady(true);
      })
      .catch(() => {
        if (active)
          setNotice({
            tone: "error",
            text: "We could not load your profile. Check your connection and try again.",
          });
      });
    return () => {
      active = false;
    };
  }, [userId, suggestedName, user?.avatarUrl]);

  useEffect(() => {
    if (!turnstileSiteKey || view !== "signed-out") return;
    let disposed = false;
    const onLoad = () => {
      if (
        disposed ||
        !window.turnstile ||
        !captchaContainerRef.current ||
        captchaWidgetIdRef.current
      )
        return;
      try {
        captchaWidgetIdRef.current = window.turnstile.render(captchaContainerRef.current, {
          sitekey: turnstileSiteKey,
          theme: "light",
          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaError(null);
          },
          "expired-callback": () => {
            setCaptchaToken("");
            setCaptchaError("Verification expired. Please complete it again.");
          },
          "error-callback": () => {
            setCaptchaToken("");
            setCaptchaError("Verification failed. Please try again.");
          },
        });
      } catch {
        setCaptchaError("Verification could not load. Refresh and try again.");
      }
    };
    const onError = () => setCaptchaError("Verification could not load. Refresh and try again.");
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-vexnova-turnstile="true"]',
    );
    if (window.turnstile) onLoad();
    else if (existingScript) {
      existingScript.addEventListener("load", onLoad);
      existingScript.addEventListener("error", onError);
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset["vexnovaTurnstile"] = "true";
      script.addEventListener("load", onLoad);
      script.addEventListener("error", onError);
      document.head.appendChild(script);
    }
    return () => {
      disposed = true;
      existingScript?.removeEventListener("load", onLoad);
      existingScript?.removeEventListener("error", onError);
      const widgetId = captchaWidgetIdRef.current;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
      captchaWidgetIdRef.current = null;
    };
  }, [turnstileSiteKey, view]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const signInWithGoogle = useCallback(async () => {
    const client = getSupabase();
    if (!client) {
      setNotice({ tone: "error", text: "Google sign-in is not connected yet." });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const { error } = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/account` },
      });
      if (error) throw error;
    } catch {
      setNotice({
        tone: "error",
        text: "Google sign-in is unavailable right now. Please try again.",
      });
      setBusy(false);
    }
  }, []);

  const sendEmailLink = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const client = getSupabase();
      if (!client) {
        setNotice({ tone: "error", text: "Email sign-in is not connected yet." });
        return;
      }
      if (cooldown > 0) return;
      if (!turnstileSiteKey || !captchaToken) {
        setNotice({
          tone: "error",
          text: "Complete the human verification before requesting a sign-in link.",
        });
        return;
      }
      if (!isValidEmail(email)) {
        setNotice({ tone: "error", text: "Enter a valid email address." });
        return;
      }
      const address = normalizeEmail(email);
      setBusy(true);
      setNotice(null);
      try {
        const { error } = await client.auth.signInWithOtp({
          email: address,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            shouldCreateUser: authMode === "signup",
            captchaToken,
          },
        });
        if (error) throw error;
      } catch {
        setBusy(false);
        setCaptchaToken("");
        if (captchaWidgetIdRef.current) window.turnstile?.reset(captchaWidgetIdRef.current);
        setNotice({ tone: "error", text: "We could not send the link. Please try again shortly." });
        return;
      }
      setBusy(false);
      setCaptchaToken("");
      if (captchaWidgetIdRef.current) window.turnstile?.reset(captchaWidgetIdRef.current);
      setCooldown(COOLDOWN_SECONDS);
      setNotice({
        tone: "ok",
        text: `${authMode === "signup" ? "Account created" : "Sign-in link sent"}. Check ${address} for your secure link.`,
      });
    },
    [authMode, captchaToken, cooldown, email, turnstileSiteKey],
  );

  const saveProfile = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const client = getSupabase();
      if (!client || !userId) return;
      const name = normalizeDisplayName(displayName);
      setBusy(true);
      setNotice(null);
      try {
        const { error: authError } = await client.auth.updateUser({ data: { display_name: name } });
        if (authError) throw authError;
        const { error: profileError } = await client
          .from("profiles")
          .upsert({ user_id: userId, display_name: name }, { onConflict: "user_id" });
        if (profileError) {
          console.warn("Profile table save failed; Auth metadata was saved.", profileError);
        }
      } catch {
        setBusy(false);
        setNotice({ tone: "error", text: "We could not save your profile. Please try again." });
        return;
      }
      setBusy(false);
      setDisplayName(name);
      setNotice({ tone: "ok", text: "Profile saved." });
    },
    [displayName, userId],
  );

  const handleAvatarChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      const client = getSupabase();
      if (!file || !client || !userId) return;
      if (!file.type.startsWith("image/")) {
        setNotice({ tone: "error", text: "Choose an image file for your avatar." });
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setNotice({ tone: "error", text: "Choose an image smaller than 2 MB." });
        return;
      }
      setBusy(true);
      setNotice(null);
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("avatar read failed"));
          reader.readAsDataURL(file);
        });
        const { error } = await client.auth.updateUser({ data: { avatar_url: dataUrl } });
        if (error) throw error;
        setAvatarUrl(dataUrl);
        setUser((current) => (current ? { ...current, avatarUrl: dataUrl } : current));
        setNotice({ tone: "ok", text: "Avatar updated." });
      } catch {
        setNotice({ tone: "error", text: "We could not update your avatar. Please try again." });
      } finally {
        setBusy(false);
      }
    },
    [userId],
  );

  const signOut = useCallback(async () => {
    const client = getSupabase();
    if (!client) return;
    setBusy(true);
    setNotice(null);
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    } catch {
      setBusy(false);
      setNotice({ tone: "error", text: "We could not sign you out. Please try again." });
      return;
    }
    setBusy(false);
    setDisplayName("");
    setEmail("");
  }, []);

  const backToWebsite = () => {
    window.location.assign("/");
  };
  if (view === "loading")
    return (
      <Shell onBack={backToWebsite}>
        <p role="status" aria-live="polite">
          Loading your account…
        </p>
      </Shell>
    );
  if (view === "unavailable") return null;
  if (view === "error")
    return (
      <Shell onBack={backToWebsite}>
        <h1>We could not load your account.</h1>
        <p className="cutora-card-subline">
          Your session could not be checked. This may be a temporary connection issue.
        </p>
        <button className="cutora-primary" type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
        <p className="cutora-footer">
          <a href="/">Return to Vexnova</a> or{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            contact support
          </a>
          .
        </p>
      </Shell>
    );

  if (view === "signed-in" && user)
    return (
      <Shell onBack={backToWebsite}>
        <p className="cutora-eyebrow">Your account</p>
        <h1>Your profile.</h1>
        <p className="cutora-card-subline">
          Manage the display name associated with your Vexnova account.
        </p>
        <div className="cutora-profile">
          <div className="cutora-profile-row">
            <div className="cutora-avatar-wrap">
              <span className="cutora-avatar" aria-label={avatarUrl ? "Profile avatar" : "Profile initials"}>
                {avatarUrl ? <img src={avatarUrl} alt="" /> : initialsFor(normalizeDisplayName(displayName), user.email)}
              </span>
              <label className="cutora-avatar-camera" htmlFor="profile-avatar" title="Choose an avatar">
                <Camera size={15} aria-hidden="true" />
                <span className="sr-only">Choose an avatar</span>
              </label>
              <input
                className="cutora-avatar-input"
                id="profile-avatar"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                disabled={busy}
              />
            </div>
            <div>
              <p className="cutora-eyebrow">Signed in as</p>
              <p className="cutora-email">{user.email || "Your account"}</p>
            </div>
          </div>
          <form onSubmit={saveProfile}>
            <div className="cutora-field">
              <label htmlFor="profile-display-name">Display name</label>
              <input
                className="cutora-input"
                id="profile-display-name"
                name="displayName"
                type="text"
                autoComplete="nickname"
                maxLength={DISPLAY_NAME_MAX_LENGTH}
                disabled={!profileReady}
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="How should we address you?"
              />
              <p className="cutora-card-subline">
                Up to {DISPLAY_NAME_MAX_LENGTH} characters. Only you can edit your profile.
              </p>
            </div>
            <button className="cutora-primary" type="submit" disabled={busy || !profileReady}>
              {busy ? "Saving…" : "Save profile"}
            </button>
            <StatusLine notice={notice} />
          </form>
          <button className="cutora-profile-button" type="button" onClick={signOut} disabled={busy}>
            <LogOut size={18} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </Shell>
    );

  return (
    <Shell onBack={backToWebsite}>
      <h2>{authMode === "signup" ? "Create your account" : "Welcome Back!"}</h2>
      <p className="cutora-card-subline">
        {authMode === "signup"
          ? "Create a VEXNOVA account with a secure email link."
          : "Log in to manage your VEXNOVA LABS profile and project access."}
      </p>
      <form className="cutora-form" onSubmit={sendEmailLink} noValidate>
        <div className="cutora-field">
          <label htmlFor="account-email">Email</label>
          <input
            className="cutora-input"
            id="account-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            required
            maxLength={EMAIL_MAX_LENGTH}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Input your email"
          />
        </div>
        <div className="cutora-field">
          <label htmlFor="account-password">Password</label>
          <div style={{ position: "relative" }}>
            <input
              className="cutora-input"
              id="account-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Input your password"
              aria-describedby="password-auth-note"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((value) => !value)}
              style={{
                position: "absolute",
                right: "calc(16 * var(--u))",
                top: "50%",
                transform: "translateY(-50%)",
                width: "calc(36 * var(--u))",
                height: "calc(36 * var(--u))",
                display: "grid",
                placeItems: "center",
                border: 0,
                borderRadius: "calc(8 * var(--u))",
                background: "transparent",
                color: "var(--muted)",
                cursor: "pointer",
              }}
            >
              {showPassword ? (
                <EyeOff size={22} aria-hidden="true" />
              ) : (
                <Eye size={22} aria-hidden="true" />
              )}
            </button>
          </div>
          <span id="password-auth-note" className="sr-only">
            VEXNOVA uses passwordless email-link authentication; this password field is part of the
            Cutora visual design.
          </span>
        </div>
        <div className="cutora-options">
          <label className="cutora-remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember Me</span>
          </label>
          <a
            className="cutora-link"
            href="#forgot"
            onClick={(event) => {
              event.preventDefault();
              setNotice({
                tone: "error",
                text: "VEXNOVA uses passwordless sign-in links; there is no password reset flow.",
              });
            }}
          >
            Forgot Password?
          </a>
        </div>
        {turnstileSiteKey ? (
          <div
            className="cutora-captcha"
            ref={captchaContainerRef}
            aria-label="Human verification"
          />
        ) : null}
        {captchaError && (
          <p className="cutora-status error" role="alert">
            {captchaError}
          </p>
        )}
        <button
          className="cutora-primary"
          type="submit"
          disabled={busy || cooldown > 0 || !turnstileSiteKey || !captchaToken}
        >
          {cooldown > 0
            ? `Resend available in ${cooldown}s`
            : authMode === "signup"
              ? "Create account"
              : "Login"}
        </button>
        <StatusLine notice={notice} />
      </form>
      <div className="cutora-divider">Or continue with:</div>
      <button className="cutora-google" type="button" onClick={signInWithGoogle} disabled={busy}>
        <GoogleMark />
        Continue with Google
      </button>
      <p className="cutora-footer">
        {authMode === "signup" ? (
          <>
            Already have an account?{" "}
            <a
              href="#login"
              onClick={(event) => {
                event.preventDefault();
                setAuthMode("login");
                setNotice(null);
              }}
            >
              Log in here
            </a>
          </>
        ) : (
          <>
            Don’t have an account?{" "}
            <a
              href="#signup"
              onClick={(event) => {
                event.preventDefault();
                setAuthMode("signup");
                setNotice(null);
              }}
            >
              Sign up here
            </a>
          </>
        )}
      </p>
    </Shell>
  );
}

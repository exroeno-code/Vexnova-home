import { LogOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { DISPLAY_NAME_MAX_LENGTH, EMAIL_MAX_LENGTH, initialsFor, isValidEmail, normalizeDisplayName, normalizeEmail, suggestDisplayName } from "@/lib/profile";
import { getSupabase } from "@/lib/supabase";
import { AccountAsciiStage } from "./AccountAsciiStage";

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
type AccountUser = { id: string; email: string; suggestedName: string };
const COOLDOWN_SECONDS = 60;
const whatsappUrl = "https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%20need%20help%20with%20my%20account.";
const inputClass = "h-12 w-full rounded-xl border border-[#171411]/20 bg-white px-4 text-base text-[#191713] outline-hidden transition placeholder:text-[#8a8379] hover:border-[#171411]/35 focus-visible:border-[#9e753c] focus-visible:ring-2 focus-visible:ring-[#c69247]/25";
const primaryClass = "inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#191713] px-5 text-sm font-semibold text-white transition hover:bg-[#4e381d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
const secondaryClass = "inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#191713]/25 bg-white px-5 text-sm font-semibold text-[#191713] transition hover:bg-[#f4f1ec] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
const linkClass = "font-semibold text-[#191713] underline decoration-[#c69247]/70 underline-offset-4 hover:text-[#76582f]";

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-[#f5f3ee] text-[#191713] lg:grid lg:grid-cols-2"><AccountAsciiStage/><section className="relative flex min-h-[620px] items-center justify-center px-5 pb-12 pt-16 sm:px-10 lg:min-h-screen lg:px-12 lg:py-24"><div className="w-full max-w-[390px]"><div className="mb-8 flex items-center gap-3 lg:hidden"><span className="h-px w-8 bg-[#b58a4c]" aria-hidden="true"/><span className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#80663d]">VEXNOVA LABS</span></div>{children}</div></section></main>;
}
function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return <><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#80663d]">{eyebrow}</p><h1 className="mt-3 text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl">{title}</h1><p className="mt-4 max-w-sm text-base leading-relaxed text-[#625b53] sm:text-lg">{lead}</p></>;
}
function StatusLine({ notice }: { notice: Notice }) {
  return <p role={notice?.tone === "error" ? "alert" : "status"} aria-live="polite" className={`min-h-5 text-sm font-medium ${notice?.tone === "error" ? "text-[#a02c1f]" : "text-[#76582f]"}`}>{notice?.text ?? ""}</p>;
}
function GoogleMark() {
  return <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>;
}

export default function AccountPage() {
  const [view, setView] = useState<View>("loading");
  const [user, setUser] = useState<AccountUser | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetIdRef = useRef<string | null>(null);
  const turnstileSiteKey = (import.meta.env as Record<string, string | undefined>)[
    "VITE_TURNSTILE_SITE_KEY"
  ] ?? "";
  const [displayName, setDisplayName] = useState("");
  const [profileReady, setProfileReady] = useState(false);
  const [profileLoadError, setProfileLoadError] = useState(false);
  const [profileRetryCount, setProfileRetryCount] = useState(0);

  useEffect(() => {
    const client = getSupabase();
    if (!client) { setView("unavailable"); return; }
    const params = new URLSearchParams(window.location.search);
    if (params.has("error") || params.has("error_code")) {
      setNotice({ tone: "error", text: "Sign-in did not complete. Please try again." });
      window.history.replaceState(null, "", window.location.pathname);
    }
    let active = true;
    const applySession = (session: Awaited<ReturnType<typeof client.auth.getSession>>["data"]["session"]) => {
      if (!active) return;
      if (!session) { setUser(null); setView("signed-out"); return; }
      setUser({ id: session.user.id, email: session.user.email ?? "", suggestedName: suggestDisplayName(session.user.user_metadata) });
      setView("signed-in");
    };
    void client.auth.getSession().then(({ data, error }) => {
      if (error) throw error;
      applySession(data.session);
    }).catch(() => {
      if (!active) return;
      setNotice({ tone: "error", text: "We could not load your account. Check your connection and try again." });
      setView("error");
    });
    const { data } = client.auth.onAuthStateChange((_event, session) => applySession(session));
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);

  const userId = user?.id;
  const suggestedName = user?.suggestedName ?? "";
  useEffect(() => {
    const client = getSupabase();
    if (!client || !userId) { setProfileReady(false); return; }
    let active = true;
    setProfileReady(false);
    setProfileLoadError(false);
    void Promise.resolve(client.from("profiles").select("display_name").eq("user_id", userId).maybeSingle()).then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setProfileLoadError(true);
        setNotice({ tone: "error", text: "We could not load your profile. Please try again." });
        return;
      }
      setDisplayName(data?.display_name ?? suggestedName);
      setProfileLoadError(false);
      setProfileReady(true);
    }).catch(() => {
      if (active) {
        setProfileLoadError(true);
        setNotice({ tone: "error", text: "We could not load your profile. Check your connection and try again." });
      }
    });
    return () => { active = false; };
  }, [userId, suggestedName, profileRetryCount]);

  useEffect(() => {
    if (!turnstileSiteKey || view !== "signed-out") return;

    let disposed = false;
    const onLoad = () => {
      if (disposed || !window.turnstile || !captchaContainerRef.current || captchaWidgetIdRef.current) {
        return;
      }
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
    if (window.turnstile) {
      onLoad();
    } else if (existingScript) {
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
    const timer = window.setTimeout(() => setCooldown(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const signInWithGoogle = useCallback(async () => {
    const client = getSupabase(); if (!client) return;
    setBusy(true); setNotice(null);
    try {
      const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/account` } });
      if (error) throw error;
    } catch {
      setNotice({ tone: "error", text: "Google sign-in is unavailable right now. Please try again." });
      setBusy(false);
    }
  }, []);

  const sendEmailLink = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = getSupabase(); if (!client || cooldown > 0) return;
    if (!turnstileSiteKey || !captchaToken) {
      setNotice({ tone: "error", text: "Complete the human verification before requesting a sign-in link." });
      return;
    }
    if (!isValidEmail(email)) { setNotice({ tone: "error", text: "Enter a valid email address." }); return; }
    const address = normalizeEmail(email);
    setBusy(true); setNotice(null);
    try {
      const { error } = await client.auth.signInWithOtp({ email: address, options: { emailRedirectTo: `${window.location.origin}/account`, shouldCreateUser: true, captchaToken } });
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
    setNotice({ tone: "ok", text: `Check ${address} for your sign-in link.` });
  }, [captchaToken, cooldown, email, turnstileSiteKey]);

  const saveProfile = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = getSupabase(); if (!client || !userId) return;
    const name = normalizeDisplayName(displayName);
    setBusy(true); setNotice(null);
    try {
      const { error } = await client.from("profiles").upsert({ user_id: userId, display_name: name }, { onConflict: "user_id" });
      if (error) throw error;
    } catch {
      setBusy(false);
      setNotice({ tone: "error", text: "We could not save your profile. Please try again." });
      return;
    }
    setBusy(false);
    setDisplayName(name); setNotice({ tone: "ok", text: "Profile saved." });
  }, [displayName, userId]);

  const signOut = useCallback(async () => {
    const client = getSupabase(); if (!client) return;
    setBusy(true); setNotice(null);
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    } catch {
      setBusy(false);
      setNotice({ tone: "error", text: "We could not sign you out. Please try again." });
      return;
    }
    setBusy(false);
    setDisplayName(""); setEmail("");
  }, []);

  if (view === "loading") return <Shell><p role="status" aria-live="polite" className="text-base text-[#625b53]">Loading your account…</p></Shell>;
  if (view === "unavailable") return <Shell><Heading eyebrow="Account access" title="Accounts are coming soon." lead="Sign-in is not configured yet. You can still explore Vexnova or contact us directly."/><p className="mt-8 text-sm leading-relaxed text-[#625b53]"><a href="/#solutions" className={linkClass}>Explore our solutions</a>{" "}or{" "}<a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>message us on WhatsApp</a>.</p></Shell>;
  if (view === "error") return <Shell><Heading eyebrow="Account access" title="We could not load your account." lead="Your session could not be checked. This may be a temporary connection issue."/><button type="button" onClick={() => window.location.reload()} className={`${primaryClass} mt-8`}>Try again</button><p className="mt-6 text-sm leading-relaxed text-[#625b53]"><a href="/#hero" className={linkClass}>Return to Vexnova</a>{" "}or{" "}<a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>contact support</a>.</p></Shell>;

  if (view === "signed-in" && user) return <Shell>
    <Heading eyebrow="Your account" title="Your profile." lead="Manage the display name associated with your Vexnova account."/>
    <div className="mt-8 flex items-center gap-4"><span aria-hidden="true" className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#191713] text-lg font-bold text-white">{initialsFor(normalizeDisplayName(displayName), user.email)}</span><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80663d]">Signed in as</p><p className="truncate text-base font-semibold">{user.email || "Your account"}</p></div></div>
    <form onSubmit={saveProfile} className="mt-8 grid gap-5" autoComplete="off"><div className="grid gap-2"><label htmlFor="profile-display-name" className="text-sm font-semibold">Display name</label><input id="profile-display-name" name="displayName" type="text" autoComplete="nickname" maxLength={DISPLAY_NAME_MAX_LENGTH} disabled={!profileReady} value={displayName} onChange={event => setDisplayName(event.target.value)} placeholder="How should we address you?" className={inputClass}/><p className="text-xs leading-relaxed text-[#746c63]">Up to {DISPLAY_NAME_MAX_LENGTH} characters. Only you can edit your profile.</p>{profileLoadError ? <button type="button" disabled={busy} onClick={() => { setNotice(null); setProfileRetryCount((attempt) => attempt + 1); }} className={`${linkClass} text-sm`}>Retry loading profile</button> : null}</div><button type="submit" disabled={busy || !profileReady} className={primaryClass}>{busy ? "Saving…" : "Save profile"}</button><StatusLine notice={notice}/></form>
    <button type="button" onClick={signOut} disabled={busy} className={`${secondaryClass} mt-3`}><LogOut size={18} aria-hidden="true"/>Sign out</button>
  </Shell>;

  return <Shell>
    <Heading eyebrow="Account access" title="Welcome to Vexnova." lead="Sign in with Google or receive a secure email link. New visitors can create an account with the same link — no password to remember."/>
    <div className="mt-8 grid gap-5"><button type="button" onClick={signInWithGoogle} disabled={busy} className={secondaryClass}><GoogleMark/>Continue with Google</button><div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#746c63]" aria-hidden="true"><span className="h-px flex-1 bg-[#191713]/15"/>or<span className="h-px flex-1 bg-[#191713]/15"/></div><form onSubmit={sendEmailLink} className="grid gap-5" noValidate><div className="grid gap-2"><label htmlFor="account-email" className="text-sm font-semibold">Email address</label><input id="account-email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} required maxLength={EMAIL_MAX_LENGTH} value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" className={inputClass}/></div>{turnstileSiteKey ? <div className="grid gap-2"><div ref={captchaContainerRef} aria-label="Human verification" />{captchaError && <p role="alert" className="text-sm text-[#a02c1f]">{captchaError}</p>}</div> : <p role="alert" className="text-sm leading-relaxed text-[#a02c1f]">Email sign-in is temporarily unavailable until CAPTCHA is configured.</p>}<button type="submit" disabled={busy || cooldown > 0 || !turnstileSiteKey || !captchaToken} className={primaryClass}>{cooldown > 0 ? `Resend available in ${cooldown}s` : "Email me a sign-in link"}</button><StatusLine notice={notice}/></form></div>
    <p className="mt-6 text-xs leading-relaxed text-[#746c63]">By continuing you agree to our <a href="/terms" className={linkClass}>Terms of Service</a>{" "}and{" "}<a href="/privacy" className={linkClass}>Privacy Policy</a>.</p>
    <p className="mt-7 text-center text-sm leading-relaxed text-[#746c63]">You can explore our solutions or contact Vexnova without an account. <a href="/#solutions" className={linkClass}>Visit Vexnova</a></p>
  </Shell>;
}

import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AccountAsciiStage } from "./AccountAsciiStage";

type AccountMode = "signin" | "register" | "forgot";

const modeCopy: Record<
  AccountMode,
  { eyebrow: string; title: string; lead: string; button: string }
> = {
  signin: {
    eyebrow: "Account access",
    title: "Welcome back.",
    lead: "Sign in to view your Vexnova profile and account details.",
    button: "Sign in",
  },
  register: {
    eyebrow: "Join Vexnova",
    title: "Create your account.",
    lead: "Set up a private profile for your Vexnova account.",
    button: "Create account",
  },
  forgot: {
    eyebrow: "Account recovery",
    title: "Reset your password.",
    lead: "Enter your email to preview the account recovery step.",
    button: "Send reset link",
  },
};

export default function AccountPage() {
  const [mode, setMode] = useState<AccountMode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const copy = modeCopy[mode];

  const changeMode = (nextMode: AccountMode) => {
    setMode(nextMode);
    setShowPassword(false);
    setStatus("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setShowPassword(false);
    setStatus(
      mode === "forgot"
        ? "Preview only — no reset email was sent."
        : "Preview only — no account was created and no sign-in request was sent.",
    );
  };

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#191713] lg:grid lg:grid-cols-2">
      <AccountAsciiStage />

      <section className="relative flex min-h-[620px] items-center justify-center px-5 pb-12 pt-28 sm:px-10 lg:min-h-screen lg:px-12 lg:py-24">
        <div className="absolute left-5 right-5 top-5 flex items-center justify-end gap-2 text-sm sm:left-10 sm:right-10 sm:top-8 lg:left-12 lg:right-12">
          <span className="hidden text-[#625b53] sm:inline">
            {mode === "register" ? "Already have an account?" : "New to Vexnova?"}
          </span>
          <button
            type="button"
            onClick={() => changeMode(mode === "register" ? "signin" : "register")}
            className="rounded-full border border-[#191713]/20 px-4 py-2 font-semibold text-[#191713] transition hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839] focus-visible:ring-offset-2"
          >
            {mode === "register" ? "Sign in" : "Create account"}
          </button>
        </div>

        <div className="w-full max-w-[390px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="h-px w-8 bg-[#b58a4c]" aria-hidden="true" />
            <span className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#80663d]">
              VEXNOVA LABS
            </span>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#80663d]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#625b53] sm:text-lg">
            {copy.lead}
          </p>

          <form key={mode} onSubmit={handleSubmit} className="mt-8 grid gap-5" autoComplete="off">
            {mode === "register" && (
              <div className="grid gap-2">
                <label htmlFor="account-display-name" className="text-sm font-semibold">
                  Display name <span className="font-normal text-[#746c63]">(optional)</span>
                </label>
                <input
                  id="account-display-name"
                  name="displayName"
                  type="text"
                  autoComplete="nickname"
                  maxLength={80}
                  placeholder="How should we address you?"
                  className="h-12 rounded-xl border border-[#171411]/20 bg-white px-4 text-base text-[#191713] outline-hidden transition placeholder:text-[#8a8379] hover:border-[#171411]/35 focus-visible:border-[#9e753c] focus-visible:ring-2 focus-visible:ring-[#c69247]/25"
                />
              </div>
            )}

            <div className="grid gap-2">
              <label htmlFor="account-email" className="text-sm font-semibold">
                Email address
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                spellCheck={false}
                required
                maxLength={254}
                placeholder="you@example.com"
                className="h-12 rounded-xl border border-[#171411]/20 bg-white px-4 text-base text-[#191713] outline-hidden transition placeholder:text-[#8a8379] hover:border-[#171411]/35 focus-visible:border-[#9e753c] focus-visible:ring-2 focus-visible:ring-[#c69247]/25"
              />
            </div>

            {mode !== "forgot" && (
              <div className="grid gap-2">
                <label htmlFor="account-password" className="text-sm font-semibold">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="account-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    required
                    minLength={mode === "register" ? 8 : undefined}
                    placeholder={
                      mode === "register" ? "At least 8 characters" : "Enter your password"
                    }
                    className="h-12 w-full rounded-xl border border-[#171411]/20 bg-white px-4 pr-12 text-base text-[#191713] outline-hidden transition placeholder:text-[#8a8379] hover:border-[#171411]/35 focus-visible:border-[#9e753c] focus-visible:ring-2 focus-visible:ring-[#c69247]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    aria-controls="account-password"
                    className="absolute inset-y-1 right-1 inline-flex w-10 items-center justify-center rounded-lg text-[#746c63] transition hover:bg-[#f4f1ec] hover:text-[#191713] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {mode === "register" && (
                  <p className="text-xs leading-relaxed text-[#746c63]">
                    Use at least 8 characters.
                  </p>
                )}
              </div>
            )}

            {mode === "signin" && (
              <div className="-mt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => changeMode("forgot")}
                  className="text-sm font-semibold text-[#76582f] underline decoration-[#c69247]/60 underline-offset-4 transition hover:text-[#4d381c] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839]"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {mode === "register" && (
              <label className="flex items-start gap-3 text-sm leading-relaxed text-[#625b53]">
                <input
                  name="terms"
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#9e753c] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839] focus-visible:ring-offset-2"
                />
                <span>
                  I agree to the{" "}
                  <a
                    className="font-semibold text-[#191713] underline underline-offset-4"
                    href="/terms"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    className="font-semibold text-[#191713] underline underline-offset-4"
                    href="/privacy"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
            )}

            <button
              type="submit"
              className="mt-1 inline-flex h-12 items-center justify-center rounded-xl bg-[#191713] px-5 text-sm font-semibold text-white transition hover:bg-[#4e381d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#a77839] focus-visible:ring-offset-2"
            >
              {copy.button}
            </button>

            <p
              role="status"
              aria-live="polite"
              className="min-h-5 text-sm font-medium text-[#76582f]"
            >
              {status}
            </p>
          </form>

          <div className="mt-3 rounded-xl border border-dashed border-[#191713]/20 bg-white/60 px-4 py-3.5">
            <p className="text-xs leading-relaxed text-[#625b53]">
              <span className="font-semibold text-[#191713]">Design preview only.</span> Sign-in is
              not connected yet; this form does not send or save your details.
            </p>
          </div>

          <p className="mt-7 text-center text-sm leading-relaxed text-[#746c63]">
            You can explore our solutions or contact Vexnova without an account.{" "}
            <a
              href="/#solutions"
              className="font-semibold text-[#191713] underline decoration-[#c69247]/70 underline-offset-4 hover:text-[#76582f]"
            >
              Visit Vexnova
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

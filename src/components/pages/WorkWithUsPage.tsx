import { useState, type FormEvent } from "react";

import { ArrowRight, Check, Copy, Mail } from "lucide-react";

import { Footer } from "../Footer";
import { SiteNavbar } from "../SiteNavbar";
import { buildProjectEnquiryHref, emailHref } from "@/lib/enquiryLinks";

const solutions = [
  ["AI agents and automation", "Agents and workflows with human approval steps."],
  ["Knowledge and RAG systems", "Search and answers grounded in your own documents."],
  ["Trading technology", "Research, backtesting and paper-trading tools."],
  ["Risk and data analytics", "Portfolio, risk and reporting dashboards."],
  ["Web apps and APIs", "Products, portals, integrations and databases."],
  ["Infrastructure and security", "Deployment, monitoring and security reviews."],
] as const;

const exampleBriefs = [
  ["A support agent grounded in your documents", "AI agents and automation"],
  ["A backtesting workbench for your strategy research", "Trading technology"],
  ["A customer web platform with a secure API", "Web apps and APIs"],
  ["A security and reliability review before launch", "Infrastructure and security"],
] as const;

const processSteps = [
  ["Send a brief", "Describe the problem, who it is for and any deadline."],
  ["Agree the scope", "We settle deliverables, cost and timing in writing before work starts."],
  ["Build and review", "You see working progress and approve anything before it goes live."],
] as const;

export default function WorkWithUsPage() {
  const [selectedSolution, setSelectedSolution] = useState("");
  const [preparedBrief, setPreparedBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const selectSolution = (solution: string) => {
    setSelectedSolution(solution);
    setCopied(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const service = String(form.get("service") ?? "").trim();
    const brief = String(form.get("brief") ?? "").trim();
    const text = `Name: ${name}\nEmail: ${email}\nSolution: ${service}\n\n${brief}`;

    setPreparedBrief(text);
    setCopied(false);
  };

  const copyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#100d1c]">
      <header
        className="relative mx-3 mt-3 flex min-h-[640px] flex-col overflow-hidden rounded-[22px] bg-[#08050f] text-white"
        aria-labelledby="work-with-us-heading"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_74%_38%,#8d1230_0,transparent_34%),radial-gradient(circle_at_12%_100%,#2b22b8_0,transparent_42%)]"
          aria-hidden="true"
        />
        <SiteNavbar />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:px-12">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#b9adff]">
              Hire VEXNOVA LABS
            </p>
            <h1
              id="work-with-us-heading"
              className="max-w-[760px] text-[clamp(2.75rem,7vw,5rem)] font-medium leading-[1.1] tracking-[-0.04em]"
            >
              Hire the team building intelligent systems
            </h1>
          </div>
          <div>
            <p className="mb-5 max-w-[420px] text-base leading-relaxed text-[#ddd9ee] sm:text-lg">
              AI, fintech and software engineering. Tell us what you need built, from agents and
              automation to web platforms.
            </p>
            <div className="flex max-w-[520px] flex-col gap-2 rounded-[18px] border border-white/25 bg-white/10 p-1.5 sm:flex-row sm:rounded-full">
              <label className="sr-only" htmlFor="quick-solution">
                Choose a solution
              </label>
              <select
                id="quick-solution"
                value={selectedSolution}
                onChange={(event) => selectSolution(event.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-white outline-none sm:px-3"
              >
                <option value="" className="text-[#100d1c]">
                  Choose a solution
                </option>
                {solutions.map(([name]) => (
                  <option key={name} value={name} className="text-[#100d1c]">
                    {name}
                  </option>
                ))}
              </select>
              <a
                href="#enquire"
                className="inline-flex items-center justify-center rounded-full bg-[#5b45e0] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9adff]"
              >
                Start your brief
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div
          className="pointer-events-none absolute -bottom-9 right-[-10px] text-[clamp(5.5rem,17vw,14.375rem)] font-bold leading-none tracking-[-0.04em] text-white/[0.07]"
          aria-hidden="true"
        >
          HIRE US
        </div>
      </header>

      <main>
        <section id="about" className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <p className="ml-auto max-w-[820px] text-[clamp(1.375rem,3vw,2rem)] leading-[1.4] text-[#5d5b6b]">
              <strong className="font-medium text-[#100d1c]">
                VEXNOVA LABS is about building systems, exploring intelligence and empowering
                what&apos;s next.
              </strong>{" "}
              Our work spans three areas, so one brief can cover the model, the money logic and the
              software around it.
            </p>
            <div className="mt-11 grid gap-4 sm:grid-cols-3">
              {[
                [
                  "AI and intelligent systems",
                  "Models, agents, retrieval, evaluation and AI safety.",
                ],
                [
                  "Trading and fintech",
                  "Market research tools, backtesting, paper trading and risk analytics.",
                ],
                [
                  "Software and systems",
                  "Applications, APIs, databases, infrastructure and security.",
                ],
              ].map(([title, description]) => (
                <article key={title} className="rounded-[14px] bg-[#f4f3f8] p-6">
                  <h2 className="text-[19px] font-bold leading-tight">{title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#5d5b6b]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-7 text-[clamp(1.75rem,4vw,2.625rem)] font-medium leading-tight tracking-[-0.03em]">
              What you can hire us for
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map(([name, description]) => {
                const isSelected = selectedSolution === name;
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectSolution(name)}
                    className={`rounded-[14px] p-6 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f7cff] ${isSelected ? "bg-[#100d1c] text-white" : "bg-[#f4f3f8] text-[#100d1c] hover:bg-[#100d1c] hover:text-white"}`}
                  >
                    <h3 className="text-[19px] font-bold leading-tight">{name}</h3>
                    <p
                      className={`mt-2 text-[15px] leading-relaxed ${isSelected ? "text-[#c9c6da]" : "text-[#5d5b6b]"}`}
                    >
                      {description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="briefs"
          className="scroll-mt-20 bg-[radial-gradient(circle_at_0_100%,#2b22b8_0,transparent_45%),#08050f] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-7 text-center text-[clamp(1.75rem,4vw,2.625rem)] font-medium leading-tight tracking-[-0.03em]">
              Example briefs you could send
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {exampleBriefs.map(([title, category]) => (
                <article key={title} className="rounded-[14px] bg-white p-6 text-[#100d1c]">
                  <h3 className="text-[19px] font-bold leading-tight">{title}</h3>
                  <p className="mt-2 text-[15px] text-[#5d5b6b]">{category}</p>
                </article>
              ))}
            </div>
            <p className="mt-7 text-center">
              <a
                href="#enquire"
                className="inline-flex items-center rounded-full bg-[#5b45e0] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9adff]"
              >
                Send your own brief
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>

        <section id="process" className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-7 text-[clamp(1.75rem,4vw,2.625rem)] font-medium leading-tight tracking-[-0.03em]">
              How an enquiry works
            </h2>
            <ol className="grid gap-4 sm:grid-cols-3">
              {processSteps.map(([title, description], index) => (
                <li key={title} className="rounded-[14px] bg-[#f4f3f8] p-6">
                  <span className="block text-[32px] font-bold leading-none text-[#5b45e0]">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-[19px] font-bold leading-tight">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#5d5b6b]">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="enquire"
          className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
          aria-labelledby="enquire-heading"
        >
          <div className="mx-auto max-w-7xl">
            <h2
              id="enquire-heading"
              className="mb-7 text-[clamp(1.75rem,4vw,2.625rem)] font-medium leading-tight tracking-[-0.03em]"
            >
              Tell us about your project
            </h2>
            <form onSubmit={handleSubmit} className="grid max-w-[760px] gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold" htmlFor="project-name">
                Your name
                <input
                  id="project-name"
                  name="name"
                  autoComplete="name"
                  required
                  className="w-full rounded-[10px] border border-[#c9c6d6] bg-white p-3 text-base font-normal outline-none focus:border-[#5b45e0] focus:ring-2 focus:ring-[#8f7cff]/25"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-bold" htmlFor="project-email">
                Email
                <input
                  id="project-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full rounded-[10px] border border-[#c9c6d6] bg-white p-3 text-base font-normal outline-none focus:border-[#5b45e0] focus:ring-2 focus:ring-[#8f7cff]/25"
                />
              </label>
              <label
                className="full grid gap-1.5 text-sm font-bold sm:col-span-2"
                htmlFor="project-service"
              >
                Solution
                <select
                  id="project-service"
                  name="service"
                  value={selectedSolution}
                  onChange={(event) => selectSolution(event.target.value)}
                  required
                  className="w-full rounded-[10px] border border-[#c9c6d6] bg-white p-3 text-base font-normal outline-none focus:border-[#5b45e0] focus:ring-2 focus:ring-[#8f7cff]/25"
                >
                  <option value="">Choose a solution</option>
                  {solutions.map(([name]) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label
                className="full grid gap-1.5 text-sm font-bold sm:col-span-2"
                htmlFor="project-brief"
              >
                What do you need built?
                <textarea
                  id="project-brief"
                  name="brief"
                  rows={5}
                  required
                  className="w-full resize-y rounded-[10px] border border-[#c9c6d6] bg-white p-3 text-base font-normal outline-none focus:border-[#5b45e0] focus:ring-2 focus:ring-[#8f7cff]/25"
                />
              </label>
              <div className="full sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center rounded-full bg-[#5b45e0] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f7cff]"
                >
                  Prepare my brief
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
            {preparedBrief ? (
              <div
                className="mt-5 max-w-[760px] rounded-[14px] bg-[#f4f3f8] p-5"
                role="status"
                aria-live="polite"
              >
                <p className="text-sm text-[#5d5b6b]">
                  Nothing has been sent yet. Copy your brief below or open an editable email draft.
                </p>
                <textarea
                  aria-label="Your prepared project brief"
                  readOnly
                  rows={8}
                  value={preparedBrief}
                  className="mt-3 w-full resize-y rounded-[10px] border border-[#c9c6d6] bg-white p-3 text-sm"
                />
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center rounded-full bg-[#100d1c] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5b45e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f7cff]"
                  >
                    {copied ? (
                      <Check className="mr-2 h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                    )}
                    {copied ? "Copied" : "Copy brief"}
                  </button>
                  <a
                    href={buildProjectEnquiryHref({
                      name: preparedBrief.split("\n")[0]?.replace("Name: ", "") ?? "",
                      email: preparedBrief.split("\n")[1]?.replace("Email: ", "") ?? "",
                      message: preparedBrief.split("\n\n")[1] ?? "",
                      topics: selectedSolution ? [selectedSolution] : [],
                    })}
                    className="inline-flex items-center rounded-full border border-[#c9c6d6] bg-white px-4 py-2.5 text-sm font-bold text-[#100d1c] transition hover:border-[#5b45e0] hover:text-[#5b45e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f7cff]"
                  >
                    <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                    Open email draft
                  </a>
                </div>
              </div>
            ) : null}
            <p className="mt-5 text-[13px] text-[#5d5b6b]">
              Trading work covers technology and research. It is not investment advice. You can also
              email us directly at{" "}
              <a href={emailHref} className="underline underline-offset-4 hover:text-[#5b45e0]">
                vexnovaservice@gmail.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

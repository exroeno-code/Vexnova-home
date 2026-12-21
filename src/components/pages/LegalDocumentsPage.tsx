import { createElement, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { legalContent, type LegalContentNode } from "@/components/pages/legalContent";

type DocumentKey = "privacy" | "terms";
type LegalElement = Exclude<LegalContentNode, string>;
const legalDocuments: Record<DocumentKey, LegalContentNode[]> = legalContent;

const documents: Record<DocumentKey, { title: string; eyebrow: string; tabId: string; panelId: string }> = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "VEXNOVA LABS · PRIVACY",
    tabId: "tabPrivacy",
    panelId: "panelPrivacy",
  },
  terms: {
    title: "Terms of Service",
    eyebrow: "VEXNOVA LABS · TERMS",
    tabId: "tabTerms",
    panelId: "panelTerms",
  },
};

const safeTags = new Set(["p", "strong", "section", "h2", "ul", "li", "a", "div"]);
const classNames: Record<string, string> = {
  lead: "mb-6 text-[15.5px] leading-7 text-[#374151]",
  callout:
    "my-5 rounded-r-lg border-l-[3px] border-[#b44318] bg-[#fdf4f0] px-4 py-4 text-sm leading-6 text-[#4b2314]",
  section: "legal-section mt-7 scroll-mt-24 border-t border-[#f0f1f3] pt-7",
  "contact-card":
    "mt-4 grid grid-cols-1 gap-4 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-5 sm:grid-cols-2 xl:grid-cols-4",
  "contact-label": "mb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6b7280]",
  "contact-val": "break-words text-sm font-semibold text-[#0d0f12]",
};

function isElement(node: LegalContentNode): node is LegalElement {
  return typeof node !== "string";
}

function textContent(node: LegalContentNode): string {
  if (typeof node === "string") return node;
  return node.children.map(textContent).join("");
}

function sectionsFor(key: DocumentKey) {
  return legalDocuments[key].filter(isElement).filter(
    (section) => section.tag === "section" && typeof section.attrs["id"] === "string",
  ).map((section) => {
    const heading = section.children.find(
      (node): node is LegalElement => isElement(node) && node.tag === "h2",
    );
    return {
      id: section.attrs["id"],
      label: heading ? textContent(heading).replace(/^\d+\.\s*/, "") : section.attrs["id"],
    };
  });
}

function renderContent(node: LegalContentNode, key: string): ReactNode {
  if (typeof node === "string") return node;
  if (!safeTags.has(node.tag)) return null;

  const props: Record<string, string> = {};
  for (const name of ["id", "href", "target", "rel"] as const) {
    const value = node.attrs[name];
    if (!value) continue;
    if (name === "href" && !/^(https:\/\/|mailto:|tel:)/i.test(value)) continue;
    if (name === "target" && value !== "_blank") continue;
    if (name === "rel" && value !== "noopener noreferrer") continue;
    props[name] = value;
  }

  const sourceClass = node.attrs["class"];
  const mappedClass = sourceClass ? classNames[sourceClass] : undefined;
  const baseClass =
    node.tag === "h2"
      ? "mb-3 text-lg font-bold leading-snug text-[#0d0f12] sm:text-xl"
      : node.tag === "p"
        ? "mb-3 text-[14.5px] leading-7 text-[#374151]"
        : node.tag === "ul"
          ? "my-2 mb-4 list-disc space-y-1 pl-5 text-[14.5px] leading-7 text-[#374151]"
          : node.tag === "li"
            ? "pl-1"
            : node.tag === "a"
              ? "break-words text-[#8b3517] underline decoration-[#b44318]/40 underline-offset-4 hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
              : undefined;
  if (mappedClass || baseClass) props["className"] = [mappedClass, baseClass].filter(Boolean).join(" ");

  return createElement(
    node.tag as keyof React.JSX.IntrinsicElements,
    { ...props, key },
    ...node.children.map((child, index) => renderContent(child, `${key}-${index}`)),
  );
}

export function LegalDocumentsPage() {
  const [activeDocument, setActiveDocument] = useState<DocumentKey>("privacy");
  const [isPrinting, setIsPrinting] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = documents[activeDocument];
  const toc = sectionsFor(activeDocument);

  useEffect(() => {
    const showBothDocuments = () => setIsPrinting(true);
    const restoreSelectedDocument = () => setIsPrinting(false);
    window.addEventListener("beforeprint", showBothDocuments);
    window.addEventListener("afterprint", restoreSelectedDocument);
    return () => {
      window.removeEventListener("beforeprint", showBothDocuments);
      window.removeEventListener("afterprint", restoreSelectedDocument);
    };
  }, []);

  function selectDocument(document: DocumentKey, focusTab = false) {
    setActiveDocument(document);
    if (focusTab) {
      const index = document === "privacy" ? 0 : 1;
      tabRefs.current[index]?.focus();
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, current: DocumentKey) {
    const currentIndex = current === "privacy" ? 0 : 1;
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % 2;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex + 1) % 2;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectDocument(nextIndex === 0 ? "privacy" : "terms", true);
  }

  return (
    <>
      <style>{`
        @media print {
          .legal-chrome, .legal-toc, .legal-page-footer { display: none !important; }
          .legal-content-grid { display: block !important; max-width: none !important; padding: 0 !important; }
          .legal-document { display: block !important; page-break-after: always; break-after: page; }
          .legal-document:last-child { page-break-after: auto; break-after: auto; }
          .legal-hero { padding: 0 0 1.25rem !important; }
          .legal-section { break-inside: avoid; }
          a { color: #111 !important; }
        }
      `}</style>
      <div className="min-h-screen bg-white text-[#0d0f12]">
        <header className="legal-chrome sticky top-0 z-20 flex min-h-[68px] flex-col items-stretch justify-between gap-3 border-b border-[#e5e7eb] bg-white/95 px-5 py-3 backdrop-blur sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <a
            className="w-fit text-[13px] font-extrabold tracking-[0.14em] text-[#0d0f12] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b44318]"
            href="/"
          >
            VEXNOVA LABS
          </a>
          <div className="flex items-center gap-2">
            <div
              aria-label="Legal documents"
              className="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-[#f3f4f6] p-1 sm:flex-initial"
              role="tablist"
            >
              {(Object.keys(documents) as DocumentKey[]).map((key, index) => {
                const document = documents[key];
                const selected = key === activeDocument;
                return (
                  <button
                    key={key}
                    ref={(element) => { tabRefs.current[index] = element; }}
                    id={document.tabId}
                    aria-controls={document.panelId}
                    aria-selected={selected}
                    className={`min-h-10 flex-1 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition sm:flex-initial sm:px-4 sm:text-[13px] ${selected ? "bg-white text-[#0d0f12] shadow-sm" : "text-[#5e6570] hover:text-[#0d0f12]"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]`}
                    onClick={() => setActiveDocument(key)}
                    onKeyDown={(event) => handleTabKeyDown(event, key)}
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    type="button"
                  >
                    {document.title}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <main id="top">
          <section className="legal-hero mx-auto max-w-7xl border-b border-[#e5e7eb] px-5 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-[70px]">
            <p className="mb-3 text-[11px] font-bold tracking-[0.18em] text-[#b44318]">{active.eyebrow}</p>
            <h1 className="mb-4 text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#0d0f12]">
              {active.title}
            </h1>
            <div className="grid gap-2 text-[13px] text-[#6b7280] sm:flex sm:flex-wrap sm:gap-x-6">
              <span><strong className="text-[#374151]">Last updated:</strong> 21 December 2026</span>
              <span><strong className="text-[#374151]">Operator:</strong> Enosh Yeswa, VEXNOVA LABS</span>
              <span><strong className="text-[#374151]">Location:</strong> Kakamega, Kenya</span>
            </div>
          </section>

          <div className="legal-content-grid mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-11 lg:px-12 lg:py-9">
            <nav aria-label="On this page" className="legal-toc border-b border-[#e5e7eb] pb-5 lg:sticky lg:top-24 lg:border-0 lg:pb-0">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6b7280]">On this page</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3 lg:grid-cols-1">
                {toc.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      className="block min-h-8 border-l-2 border-transparent py-1 pl-3 text-[13px] leading-5 text-[#374151] no-underline hover:border-[#b44318] hover:text-[#8b3517] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
                      href={`#${id}`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0">
              {(Object.keys(documents) as DocumentKey[]).map((key) => {
                const document = documents[key];
                return (
                  <article
                    key={key}
                    id={document.panelId}
                    aria-labelledby={document.tabId}
                    className="legal-document"
                    hidden={!isPrinting && activeDocument !== key}
                    role="tabpanel"
                    tabIndex={0}
                  >
                    {legalDocuments[key].map((node, index) => renderContent(node, `${key}-${index}`))}
                  </article>
                );
              })}
            </div>
          </div>
        </main>

        <div className="legal-page-footer border-t border-[#e5e7eb] bg-[#fcfcfc] px-5 py-6 text-xs text-[#6b7280] sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 sm:flex-row">
            <span>© 2026 VEXNOVA LABS. All rights reserved.</span>
            <span className="max-w-3xl leading-5">Website legal-information draft. Obtain qualified Kenyan legal review before treating it as final.</span>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

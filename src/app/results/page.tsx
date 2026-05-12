"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { useResults } from "../context/ResultsContext";
import FadeIn from "../components/FadeIn";

declare global {
  interface Window {
    html2pdf?: () => {
      from: (element: HTMLElement) => {
        set: (options: Record<string, unknown>) => {
          save: () => void;
        };
      };
    };
  }
}

type CopyKey = "linkedin" | "interview" | "plan";

export default function ResultsPage() {
  const router = useRouter();
  const { results } = useResults();
  const kitRef = useRef<HTMLDivElement>(null);
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [rating, setRating] = useState<number | null>(null);

  const linkedinSummary = results?.linkedinSummary ?? "";
  const interviewAnswer = results?.interviewAnswer ?? "";
  const actionPlan = results?.actionPlan ?? "";

  const actionPlanItems = useMemo(() => parseActionPlan(actionPlan), [actionPlan]);

  async function handleCopy(key: CopyKey, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  }

  function handleDownloadPdf() {
    if (!kitRef.current || !window.html2pdf) {
      return;
    }

    window
      .html2pdf()
      .from(kitRef.current)
      .set({
        filename: "returnready-restart-kit.pdf",
        margin: 0.5,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      })
      .save();
  }

  function handleRating(nextRating: number) {
    setRating(nextRating);
    console.log("ReturnReady rating:", nextRating);
  }

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"
        strategy="afterInteractive"
      />
      <FadeIn>
      <main className="min-h-screen bg-off-white px-5 py-10 text-[#221F1C] sm:px-8 lg:px-12">
        <section className="mx-auto max-w-6xl">
          <header className="text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-normal text-teal">
              ReturnReady
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-normal text-[#241B18] sm:text-5xl">
              Your Restart Kit is Ready 🎉
            </h1>
          </header>

          {!results && (
            <div className="mx-auto mt-8 max-w-2xl rounded-lg border border-[#E9D8D0] bg-white px-5 py-5 text-center shadow-sm">
              <p className="text-base font-medium leading-7 text-[#5C524E]">
                Your kit will appear here after generation is complete.
              </p>
            </div>
          )}

          <div ref={kitRef} className="mt-10 grid gap-5 md:grid-cols-3">
            <ResultCard
              title="Your LinkedIn Summary"
              copyLabel={copiedKey === "linkedin" ? "Copied!" : "Copy"}
              onCopy={() => handleCopy("linkedin", linkedinSummary)}
            >
              <p className="whitespace-pre-line text-base leading-7 text-[#4C4541]">
                {linkedinSummary}
              </p>
              <button
                type="button"
                onClick={() => router.push("/loading")}
                className="mt-5 rounded-md border border-teal px-4 py-2 text-sm font-bold text-teal transition hover:bg-[#0a5c60] hover:text-white focus:outline-none focus:ring-4 focus:ring-teal/15"
              >
                Regenerate
              </button>
            </ResultCard>

            <ResultCard
              title="Your Interview Answer"
              copyLabel={copiedKey === "interview" ? "Copied!" : "Copy"}
              onCopy={() => handleCopy("interview", interviewAnswer)}
            >
              <p className="whitespace-pre-line text-base leading-7 text-[#4C4541]">
                {interviewAnswer}
              </p>
            </ResultCard>

            <ResultCard
              title="Your 30-Day Action Plan"
              copyLabel={copiedKey === "plan" ? "Copied!" : "Copy"}
              onCopy={() => handleCopy("plan", actionPlan)}
            >
              <ol className="list-decimal space-y-3 pl-5 text-base leading-7 text-[#4C4541]">
                {actionPlanItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </ResultCard>
          </div>

          <section className="mt-9 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="w-full rounded-md bg-coral px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#E8523A]/20 transition hover:bg-[#c94530] focus:outline-none focus:ring-4 focus:ring-[#E8523A]/25 sm:w-auto"
            >
              Download as PDF
            </button>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="https://www.linkedin.com/shareArticle?mini=true&url=https://returnready.in&title=I+just+used+ReturnReady+to+prepare+my+comeback"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-teal px-5 py-3 text-center text-sm font-bold text-teal transition hover:bg-[#0a5c60] hover:text-white focus:outline-none focus:ring-4 focus:ring-teal/15"
              >
                Share on LinkedIn
              </a>
              <a
                href="https://wa.me/?text=I+just+used+ReturnReady+to+prepare+my+comeback.+If+you+know+a+woman+returning+to+work%2C+share+this+with+her%3A+https%3A%2F%2Freturnready.in"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-teal px-5 py-3 text-center text-sm font-bold text-teal transition hover:bg-[#0a5c60] hover:text-white focus:outline-none focus:ring-4 focus:ring-teal/15"
              >
                Share on WhatsApp
              </a>
            </div>
          </section>

          <section className="mt-10 rounded-lg border border-[#E9D8D0] bg-white px-5 py-6 text-center shadow-sm">
            <h2 className="text-xl font-bold text-[#241B18]">
              How useful was your kit?
            </h2>
            <div className="mt-4 flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  onClick={() => handleRating(star)}
                  className={`text-3xl transition focus:outline-none focus:ring-4 focus:ring-[#E8523A]/20 ${
                    rating && star <= rating ? "text-coral" : "text-[#D9C8C1]"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            {rating && (
              <p className="mt-4 text-base font-semibold text-teal">
                Thank you! We&apos;re glad it helped.
              </p>
            )}
          </section>
        </section>

        <footer className="mt-10 border-t border-[#E9D8D0] pt-6 text-center text-sm font-medium text-[#5C524E]">
          Built by{" "}
          <a
            href="https://www.linkedin.com/in/tabassum-khanum/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-teal underline-offset-4 hover:underline"
          >
            Tabassum Khanum
          </a>
        </footer>
      </main>
      </FadeIn>
    </>
  );
}

function ResultCard({
  title,
  copyLabel,
  onCopy,
  children,
}: {
  title: string;
  copyLabel: string;
  onCopy: () => void;
  children: ReactNode;
}) {
  return (
    <article className="flex min-h-80 flex-col rounded-lg border border-[#E9D8D0] bg-white px-5 py-6 shadow-sm">
      <div className="mb-5 flex items-start justify-between gap-4">
        <h2 className="text-xl font-bold leading-tight text-[#241B18]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-md bg-[#FDF0EB] px-3 py-2 text-sm font-bold text-coral transition hover:bg-[#F8D4C9] focus:outline-none focus:ring-4 focus:ring-[#E8523A]/20"
        >
          {copyLabel}
        </button>
      </div>
      <div className="flex-1">{children}</div>
    </article>
  );
}

function parseActionPlan(actionPlan: string) {
  const cleanedPlan = actionPlan.trim();

  if (!cleanedPlan) {
    return [];
  }

  const numberedItems = cleanedPlan
    .split(/\n(?=\s*(?:\d+[\).]|[-•]))/)
    .map((item) => item.replace(/^\s*(?:\d+[\).]|[-•])\s*/, "").trim())
    .filter(Boolean);

  if (numberedItems.length > 1) {
    return numberedItems;
  }

  return cleanedPlan
    .split(/\n+/)
    .map((item) => item.replace(/^\s*(?:\d+[\).]|[-•])\s*/, "").trim())
    .filter(Boolean);
}

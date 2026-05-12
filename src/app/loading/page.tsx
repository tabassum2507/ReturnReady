"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAnswers } from "../context/AnswersContext";
import { useResults, type Results } from "../context/ResultsContext";
import FadeIn from "../components/FadeIn";

const loadingMessages = [
  "Understanding your journey...",
  "Translating your experience into strengths...",
  "Writing your LinkedIn summary...",
  "Building your 30-day plan...",
];

export default function LoadingPage() {
  const router = useRouter();
  const { answers } = useAnswers();
  const { setResults } = useResults();
  const [messageIndex, setMessageIndex] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("Something went wrong. Please try again.");
  const [isGenerating, setIsGenerating] = useState(true);
  const hasStartedRequest = useRef(false);

  useEffect(() => {
    if (hasError) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setMessageIndex((currentIndex) =>
        currentIndex === loadingMessages.length - 1 ? 0 : currentIndex + 1,
      );
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [hasError]);

  const generateKit = useCallback(async () => {
    setHasError(false);
    setIsGenerating(true);
    setMessageIndex(0);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(answers),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        const msg = typeof body?.error === "string" ? body.error : "Something went wrong. Please try again.";
        setErrorMessage(msg);
        throw new Error(msg);
      }

      const result = (await response.json()) as Results;

      if (
        !result.linkedinSummary ||
        !result.interviewAnswer ||
        !result.actionPlan
      ) {
        throw new Error("Missing result fields");
      }

      setResults(result);
      router.push("/results");
    } catch {
      setIsGenerating(false);
      setHasError(true);
    }
  }, [answers, router, setResults]);

  useEffect(() => {
    if (hasStartedRequest.current) {
      return;
    }

    hasStartedRequest.current = true;
    void generateKit();
  }, [generateKit]);

  return (
    <FadeIn>
    <main className="flex min-h-screen items-center justify-center bg-off-white px-5 py-12 text-[#221F1C] sm:px-8">
      <section className="w-full max-w-xl rounded-lg border border-[#E9D8D0] bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-12">
        {hasError ? (
          <div className="mx-auto flex max-w-sm flex-col items-center">
            <h1 className="text-2xl font-bold leading-tight text-[#241B18] sm:text-3xl">
              {errorMessage}
            </h1>
            <button
              type="button"
              onClick={generateKit}
              className="mt-8 rounded-md bg-coral px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#E8523A]/20 transition hover:bg-[#c94530] focus:outline-none focus:ring-4 focus:ring-[#E8523A]/25"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#FDE3DC]">
              <div className="h-14 w-14 animate-pulse rounded-full bg-coral shadow-lg shadow-[#E8523A]/30" />
            </div>
            <h1 className="mt-8 min-h-16 text-2xl font-bold leading-tight text-[#241B18] sm:text-3xl">
              {loadingMessages[messageIndex]}
            </h1>
            <p className="mt-5 text-base font-medium text-[#5C524E]">
              This usually takes 10–15 seconds
            </p>
            {isGenerating && (
              <p className="mt-3 text-sm font-semibold text-teal">
                Creating your restart kit
              </p>
            )}
          </div>
        )}
      </section>
    </main>
    </FadeIn>
  );
}

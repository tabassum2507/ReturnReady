"use client";

import Link from "next/link";
import { useState } from "react";
import FadeIn from "./components/FadeIn";

const highlights = [
  {
    label: "5 Questions",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7h8M8 12h5m-6 8h10a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3Z"
        />
      </svg>
    ),
  },
  {
    label: "AI-Powered",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v3m0 12v3m9-9h-3M6 12H3m14.95-5.95-2.12 2.12M8.17 15.83l-2.12 2.12m11.9 0-2.12-2.12M8.17 8.17 6.05 6.05M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"
        />
      </svg>
    ),
  },
  {
    label: "Instant Download",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v1a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-1"
        />
      </svg>
    ),
  },
];

export default function Home() {
  const [isExampleOpen, setIsExampleOpen] = useState(false);

  return (
    <FadeIn>
    <main className="min-h-screen bg-off-white text-[#221F1C]">
      <section className="w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <p className="mb-5 rounded-full border border-teal/20 bg-white px-4 py-2 text-sm font-semibold text-teal shadow-sm">
            ReturnReady
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-normal text-[#241B18] sm:text-5xl lg:text-6xl">
            Your career break was not a pause. It was growth.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5C524E] sm:text-xl">
            Get your personalised LinkedIn summary, interview answer, and
            30-day restart plan — free, in 5 minutes.
          </p>
          <Link
            href="/questions/1"
            className="mt-9 inline-flex w-full max-w-sm items-center justify-center rounded-md bg-coral px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#E8523A]/20 transition hover:bg-[#c94530] focus:outline-none focus:ring-4 focus:ring-[#E8523A]/25 sm:w-auto"
          >
            Get Your Restart Kit — Free
          </Link>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            aria-expanded={isExampleOpen}
            onClick={() => setIsExampleOpen((current) => !current)}
            className="flex w-full items-center justify-between rounded-lg border border-[#E9D8D0] bg-white px-5 py-4 text-left shadow-sm transition hover:border-coral/40 focus:outline-none focus:ring-4 focus:ring-[#E8523A]/20 sm:px-6"
          >
            <span className="text-base font-bold text-[#241B18] sm:text-lg">
              Preview a LinkedIn summary
            </span>
            <span
              className={`ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDF0EB] text-coral transition-transform duration-300 ${
                isExampleOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </span>
          </button>
          <div
            className={`grid transition-all duration-500 ease-out ${
              isExampleOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="rounded-b-lg border-x border-b border-[#E9D8D0] bg-white px-5 py-5 text-left shadow-sm sm:px-6">
                <p className="text-sm font-bold uppercase tracking-normal text-teal">
                  Sample LinkedIn Summary
                </p>
                <p className="mt-3 text-base leading-8 text-[#4C4541]">
                  Operations professional returning after a career break, with
                  strong experience in team coordination, stakeholder
                  communication, and process improvement. I bring a practical,
                  people-first approach shaped by both workplace achievements
                  and lived leadership responsibilities, and I am ready to
                  contribute to roles where structure, empathy, and execution
                  matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 rounded-lg border border-[#E9D8D0] bg-white px-5 py-5 text-teal shadow-sm"
            >
              {item.icon}
              <span className="text-base font-bold text-[#241B18]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#E9D8D0] px-5 py-7 text-center text-sm font-medium text-[#5C524E] sm:px-8">
        Built for Indian women returning to work. Free. No signup required.
      </footer>
    </main>
    </FadeIn>
  );
}

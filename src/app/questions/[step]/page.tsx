"use client";

import { useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { useAnswers } from "../../context/AnswersContext";
import FadeIn from "../../components/FadeIn";

const totalSteps = 5;

const durationOptions = ["Under 1 year", "1–2 years", "2–4 years", "4+ years"];

const activityOptions = [
  "Raised children",
  "Cared for a family member",
  "Managed health",
  "Relocated for family",
  "Freelanced or consulted",
  "Studied or upskilled",
  "Other",
];

const progressWidthClasses = {
  1: "w-1/5",
  2: "w-2/5",
  3: "w-3/5",
  4: "w-4/5",
  5: "w-full",
};

type QuestionPageProps = {
  params: {
    step: string;
  };
};

export default function QuestionPage({ params }: QuestionPageProps) {
  const router = useRouter();
  const { answers, updateAnswer } = useAnswers();
  const currentStep = useMemo(() => {
    const parsedStep = Number(params.step);

    if (!Number.isInteger(parsedStep)) {
      return 1;
    }

    return Math.min(Math.max(parsedStep, 1), totalSteps);
  }, [params.step]);

  const isLastStep = currentStep === totalSteps;

  function handleNext() {
    if (isLastStep) {
      router.push("/loading");
      return;
    }

    router.push(`/questions/${currentStep + 1}`);
  }

  function handleBack() {
    if (currentStep > 1) {
      router.push(`/questions/${currentStep - 1}`);
    }
  }

  function toggleActivity(activity: string) {
    const nextActivities = answers.breakActivities.includes(activity)
      ? answers.breakActivities.filter((item) => item !== activity)
      : [...answers.breakActivities, activity];

    updateAnswer("breakActivities", nextActivities);
  }

  return (
    <FadeIn>
    <main className="flex min-h-screen bg-off-white px-5 py-8 text-[#221F1C] sm:px-8 lg:px-12">
      <section className="mx-auto flex w-full max-w-3xl flex-col">
        <div className="mb-10">
          <div className="mb-3 flex items-center justify-between text-sm font-bold text-teal">
            <span>
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white shadow-inner ring-1 ring-[#E9D8D0]">
            <div
              className={`h-full rounded-full bg-coral transition-all duration-500 ease-out ${progressWidthClasses[currentStep as keyof typeof progressWidthClasses]}`}
            />
          </div>
        </div>

        <div className="flex flex-1 items-center">
          <div className="w-full rounded-lg border border-[#E9D8D0] bg-white px-5 py-7 shadow-sm sm:px-8 sm:py-9">
            <p className="mb-3 text-sm font-bold uppercase tracking-normal text-teal">
              ReturnReady
            </p>
            {currentStep === 1 && (
              <QuestionShell
                title="What was your role before your career break?"
                subheading="Let's start with where you left off."
              >
                <input
                  value={answers.role}
                  onChange={(event) => updateAnswer("role", event.target.value)}
                  placeholder="e.g. Marketing Manager, Software Engineer, Teacher"
                  className="mt-7 w-full rounded-md border border-[#D9C8C1] bg-off-white px-4 py-4 text-base text-[#221F1C] outline-none transition placeholder:text-[#8A7A73] focus:border-coral focus:ring-4 focus:ring-[#E8523A]/15"
                />
              </QuestionShell>
            )}

            {currentStep === 2 && (
              <QuestionShell
                title="How long was your career break?"
                subheading="Every timeline tells its own story."
              >
                <select
                  value={answers.breakDuration}
                  onChange={(event) =>
                    updateAnswer("breakDuration", event.target.value)
                  }
                  className="mt-7 w-full rounded-md border border-[#D9C8C1] bg-off-white px-4 py-4 text-base text-[#221F1C] outline-none transition focus:border-coral focus:ring-4 focus:ring-[#E8523A]/15"
                >
                  <option value="">Select a timeline</option>
                  {durationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </QuestionShell>
            )}

            {currentStep === 3 && (
              <QuestionShell
                title="What did you do during your break? Select all that apply."
                subheading="This time shaped you — let's make it count."
              >
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {activityOptions.map((activity) => (
                    <label
                      key={activity}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-[#D9C8C1] bg-off-white px-4 py-4 text-base font-medium text-[#221F1C] transition hover:border-coral/60"
                    >
                      <input
                        type="checkbox"
                        checked={answers.breakActivities.includes(activity)}
                        onChange={() => toggleActivity(activity)}
                        className="h-5 w-5 rounded border-[#BCAAA2] text-coral accent-coral focus:ring-coral"
                      />
                      <span>{activity}</span>
                    </label>
                  ))}
                </div>
              </QuestionShell>
            )}

            {currentStep === 4 && (
              <QuestionShell
                title="What kind of role are you looking for now?"
                subheading="Your next chapter is yours to write."
              >
                <input
                  value={answers.targetRole}
                  onChange={(event) =>
                    updateAnswer("targetRole", event.target.value)
                  }
                  placeholder="Same as before, something new, not sure yet..."
                  className="mt-7 w-full rounded-md border border-[#D9C8C1] bg-off-white px-4 py-4 text-base text-[#221F1C] outline-none transition placeholder:text-[#8A7A73] focus:border-coral focus:ring-4 focus:ring-[#E8523A]/15"
                />
              </QuestionShell>
            )}

            {currentStep === 5 && (
              <QuestionShell
                title="One thing you want a potential employer to know about you — beyond your job title."
                subheading="This is your human edge. Own it."
              >
                <textarea
                  value={answers.oneThingToKnow}
                  maxLength={150}
                  onChange={(event) =>
                    updateAnswer("oneThingToKnow", event.target.value)
                  }
                  rows={4}
                  className="mt-7 w-full resize-none rounded-md border border-[#D9C8C1] bg-off-white px-4 py-4 text-base text-[#221F1C] outline-none transition placeholder:text-[#8A7A73] focus:border-coral focus:ring-4 focus:ring-[#E8523A]/15"
                />
                <p className="mt-2 text-right text-sm font-semibold text-[#7A6C66]">
                  {answers.oneThingToKnow.length} / 150
                </p>
              </QuestionShell>
            )}

            <div className="mt-9 flex items-center justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="rounded-md border border-[#D9C8C1] bg-white px-5 py-3 text-sm font-bold text-[#4C4541] transition hover:border-teal hover:text-teal focus:outline-none focus:ring-4 focus:ring-teal/15"
                >
                  Back
                </button>
              ) : (
                <span aria-hidden="true" />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="ml-auto rounded-md bg-coral px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#E8523A]/20 transition hover:bg-[#c94530] focus:outline-none focus:ring-4 focus:ring-[#E8523A]/25"
              >
                {isLastStep ? "Generate My Kit" : "Next"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
    </FadeIn>
  );
}

function QuestionShell({
  title,
  subheading,
  children,
}: {
  title: string;
  subheading: string;
  children: ReactNode;
}) {
  return (
    <>
      <h1 className="text-3xl font-bold leading-tight tracking-normal text-[#241B18] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-base leading-7 text-[#5C524E] sm:text-lg">
        {subheading}
      </p>
      {children}
    </>
  );
}

"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Answers = {
  role: string;
  breakDuration: string;
  breakActivities: string[];
  targetRole: string;
  oneThingToKnow: string;
};

type AnswersContextValue = {
  answers: Answers;
  updateAnswer: <Key extends keyof Answers>(
    key: Key,
    value: Answers[Key],
  ) => void;
};

const initialAnswers: Answers = {
  role: "",
  breakDuration: "",
  breakActivities: [],
  targetRole: "",
  oneThingToKnow: "",
};

const AnswersContext = createContext<AnswersContextValue | undefined>(
  undefined,
);

export function AnswersProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);

  const value = useMemo<AnswersContextValue>(
    () => ({
      answers,
      updateAnswer: (key, answerValue) => {
        setAnswers((currentAnswers) => ({
          ...currentAnswers,
          [key]: answerValue,
        }));
      },
    }),
    [answers],
  );

  return (
    <AnswersContext.Provider value={value}>{children}</AnswersContext.Provider>
  );
}

export function useAnswers() {
  const context = useContext(AnswersContext);

  if (!context) {
    throw new Error("useAnswers must be used within AnswersProvider");
  }

  return context;
}

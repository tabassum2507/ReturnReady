"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Results = {
  linkedinSummary: string;
  interviewAnswer: string;
  actionPlan: string;
};

type ResultsContextValue = {
  results: Results | null;
  setResults: (results: Results) => void;
  clearResults: () => void;
};

const ResultsContext = createContext<ResultsContextValue | undefined>(
  undefined,
);

export function ResultsProvider({ children }: { children: ReactNode }) {
  const [results, setResultsState] = useState<Results | null>(null);

  const value = useMemo<ResultsContextValue>(
    () => ({
      results,
      setResults: setResultsState,
      clearResults: () => setResultsState(null),
    }),
    [results],
  );

  return (
    <ResultsContext.Provider value={value}>{children}</ResultsContext.Provider>
  );
}

export function useResults() {
  const context = useContext(ResultsContext);

  if (!context) {
    throw new Error("useResults must be used within ResultsProvider");
  }

  return context;
}

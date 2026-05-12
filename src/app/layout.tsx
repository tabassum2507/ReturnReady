import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AnswersProvider } from "./context/AnswersContext";
import { ResultsProvider } from "./context/ResultsContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReturnReady — Your Career Comeback Starts Here",
  description:
    "Free AI tool for Indian women returning to work after a career break. Get your LinkedIn summary, interview answer, and 30-day plan in 5 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AnswersProvider>
          <ResultsProvider>{children}</ResultsProvider>
        </AnswersProvider>
      </body>
    </html>
  );
}

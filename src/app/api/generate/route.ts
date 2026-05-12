import { NextResponse } from "next/server";

type GenerateRequestBody = {
  role?: string;
  breakDuration?: string;
  breakActivities?: string[];
  targetRole?: string;
  oneThingToKnow?: string;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const systemPrompt =
  "You are ReturnReady — a warm, empowering career coach specialising in helping Indian women return to work after career breaks. Your tone is confident, empathetic, and never apologetic. You believe career breaks are professional assets, not liabilities. You translate caregiving, homemaking, and personal experiences into professional strengths. Never use the words gap, unemployed, inactive, or absence. Always write in first person from the woman's perspective.";

function buildUserPrompt({
  role,
  breakDuration,
  breakActivities,
  targetRole,
  oneThingToKnow,
}: GenerateRequestBody) {
  const activities =
    Array.isArray(breakActivities) && breakActivities.length > 0
      ? breakActivities.join(", ")
      : "Not specified";

  return `Generate a career restart kit for a woman with the following profile:
- Previous role: ${role || "Not specified"}
- Career break duration: ${breakDuration || "Not specified"}
- What she did during her break: ${activities}
- What she is looking for now: ${targetRole || "Not specified"}
- One thing she wants employers to know: ${oneThingToKnow || "Not specified"}

Generate exactly three sections with these exact labels:
LINKEDIN_SUMMARY: 150–200 words. Confident, specific. Opens with her professional identity not the break. Ends with clear statement of intent.
INTERVIEW_ANSWER: 2–3 sentences. Direct, no apology. Names the break reason. Pivots to what she brings back.
ACTION_PLAN: Exactly 5 steps. Each step has a day range, a specific action, and one sentence explaining why it matters. Personalised to her role.`;
}

function extractSection(text: string, label: string, nextLabels: string[]) {
  const startToken = `${label}:`;
  const startIndex = text.indexOf(startToken);

  if (startIndex === -1) {
    return "";
  }

  const contentStart = startIndex + startToken.length;
  const nextIndex = nextLabels
    .map((nextLabel) => text.indexOf(`${nextLabel}:`, contentStart))
    .filter((index) => index !== -1)
    .sort((a, b) => a - b)[0];

  return text
    .slice(contentStart, nextIndex ?? text.length)
    .trim()
    .replace(/^[-:\s]+/, "")
    .trim();
}

function parseGeminiText(text: string) {
  const linkedinSummary = extractSection(text, "LINKEDIN_SUMMARY", [
    "INTERVIEW_ANSWER",
    "ACTION_PLAN",
  ]);
  const interviewAnswer = extractSection(text, "INTERVIEW_ANSWER", [
    "ACTION_PLAN",
  ]);
  const actionPlan = extractSection(text, "ACTION_PLAN", []);

  if (!linkedinSummary || !interviewAnswer || !actionPlan) {
    throw new Error("Missing required sections");
  }

  return {
    linkedinSummary,
    interviewAnswer,
    actionPlan,
  };
}

function errorResponse() {
  return NextResponse.json(
    { error: "Generation failed. Please try again." },
    { status: 500, headers: corsHeaders },
  );
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return errorResponse();
    }

    const body = (await request.json()) as GenerateRequestBody;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: buildUserPrompt(body) }],
            },
          ],
          generationConfig: {
            maxOutputTokens: 1500,
            temperature: 0.7,
          },
        }),
      },
    );

    if (!response.ok) {
      return errorResponse();
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (typeof text !== "string") {
      return errorResponse();
    }

    return NextResponse.json(parseGeminiText(text), {
      headers: corsHeaders,
    });
  } catch {
    return errorResponse();
  }
}

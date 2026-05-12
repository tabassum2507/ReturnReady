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

Output exactly three sections. Use ONLY these exact labels followed by a colon — no markdown, no bold, no numbering, no extra headers:

LINKEDIN_SUMMARY: 150–200 words. Confident, specific. Opens with her professional identity not the break. Ends with clear statement of intent.
INTERVIEW_ANSWER: 2–3 sentences. Direct, no apology. Names the break reason. Pivots to what she brings back.
ACTION_PLAN: Exactly 5 numbered steps. Each step has a day range, a specific action, and one sentence explaining why it matters. Personalised to her role.`;
}

function extractSection(text: string, label: string, nextLabels: string[]) {
  // Match both "LABEL:" and "## LABEL" / "**LABEL**" patterns
  const patterns = [
    `${label}:`,
    `## ${label}`,
    `**${label}**`,
    `### ${label}`,
  ];

  let startIndex = -1;
  let startTokenLength = 0;

  for (const pattern of patterns) {
    const idx = text.indexOf(pattern);
    if (idx !== -1) {
      startIndex = idx;
      startTokenLength = pattern.length;
      break;
    }
  }

  if (startIndex === -1) return "";

  const contentStart = startIndex + startTokenLength;

  const nextIndex = nextLabels
    .flatMap((nextLabel) => [
      `${nextLabel}:`,
      `## ${nextLabel}`,
      `**${nextLabel}**`,
      `### ${nextLabel}`,
    ])
    .map((token) => text.indexOf(token, contentStart))
    .filter((i) => i !== -1)
    .sort((a, b) => a - b)[0];

  return text
    .slice(contentStart, nextIndex ?? text.length)
    .trim()
    .replace(/^[-:\s]+/, "")
    .trim();
}

function parseResponseText(text: string) {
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

  return { linkedinSummary, interviewAnswer, actionPlan };
}

function errorResponse(message = "Generation failed. Please try again.") {
  return NextResponse.json(
    { error: message },
    { status: 500, headers: corsHeaders },
  );
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return errorResponse();
    }

    const body = (await request.json()) as GenerateRequestBody;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: buildUserPrompt(body) },
          ],
          max_tokens: 1500,
          temperature: 0.7,
        }),
      },
    );

    if (!response.ok) {
      const message =
        response.status === 429
          ? "The AI service is busy right now. Please wait a moment and try again."
          : "Generation failed. Please try again.";
      return NextResponse.json(
        { error: message },
        { status: response.status, headers: corsHeaders },
      );
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;

    if (typeof text !== "string") {
      return errorResponse();
    }

    return NextResponse.json(parseResponseText(text), { headers: corsHeaders });
  } catch {
    return errorResponse();
  }
}
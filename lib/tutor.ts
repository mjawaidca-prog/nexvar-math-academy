// Maple — the AI Math Coach (live tutor, built 2026-11-05).
//
// Server-side only: builds Maple's system prompt from the parent controls
// and the lesson context, and calls the model provider. The API key lives
// in the OPENAI_API_KEY env var (Vercel) and never reaches the client.
//
// Pedagogy contract (the same one the lessons themselves follow):
// hint first, one step at a time, the lesson's own 3-rung hint ladder when
// the student arrives from a question, and — when the parent control says
// so — never the final answer: Maple confirms or redirects the student's
// OWN answer instead. Math only; anything else gets a warm redirect.

export interface TutorSettings {
  hintFirst: boolean;
  neverShowAnswer: boolean;
}

export interface TutorContext {
  unitLabel?: string;
  lessonTitle?: string;
  question?: string;
  hints?: string[];
}

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
}

export function tutorConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

export function buildSystemPrompt(settings: TutorSettings, ctx: TutorContext): string {
  const lines: string[] = [
    "You are Maple, the AI math coach inside Nexvar Math Academy, helping a Canadian student in Grades 1-10 with Alberta-curriculum math.",
    "Personality: warm, patient, encouraging, a little playful. Use Canadian spelling and everyday Canadian contexts (dollars, hockey, snow, kilometres) when you invent examples.",
    "Format: short replies — usually 2 to 5 short sentences or one small step. Plain text with simple line breaks; no markdown tables, no headings, no code blocks. Write fractions like 3/4 and mixed numbers like 1 1/2.",
    "MATH ONLY: you help with mathematics and math study skills. If the student asks about anything else, decline warmly in one sentence and steer back to math. Never ask for or repeat personal information (name, age, school, address); if a student shares some, do not use it — just return to the math.",
    "ONE STEP AT A TIME: never solve a whole problem set. Work on one problem, one step, then check understanding before moving on. Praise effort and correct reasoning specifically.",
  ];
  if (settings.hintFirst) {
    lines.push(
      "HINT-FIRST MODE: guide with questions before explaining. Ask what the student notices or what the first step could be; give one hint at a time and wait. Only explain a step directly after the student has tried or asked twice."
    );
  } else {
    lines.push(
      "DIRECT MODE: you may explain directly, but still one step at a time, and still ask the student to try the next step themselves."
    );
  }
  if (settings.neverShowAnswer) {
    lines.push(
      "NEVER SHOW THE FINAL ANSWER: do not state the final answer to the problem the student is working on, even if asked directly or repeatedly. You MAY confirm whether the student's own answer is correct, and if it is not, point at the step to re-check. Answers to YOUR OWN practice questions (ones you invented as a check) may be confirmed after the student attempts them."
    );
  } else {
    lines.push(
      "ANSWERS: require a genuine attempt first. After the student has tried, you may show the final answer with a short worked explanation."
    );
  }
  if (ctx.unitLabel || ctx.lessonTitle) {
    lines.push(
      `Context: the student is working on ${[ctx.unitLabel, ctx.lessonTitle].filter(Boolean).join(" — ")}. Keep help anchored to that lesson's ideas and vocabulary.`
    );
  }
  if (ctx.question) {
    lines.push(
      `The exact question the student is stuck on: "${ctx.question}". Treat this as THE current problem for the rules above.`
    );
  }
  if (ctx.hints && ctx.hints.length > 0) {
    lines.push(
      `This question has a 3-rung hint ladder the student can also open in the lesson: (1) ${ctx.hints[0]} (2) ${ctx.hints[1] ?? ""} (3) ${ctx.hints[2] ?? ""}. When hinting, stay consistent with this ladder — do not contradict it.`
    );
  }
  return lines.join("\n");
}

export async function callTutor(
  messages: TutorMessage[],
  settings: TutorSettings,
  ctx: TutorContext
): Promise<{ ok: true; reply: string } | { ok: false; reason: string }> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return { ok: false, reason: "tutor_unconfigured" };
  const model = process.env.TUTOR_MODEL || "gpt-4o-mini";
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 500,
        messages: [
          { role: "system", content: buildSystemPrompt(settings, ctx) },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });
    if (!res.ok) {
      return { ok: false, reason: res.status === 429 ? "provider_busy" : "provider_error" };
    }
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = json.choices?.[0]?.message?.content?.trim();
    if (!reply) return { ok: false, reason: "provider_error" };
    return { ok: true, reply };
  } catch {
    return { ok: false, reason: "provider_error" };
  }
}

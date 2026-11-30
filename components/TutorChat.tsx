"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import MapleLeafMark from "./MapleLeafMark";
import { useAccess } from "@/lib/useAccess";

/**
 * Maple — the guided math coach (replaced the static preview 2026-11-05).
 *
 * Real chat against POST /api/tutor. Arriving from a practice question
 * (QuestionRunner's "Ask Maple") brings that question and its own 3-rung
 * hint ladder: the "Give me a hint" button serves the ladder rung by rung
 * locally before Maple improvises, and the server prompt keeps Maple
 * consistent with the ladder. Parent controls are real: hint-first and
 * never-show-answer are sent to the server on every exchange; the daily
 * limit tracks actual minutes on this device and pauses the chat.
 */

interface Msg {
  role: "user" | "assistant";
  content: string;
}

interface Settings {
  hintFirst: boolean;
  neverShowAnswer: boolean;
  dailyLimit: boolean;
}

interface TutorCtx {
  unitLabel?: string;
  lessonTitle?: string;
  question?: string;
  hints?: string[];
}

const SETTINGS_KEY = "mm_tutor_settings";
const USAGE_KEY = "mm_tutor_usage";
const CTX_KEY = "mm_tutor_ctx";
const LIMIT_MINUTES = 30;

const QUICK = [
  { key: "hint", label: "💡 Give me a hint" },
  { key: "explain", label: "Explain differently" },
  { key: "check", label: "Check my work" },
  { key: "similar", label: "Make a similar question" },
  { key: "visual", label: "Use a visual model" },
] as const;

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadUsageSeconds(): number {
  try {
    const raw = localStorage.getItem(USAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; seconds?: number };
    return parsed.date === todayKey() && typeof parsed.seconds === "number" ? parsed.seconds : 0;
  } catch {
    return 0;
  }
}

/**
 * Browser-held values (lesson context, parent controls, today's usage)
 * are read through useSyncExternalStore: the server snapshot is the
 * neutral default, the client snapshot resolves after hydration — the
 * same two-step the previous mount effects produced, without setting
 * state from an effect. Snapshots are cached on their raw inputs so
 * their identity is stable between renders.
 */
function subscribeNoop(): () => void {
  return () => {};
}

const EMPTY_CTX: TutorCtx = {};
let ctxCache: { key: string; val: TutorCtx } | null = null;

function readCtxSnapshot(): TutorCtx {
  let raw: string | null = null;
  try {
    raw = sessionStorage.getItem(CTX_KEY);
  } catch {
    raw = null;
  }
  const key = `${window.location.search}|${raw ?? ""}`;
  if (ctxCache && ctxCache.key === key) return ctxCache.val;
  const params = new URLSearchParams(window.location.search);
  const next: TutorCtx = {};
  const unit = params.get("unit");
  const lesson = params.get("lesson");
  if (unit) next.unitLabel = unit;
  if (lesson) next.lessonTitle = lesson;
  try {
    if (raw) {
      const saved = JSON.parse(raw) as TutorCtx & { ts?: number };
      if (saved.ts && Date.now() - saved.ts < 2 * 60 * 60 * 1000) {
        if (saved.question) next.question = saved.question;
        if (saved.hints && saved.hints.length > 0) next.hints = saved.hints;
        if (!next.lessonTitle && saved.lessonTitle) next.lessonTitle = saved.lessonTitle;
        if (!next.unitLabel && saved.unitLabel) next.unitLabel = saved.unitLabel;
      }
    }
  } catch {
    // No handoff — general math help it is.
  }
  ctxCache = { key, val: next };
  return next;
}

function getServerCtxSnapshot(): TutorCtx {
  return EMPTY_CTX;
}

const DEFAULT_SETTINGS: Settings = {
  hintFirst: true,
  neverShowAnswer: true,
  dailyLimit: false,
};
const SETTINGS_EVENT = "mm-tutor-settings";
let settingsCache: { raw: string | null; val: Settings } | null = null;

function readSettingsSnapshot(): Settings {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(SETTINGS_KEY);
  } catch {
    raw = null;
  }
  if (settingsCache && settingsCache.raw === raw) return settingsCache.val;
  let val = DEFAULT_SETTINGS;
  if (raw) {
    try {
      val = { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) };
    } catch {
      val = DEFAULT_SETTINGS;
    }
  }
  settingsCache = { raw, val };
  return val;
}

function getServerSettingsSnapshot(): Settings {
  return DEFAULT_SETTINGS;
}

function subscribeSettings(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(SETTINGS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SETTINGS_EVENT, onChange);
  };
}

function Toggle({
  label,
  note,
  on,
  onChange,
}: {
  label: string;
  note?: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-line2 last:border-0">
      <div className="flex-1">
        <div className="font-semibold text-[14px]">{label}</div>
        {note && <div className="text-[12px] text-ink3 font-medium">{note}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`w-11 h-6 rounded-full relative shrink-0 transition-colors ${on ? "bg-mgreen" : "bg-line3"}`}
      >
        <span
          className={`absolute top-[3px] w-[18px] h-[18px] bg-white rounded-full shadow ${on ? "right-[3px]" : "left-[3px]"}`}
        />
      </button>
    </div>
  );
}

export default function TutorChat() {
  const { access } = useAccess();
  // Context: URL params from lesson pages, then the runner's session handoff.
  const ctx = useSyncExternalStore(subscribeNoop, readCtxSnapshot, getServerCtxSnapshot);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [hintRung, setHintRung] = useState(0);
  // Parent controls: the stored values resolve through the external
  // store; an in-session change is kept as an override on top.
  const storedSettings = useSyncExternalStore(
    subscribeSettings,
    readSettingsSnapshot,
    getServerSettingsSnapshot
  );
  const [settingsOverride, setSettingsOverride] = useState<Settings | null>(null);
  const settings = settingsOverride ?? storedSettings;
  // Usage clock: today's stored seconds resolve through the store; the
  // ticking state takes over from the first interval tick.
  const storedSeconds = useSyncExternalStore(subscribeNoop, loadUsageSeconds, () => 0);
  const [tickSeconds, setTickSeconds] = useState<number | null>(null);
  const usedSeconds = tickSeconds ?? storedSeconds;
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const greetedRef = useRef(false);

  // Greeting once, after context resolves.
  useEffect(() => {
    if (greetedRef.current) return;
    greetedRef.current = true;
    const where = ctx.lessonTitle ? ` You're working on ${ctx.lessonTitle}.` : "";
    const opening: Msg = ctx.question
      ? {
          role: "assistant",
          content: `Hi! 🍁 I can see the question you're stuck on: "${ctx.question}"${where} Want to try a hint first, or tell me how far you got?`,
        }
      : {
          role: "assistant",
          content: `Hi! 🍁 I'm Maple, your math coach.${where} Tell me the problem you're working on — or paste the exact question — and we'll take it one step at a time.`,
        };
    setMessages([opening]);
    // Only the first resolved context greets.
     
  }, [ctx.question, ctx.lessonTitle]);

  // Parent controls persist on this device.
  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettingsOverride((prev) => {
      const next = { ...(prev ?? readSettingsSnapshot()), ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // Non-fatal.
      }
      return next;
    });
    window.dispatchEvent(new Event(SETTINGS_EVENT));
  }, []);

  // Real usage clock for the daily-limit control.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setTickSeconds((prev) => {
        const next = (prev ?? loadUsageSeconds()) + 5;
        try {
          localStorage.setItem(USAGE_KEY, JSON.stringify({ date: todayKey(), seconds: next }));
        } catch {
          // Non-fatal.
        }
        return next;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const limitReached = settings.dailyLimit && usedSeconds >= LIMIT_MINUTES * 60;
  const usedMinutes = Math.floor(usedSeconds / 60);

  const pushNote = useCallback((content: string) => {
    setMessages((m) => [...m, { role: "assistant", content }]);
  }, []);

  const send = useCallback(
    async (text: string, displayText?: string) => {
      const trimmed = text.trim();
      if (!trimmed || busy || limitReached) return;
      const history: Msg[] = [...messages, { role: "user", content: displayText ?? trimmed }];
      // The model receives the instruction text; the bubble shows the friendly label.
      const wire: Msg[] = [...messages, { role: "user", content: trimmed }];
      setMessages(history);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: wire.slice(-12),
            settings: { hintFirst: settings.hintFirst, neverShowAnswer: settings.neverShowAnswer },
            context: ctx,
          }),
        });
        const json = (await res.json()) as { ok?: boolean; reply?: string; reason?: string };
        if (json.ok && json.reply) {
          setMessages((m) => [...m, { role: "assistant", content: json.reply as string }]);
        } else if (json.reason === "subscription") {
          pushNote(
            "Your free trial has ended, so Maple is paused — subscribe to keep chatting, and all your progress stays right where you left it. A parent can restart things from the pricing section on the home page."
          );
        } else if (json.reason === "rate_limited") {
          pushNote(
            "Whoa, that's a lot of questions in a few minutes! 🍁 Take a breath, try the last hint on your own, and ask me again in a little while."
          );
        } else if (json.reason === "daily_limit") {
          pushNote(
            "Maple has already helped with 50 questions today — that's a lot of great thinking! Maple will be ready again tomorrow."
          );
        } else if (json.reason === "tutor_unconfigured" || json.reason === "provider_error" || json.reason === "provider_busy") {
          pushNote(
            "I can't reach my thinking engine just this second — please try again in a moment. Your lesson's hint ladder (the 💡 button on the question) still works!"
          );
        } else {
          pushNote("Something glitched on my side — try sending that once more.");
        }
      } catch {
        pushNote("I can't connect right now — check your internet and try again in a moment.");
      } finally {
        setBusy(false);
        inputRef.current?.focus();
      }
    },
    [busy, ctx, limitReached, messages, pushNote, settings.hintFirst, settings.neverShowAnswer]
  );

  const quick = useCallback(
    (key: (typeof QUICK)[number]["key"]) => {
      if (busy || limitReached) return;
      if (key === "hint") {
        // The lesson's own ladder first — served locally, exactly as written.
        if (ctx.hints && hintRung < ctx.hints.length) {
          const rung = ctx.hints[hintRung];
          setHintRung(hintRung + 1);
          setMessages((m) => [
            ...m,
            { role: "user", content: "💡 Give me a hint" },
            {
              role: "assistant",
              content: `Hint ${hintRung + 1} of ${ctx.hints?.length}: ${rung}${hintRung + 1 >= (ctx.hints?.length ?? 0) ? " That's the last rung of this question's ladder — give it a try and tell me what you get." : " Try that step, then tell me what you get."}`,
            },
          ]);
          return;
        }
        void send("Give me a hint for the problem I'm working on. One hint only, please.", "💡 Give me a hint");
        return;
      }
      if (key === "explain") {
        void send("Explain that differently — use a simpler example or a story, one step at a time.", "Explain differently");
        return;
      }
      if (key === "check") {
        setInput("Please check my work: ");
        inputRef.current?.focus();
        return;
      }
      if (key === "similar") {
        void send("Make a similar question to the one I'm working on — same idea, new numbers — and let me try it first.", "Make a similar question");
        return;
      }
      if (key === "visual") {
        void send(
          "Use a visual model for this problem: describe a drawing I can make (number line, bar, array or picture) step by step, and ask me what I notice in it.",
          "Use a visual model"
        );
      }
    },
    [busy, ctx.hints, hintRung, limitReached, send]
  );

  const contextLabel = [ctx.unitLabel, ctx.lessonTitle].filter(Boolean).join(" · ");

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="bg-white border border-line rounded-[22px] overflow-hidden flex flex-col" style={{ minHeight: 560 }}>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
          <span className="bg-maple-soft rounded-full p-1.5">
            <MapleLeafMark size={26} />
          </span>
          <div>
            <div className="font-display font-bold text-[16.5px] leading-tight">Maple · Your Math Coach</div>
            <div className="text-[12.5px] font-semibold text-mgreen flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mgreen inline-block" />
              {settings.hintFirst ? "Hint-first mode" : "Direct mode"}
              {contextLabel ? ` · ${contextLabel}` : " · General math help"}
            </div>
          </div>
        </div>

        {access && !access.signedIn && (
          <div className="px-5 py-2.5 bg-gold-soft border-b border-gold/30 text-[13px] font-medium">
            You&apos;re chatting as a guest — a few free questions.{" "}
            <Link href="/sign-in" className="font-bold underline">
              Sign in
            </Link>{" "}
            for your free month of Maple with every lesson.
          </div>
        )}

        <div ref={scrollRef} className="flex-1 bg-cream/70 p-5 space-y-3.5 overflow-y-auto">
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="bg-mblue text-white rounded-[16px] rounded-tr-sm p-4 text-[14.5px] max-w-[80%] ml-auto whitespace-pre-wrap">
                {m.content}
              </div>
            ) : (
              <div key={i} className="flex gap-2.5 max-w-[88%]">
                <span className="shrink-0 mt-1">
                  <MapleLeafMark size={22} />
                </span>
                <div className="bg-white border border-line rounded-[16px] rounded-tl-sm p-4 text-[14.5px] leading-relaxed shadow-sm whitespace-pre-wrap">
                  {m.content}
                </div>
              </div>
            )
          )}
          {busy && (
            <div className="flex gap-2.5 max-w-[88%]">
              <span className="shrink-0 mt-1">
                <MapleLeafMark size={22} />
              </span>
              <div className="bg-white border border-line rounded-[16px] rounded-tl-sm p-4 text-[14.5px] text-ink3 shadow-sm">
                Maple is thinking…
              </div>
            </div>
          )}
        </div>

        <div className="px-5 pt-3 flex gap-2 overflow-x-auto">
          {QUICK.map((q) => (
            <button
              key={q.key}
              type="button"
              disabled={busy || limitReached}
              onClick={() => quick(q.key)}
              className="whitespace-nowrap bg-white border border-line3 rounded-full px-3.5 py-1.5 text-[13px] font-bold hover:border-maple hover:text-maple disabled:opacity-40"
            >
              {q.label}
            </button>
          ))}
        </div>
        <form
          className="p-4 flex gap-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={limitReached}
            placeholder={limitReached ? "Daily limit reached — see you tomorrow!" : "Ask Maple about this lesson…"}
            className="flex-1 border border-line3 rounded-[13px] px-4 py-3 text-[15px] outline-none focus:border-maple bg-white disabled:bg-cream"
          />
          <button
            type="submit"
            disabled={busy || limitReached || !input.trim()}
            aria-label="Send"
            className="bg-maple hover:bg-maple-deep text-white w-[52px] rounded-[13px] text-[18px] disabled:opacity-40"
          >
            ➤
          </button>
        </form>
        <p className="px-5 pb-3.5 text-[12px] text-ink3 font-medium">
          Maple is an automated math coach — hints first, and a parent can set the controls on the right. For homework rules, your teacher&apos;s word wins.
        </p>
      </div>

      <aside className="bg-white border border-line rounded-[22px] p-5 lg:sticky lg:top-24">
        <div className="font-display font-bold text-[17px]">🛡 Parent controls</div>
        <div className="mt-2">
          <Toggle
            label="Hint-first only"
            note="Maple guides with questions before explaining"
            on={settings.hintFirst}
            onChange={(v) => updateSettings({ hintFirst: v })}
          />
          <Toggle
            label="Never show final answer"
            note="Maple confirms the student's own answer instead"
            on={settings.neverShowAnswer}
            onChange={(v) => updateSettings({ neverShowAnswer: v })}
          />
          <Toggle
            label="Daily time limit"
            note={`${LIMIT_MINUTES} minutes`}
            on={settings.dailyLimit}
            onChange={(v) => updateSettings({ dailyLimit: v })}
          />
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-[12.5px] font-bold mb-1.5">
            <span>Today with Maple</span>
            <span className="text-ink2">
              {usedMinutes} min{LIMIT_MINUTES ? ` of ${LIMIT_MINUTES} min` : ""}
            </span>
          </div>
          <div className="h-2 bg-line2 rounded-full">
            <div
              className="h-2 bg-mblue rounded-full"
              style={{ width: `${Math.min(100, (usedMinutes / LIMIT_MINUTES) * 100)}%` }}
            />
          </div>
          {limitReached && (
            <p className="text-[12.5px] font-semibold text-maple mt-2">
              Today&apos;s limit is reached — Maple will be back tomorrow.
            </p>
          )}
        </div>
        <div className="bg-mgreen-soft border border-mgreen/25 rounded-[14px] p-4 mt-4 text-[13px] leading-relaxed">
          <strong>Safe by design.</strong> Maple only talks math — anything else gets a warm redirect back to the lesson.
        </div>
      </aside>
    </div>
  );
}

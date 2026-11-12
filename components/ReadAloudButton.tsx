"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Read-aloud for Grades 1–3 (built 2026-11-11).
 *
 * v1 uses the device's built-in speech synthesis (window.speechSynthesis) —
 * no server audio and no per-lesson cost. A parent can turn it off in
 * Maple's Parent controls on /ai-tutor; the choice persists on this device
 * in localStorage and defaults to ON. The Listen button renders only when
 * the parent setting is on and the browser supports speech synthesis.
 */

export const READ_ALOUD_KEY = "mm_readaloud";

export function readAloudEnabled(): boolean {
  try {
    return window.localStorage.getItem(READ_ALOUD_KEY) !== "0";
  } catch {
    return true;
  }
}

export function setReadAloudEnabled(on: boolean) {
  try {
    window.localStorage.setItem(READ_ALOUD_KEY, on ? "1" : "0");
  } catch {
    // Non-fatal.
  }
  try {
    window.dispatchEvent(new CustomEvent("mm-readaloud-change"));
  } catch {
    // Non-fatal.
  }
}

/**
 * Speech-layer cleanup ONLY — stored question text and answer checking are
 * never touched. Turns the math symbols in the corpus into spoken words and
 * strips anything that would read as markup.
 */
function speakable(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/−/g, "-") // unicode minus reads as a hyphen
    .replace(/\s*×\s*/g, " times ")
    .replace(/\s*÷\s*/g, " divided by ")
    .replace(/\s*=\s*/g, " equals ")
    .replace(/\s*\+\s*/g, " plus ")
    .replace(/\s*<\s*/g, " is less than ")
    .replace(/\s*>\s*/g, " is greater than ")
    .replace(/[•·]/g, " ")
    .replace(/[_*#`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function utteranceText(question: string, choices?: string[]): string {
  const parts = [speakable(question)];
  if (choices && choices.length) {
    choices.forEach((c, i) => {
      parts.push(`${String.fromCharCode(65 + i)}. ${speakable(c)}`);
    });
  }
  return parts.join(" ");
}

/** Prefer a Canadian English voice, then any English voice. */
function pickVoice(): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const lang = (v: SpeechSynthesisVoice) => (v.lang ?? "").toLowerCase();
    return (
      voices.find((v) => lang(v) === "en-ca") ??
      voices.find((v) => lang(v).startsWith("en-ca")) ??
      voices.find((v) => lang(v).startsWith("en") && v.default) ??
      voices.find((v) => lang(v).startsWith("en")) ??
      null
    );
  } catch {
    return null;
  }
}

export default function ReadAloudButton({
  question,
  choices,
}: {
  question: string;
  choices?: string[];
}) {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Support and the parent setting resolve client-side only — the button
  // renders nothing on the server, when unsupported, or when turned off.
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const sync = () => setEnabled(readAloudEnabled());
    sync();
    setReady(true);
    // Voice lists often load async; warm the cache so pickVoice sees them.
    try {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.("voiceschanged", sync);
    } catch {
      // Non-fatal.
    }
    window.addEventListener("storage", sync);
    window.addEventListener("mm-readaloud-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("mm-readaloud-change", sync);
    };
  }, []);

  // Stop speaking whenever the question changes or the button unmounts.
  useEffect(() => {
    return () => {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // Non-fatal.
      }
      utteranceRef.current = null;
    };
  }, [question]);

  const toggleSpeak = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    try {
      synth.cancel(); // clear anything stale before starting
      const u = new SpeechSynthesisUtterance(utteranceText(question, choices));
      u.rate = 0.95;
      const voice = pickVoice();
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? "en-CA";
      u.onend = () => {
        if (utteranceRef.current === u) setSpeaking(false);
      };
      u.onerror = () => {
        if (utteranceRef.current === u) setSpeaking(false);
      };
      utteranceRef.current = u;
      setSpeaking(true);
      synth.speak(u);
    } catch {
      setSpeaking(false);
    }
  }, [question, choices, speaking]);

  if (!ready || !enabled) return null;

  return (
    <button
      type="button"
      onClick={toggleSpeak}
      aria-label={speaking ? "Stop reading aloud" : "Listen to this question read aloud"}
      aria-pressed={speaking}
      className={`font-bold text-[13.5px] px-4 py-2 rounded-full border transition-colors ${
        speaking
          ? "bg-gold border-gold/60 text-ink"
          : "bg-gold-soft border-gold/50 text-ink hover:bg-gold/30"
      }`}
    >
      {speaking ? "⏹ Stop" : "🔊 Listen"}
    </button>
  );
}

/**
 * The parent-facing switch, rendered inside Maple's Parent controls panel
 * (/ai-tutor) alongside the tutor toggles. Shares the mm_readaloud setting.
 */
export function ReadAloudToggle() {
  const [on, setOn] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOn(readAloudEnabled());
    setReady(true);
    const sync = () => setOn(readAloudEnabled());
    window.addEventListener("mm-readaloud-change", sync);
    return () => window.removeEventListener("mm-readaloud-change", sync);
  }, []);

  if (!ready) return null;

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-line2 last:border-0">
      <div className="flex-1">
        <div className="font-semibold text-[14px]">Read questions aloud</div>
        <div className="text-[12px] text-ink3 font-medium">
          Grades 1–3 practice and quiz questions get a Listen button
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Read questions aloud"
        onClick={() => {
          const next = !on;
          setOn(next);
          setReadAloudEnabled(next);
        }}
        className={`w-11 h-6 rounded-full relative shrink-0 transition-colors ${on ? "bg-mgreen" : "bg-line3"}`}
      >
        <span
          className={`absolute top-[3px] w-[18px] h-[18px] bg-white rounded-full shadow ${on ? "right-[3px]" : "left-[3px]"}`}
        />
      </button>
    </div>
  );
}

// Unit G3U06 Fractions in Relation to One Whole - lesson registry
// Data transcribed from curriculum/content/G3U06-fractions.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U06L1_GOAL, G3U06L1_ITEMS, G3U06L1_TEACHING, G3U06L1_VOCAB } from "./l1";
import { G3U06L2_GOAL, G3U06L2_ITEMS, G3U06L2_TEACHING, G3U06L2_VOCAB } from "./l2";
import { G3U06L3_GOAL, G3U06L3_ITEMS, G3U06L3_TEACHING, G3U06L3_VOCAB } from "./l3";
import { G3U06L4_GOAL, G3U06L4_ITEMS, G3U06L4_TEACHING, G3U06L4_VOCAB } from "./l4";
import { G3U06L5_GOAL, G3U06L5_ITEMS, G3U06L5_TEACHING, G3U06L5_VOCAB } from "./l5";
import { G3U06L6_GOAL, G3U06L6_ITEMS, G3U06L6_TEACHING, G3U06L6_VOCAB } from "./l6";
import { G3U06_QUIZA_ITEMS } from "./quiza";
import { G3U06_QUIZB_ITEMS } from "./quizb";

export const G3U06_META = {
  unitId: "g3u06",
  unitSlug: "g3u06",
  title: "Fractions in Relation to One Whole",
  outcome: "AB-G3-3N4",
  badge: "Fractions",
};

export const G3U06_LESSONS: Lesson[] = [
  { id: "g3u06-1", code: "L1", title: "Equal parts of one whole: unit fractions (denominators of 12 or less)", outcome: "AB-G3-3N4" },
  { id: "g3u06-2", code: "L2", title: "Numerator and denominator: naming a fraction", outcome: "AB-G3-3N4" },
  { id: "g3u06-3", code: "L3", title: "A fraction is a number of unit fractions; one whole (a/a)", outcome: "AB-G3-3N4" },
  { id: "g3u06-4", code: "L4", title: "Fractions on the number line, 0 to 1; benchmarks 0, 1/2 and 1", outcome: "AB-G3-3N4" },
  { id: "g3u06-5", code: "L5", title: "Comparing fractions of the same whole: same denominator; same numerator", outcome: "AB-G3-3N4" },
  { id: "g3u06-6", code: "L6", title: "The same fraction of different-sized wholes; representations clinic", outcome: "AB-G3-3N4" },
];

export interface G3U06LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: {
      workedExample?: VisualSpec;
      paired?: VisualSpec;
    };
  };
  items: PracticeItem[];
}

export const G3U06_DATA: Record<string, G3U06LessonData> = {
  "g3u06-1": { goal: G3U06L1_GOAL, vocab: G3U06L1_VOCAB, teaching: G3U06L1_TEACHING, items: G3U06L1_ITEMS },
  "g3u06-2": { goal: G3U06L2_GOAL, vocab: G3U06L2_VOCAB, teaching: G3U06L2_TEACHING, items: G3U06L2_ITEMS },
  "g3u06-3": { goal: G3U06L3_GOAL, vocab: G3U06L3_VOCAB, teaching: G3U06L3_TEACHING, items: G3U06L3_ITEMS },
  "g3u06-4": { goal: G3U06L4_GOAL, vocab: G3U06L4_VOCAB, teaching: G3U06L4_TEACHING, items: G3U06L4_ITEMS },
  "g3u06-5": { goal: G3U06L5_GOAL, vocab: G3U06L5_VOCAB, teaching: G3U06L5_TEACHING, items: G3U06L5_ITEMS },
  "g3u06-6": { goal: G3U06L6_GOAL, vocab: G3U06L6_VOCAB, teaching: G3U06L6_TEACHING, items: G3U06L6_ITEMS },
};

export const G3U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U06_QUIZA_ITEMS,
  B: G3U06_QUIZB_ITEMS,
};

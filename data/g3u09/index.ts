// Unit G3U09 Length & Perimeter - lesson registry
// Data transcribed from curriculum/content/G3U09-length-perimeter.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U09L1_GOAL, G3U09L1_ITEMS, G3U09L1_TEACHING, G3U09L1_VOCAB } from "./l1";
import { G3U09L2_GOAL, G3U09L2_ITEMS, G3U09L2_TEACHING, G3U09L2_VOCAB } from "./l2";
import { G3U09L3_GOAL, G3U09L3_ITEMS, G3U09L3_TEACHING, G3U09L3_VOCAB } from "./l3";
import { G3U09L4_GOAL, G3U09L4_ITEMS, G3U09L4_TEACHING, G3U09L4_VOCAB } from "./l4";
import { G3U09L5_GOAL, G3U09L5_ITEMS, G3U09L5_TEACHING, G3U09L5_VOCAB } from "./l5";
import { G3U09L6_GOAL, G3U09L6_ITEMS, G3U09L6_TEACHING, G3U09L6_VOCAB } from "./l6";
import { G3U09_QUIZA_ITEMS } from "./quiza";
import { G3U09_QUIZB_ITEMS } from "./quizb";

export const G3U09_META = {
  unitId: "g3u09",
  unitSlug: "g3u09",
  title: "Measurement: Length & Perimeter",
  outcome: "AB-G3-3M1",
  badge: "Length & Perimeter",
};

export const G3U09_LESSONS: Lesson[] = [
  { id: "g3u09-1", code: "L1", title: "Millimetres, centimetres, metres: relating the units; choosing the right unit", outcome: "AB-G3-3M1" },
  { id: "g3u09-2", code: "L2", title: "Measuring lengths of straight lines and curves (described readings)", outcome: "AB-G3-3M1" },
  { id: "g3u09-3", code: "L3", title: "Inches, feet and yards: relating imperial units; approximate conversions", outcome: "AB-G3-3M1" },
  { id: "g3u09-4", code: "L4", title: "Perimeter: the sum of the side lengths of a polygon", outcome: "AB-G3-3M1" },
  { id: "g3u09-5", code: "L5", title: "Finding an unknown side length from a perimeter", outcome: "AB-G3-3M1" },
  { id: "g3u09-6", code: "L6", title: "Referents for a centimetre and a metre; estimating length", outcome: "AB-G3-3M1" },
];

export interface G3U09LessonData {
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
      faded?: VisualSpec;
    };
  };
  items: PracticeItem[];
}

export const G3U09_DATA: Record<string, G3U09LessonData> = {
  "g3u09-1": { goal: G3U09L1_GOAL, vocab: G3U09L1_VOCAB, teaching: G3U09L1_TEACHING, items: G3U09L1_ITEMS },
  "g3u09-2": { goal: G3U09L2_GOAL, vocab: G3U09L2_VOCAB, teaching: G3U09L2_TEACHING, items: G3U09L2_ITEMS },
  "g3u09-3": { goal: G3U09L3_GOAL, vocab: G3U09L3_VOCAB, teaching: G3U09L3_TEACHING, items: G3U09L3_ITEMS },
  "g3u09-4": { goal: G3U09L4_GOAL, vocab: G3U09L4_VOCAB, teaching: G3U09L4_TEACHING, items: G3U09L4_ITEMS },
  "g3u09-5": { goal: G3U09L5_GOAL, vocab: G3U09L5_VOCAB, teaching: G3U09L5_TEACHING, items: G3U09L5_ITEMS },
  "g3u09-6": { goal: G3U09L6_GOAL, vocab: G3U09L6_VOCAB, teaching: G3U09L6_TEACHING, items: G3U09L6_ITEMS },
};

export const G3U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U09_QUIZA_ITEMS,
  B: G3U09_QUIZB_ITEMS,
};

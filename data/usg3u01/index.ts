// Unit USG3U01 Equivalent Fractions - lesson registry
// US-only unit. CCSS: 3.NF.A.3a, 3.NF.A.3b.
// Denominators stay within the Grade 3 CCSS set: 2, 3, 4, 6, 8.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG3U01L1_GOAL, USG3U01L1_ITEMS, USG3U01L1_TEACHING, USG3U01L1_VOCAB } from "./l1";
import { USG3U01L2_GOAL, USG3U01L2_ITEMS, USG3U01L2_TEACHING, USG3U01L2_VOCAB } from "./l2";
import { USG3U01_QUIZA_ITEMS } from "./quiza";
import { USG3U01_QUIZB_ITEMS } from "./quizb";

export const USG3U01_META = {
  unitId: "usg3u01",
  unitSlug: "usg3u01",
  title: "Equivalent Fractions",
  outcome: "US-G3-EQUIVALENT-FRACTIONS",
  badge: "Equivalent Fractions",
};

export const USG3U01_LESSONS: Lesson[] = [
  { id: "usg3u01-1", code: "L1", title: "Same size, same point: equivalent fractions", outcome: "US-G3-EQUIVALENT-FRACTIONS" },
  { id: "usg3u01-2", code: "L2", title: "Making equivalent fractions with visual models", outcome: "US-G3-EQUIVALENT-FRACTIONS" },
];

export interface USG3U01LessonData {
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

export const USG3U01_DATA: Record<string, USG3U01LessonData> = {
  "usg3u01-1": { goal: USG3U01L1_GOAL, vocab: USG3U01L1_VOCAB, teaching: USG3U01L1_TEACHING, items: USG3U01L1_ITEMS },
  "usg3u01-2": { goal: USG3U01L2_GOAL, vocab: USG3U01L2_VOCAB, teaching: USG3U01L2_TEACHING, items: USG3U01L2_ITEMS },
};

export const USG3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG3U01_QUIZA_ITEMS,
  B: USG3U01_QUIZB_ITEMS,
};

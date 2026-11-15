// Unit USG8U03 Operations with Scientific Notation - lesson registry
// US-only unit. CCSS 8.EE.A.4 (perform operations with numbers expressed in
// scientific notation; use units; interpret E notation) had ZERO coverage:
// the re-bucketed g9u02-4 explicitly excludes arithmetic in scientific
// notation (band3-notes.md), and 8.EE.A.1/A.3 are covered by re-bucketing
// g9u02 lessons - placement, not new authoring.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG8U03L1_GOAL, USG8U03L1_ITEMS, USG8U03L1_TEACHING, USG8U03L1_VOCAB } from "./l1";
import { USG8U03L2_GOAL, USG8U03L2_ITEMS, USG8U03L2_TEACHING, USG8U03L2_VOCAB } from "./l2";
import { USG8U03_QUIZA_ITEMS } from "./quiza";
import { USG8U03_QUIZB_ITEMS } from "./quizb";

export const USG8U03_META = {
  unitId: "usg8u03",
  unitSlug: "usg8u03",
  title: "Operations with Scientific Notation",
  outcome: "US-8-SCIENTIFIC-NOTATION-OPS",
  badge: "Scientific Notation Operations",
};

export const USG8U03_LESSONS: Lesson[] = [
  { id: "usg8u03-1", code: "L1", title: "Multiplying and dividing in scientific notation", outcome: "8.EE.A.4" },
  { id: "usg8u03-2", code: "L2", title: "Adding, subtracting, units, and E notation", outcome: "8.EE.A.4" },
];

export interface USG8U03LessonData {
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

export const USG8U03_DATA: Record<string, USG8U03LessonData> = {
  "usg8u03-1": { goal: USG8U03L1_GOAL, vocab: USG8U03L1_VOCAB, teaching: USG8U03L1_TEACHING, items: USG8U03L1_ITEMS },
  "usg8u03-2": { goal: USG8U03L2_GOAL, vocab: USG8U03L2_VOCAB, teaching: USG8U03L2_TEACHING, items: USG8U03L2_ITEMS },
};

export const USG8U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG8U03_QUIZA_ITEMS,
  B: USG8U03_QUIZB_ITEMS,
};

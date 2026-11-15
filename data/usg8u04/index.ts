// Unit USG8U04 Distance & Qualitative Graphs - lesson registry
// US-only unit folding two small Grade 8 standards from the band-3 gap list:
// 8.G.B.8 (Pythagorean Theorem applied to distance between two points in a
// coordinate system) and 8.F.B.5 (describing/sketching qualitative graphs).
// Both had ZERO coverage. NOT folded here: 8.G.C.9 (volume formulas) - its
// content already exists at high-school level (c10u02-7, mapped A to
// HSG-GMD.A.3 with the note "First met as 8.G.C.9"), so Grade 8 placement of
// that lesson is a catalog decision, not new authoring; and 8.G.A.1, which the
// mapping covers by judgement from existing transformation lessons (thin -
// flagged in the US-2b report).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG8U04L1_GOAL, USG8U04L1_ITEMS, USG8U04L1_TEACHING, USG8U04L1_VOCAB } from "./l1";
import { USG8U04L2_GOAL, USG8U04L2_ITEMS, USG8U04L2_TEACHING, USG8U04L2_VOCAB } from "./l2";
import { USG8U04_QUIZA_ITEMS } from "./quiza";
import { USG8U04_QUIZB_ITEMS } from "./quizb";

export const USG8U04_META = {
  unitId: "usg8u04",
  unitSlug: "usg8u04",
  title: "Distance & Qualitative Graphs",
  outcome: "US-8-COORDINATE-PLANE",
  badge: "Distance & Qualitative Graphs",
};

export const USG8U04_LESSONS: Lesson[] = [
  { id: "usg8u04-1", code: "L1", title: "Distance between two points", outcome: "8.G.B.8" },
  { id: "usg8u04-2", code: "L2", title: "Describing graphs qualitatively", outcome: "8.F.B.5" },
];

export interface USG8U04LessonData {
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

export const USG8U04_DATA: Record<string, USG8U04LessonData> = {
  "usg8u04-1": { goal: USG8U04L1_GOAL, vocab: USG8U04L1_VOCAB, teaching: USG8U04L1_TEACHING, items: USG8U04L1_ITEMS },
  "usg8u04-2": { goal: USG8U04L2_GOAL, vocab: USG8U04L2_VOCAB, teaching: USG8U04L2_TEACHING, items: USG8U04L2_ITEMS },
};

export const USG8U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG8U04_QUIZA_ITEMS,
  B: USG8U04_QUIZB_ITEMS,
};

// Unit USG8U01 Systems of Equations - lesson registry
// US-only unit. CCSS 8.EE.C.8 (analyze and solve pairs of simultaneous linear
// equations) had ZERO coverage in the existing catalogue - Alberta defers
// systems to Grade 10 (band3-notes.md gap list). Sub-standards are carried
// per lesson: L1 = C.8a (graphical meaning), L2/L3 = C.8b (algebraic solving,
// special cases), L4 = C.8c (real-world modeling).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG8U01L1_GOAL, USG8U01L1_ITEMS, USG8U01L1_TEACHING, USG8U01L1_VOCAB } from "./l1";
import { USG8U01L2_GOAL, USG8U01L2_ITEMS, USG8U01L2_TEACHING, USG8U01L2_VOCAB } from "./l2";
import { USG8U01L3_GOAL, USG8U01L3_ITEMS, USG8U01L3_TEACHING, USG8U01L3_VOCAB } from "./l3";
import { USG8U01L4_GOAL, USG8U01L4_ITEMS, USG8U01L4_TEACHING, USG8U01L4_VOCAB } from "./l4";
import { USG8U01_QUIZA_ITEMS } from "./quiza";
import { USG8U01_QUIZB_ITEMS } from "./quizb";

export const USG8U01_META = {
  unitId: "usg8u01",
  unitSlug: "usg8u01",
  title: "Systems of Equations",
  outcome: "US-8-SYSTEMS-OF-EQUATIONS",
  badge: "Systems of Equations",
};

export const USG8U01_LESSONS: Lesson[] = [
  { id: "usg8u01-1", code: "L1", title: "The solution is where the graphs meet", outcome: "8.EE.C.8" },
  { id: "usg8u01-2", code: "L2", title: "Solving systems by substitution", outcome: "8.EE.C.8" },
  { id: "usg8u01-3", code: "L3", title: "Elimination - and systems with no or many solutions", outcome: "8.EE.C.8" },
  { id: "usg8u01-4", code: "L4", title: "Systems in the real world", outcome: "8.EE.C.8" },
];

export interface USG8U01LessonData {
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

export const USG8U01_DATA: Record<string, USG8U01LessonData> = {
  "usg8u01-1": { goal: USG8U01L1_GOAL, vocab: USG8U01L1_VOCAB, teaching: USG8U01L1_TEACHING, items: USG8U01L1_ITEMS },
  "usg8u01-2": { goal: USG8U01L2_GOAL, vocab: USG8U01L2_VOCAB, teaching: USG8U01L2_TEACHING, items: USG8U01L2_ITEMS },
  "usg8u01-3": { goal: USG8U01L3_GOAL, vocab: USG8U01L3_VOCAB, teaching: USG8U01L3_TEACHING, items: USG8U01L3_ITEMS },
  "usg8u01-4": { goal: USG8U01L4_GOAL, vocab: USG8U01L4_VOCAB, teaching: USG8U01L4_TEACHING, items: USG8U01L4_ITEMS },
};

export const USG8U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG8U01_QUIZA_ITEMS,
  B: USG8U01_QUIZB_ITEMS,
};

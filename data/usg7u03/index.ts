// Unit USG7U03 Expressions & Inequalities in Context - lesson registry
// US-only unit. CCSS 7.EE.A.2 (rewriting an expression in different forms to
// shed light on a problem) had ZERO coverage, and 7.EE.B.4b (solve word
// problems leading to inequalities of the form px + q > r; graph the solution
// set) was a recorded partial gap - the code was cited for equations but no
// lesson solved an inequality (band3-notes.md). The two standards are folded
// into one unit: both are Grade 7 "expressions and equations in context" work.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG7U03L1_GOAL, USG7U03L1_ITEMS, USG7U03L1_TEACHING, USG7U03L1_VOCAB } from "./l1";
import { USG7U03L2_GOAL, USG7U03L2_ITEMS, USG7U03L2_TEACHING, USG7U03L2_VOCAB } from "./l2";
import { USG7U03_QUIZA_ITEMS } from "./quiza";
import { USG7U03_QUIZB_ITEMS } from "./quizb";

export const USG7U03_META = {
  unitId: "usg7u03",
  unitSlug: "usg7u03",
  title: "Expressions & Inequalities in Context",
  outcome: "US-7-EXPRESSIONS-INEQUALITIES",
  badge: "Expressions & Inequalities",
};

export const USG7U03_LESSONS: Lesson[] = [
  { id: "usg7u03-1", code: "L1", title: "Rewriting expressions: percent change as a multiplier", outcome: "7.EE.A.2" },
  { id: "usg7u03-2", code: "L2", title: "Solving inequalities from word problems", outcome: "7.EE.B.4b" },
];

export interface USG7U03LessonData {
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

export const USG7U03_DATA: Record<string, USG7U03LessonData> = {
  "usg7u03-1": { goal: USG7U03L1_GOAL, vocab: USG7U03L1_VOCAB, teaching: USG7U03L1_TEACHING, items: USG7U03L1_ITEMS },
  "usg7u03-2": { goal: USG7U03L2_GOAL, vocab: USG7U03L2_VOCAB, teaching: USG7U03L2_TEACHING, items: USG7U03L2_ITEMS },
};

export const USG7U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG7U03_QUIZA_ITEMS,
  B: USG7U03_QUIZB_ITEMS,
};

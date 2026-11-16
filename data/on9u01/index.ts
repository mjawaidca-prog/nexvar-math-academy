// Unit ON9U01 Coding for Algebra - lesson registry
// ON-only unit. Ontario MTH1W expectations C2.1, C2.2, C2.3: coding used to
// demonstrate algebraic concepts (variables, parameters, equations,
// inequalities), decomposing situations into computational steps and
// sub-programs, and reading / altering code to adjust constraints,
// parameters and outcomes.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ON9U01L1_GOAL, ON9U01L1_ITEMS, ON9U01L1_TEACHING, ON9U01L1_VOCAB } from "./l1";
import { ON9U01L2_GOAL, ON9U01L2_ITEMS, ON9U01L2_TEACHING, ON9U01L2_VOCAB } from "./l2";
import { ON9U01L3_GOAL, ON9U01L3_ITEMS, ON9U01L3_TEACHING, ON9U01L3_VOCAB } from "./l3";
import { ON9U01_QUIZA_ITEMS } from "./quiza";
import { ON9U01_QUIZB_ITEMS } from "./quizb";

export const ON9U01_META = {
  unitId: "on9u01",
  unitSlug: "on9u01",
  title: "Coding for Algebra",
  outcome: "ON-C2.1/C2.2/C2.3",
  badge: "Algebra Coder",
};

export const ON9U01_LESSONS: Lesson[] = [
  { id: "on9u01-1", code: "L1", title: "Variables, parameters, equations and inequalities in code", outcome: "ON-C2.1" },
  { id: "on9u01-2", code: "L2", title: "Decomposing problems into steps and sub-programs", outcome: "ON-C2.2" },
  { id: "on9u01-3", code: "L3", title: "Reading code and altering parameters and constraints", outcome: "ON-C2.3" },
];

export interface ON9U01LessonData {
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

export const ON9U01_DATA: Record<string, ON9U01LessonData> = {
  "on9u01-1": { goal: ON9U01L1_GOAL, vocab: ON9U01L1_VOCAB, teaching: ON9U01L1_TEACHING, items: ON9U01L1_ITEMS },
  "on9u01-2": { goal: ON9U01L2_GOAL, vocab: ON9U01L2_VOCAB, teaching: ON9U01L2_TEACHING, items: ON9U01L2_ITEMS },
  "on9u01-3": { goal: ON9U01L3_GOAL, vocab: ON9U01L3_VOCAB, teaching: ON9U01L3_TEACHING, items: ON9U01L3_ITEMS },
};

export const ON9U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ON9U01_QUIZA_ITEMS,
  B: ON9U01_QUIZB_ITEMS,
};

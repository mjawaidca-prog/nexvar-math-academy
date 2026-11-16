// Unit ONG5U04 Solving and Graphing Inequalities - lesson registry
// ON-only unit. ON outcome C2.4.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG5U04L1_GOAL, ONG5U04L1_ITEMS, ONG5U04L1_TEACHING, ONG5U04L1_VOCAB } from "./l1";
import { ONG5U04_QUIZA_ITEMS } from "./quiza";
import { ONG5U04_QUIZB_ITEMS } from "./quizb";

export const ONG5U04_META = {
  unitId: "ong5u04",
  unitSlug: "ong5u04",
  title: "Solving and Graphing Inequalities",
  outcome: "ON-C2.4",
  badge: "Inequality Solver",
};

export const ONG5U04_LESSONS: Lesson[] = [
  { id: "ong5u04-1", code: "L1", title: "Inequalities with one operation up to 50", outcome: "ON-C2.4" },
];

export interface ONG5U04LessonData {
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

export const ONG5U04_DATA: Record<string, ONG5U04LessonData> = {
  "ong5u04-1": { goal: ONG5U04L1_GOAL, vocab: ONG5U04L1_VOCAB, teaching: ONG5U04L1_TEACHING, items: ONG5U04L1_ITEMS },
};

export const ONG5U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG5U04_QUIZA_ITEMS,
  B: ONG5U04_QUIZB_ITEMS,
};

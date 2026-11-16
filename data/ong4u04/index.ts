// Unit ONG4U04 Counting by Fractions and Inequalities - lesson registry
// ON-only unit. ON outcomes B1.6, C2.3.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG4U04L1_GOAL, ONG4U04L1_ITEMS, ONG4U04L1_TEACHING, ONG4U04L1_VOCAB } from "./l1";
import { ONG4U04L2_GOAL, ONG4U04L2_ITEMS, ONG4U04L2_TEACHING, ONG4U04L2_VOCAB } from "./l2";
import { ONG4U04_QUIZA_ITEMS } from "./quiza";
import { ONG4U04_QUIZB_ITEMS } from "./quizb";

export const ONG4U04_META = {
  unitId: "ong4u04",
  unitSlug: "ong4u04",
  title: "Counting by Fractions and Inequalities",
  outcome: "ON-B1.6/C2.3",
  badge: "Inequality Solver",
};

export const ONG4U04_LESSONS: Lesson[] = [
  { id: "ong4u04-1", code: "L1", title: "Counting to 10 by fractional steps", outcome: "ON-B1.6" },
  { id: "ong4u04-2", code: "L2", title: "Solve, check and graph inequalities", outcome: "ON-C2.3" },
];

export interface ONG4U04LessonData {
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

export const ONG4U04_DATA: Record<string, ONG4U04LessonData> = {
  "ong4u04-1": { goal: ONG4U04L1_GOAL, vocab: ONG4U04L1_VOCAB, teaching: ONG4U04L1_TEACHING, items: ONG4U04L1_ITEMS },
  "ong4u04-2": { goal: ONG4U04L2_GOAL, vocab: ONG4U04L2_VOCAB, teaching: ONG4U04L2_TEACHING, items: ONG4U04L2_ITEMS },
};

export const ONG4U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG4U04_QUIZA_ITEMS,
  B: ONG4U04_QUIZB_ITEMS,
};

// Unit ONG6U04 Inequalities and Division Completion - lesson registry
// ON-only unit. ON expectations: C2.4 "solve inequalities that involve two
// operations and whole numbers up to 100, and verify and graph the
// solutions"; B2.8 "division of three-digit whole numbers by decimal
// tenths"; B2.10 "divide whole numbers by proper fractions".
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG6U04L1_GOAL, ONG6U04L1_ITEMS, ONG6U04L1_TEACHING, ONG6U04L1_VOCAB } from "./l1";
import { ONG6U04L2_GOAL, ONG6U04L2_ITEMS, ONG6U04L2_TEACHING, ONG6U04L2_VOCAB } from "./l2";
import { ONG6U04_QUIZA_ITEMS } from "./quiza";
import { ONG6U04_QUIZB_ITEMS } from "./quizb";

export const ONG6U04_META = {
  unitId: "ong6u04",
  unitSlug: "ong6u04",
  title: "Inequalities and Division Completion",
  outcome: "ON-C2.4/B2.8/B2.10",
  badge: "Inequality Solver",
};

export const ONG6U04_LESSONS: Lesson[] = [
  { id: "ong6u04-1", code: "L1", title: "Solve, verify and graph two-step inequalities", outcome: "ON-C2.4" },
  { id: "ong6u04-2", code: "L2", title: "Divide by decimal tenths and by proper fractions", outcome: "ON-B2.8" },
];

export interface ONG6U04LessonData {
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

export const ONG6U04_DATA: Record<string, ONG6U04LessonData> = {
  "ong6u04-1": { goal: ONG6U04L1_GOAL, vocab: ONG6U04L1_VOCAB, teaching: ONG6U04L1_TEACHING, items: ONG6U04L1_ITEMS },
  "ong6u04-2": { goal: ONG6U04L2_GOAL, vocab: ONG6U04L2_VOCAB, teaching: ONG6U04L2_TEACHING, items: ONG6U04L2_ITEMS },
};

export const ONG6U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG6U04_QUIZA_ITEMS,
  B: ONG6U04_QUIZB_ITEMS,
};

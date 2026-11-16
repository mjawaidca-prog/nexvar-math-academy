// Unit ONG8U04 Patterns with Integers and Rationals - lesson registry
// ON-only unit. ON expectations: C1.1 "patterns in real-life contexts;
// compare linear growing and shrinking patterns by constant rates and
// initial values"; C1.3 "pattern rules with rational numbers; algebraic
// representations to solve for unknown values"; C1.4 "patterns to
// illustrate relationships among rational numbers".
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U04L1_GOAL, ONG8U04L1_ITEMS, ONG8U04L1_TEACHING, ONG8U04L1_VOCAB } from "./l1";
import { ONG8U04_QUIZA_ITEMS } from "./quiza";
import { ONG8U04_QUIZB_ITEMS } from "./quizb";

export const ONG8U04_META = {
  unitId: "ong8u04",
  unitSlug: "ong8u04",
  title: "Patterns with Integers and Rationals",
  outcome: "ON-C1.1/C1.3/C1.4",
  badge: "Pattern Analyst",
};

export const ONG8U04_LESSONS: Lesson[] = [
  { id: "ong8u04-1", code: "L1", title: "Describe pattern terms algebraically with rational numbers", outcome: "ON-C1.1" },
];

export interface ONG8U04LessonData {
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

export const ONG8U04_DATA: Record<string, ONG8U04LessonData> = {
  "ong8u04-1": { goal: ONG8U04L1_GOAL, vocab: ONG8U04L1_VOCAB, teaching: ONG8U04L1_TEACHING, items: ONG8U04L1_ITEMS },
};

export const ONG8U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U04_QUIZA_ITEMS,
  B: ONG8U04_QUIZB_ITEMS,
};

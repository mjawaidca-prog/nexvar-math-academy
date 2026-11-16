// Unit ONG7U04 Rounding Decimals and Patterns in Context - lesson registry
// ON-only unit. ON expectations: B1.6 "round decimal numbers to the nearest
// tenth, hundredth, or whole number"; C1.1 "patterns in real-life contexts,
// compare linear growing patterns by constant rates and initial values";
// C1.4 "create and describe patterns among integers".
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG7U04L1_GOAL, ONG7U04L1_ITEMS, ONG7U04L1_TEACHING, ONG7U04L1_VOCAB } from "./l1";
import { ONG7U04L2_GOAL, ONG7U04L2_ITEMS, ONG7U04L2_TEACHING, ONG7U04L2_VOCAB } from "./l2";
import { ONG7U04_QUIZA_ITEMS } from "./quiza";
import { ONG7U04_QUIZB_ITEMS } from "./quizb";

export const ONG7U04_META = {
  unitId: "ong7u04",
  unitSlug: "ong7u04",
  title: "Rounding Decimals and Patterns in Context",
  outcome: "ON-B1.6/C1.1/C1.4",
  badge: "Pattern Analyst",
};

export const ONG7U04_LESSONS: Lesson[] = [
  { id: "ong7u04-1", code: "L1", title: "Round decimals to tenths, hundredths and whole numbers", outcome: "ON-B1.6" },
  { id: "ong7u04-2", code: "L2", title: "Patterns in real-life contexts and among integers", outcome: "ON-C1.1" },
];

export interface ONG7U04LessonData {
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

export const ONG7U04_DATA: Record<string, ONG7U04LessonData> = {
  "ong7u04-1": { goal: ONG7U04L1_GOAL, vocab: ONG7U04L1_VOCAB, teaching: ONG7U04L1_TEACHING, items: ONG7U04L1_ITEMS },
  "ong7u04-2": { goal: ONG7U04L2_GOAL, vocab: ONG7U04L2_VOCAB, teaching: ONG7U04L2_TEACHING, items: ONG7U04L2_ITEMS },
};

export const ONG7U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG7U04_QUIZA_ITEMS,
  B: ONG7U04_QUIZB_ITEMS,
};

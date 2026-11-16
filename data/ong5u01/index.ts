// Unit ONG5U01 Coding: Conditions and Control Structures - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 5 Coding).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG5U01L1_GOAL, ONG5U01L1_ITEMS, ONG5U01L1_TEACHING, ONG5U01L1_VOCAB } from "./l1";
import { ONG5U01L2_GOAL, ONG5U01L2_ITEMS, ONG5U01L2_TEACHING, ONG5U01L2_VOCAB } from "./l2";
import { ONG5U01_QUIZA_ITEMS } from "./quiza";
import { ONG5U01_QUIZB_ITEMS } from "./quizb";

export const ONG5U01_META = {
  unitId: "ong5u01",
  unitSlug: "ong5u01",
  title: "Coding: Conditions and Control Structures",
  outcome: "ON-C3.1/C3.2",
  badge: "Condition Coder",
};

export const ONG5U01_LESSONS: Lesson[] = [
  { id: "ong5u01-1", code: "L1", title: "Write code with if statements and repeats", outcome: "ON-C3.1" },
  { id: "ong5u01-2", code: "L2", title: "Read and change code with conditions", outcome: "ON-C3.2" },
];

export interface ONG5U01LessonData {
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

export const ONG5U01_DATA: Record<string, ONG5U01LessonData> = {
  "ong5u01-1": { goal: ONG5U01L1_GOAL, vocab: ONG5U01L1_VOCAB, teaching: ONG5U01L1_TEACHING, items: ONG5U01L1_ITEMS },
  "ong5u01-2": { goal: ONG5U01L2_GOAL, vocab: ONG5U01L2_VOCAB, teaching: ONG5U01L2_TEACHING, items: ONG5U01L2_ITEMS },
};

export const ONG5U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG5U01_QUIZA_ITEMS,
  B: ONG5U01_QUIZB_ITEMS,
};

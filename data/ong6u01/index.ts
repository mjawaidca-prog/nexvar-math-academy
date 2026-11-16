// Unit ONG6U01 Coding: Efficient Code with Conditions - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 6 Coding).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG6U01L1_GOAL, ONG6U01L1_ITEMS, ONG6U01L1_TEACHING, ONG6U01L1_VOCAB } from "./l1";
import { ONG6U01L2_GOAL, ONG6U01L2_ITEMS, ONG6U01L2_TEACHING, ONG6U01L2_VOCAB } from "./l2";
import { ONG6U01_QUIZA_ITEMS } from "./quiza";
import { ONG6U01_QUIZB_ITEMS } from "./quizb";

export const ONG6U01_META = {
  unitId: "ong6u01",
  unitSlug: "ong6u01",
  title: "Coding: Efficient Code with Conditions",
  outcome: "ON-C3.1/C3.2",
  badge: "Efficient Coder",
};

export const ONG6U01_LESSONS: Lesson[] = [
  { id: "ong6u01-1", code: "L1", title: "Write efficient code with conditionals", outcome: "ON-C3.1" },
  { id: "ong6u01-2", code: "L2", title: "Read, alter and improve code efficiency", outcome: "ON-C3.2" },
];

export interface ONG6U01LessonData {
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

export const ONG6U01_DATA: Record<string, ONG6U01LessonData> = {
  "ong6u01-1": { goal: ONG6U01L1_GOAL, vocab: ONG6U01L1_VOCAB, teaching: ONG6U01L1_TEACHING, items: ONG6U01L1_ITEMS },
  "ong6u01-2": { goal: ONG6U01L2_GOAL, vocab: ONG6U01L2_VOCAB, teaching: ONG6U01L2_TEACHING, items: ONG6U01L2_ITEMS },
};

export const ONG6U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG6U01_QUIZA_ITEMS,
  B: ONG6U01_QUIZB_ITEMS,
};

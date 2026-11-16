// Unit ONG2U03 Fair Sharing, Patterns and Symbols - lesson registry
// ON-only unit. ON outcomes B1.7, C1.2, C2.1.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG2U03L1_GOAL, ONG2U03L1_ITEMS, ONG2U03L1_TEACHING, ONG2U03L1_VOCAB } from "./l1";
import { ONG2U03L2_GOAL, ONG2U03L2_ITEMS, ONG2U03L2_TEACHING, ONG2U03L2_VOCAB } from "./l2";
import { ONG2U03_QUIZA_ITEMS } from "./quiza";
import { ONG2U03_QUIZB_ITEMS } from "./quizb";

export const ONG2U03_META = {
  unitId: "ong2u03",
  unitSlug: "ong2u03",
  title: "Fair Sharing, Patterns and Symbols",
  outcome: "ON-B1.7/C1.2/C2.1",
  badge: "Fair Sharer",
};

export const ONG2U03_LESSONS: Lesson[] = [
  { id: "ong2u03-1", code: "L1", title: "One third equals two sixths", outcome: "ON-B1.7" },
  { id: "ong2u03-2", code: "L2", title: "Patterns and symbols that stand for numbers", outcome: "ON-C1.2" },
];

export interface ONG2U03LessonData {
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

export const ONG2U03_DATA: Record<string, ONG2U03LessonData> = {
  "ong2u03-1": { goal: ONG2U03L1_GOAL, vocab: ONG2U03L1_VOCAB, teaching: ONG2U03L1_TEACHING, items: ONG2U03L1_ITEMS },
  "ong2u03-2": { goal: ONG2U03L2_GOAL, vocab: ONG2U03L2_VOCAB, teaching: ONG2U03L2_TEACHING, items: ONG2U03L2_ITEMS },
};

export const ONG2U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG2U03_QUIZA_ITEMS,
  B: ONG2U03_QUIZB_ITEMS,
};

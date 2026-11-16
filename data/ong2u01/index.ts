// Unit ONG2U01 Coding: Sequences and Events Together - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 2 Coding): sequential and
// concurrent events.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG2U01L1_GOAL, ONG2U01L1_ITEMS, ONG2U01L1_TEACHING, ONG2U01L1_VOCAB } from "./l1";
import { ONG2U01L2_GOAL, ONG2U01L2_ITEMS, ONG2U01L2_TEACHING, ONG2U01L2_VOCAB } from "./l2";
import { ONG2U01_QUIZA_ITEMS } from "./quiza";
import { ONG2U01_QUIZB_ITEMS } from "./quizb";

export const ONG2U01_META = {
  unitId: "ong2u01",
  unitSlug: "ong2u01",
  title: "Coding: Sequences and Events Together",
  outcome: "ON-C3.1/C3.2",
  badge: "Event Coder",
};

export const ONG2U01_LESSONS: Lesson[] = [
  { id: "ong2u01-1", code: "L1", title: "Sequential and concurrent events", outcome: "ON-C3.1" },
  { id: "ong2u01-2", code: "L2", title: "Read and change code with concurrent events", outcome: "ON-C3.2" },
];

export interface ONG2U01LessonData {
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

export const ONG2U01_DATA: Record<string, ONG2U01LessonData> = {
  "ong2u01-1": { goal: ONG2U01L1_GOAL, vocab: ONG2U01L1_VOCAB, teaching: ONG2U01L1_TEACHING, items: ONG2U01L1_ITEMS },
  "ong2u01-2": { goal: ONG2U01L2_GOAL, vocab: ONG2U01L2_VOCAB, teaching: ONG2U01L2_TEACHING, items: ONG2U01L2_ITEMS },
};

export const ONG2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG2U01_QUIZA_ITEMS,
  B: ONG2U01_QUIZB_ITEMS,
};

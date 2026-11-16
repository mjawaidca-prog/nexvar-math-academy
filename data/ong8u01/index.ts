// Unit ONG8U01 Coding: Analysing Data with Code - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 8 Coding).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U01L1_GOAL, ONG8U01L1_ITEMS, ONG8U01L1_TEACHING, ONG8U01L1_VOCAB } from "./l1";
import { ONG8U01L2_GOAL, ONG8U01L2_ITEMS, ONG8U01L2_TEACHING, ONG8U01L2_VOCAB } from "./l2";
import { ONG8U01_QUIZA_ITEMS } from "./quiza";
import { ONG8U01_QUIZB_ITEMS } from "./quizb";

export const ONG8U01_META = {
  unitId: "ong8u01",
  unitSlug: "ong8u01",
  title: "Coding: Analysing Data with Code",
  outcome: "ON-C3.1/C3.2",
  badge: "Data Coder",
};

export const ONG8U01_LESSONS: Lesson[] = [
  { id: "ong8u01-1", code: "L1", title: "Use code to analyse data and decide", outcome: "ON-C3.1" },
  { id: "ong8u01-2", code: "L2", title: "Read and alter data-analysis code", outcome: "ON-C3.2" },
];

export interface ONG8U01LessonData {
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

export const ONG8U01_DATA: Record<string, ONG8U01LessonData> = {
  "ong8u01-1": { goal: ONG8U01L1_GOAL, vocab: ONG8U01L1_VOCAB, teaching: ONG8U01L1_TEACHING, items: ONG8U01L1_ITEMS },
  "ong8u01-2": { goal: ONG8U01L2_GOAL, vocab: ONG8U01L2_VOCAB, teaching: ONG8U01L2_TEACHING, items: ONG8U01L2_ITEMS },
};

export const ONG8U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U01_QUIZA_ITEMS,
  B: ONG8U01_QUIZB_ITEMS,
};

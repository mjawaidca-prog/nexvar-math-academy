// Unit ONG7U01 Coding: Counts, Sub-programs and Efficiency - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 7 Coding).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG7U01L1_GOAL, ONG7U01L1_ITEMS, ONG7U01L1_TEACHING, ONG7U01L1_VOCAB } from "./l1";
import { ONG7U01L2_GOAL, ONG7U01L2_ITEMS, ONG7U01L2_TEACHING, ONG7U01L2_VOCAB } from "./l2";
import { ONG7U01_QUIZA_ITEMS } from "./quiza";
import { ONG7U01_QUIZB_ITEMS } from "./quizb";

export const ONG7U01_META = {
  unitId: "ong7u01",
  unitSlug: "ong7u01",
  title: "Coding: Counts, Sub-programs and Efficiency",
  outcome: "ON-C3.1/C3.2",
  badge: "Sub-program Coder",
};

export const ONG7U01_LESSONS: Lesson[] = [
  { id: "ong7u01-1", code: "L1", title: "Write code with defined counts and sub-programs", outcome: "ON-C3.1" },
  { id: "ong7u01-2", code: "L2", title: "Read and alter counts and sub-programs", outcome: "ON-C3.2" },
];

export interface ONG7U01LessonData {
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

export const ONG7U01_DATA: Record<string, ONG7U01LessonData> = {
  "ong7u01-1": { goal: ONG7U01L1_GOAL, vocab: ONG7U01L1_VOCAB, teaching: ONG7U01L1_TEACHING, items: ONG7U01L1_ITEMS },
  "ong7u01-2": { goal: ONG7U01L2_GOAL, vocab: ONG7U01L2_VOCAB, teaching: ONG7U01L2_TEACHING, items: ONG7U01L2_ITEMS },
};

export const ONG7U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG7U01_QUIZA_ITEMS,
  B: ONG7U01_QUIZB_ITEMS,
};

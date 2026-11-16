// Unit ONG1U01 Coding: First Steps in Code - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 1 Coding): sequential events.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG1U01L1_GOAL, ONG1U01L1_ITEMS, ONG1U01L1_TEACHING, ONG1U01L1_VOCAB } from "./l1";
import { ONG1U01L2_GOAL, ONG1U01L2_ITEMS, ONG1U01L2_TEACHING, ONG1U01L2_VOCAB } from "./l2";
import { ONG1U01_QUIZA_ITEMS } from "./quiza";
import { ONG1U01_QUIZB_ITEMS } from "./quizb";

export const ONG1U01_META = {
  unitId: "ong1u01",
  unitSlug: "ong1u01",
  title: "Coding: First Steps in Code",
  outcome: "ON-C3.1/C3.2",
  badge: "Code Starter",
};

export const ONG1U01_LESSONS: Lesson[] = [
  { id: "ong1u01-1", code: "L1", title: "Sequential events: follow steps in order", outcome: "ON-C3.1" },
  { id: "ong1u01-2", code: "L2", title: "Read and change sequential code", outcome: "ON-C3.2" },
];

export interface ONG1U01LessonData {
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

export const ONG1U01_DATA: Record<string, ONG1U01LessonData> = {
  "ong1u01-1": { goal: ONG1U01L1_GOAL, vocab: ONG1U01L1_VOCAB, teaching: ONG1U01L1_TEACHING, items: ONG1U01L1_ITEMS },
  "ong1u01-2": { goal: ONG1U01L2_GOAL, vocab: ONG1U01L2_VOCAB, teaching: ONG1U01L2_TEACHING, items: ONG1U01L2_ITEMS },
};

export const ONG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG1U01_QUIZA_ITEMS,
  B: ONG1U01_QUIZB_ITEMS,
};

// Unit BCG8U01 Perfect Cubes and Cube Roots (BC Grade 8)
// BC Content statements: "perfect squares and cubes" + "square and cube roots" (curriculum.gov.bc.ca, Grade 8) - the cube halves; squares are taught in G8U02.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG8U01L1_GOAL, BCG8U01L1_ITEMS, BCG8U01L1_TEACHING, BCG8U01L1_VOCAB } from "./l1";
import { BCG8U01_QUIZA_ITEMS } from "./quiza";
import { BCG8U01_QUIZB_ITEMS } from "./quizb";

export const BCG8U01_META = {
  unitId: "bcg8u01",
  unitSlug: "bcg8u01",
  title: "Perfect Cubes and Cube Roots",
  outcome: "BC-8-CUBES",
  badge: "Cubes & Cube Roots",
};

export const BCG8U01_LESSONS: Lesson[] = [
  { id: "bcg8u01-1", code: "L1", title: "Perfect cubes, cube roots, and estimating cube roots", outcome: "BC-8-CUBES" },
];

export interface BCG8U01LessonData {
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

export const BCG8U01_DATA: Record<string, BCG8U01LessonData> = {
  "bcg8u01-1": { goal: BCG8U01L1_GOAL, vocab: BCG8U01L1_VOCAB, teaching: BCG8U01L1_TEACHING, items: BCG8U01L1_ITEMS },
};

export const BCG8U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG8U01_QUIZA_ITEMS,
  B: BCG8U01_QUIZB_ITEMS,
};

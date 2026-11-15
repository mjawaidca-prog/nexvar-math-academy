// Unit BFPCU01 Arithmetic Sequences (BC Foundations of Mathematics and Pre-Calculus 10)
// BC Content statement: "arithmetic sequences" (curriculum.gov.bc.ca, FPC 10)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BFPCU01L1_GOAL, BFPCU01L1_ITEMS, BFPCU01L1_TEACHING, BFPCU01L1_VOCAB } from "./l1";
import { BFPCU01_QUIZA_ITEMS } from "./quiza";
import { BFPCU01_QUIZB_ITEMS } from "./quizb";

export const BFPCU01_META = {
  unitId: "bcfpcu01",
  unitSlug: "bcfpcu01",
  title: "Arithmetic Sequences",
  outcome: "BC-10FPC-SEQ",
  badge: "Sequences",
};

export const BFPCU01_LESSONS: Lesson[] = [
  { id: "bcfpcu01-1", code: "L1", title: "Arithmetic sequences: common difference and the general term", outcome: "BC-10FPC-SEQ" },
];

export interface BFPCU01LessonData {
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

export const BFPCU01_DATA: Record<string, BFPCU01LessonData> = {
  "bcfpcu01-1": { goal: BFPCU01L1_GOAL, vocab: BFPCU01L1_VOCAB, teaching: BFPCU01L1_TEACHING, items: BFPCU01L1_ITEMS },
};

export const BFPCU01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BFPCU01_QUIZA_ITEMS,
  B: BFPCU01_QUIZB_ITEMS,
};

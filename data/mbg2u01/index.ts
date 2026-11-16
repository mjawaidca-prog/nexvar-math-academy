// Unit MBG2U01 Numbers to 100 - lesson registry
// MB-only unit. MB outcomes 2.N.4 (verbatim): "Represent and describe
// numbers to 100, concretely, pictorially, and symbolically." and
// 2.N.7 (verbatim): "Illustrate, concretely and pictorially, the meaning
// of place value for numbers to 100."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG2U01L1_GOAL, MBG2U01L1_ITEMS, MBG2U01L1_TEACHING, MBG2U01L1_VOCAB } from "./l1";
import { MBG2U01L2_GOAL, MBG2U01L2_ITEMS, MBG2U01L2_TEACHING, MBG2U01L2_VOCAB } from "./l2";
import { MBG2U01_QUIZA_ITEMS } from "./quiza";
import { MBG2U01_QUIZB_ITEMS } from "./quizb";

export const MBG2U01_META = {
  unitId: "mbg2u01",
  unitSlug: "mbg2u01",
  title: "Numbers to 100",
  outcome: "MB-2.N.4/2.N.7",
  badge: "Hundreds Hero",
};

export const MBG2U01_LESSONS: Lesson[] = [
  { id: "mbg2u01-1", code: "L1", title: "Show numbers to 100 in many ways", outcome: "MB-2.N.4" },
  { id: "mbg2u01-2", code: "L2", title: "What a digit is worth: place value to 100", outcome: "MB-2.N.7" },
];

export interface MBG2U01LessonData {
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

export const MBG2U01_DATA: Record<string, MBG2U01LessonData> = {
  "mbg2u01-1": { goal: MBG2U01L1_GOAL, vocab: MBG2U01L1_VOCAB, teaching: MBG2U01L1_TEACHING, items: MBG2U01L1_ITEMS },
  "mbg2u01-2": { goal: MBG2U01L2_GOAL, vocab: MBG2U01L2_VOCAB, teaching: MBG2U01L2_TEACHING, items: MBG2U01L2_ITEMS },
};

export const MBG2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG2U01_QUIZA_ITEMS,
  B: MBG2U01_QUIZB_ITEMS,
};

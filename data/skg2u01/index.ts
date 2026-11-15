// Unit SKG2U01 Measuring Mass with Non-Standard Units - lesson registry
// SK-only unit. SK outcome SS2.2 (verbatim): "Demonstrate understanding of
// non-standard units for measurement of mass by: describing the choice and
// appropriate use of non-standard units, estimating, measuring, comparing
// and analyzing measurements."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { SKG2U01L1_GOAL, SKG2U01L1_ITEMS, SKG2U01L1_TEACHING, SKG2U01L1_VOCAB } from "./l1";
import { SKG2U01L2_GOAL, SKG2U01L2_ITEMS, SKG2U01L2_TEACHING, SKG2U01L2_VOCAB } from "./l2";
import { SKG2U01_QUIZA_ITEMS } from "./quiza";
import { SKG2U01_QUIZB_ITEMS } from "./quizb";

export const SKG2U01_META = {
  unitId: "skg2u01",
  unitSlug: "skg2u01",
  title: "Measuring Mass with Non-Standard Units",
  outcome: "SK-SS2.2",
  badge: "Mass",
};

export const SKG2U01_LESSONS: Lesson[] = [
  { id: "skg2u01-1", code: "L1", title: "Balance it: measuring mass with one unit", outcome: "SK-SS2.2" },
  { id: "skg2u01-2", code: "L2", title: "Choose a good unit and compare fairly", outcome: "SK-SS2.2" },
];

export interface SKG2U01LessonData {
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

export const SKG2U01_DATA: Record<string, SKG2U01LessonData> = {
  "skg2u01-1": { goal: SKG2U01L1_GOAL, vocab: SKG2U01L1_VOCAB, teaching: SKG2U01L1_TEACHING, items: SKG2U01L1_ITEMS },
  "skg2u01-2": { goal: SKG2U01L2_GOAL, vocab: SKG2U01L2_VOCAB, teaching: SKG2U01L2_TEACHING, items: SKG2U01L2_ITEMS },
};

export const SKG2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: SKG2U01_QUIZA_ITEMS,
  B: SKG2U01_QUIZB_ITEMS,
};

// Unit SKG1U01 Estimating Quantities with Referents - lesson registry
// SK-only unit. SK outcome N1.6 (verbatim): "Estimate quantities to 20 by
// using referents."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { SKG1U01L1_GOAL, SKG1U01L1_ITEMS, SKG1U01L1_TEACHING, SKG1U01L1_VOCAB } from "./l1";
import { SKG1U01L2_GOAL, SKG1U01L2_ITEMS, SKG1U01L2_TEACHING, SKG1U01L2_VOCAB } from "./l2";
import { SKG1U01_QUIZA_ITEMS } from "./quiza";
import { SKG1U01_QUIZB_ITEMS } from "./quizb";

export const SKG1U01_META = {
  unitId: "skg1u01",
  unitSlug: "skg1u01",
  title: "Estimating Quantities with Referents",
  outcome: "SK-N1.6",
  badge: "Estimation",
};

export const SKG1U01_LESSONS: Lesson[] = [
  { id: "skg1u01-1", code: "L1", title: "Estimate with a referent: piles of 5 and rows of 10", outcome: "SK-N1.6" },
  { id: "skg1u01-2", code: "L2", title: "Choose the better estimate - and say why", outcome: "SK-N1.6" },
];

export interface SKG1U01LessonData {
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

export const SKG1U01_DATA: Record<string, SKG1U01LessonData> = {
  "skg1u01-1": { goal: SKG1U01L1_GOAL, vocab: SKG1U01L1_VOCAB, teaching: SKG1U01L1_TEACHING, items: SKG1U01L1_ITEMS },
  "skg1u01-2": { goal: SKG1U01L2_GOAL, vocab: SKG1U01L2_VOCAB, teaching: SKG1U01L2_TEACHING, items: SKG1U01L2_ITEMS },
};

export const SKG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: SKG1U01_QUIZA_ITEMS,
  B: SKG1U01_QUIZB_ITEMS,
};

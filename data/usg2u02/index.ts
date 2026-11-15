// Unit USG2U02 Arrays and Square Grids - lesson registry
// US-only unit. CCSS 2.OA.C.4 (arrays as sums of equal addends, up to 5x5) and 2.G.A.2 (partition a rectangle into rows and columns of same-size squares and count the total).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG2U02L1_GOAL, USG2U02L1_ITEMS, USG2U02L1_TEACHING, USG2U02L1_VOCAB } from "./l1";
import { USG2U02L2_GOAL, USG2U02L2_ITEMS, USG2U02L2_TEACHING, USG2U02L2_VOCAB } from "./l2";
import { USG2U02_QUIZA_ITEMS } from "./quiza";
import { USG2U02_QUIZB_ITEMS } from "./quizb";

export const USG2U02_META = {
  unitId: "usg2u02",
  unitSlug: "usg2u02",
  title: "Arrays and Square Grids",
  outcome: "US-G2-ARRAYS",
  badge: "Arrays and Grids",
};

export const USG2U02_LESSONS: Lesson[] = [
  { id: "usg2u02-1", code: "L1", title: "Rectangular arrays as sums of equal addends", outcome: "US-G2-ARRAYS" },
  { id: "usg2u02-2", code: "L2", title: "Partitioning a rectangle into same-size squares", outcome: "US-G2-ARRAYS" },
];

export interface USG2U02LessonData {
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

export const USG2U02_DATA: Record<string, USG2U02LessonData> = {
  "usg2u02-1": { goal: USG2U02L1_GOAL, vocab: USG2U02L1_VOCAB, teaching: USG2U02L1_TEACHING, items: USG2U02L1_ITEMS },
  "usg2u02-2": { goal: USG2U02L2_GOAL, vocab: USG2U02L2_VOCAB, teaching: USG2U02L2_TEACHING, items: USG2U02L2_ITEMS },
};

export const USG2U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG2U02_QUIZA_ITEMS,
  B: USG2U02_QUIZB_ITEMS,
};

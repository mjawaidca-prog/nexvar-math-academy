// Unit USG7U02 Unit Rates with Fractions - lesson registry
// US-only unit. CCSS 7.RP.A.1 (unit rates associated with ratios of fractions,
// including complex fractions) had ZERO coverage in the existing catalogue:
// Alberta's ratio unit sits in Grade 8 and maps to 6.RP / 7.RP.A.2, and no
// lesson anywhere works with complex fractions (band3-notes.md gap list).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG7U02L1_GOAL, USG7U02L1_ITEMS, USG7U02L1_TEACHING, USG7U02L1_VOCAB } from "./l1";
import { USG7U02L2_GOAL, USG7U02L2_ITEMS, USG7U02L2_TEACHING, USG7U02L2_VOCAB } from "./l2";
import { USG7U02_QUIZA_ITEMS } from "./quiza";
import { USG7U02_QUIZB_ITEMS } from "./quizb";

export const USG7U02_META = {
  unitId: "usg7u02",
  unitSlug: "usg7u02",
  title: "Unit Rates with Fractions",
  outcome: "US-7-UNIT-RATES-FRACTIONS",
  badge: "Unit Rates with Fractions",
};

export const USG7U02_LESSONS: Lesson[] = [
  { id: "usg7u02-1", code: "L1", title: "Unit rates from ratios of fractions", outcome: "7.RP.A.1" },
  { id: "usg7u02-2", code: "L2", title: "Complex fractions and comparing unit rates", outcome: "7.RP.A.1" },
];

export interface USG7U02LessonData {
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

export const USG7U02_DATA: Record<string, USG7U02LessonData> = {
  "usg7u02-1": { goal: USG7U02L1_GOAL, vocab: USG7U02L1_VOCAB, teaching: USG7U02L1_TEACHING, items: USG7U02L1_ITEMS },
  "usg7u02-2": { goal: USG7U02L2_GOAL, vocab: USG7U02L2_VOCAB, teaching: USG7U02L2_TEACHING, items: USG7U02L2_ITEMS },
};

export const USG7U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG7U02_QUIZA_ITEMS,
  B: USG7U02_QUIZB_ITEMS,
};

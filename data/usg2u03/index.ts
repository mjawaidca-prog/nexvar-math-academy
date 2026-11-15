// Unit USG2U03 Mental Math with Tens and Hundreds - lesson registry
// US-only unit. CCSS 2.NBT.B.8 (mentally add/subtract 10 or 100, numbers 100-900) and 2.NBT.B.9 (explain why strategies work using place value and properties of operations).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG2U03L1_GOAL, USG2U03L1_ITEMS, USG2U03L1_TEACHING, USG2U03L1_VOCAB } from "./l1";
import { USG2U03L2_GOAL, USG2U03L2_ITEMS, USG2U03L2_TEACHING, USG2U03L2_VOCAB } from "./l2";
import { USG2U03_QUIZA_ITEMS } from "./quiza";
import { USG2U03_QUIZB_ITEMS } from "./quizb";

export const USG2U03_META = {
  unitId: "usg2u03",
  unitSlug: "usg2u03",
  title: "Mental Math with Tens and Hundreds",
  outcome: "US-G2-MENTAL-TENS",
  badge: "Mental Tens and Hundreds",
};

export const USG2U03_LESSONS: Lesson[] = [
  { id: "usg2u03-1", code: "L1", title: "Mentally adding and subtracting 10 or 100", outcome: "US-G2-MENTAL-TENS" },
  { id: "usg2u03-2", code: "L2", title: "Why place-value strategies work", outcome: "US-G2-MENTAL-TENS" },
];

export interface USG2U03LessonData {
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

export const USG2U03_DATA: Record<string, USG2U03LessonData> = {
  "usg2u03-1": { goal: USG2U03L1_GOAL, vocab: USG2U03L1_VOCAB, teaching: USG2U03L1_TEACHING, items: USG2U03L1_ITEMS },
  "usg2u03-2": { goal: USG2U03L2_GOAL, vocab: USG2U03L2_VOCAB, teaching: USG2U03L2_TEACHING, items: USG2U03L2_ITEMS },
};

export const USG2U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG2U03_QUIZA_ITEMS,
  B: USG2U03_QUIZB_ITEMS,
};

// Unit USG5U02 Expressions and Powers of Ten - lesson registry
// US-only unit. CCSS: 5.OA.A.2, 5.NBT.A.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG5U02L1_GOAL, USG5U02L1_ITEMS, USG5U02L1_TEACHING, USG5U02L1_VOCAB } from "./l1";
import { USG5U02L2_GOAL, USG5U02L2_ITEMS, USG5U02L2_TEACHING, USG5U02L2_VOCAB } from "./l2";
import { USG5U02L3_GOAL, USG5U02L3_ITEMS, USG5U02L3_TEACHING, USG5U02L3_VOCAB } from "./l3";
import { USG5U02_QUIZA_ITEMS } from "./quiza";
import { USG5U02_QUIZB_ITEMS } from "./quizb";

export const USG5U02_META = {
  unitId: "usg5u02",
  unitSlug: "usg5u02",
  title: "Expressions and Powers of Ten",
  outcome: "US-G5-EXPRESSIONS-POWERS",
  badge: "Expressions and Powers of Ten",
};

export const USG5U02_LESSONS: Lesson[] = [
  { id: "usg5u02-1", code: "L1", title: "Write simple expressions that record calculations (5.OA.A.2)", outcome: "US-G5-EXPRESSIONS-POWERS" },
  { id: "usg5u02-2", code: "L2", title: "Interpret numerical expressions without evaluating them (5.OA.A.2)", outcome: "US-G5-EXPRESSIONS-POWERS" },
  { id: "usg5u02-3", code: "L3", title: "Patterns with powers of 10 (5.NBT.A.2)", outcome: "US-G5-EXPRESSIONS-POWERS" },
];

export interface USG5U02LessonData {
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

export const USG5U02_DATA: Record<string, USG5U02LessonData> = {
  "usg5u02-1": { goal: USG5U02L1_GOAL, vocab: USG5U02L1_VOCAB, teaching: USG5U02L1_TEACHING, items: USG5U02L1_ITEMS },
  "usg5u02-2": { goal: USG5U02L2_GOAL, vocab: USG5U02L2_VOCAB, teaching: USG5U02L2_TEACHING, items: USG5U02L2_ITEMS },
  "usg5u02-3": { goal: USG5U02L3_GOAL, vocab: USG5U02L3_VOCAB, teaching: USG5U02L3_TEACHING, items: USG5U02L3_ITEMS },
};

export const USG5U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG5U02_QUIZA_ITEMS,
  B: USG5U02_QUIZB_ITEMS,
};

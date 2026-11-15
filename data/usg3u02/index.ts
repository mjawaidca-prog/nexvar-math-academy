// Unit USG3U02 Multiplying by Tens - lesson registry
// US-only unit. CCSS: 3.NBT.A.3.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG3U02L1_GOAL, USG3U02L1_ITEMS, USG3U02L1_TEACHING, USG3U02L1_VOCAB } from "./l1";
import { USG3U02L2_GOAL, USG3U02L2_ITEMS, USG3U02L2_TEACHING, USG3U02L2_VOCAB } from "./l2";
import { USG3U02_QUIZA_ITEMS } from "./quiza";
import { USG3U02_QUIZB_ITEMS } from "./quizb";

export const USG3U02_META = {
  unitId: "usg3u02",
  unitSlug: "usg3u02",
  title: "Multiplying by Tens",
  outcome: "US-G3-BY-TENS",
  badge: "Multiplying by Tens",
};

export const USG3U02_LESSONS: Lesson[] = [
  { id: "usg3u02-1", code: "L1", title: "Multiply by multiples of 10 using place value", outcome: "US-G3-BY-TENS" },
  { id: "usg3u02-2", code: "L2", title: "Patterns and word problems with multiples of 10", outcome: "US-G3-BY-TENS" },
];

export interface USG3U02LessonData {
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

export const USG3U02_DATA: Record<string, USG3U02LessonData> = {
  "usg3u02-1": { goal: USG3U02L1_GOAL, vocab: USG3U02L1_VOCAB, teaching: USG3U02L1_TEACHING, items: USG3U02L1_ITEMS },
  "usg3u02-2": { goal: USG3U02L2_GOAL, vocab: USG3U02L2_VOCAB, teaching: USG3U02L2_TEACHING, items: USG3U02L2_ITEMS },
};

export const USG3U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG3U02_QUIZA_ITEMS,
  B: USG3U02_QUIZB_ITEMS,
};

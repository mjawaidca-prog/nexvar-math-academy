// Unit USG6U02 Statistics: Center, Spread, and Shape - lesson registry
// US-only unit. CCSS: 6.SP.A.2 (L1), 6.SP.A.3 + 6.SP.B.5 (L2-L3),
// 6.SP.B.4 (L4), 6.SP.B.4 + 6.SP.B.5 (L5). 6.SP.A.1 is taught as
// foundation inside L1 (reinforcement; mapped elsewhere).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG6U02L1_GOAL, USG6U02L1_ITEMS, USG6U02L1_TEACHING, USG6U02L1_VOCAB } from "./l1";
import { USG6U02L2_GOAL, USG6U02L2_ITEMS, USG6U02L2_TEACHING, USG6U02L2_VOCAB } from "./l2";
import { USG6U02L3_GOAL, USG6U02L3_ITEMS, USG6U02L3_TEACHING, USG6U02L3_VOCAB } from "./l3";
import { USG6U02L4_GOAL, USG6U02L4_ITEMS, USG6U02L4_TEACHING, USG6U02L4_VOCAB } from "./l4";
import { USG6U02L5_GOAL, USG6U02L5_ITEMS, USG6U02L5_TEACHING, USG6U02L5_VOCAB } from "./l5";
import { USG6U02_QUIZA_ITEMS } from "./quiza";
import { USG6U02_QUIZB_ITEMS } from "./quizb";

export const USG6U02_META = {
  unitId: "usg6u02",
  unitSlug: "usg6u02",
  title: "Statistics: Center, Spread, and Shape",
  outcome: "US-G6-STATISTICS",
  badge: "Statistics: Center, Spread, and Shape",
};

export const USG6U02_LESSONS: Lesson[] = [
  { id: "usg6u02-1", code: "L1", title: "Statistical questions and the shape of a distribution", outcome: "US-G6-STATISTICS" },
  { id: "usg6u02-2", code: "L2", title: "Mean and median: two measures of center", outcome: "US-G6-STATISTICS" },
  { id: "usg6u02-3", code: "L3", title: "Range, interquartile range, and mean absolute deviation", outcome: "US-G6-STATISTICS" },
  { id: "usg6u02-4", code: "L4", title: "Dot plots and histograms", outcome: "US-G6-STATISTICS" },
  { id: "usg6u02-5", code: "L5", title: "Box plots and choosing the right summary", outcome: "US-G6-STATISTICS" },
];

export interface USG6U02LessonData {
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

export const USG6U02_DATA: Record<string, USG6U02LessonData> = {
  "usg6u02-1": { goal: USG6U02L1_GOAL, vocab: USG6U02L1_VOCAB, teaching: USG6U02L1_TEACHING, items: USG6U02L1_ITEMS },
  "usg6u02-2": { goal: USG6U02L2_GOAL, vocab: USG6U02L2_VOCAB, teaching: USG6U02L2_TEACHING, items: USG6U02L2_ITEMS },
  "usg6u02-3": { goal: USG6U02L3_GOAL, vocab: USG6U02L3_VOCAB, teaching: USG6U02L3_TEACHING, items: USG6U02L3_ITEMS },
  "usg6u02-4": { goal: USG6U02L4_GOAL, vocab: USG6U02L4_VOCAB, teaching: USG6U02L4_TEACHING, items: USG6U02L4_ITEMS },
  "usg6u02-5": { goal: USG6U02L5_GOAL, vocab: USG6U02L5_VOCAB, teaching: USG6U02L5_TEACHING, items: USG6U02L5_ITEMS },
};

export const USG6U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG6U02_QUIZA_ITEMS,
  B: USG6U02_QUIZB_ITEMS,
};

// Unit T3U04 Area & Surface Area - lesson registry
// Data transcribed from curriculum/content/T3U04-area-surface-area.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U04L1_GOAL, T3U04L1_ITEMS, T3U04L1_TEACHING, T3U04L1_VOCAB } from "./l1";
import { T3U04L2_GOAL, T3U04L2_ITEMS, T3U04L2_TEACHING, T3U04L2_VOCAB } from "./l2";
import { T3U04L3_GOAL, T3U04L3_ITEMS, T3U04L3_TEACHING, T3U04L3_VOCAB } from "./l3";
import { T3U04L4_GOAL, T3U04L4_ITEMS, T3U04L4_TEACHING, T3U04L4_VOCAB } from "./l4";
import { T3U04L5_GOAL, T3U04L5_ITEMS, T3U04L5_TEACHING, T3U04L5_VOCAB } from "./l5";
import { T3U04_QUIZA_ITEMS } from "./quiza";
import { T3U04_QUIZB_ITEMS } from "./quizb";

export const T3U04_META = {
  unitId: "t3u04",
  unitSlug: "t3u04",
  title: "Area & Surface Area",
  outcome: "AB-MAT10-3-M4",
  badge: "Area & Surface Area",
};

export const T3U04_LESSONS: Lesson[] = [
  { id: "t3u04-1", code: "L1", title: "Area referents; estimating area with square grids", outcome: "AB-MAT10-3-M4" },
  { id: "t3u04-2", code: "L2", title: "Area of regular, composite and irregular 2-D shapes, including circles", outcome: "AB-MAT10-3-M4" },
  { id: "t3u04-3", code: "L3", title: "Converting area units (built from linear conversions)", outcome: "AB-MAT10-3-M4" },
  { id: "t3u04-4", code: "L4", title: "Surface area of right cylinders and cones (and prisms, reviewed)", outcome: "AB-MAT10-3-M4" },
  { id: "t3u04-5", code: "L5", title: "Changing a dimension changes the area; reasonableness clinic", outcome: "AB-MAT10-3-M4/A1" },
];

export interface T3U04LessonData {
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
    };
  };
  items: PracticeItem[];
}

export const T3U04_DATA: Record<string, T3U04LessonData> = {
  "t3u04-1": { goal: T3U04L1_GOAL, vocab: T3U04L1_VOCAB, teaching: T3U04L1_TEACHING, items: T3U04L1_ITEMS },
  "t3u04-2": { goal: T3U04L2_GOAL, vocab: T3U04L2_VOCAB, teaching: T3U04L2_TEACHING, items: T3U04L2_ITEMS },
  "t3u04-3": { goal: T3U04L3_GOAL, vocab: T3U04L3_VOCAB, teaching: T3U04L3_TEACHING, items: T3U04L3_ITEMS },
  "t3u04-4": { goal: T3U04L4_GOAL, vocab: T3U04L4_VOCAB, teaching: T3U04L4_TEACHING, items: T3U04L4_ITEMS },
  "t3u04-5": { goal: T3U04L5_GOAL, vocab: T3U04L5_VOCAB, teaching: T3U04L5_TEACHING, items: T3U04L5_ITEMS },
};

export const T3U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U04_QUIZA_ITEMS,
  B: T3U04_QUIZB_ITEMS,
};

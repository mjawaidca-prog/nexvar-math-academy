// Unit T3U02 Imperial Measurement - lesson registry
// Data transcribed from curriculum/content/T3U02-imperial-measurement.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U02L1_GOAL, T3U02L1_ITEMS, T3U02L1_TEACHING, T3U02L1_VOCAB } from "./l1";
import { T3U02L2_GOAL, T3U02L2_ITEMS, T3U02L2_TEACHING, T3U02L2_VOCAB } from "./l2";
import { T3U02L3_GOAL, T3U02L3_ITEMS, T3U02L3_TEACHING, T3U02L3_VOCAB } from "./l3";
import { T3U02L4_GOAL, T3U02L4_ITEMS, T3U02L4_TEACHING, T3U02L4_VOCAB } from "./l4";
import { T3U02_QUIZA_ITEMS } from "./quiza";
import { T3U02_QUIZB_ITEMS } from "./quizb";

export const T3U02_META = {
  unitId: "t3u02",
  unitSlug: "t3u02",
  title: "Imperial Measurement",
  outcome: "MAT10-3-M2",
  badge: "Imperial Measurement",
};

export const T3U02_LESSONS: Lesson[] = [
  { id: "t3u02-1", code: "L1", title: "The imperial system: units, relationships, and fractions", outcome: "MAT10-3-M2" },
  { id: "t3u02-2", code: "L2", title: "American vs British imperial capacity (the gallon is not the gallon)", outcome: "MAT10-3-M2" },
  { id: "t3u02-3", code: "L3", title: "Converting within imperial units", outcome: "MAT10-3-M2" },
  { id: "t3u02-4", code: "L4", title: "Imperial to SI; giving good approximations both ways", outcome: "MAT10-3-M2" },
];

export interface T3U02LessonData {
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

export const T3U02_DATA: Record<string, T3U02LessonData> = {
  "t3u02-1": { goal: T3U02L1_GOAL, vocab: T3U02L1_VOCAB, teaching: T3U02L1_TEACHING, items: T3U02L1_ITEMS },
  "t3u02-2": { goal: T3U02L2_GOAL, vocab: T3U02L2_VOCAB, teaching: T3U02L2_TEACHING, items: T3U02L2_ITEMS },
  "t3u02-3": { goal: T3U02L3_GOAL, vocab: T3U02L3_VOCAB, teaching: T3U02L3_TEACHING, items: T3U02L3_ITEMS },
  "t3u02-4": { goal: T3U02L4_GOAL, vocab: T3U02L4_VOCAB, teaching: T3U02L4_TEACHING, items: T3U02L4_ITEMS },
};

export const T3U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U02_QUIZA_ITEMS,
  B: T3U02_QUIZB_ITEMS,
};

// Unit T3U01 SI Measurement - lesson registry
// Data transcribed from curriculum/content/T3U01-si-measurement.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U01L1_GOAL, T3U01L1_ITEMS, T3U01L1_TEACHING, T3U01L1_VOCAB } from "./l1";
import { T3U01L2_GOAL, T3U01L2_ITEMS, T3U01L2_TEACHING, T3U01L2_VOCAB } from "./l2";
import { T3U01L3_GOAL, T3U01L3_ITEMS, T3U01L3_TEACHING, T3U01L3_VOCAB } from "./l3";
import { T3U01L4_GOAL, T3U01L4_ITEMS, T3U01L4_TEACHING, T3U01L4_VOCAB } from "./l4";
import { T3U01_QUIZA_ITEMS } from "./quiza";
import { T3U01_QUIZB_ITEMS } from "./quizb";

export const T3U01_META = {
  unitId: "t3u01",
  unitSlug: "t3u01",
  title: "SI Measurement",
  outcome: "MAT10-3-M1",
  badge: "SI Measurement",
};

export const T3U01_LESSONS: Lesson[] = [
  { id: "t3u01-1", code: "L1", title: "The SI system: built on base ten; the six prefixes (milli to kilo)", outcome: "MAT10-3-M1" },
  { id: "t3u01-2", code: "L2", title: "SI units and their relationships: length, area, volume, capacity, mass, temperature", outcome: "MAT10-3-M1" },
  { id: "t3u01-3", code: "L3", title: "Converting within SI; why SI uses decimals", outcome: "MAT10-3-M1" },
  { id: "t3u01-4", code: "L4", title: "SI to imperial by proportional reasoning (factors provided)", outcome: "MAT10-3-M1" },
];

export interface T3U01LessonData {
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

export const T3U01_DATA: Record<string, T3U01LessonData> = {
  "t3u01-1": { goal: T3U01L1_GOAL, vocab: T3U01L1_VOCAB, teaching: T3U01L1_TEACHING, items: T3U01L1_ITEMS },
  "t3u01-2": { goal: T3U01L2_GOAL, vocab: T3U01L2_VOCAB, teaching: T3U01L2_TEACHING, items: T3U01L2_ITEMS },
  "t3u01-3": { goal: T3U01L3_GOAL, vocab: T3U01L3_VOCAB, teaching: T3U01L3_TEACHING, items: T3U01L3_ITEMS },
  "t3u01-4": { goal: T3U01L4_GOAL, vocab: T3U01L4_VOCAB, teaching: T3U01L4_TEACHING, items: T3U01L4_ITEMS },
};

export const T3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U01_QUIZA_ITEMS,
  B: T3U01_QUIZB_ITEMS,
};

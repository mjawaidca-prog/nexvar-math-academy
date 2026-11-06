// Unit G3U12 Time: Telling Time - lesson registry
// Data transcribed from curriculum/content/G3U12-telling-time.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U12L1_GOAL, G3U12L1_ITEMS, G3U12L1_TEACHING, G3U12L1_VOCAB } from "./l1";
import { G3U12L2_GOAL, G3U12L2_ITEMS, G3U12L2_TEACHING, G3U12L2_VOCAB } from "./l2";
import { G3U12L3_GOAL, G3U12L3_ITEMS, G3U12L3_TEACHING, G3U12L3_VOCAB } from "./l3";
import { G3U12L4_GOAL, G3U12L4_ITEMS, G3U12L4_TEACHING, G3U12L4_VOCAB } from "./l4";
import { G3U12_QUIZA_ITEMS } from "./quiza";
import { G3U12_QUIZB_ITEMS } from "./quizb";

export const G3U12_META = {
  unitId: "g3u12",
  unitSlug: "g3u12",
  title: "Time: Telling Time",
  outcome: "AB-G3-3T1",
  badge: "Telling Time",
};

export const G3U12_LESSONS: Lesson[] = [
  { id: "g3u12-1", code: "L1", title: "Seconds, minutes, hours: relationships on the analog clock (base 60)", outcome: "AB-G3-3T1" },
  { id: "g3u12-2", code: "L2", title: "Minutes past the hour and minutes until the next hour", outcome: "AB-G3-3T1" },
  { id: "g3u12-3", code: "L3", title: "Telling time on analog and digital clocks; a.m. and p.m.", outcome: "AB-G3-3T1" },
  { id: "g3u12-4", code: "L4", title: "Time of day in one 24-hour cycle", outcome: "AB-G3-3T1" },
];

export interface G3U12LessonData {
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

export const G3U12_DATA: Record<string, G3U12LessonData> = {
  "g3u12-1": { goal: G3U12L1_GOAL, vocab: G3U12L1_VOCAB, teaching: G3U12L1_TEACHING, items: G3U12L1_ITEMS },
  "g3u12-2": { goal: G3U12L2_GOAL, vocab: G3U12L2_VOCAB, teaching: G3U12L2_TEACHING, items: G3U12L2_ITEMS },
  "g3u12-3": { goal: G3U12L3_GOAL, vocab: G3U12L3_VOCAB, teaching: G3U12L3_TEACHING, items: G3U12L3_ITEMS },
  "g3u12-4": { goal: G3U12L4_GOAL, vocab: G3U12L4_VOCAB, teaching: G3U12L4_TEACHING, items: G3U12L4_ITEMS },
};

export const G3U12_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U12_QUIZA_ITEMS,
  B: G3U12_QUIZB_ITEMS,
};

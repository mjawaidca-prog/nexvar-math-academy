// Unit G3U10 Angles - lesson registry
// Data transcribed from curriculum/content/G3U10-angles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U10L1_GOAL, G3U10L1_ITEMS, G3U10L1_TEACHING, G3U10L1_VOCAB } from "./l1";
import { G3U10L2_GOAL, G3U10L2_ITEMS, G3U10L2_TEACHING, G3U10L2_VOCAB } from "./l2";
import { G3U10L3_GOAL, G3U10L3_ITEMS, G3U10L3_TEACHING, G3U10L3_VOCAB } from "./l3";
import { G3U10L4_GOAL, G3U10L4_ITEMS, G3U10L4_TEACHING, G3U10L4_VOCAB } from "./l4";
import { G3U10_QUIZA_ITEMS } from "./quiza";
import { G3U10_QUIZB_ITEMS } from "./quizb";

export const G3U10_META = {
  unitId: "g3u10",
  unitSlug: "g3u10",
  title: "Measurement: Angles",
  outcome: "AB-G3-3M2",
  badge: "Angles",
};

export const G3U10_LESSONS: Lesson[] = [
  { id: "g3u10-1", code: "L1", title: "Angles in the world: corners, bends, turns, intersections, slopes", outcome: "AB-G3-3M2" },
  { id: "g3u10-2", code: "L2", title: "Angles as motion: arms, vertex, rotation", outcome: "AB-G3-3M2" },
  { id: "g3u10-3", code: "L3", title: "Comparing two angles: superimposing directly and indirectly; which is greater?", outcome: "AB-G3-3M2" },
  { id: "g3u10-4", code: "L4", title: "The 90° referent: finding right angles in the environment", outcome: "AB-G3-3M2" },
];

export interface G3U10LessonData {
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

export const G3U10_DATA: Record<string, G3U10LessonData> = {
  "g3u10-1": { goal: G3U10L1_GOAL, vocab: G3U10L1_VOCAB, teaching: G3U10L1_TEACHING, items: G3U10L1_ITEMS },
  "g3u10-2": { goal: G3U10L2_GOAL, vocab: G3U10L2_VOCAB, teaching: G3U10L2_TEACHING, items: G3U10L2_ITEMS },
  "g3u10-3": { goal: G3U10L3_GOAL, vocab: G3U10L3_VOCAB, teaching: G3U10L3_TEACHING, items: G3U10L3_ITEMS },
  "g3u10-4": { goal: G3U10L4_GOAL, vocab: G3U10L4_VOCAB, teaching: G3U10L4_TEACHING, items: G3U10L4_ITEMS },
};

export const G3U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U10_QUIZA_ITEMS,
  B: G3U10_QUIZB_ITEMS,
};

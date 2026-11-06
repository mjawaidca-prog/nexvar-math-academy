// Unit G3U08 Geometry: Properties of Polygons - lesson registry
// Data transcribed from curriculum/content/G3U08-polygons.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U08L1_GOAL, G3U08L1_ITEMS, G3U08L1_TEACHING, G3U08L1_VOCAB } from "./l1";
import { G3U08L2_GOAL, G3U08L2_ITEMS, G3U08L2_TEACHING, G3U08L2_VOCAB } from "./l2";
import { G3U08L3_GOAL, G3U08L3_ITEMS, G3U08L3_TEACHING, G3U08L3_VOCAB } from "./l3";
import { G3U08L4_GOAL, G3U08L4_ITEMS, G3U08L4_TEACHING, G3U08L4_VOCAB } from "./l4";
import { G3U08L5_GOAL, G3U08L5_ITEMS, G3U08L5_TEACHING, G3U08L5_VOCAB } from "./l5";
import { G3U08_QUIZA_ITEMS } from "./quiza";
import { G3U08_QUIZB_ITEMS } from "./quizb";

export const G3U08_META = {
  unitId: "g3u08",
  unitSlug: "g3u08",
  title: "Geometry: Properties of Polygons",
  outcome: "AB-G3-3G1",
  badge: "Shape Properties",
};

export const G3U08_LESSONS: Lesson[] = [
  { id: "g3u08-1", code: "L1", title: "Sides of polygons: perpendicular, parallel, equal", outcome: "AB-G3-3G1" },
  { id: "g3u08-2", code: "L2", title: "Vertices and angles of polygons: equal angles and right angles (by referent)", outcome: "AB-G3-3G1" },
  { id: "g3u08-3", code: "L3", title: "Regular and irregular polygons", outcome: "AB-G3-3G1" },
  { id: "g3u08-4", code: "L4", title: "Sorting polygons by geometric properties; describing the sorting rule", outcome: "AB-G3-3G1" },
  { id: "g3u08-5", code: "L5", title: "Properties do not change: translations, rotations, reflections", outcome: "AB-G3-3G1" },
];

export interface G3U08LessonData {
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
    teaching2?: {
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
  };
  items: PracticeItem[];
}

export const G3U08_DATA: Record<string, G3U08LessonData> = {
  "g3u08-1": { goal: G3U08L1_GOAL, vocab: G3U08L1_VOCAB, teaching: G3U08L1_TEACHING, items: G3U08L1_ITEMS },
  "g3u08-2": { goal: G3U08L2_GOAL, vocab: G3U08L2_VOCAB, teaching: G3U08L2_TEACHING, items: G3U08L2_ITEMS },
  "g3u08-3": { goal: G3U08L3_GOAL, vocab: G3U08L3_VOCAB, teaching: G3U08L3_TEACHING, items: G3U08L3_ITEMS },
  "g3u08-4": { goal: G3U08L4_GOAL, vocab: G3U08L4_VOCAB, teaching: G3U08L4_TEACHING, items: G3U08L4_ITEMS },
  "g3u08-5": { goal: G3U08L5_GOAL, vocab: G3U08L5_VOCAB, teaching: G3U08L5_TEACHING, items: G3U08L5_ITEMS },
};

export const G3U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U08_QUIZA_ITEMS,
  B: G3U08_QUIZB_ITEMS,
};

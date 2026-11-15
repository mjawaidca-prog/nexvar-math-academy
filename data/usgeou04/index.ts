// Unit USGEOU04 Dilations and Similarity - registry
// US Geometry unit. CCSS (verbatim codes): HSG-SRT.A.1, HSG-SRT.A.2 -
// dilations and their properties, and similarity in terms of similarity
// transformations, including the AA criterion derived from transformations.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USGEOU04L1_GOAL, USGEOU04L1_ITEMS, USGEOU04L1_TEACHING, USGEOU04L1_VOCAB } from "./l1";
import { USGEOU04L2_GOAL, USGEOU04L2_ITEMS, USGEOU04L2_TEACHING, USGEOU04L2_VOCAB } from "./l2";
import { USGEOU04_QUIZA_ITEMS } from "./quiza";
import { USGEOU04_QUIZB_ITEMS } from "./quizb";

export const USGEOU04_META = {
  unitId: "usgeou04",
  unitSlug: "usgeou04",
  title: "Dilations and Similarity",
  outcome: "HSG-SRT",
  badge: "Dilations & Similarity",
};

export const USGEOU04_LESSONS: Lesson[] = [
  { id: "usgeou04-1", code: "L1", title: "Dilations", outcome: "HSG-SRT.A.1" },
  { id: "usgeou04-2", code: "L2", title: "Similarity through transformations", outcome: "HSG-SRT.A.2" },
];

export interface USGEOU04LessonData {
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

export const USGEOU04_DATA: Record<string, USGEOU04LessonData> = {
  "usgeou04-1": { goal: USGEOU04L1_GOAL, vocab: USGEOU04L1_VOCAB, teaching: USGEOU04L1_TEACHING, items: USGEOU04L1_ITEMS },
  "usgeou04-2": { goal: USGEOU04L2_GOAL, vocab: USGEOU04L2_VOCAB, teaching: USGEOU04L2_TEACHING, items: USGEOU04L2_ITEMS },
};

export const USGEOU04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USGEOU04_QUIZA_ITEMS,
  B: USGEOU04_QUIZB_ITEMS,
};

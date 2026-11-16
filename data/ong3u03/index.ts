// Unit ONG3U03 Fraction Groups and Scaling - lesson registry
// ON-only unit. ON outcomes B2.7, B2.9, C1.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG3U03L1_GOAL, ONG3U03L1_ITEMS, ONG3U03L1_TEACHING, ONG3U03L1_VOCAB } from "./l1";
import { ONG3U03L2_GOAL, ONG3U03L2_ITEMS, ONG3U03L2_TEACHING, ONG3U03L2_VOCAB } from "./l2";
import { ONG3U03_QUIZA_ITEMS } from "./quiza";
import { ONG3U03_QUIZB_ITEMS } from "./quizb";

export const ONG3U03_META = {
  unitId: "ong3u03",
  unitSlug: "ong3u03",
  title: "Fraction Groups and Scaling",
  outcome: "ON-B2.7/B2.9/C1.2",
  badge: "Scaler",
};

export const ONG3U03_LESSONS: Lesson[] = [
  { id: "ong3u03-1", code: "L1", title: "Groups of halves, fourths and thirds", outcome: "ON-B2.7" },
  { id: "ong3u03-2", code: "L2", title: "Scaling with 1 to 2, 1 to 5 and 1 to 10", outcome: "ON-B2.9" },
];

export interface ONG3U03LessonData {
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

export const ONG3U03_DATA: Record<string, ONG3U03LessonData> = {
  "ong3u03-1": { goal: ONG3U03L1_GOAL, vocab: ONG3U03L1_VOCAB, teaching: ONG3U03L1_TEACHING, items: ONG3U03L1_ITEMS },
  "ong3u03-2": { goal: ONG3U03L2_GOAL, vocab: ONG3U03L2_VOCAB, teaching: ONG3U03L2_TEACHING, items: ONG3U03L2_ITEMS },
};

export const ONG3U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG3U03_QUIZA_ITEMS,
  B: ONG3U03_QUIZB_ITEMS,
};

// Unit USG3U03 L-Shaped Areas and Perimeter Puzzles - lesson registry
// US-only unit. CCSS: 3.MD.C.7d, 3.MD.D.8 (final clause only).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG3U03L1_GOAL, USG3U03L1_ITEMS, USG3U03L1_TEACHING, USG3U03L1_VOCAB } from "./l1";
import { USG3U03L2_GOAL, USG3U03L2_ITEMS, USG3U03L2_TEACHING, USG3U03L2_VOCAB } from "./l2";
import { USG3U03_QUIZA_ITEMS } from "./quiza";
import { USG3U03_QUIZB_ITEMS } from "./quizb";

export const USG3U03_META = {
  unitId: "usg3u03",
  unitSlug: "usg3u03",
  title: "L-Shaped Areas and Perimeter Puzzles",
  outcome: "US-G3-AREA-PUZZLES",
  badge: "Area Puzzles",
};

export const USG3U03_LESSONS: Lesson[] = [
  { id: "usg3u03-1", code: "L1", title: "Area of L-shaped figures by splitting", outcome: "US-G3-AREA-PUZZLES" },
  { id: "usg3u03-2", code: "L2", title: "Same perimeter, different area; same area, different perimeter", outcome: "US-G3-AREA-PUZZLES" },
];

export interface USG3U03LessonData {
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

export const USG3U03_DATA: Record<string, USG3U03LessonData> = {
  "usg3u03-1": { goal: USG3U03L1_GOAL, vocab: USG3U03L1_VOCAB, teaching: USG3U03L1_TEACHING, items: USG3U03L1_ITEMS },
  "usg3u03-2": { goal: USG3U03L2_GOAL, vocab: USG3U03L2_VOCAB, teaching: USG3U03L2_TEACHING, items: USG3U03L2_ITEMS },
};

export const USG3U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG3U03_QUIZA_ITEMS,
  B: USG3U03_QUIZB_ITEMS,
};

// Unit BCG3U03 Constructing 3D Objects (BC Grade 3)
// BC Content statement: "construction of 3D objects" (curriculum.gov.bc.ca, Grade 3)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG3U03L1_GOAL, BCG3U03L1_ITEMS, BCG3U03L1_TEACHING, BCG3U03L1_VOCAB } from "./l1";
import { BCG3U03_QUIZA_ITEMS } from "./quiza";
import { BCG3U03_QUIZB_ITEMS } from "./quizb";

export const BCG3U03_META = {
  unitId: "bcg3u03",
  unitSlug: "bcg3u03",
  title: "Constructing 3D Objects",
  outcome: "BC-3-3D",
  badge: "3D Objects",
};

export const BCG3U03_LESSONS: Lesson[] = [
  { id: "bcg3u03-1", code: "L1", title: "Nets and skeletons: building 3D objects from faces, edges and vertices", outcome: "BC-3-3D" },
];

export interface BCG3U03LessonData {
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

export const BCG3U03_DATA: Record<string, BCG3U03LessonData> = {
  "bcg3u03-1": { goal: BCG3U03L1_GOAL, vocab: BCG3U03L1_VOCAB, teaching: BCG3U03L1_TEACHING, items: BCG3U03L1_ITEMS },
};

export const BCG3U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG3U03_QUIZA_ITEMS,
  B: BCG3U03_QUIZB_ITEMS,
};

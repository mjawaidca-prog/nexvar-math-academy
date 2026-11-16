// Unit ONG7U03 Data in Percentages - lesson registry
// ON-only unit. Meta outcome ON-D1.1/D1.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG7U03L1_GOAL, ONG7U03L1_ITEMS, ONG7U03L1_TEACHING, ONG7U03L1_VOCAB } from "./l1";
import { ONG7U03_QUIZA_ITEMS } from "./quiza";
import { ONG7U03_QUIZB_ITEMS } from "./quizb";

export const ONG7U03_META = {
  unitId: "ong7u03",
  unitSlug: "ong7u03",
  title: "Data in Percentages",
  outcome: "ON-D1.1/D1.2",
  badge: "Data Analyst",
};

export const ONG7U03_LESSONS: Lesson[] = [
  { id: "ong7u03-1", code: "L1", title: "Why percentages? Show a distribution in percent", outcome: "ON-D1.1" },
];

export interface ONG7U03LessonData {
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

export const ONG7U03_DATA: Record<string, ONG7U03LessonData> = {
  "ong7u03-1": { goal: ONG7U03L1_GOAL, vocab: ONG7U03L1_VOCAB, teaching: ONG7U03L1_TEACHING, items: ONG7U03L1_ITEMS },
};

export const ONG7U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG7U03_QUIZA_ITEMS,
  B: ONG7U03_QUIZB_ITEMS,
};

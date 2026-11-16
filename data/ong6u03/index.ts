// Unit ONG6U03 Kinds of Data, Intervals and Histograms - lesson registry
// ON-only unit. Meta outcome ON-D1.1/D1.2/D1.3/D1.5.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG6U03L1_GOAL, ONG6U03L1_ITEMS, ONG6U03L1_TEACHING, ONG6U03L1_VOCAB } from "./l1";
import { ONG6U03L2_GOAL, ONG6U03L2_ITEMS, ONG6U03L2_TEACHING, ONG6U03L2_VOCAB } from "./l2";
import { ONG6U03_QUIZA_ITEMS } from "./quiza";
import { ONG6U03_QUIZB_ITEMS } from "./quizb";

export const ONG6U03_META = {
  unitId: "ong6u03",
  unitSlug: "ong6u03",
  title: "Kinds of Data, Intervals and Histograms",
  outcome: "ON-D1.1/D1.2/D1.3/D1.5",
  badge: "Data Analyst",
};

export const ONG6U03_LESSONS: Lesson[] = [
  { id: "ong6u03-1", code: "L1", title: "Discrete or continuous? Collect data using intervals", outcome: "ON-D1.1" },
  { id: "ong6u03-2", code: "L2", title: "Histograms or broken-line graphs? Range and centre compared", outcome: "ON-D1.3" },
];

export interface ONG6U03LessonData {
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

export const ONG6U03_DATA: Record<string, ONG6U03LessonData> = {
  "ong6u03-1": { goal: ONG6U03L1_GOAL, vocab: ONG6U03L1_VOCAB, teaching: ONG6U03L1_TEACHING, items: ONG6U03L1_ITEMS },
  "ong6u03-2": { goal: ONG6U03L2_GOAL, vocab: ONG6U03L2_VOCAB, teaching: ONG6U03L2_TEACHING, items: ONG6U03L2_ITEMS },
};

export const ONG6U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG6U03_QUIZA_ITEMS,
  B: ONG6U03_QUIZB_ITEMS,
};

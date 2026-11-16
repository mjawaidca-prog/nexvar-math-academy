// Unit ONG4U03 Kinds of Data, Infographics and Centre - lesson registry
// ON-only unit. Meta outcome ON-D1.1/D1.4/D2.2/D1.5/D2.1.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG4U03L1_GOAL, ONG4U03L1_ITEMS, ONG4U03L1_TEACHING, ONG4U03L1_VOCAB } from "./l1";
import { ONG4U03L2_GOAL, ONG4U03L2_ITEMS, ONG4U03L2_TEACHING, ONG4U03L2_VOCAB } from "./l2";
import { ONG4U03_QUIZA_ITEMS } from "./quiza";
import { ONG4U03_QUIZB_ITEMS } from "./quizb";

export const ONG4U03_META = {
  unitId: "ong4u03",
  unitSlug: "ong4u03",
  title: "Kinds of Data, Infographics and Centre",
  outcome: "ON-D1.1/D1.4/D2.2/D1.5/D2.1",
  badge: "Data Analyst",
};

export const ONG4U03_LESSONS: Lesson[] = [
  { id: "ong4u03-1", code: "L1", title: "Qualitative or quantitative? Build an infographic", outcome: "ON-D1.1" },
  { id: "ong4u03-2", code: "L2", title: "Mean, median and mode, predictions and the probability line", outcome: "ON-D2.2" },
];

export interface ONG4U03LessonData {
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

export const ONG4U03_DATA: Record<string, ONG4U03LessonData> = {
  "ong4u03-1": { goal: ONG4U03L1_GOAL, vocab: ONG4U03L1_VOCAB, teaching: ONG4U03L1_TEACHING, items: ONG4U03L1_ITEMS },
  "ong4u03-2": { goal: ONG4U03L2_GOAL, vocab: ONG4U03L2_VOCAB, teaching: ONG4U03L2_TEACHING, items: ONG4U03L2_ITEMS },
};

export const ONG4U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG4U03_QUIZA_ITEMS,
  B: ONG4U03_QUIZB_ITEMS,
};

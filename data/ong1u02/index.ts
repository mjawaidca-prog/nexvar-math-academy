// Unit ONG1U02 Sorting Data and Making Predictions - lesson registry
// ON-only unit. Meta outcome ON-D1.1/D2.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG1U02L1_GOAL, ONG1U02L1_ITEMS, ONG1U02L1_TEACHING, ONG1U02L1_VOCAB } from "./l1";
import { ONG1U02_QUIZA_ITEMS } from "./quiza";
import { ONG1U02_QUIZB_ITEMS } from "./quizb";

export const ONG1U02_META = {
  unitId: "ong1u02",
  unitSlug: "ong1u02",
  title: "Sorting Data and Making Predictions",
  outcome: "ON-D1.1/D2.2",
  badge: "Data Sorter",
};

export const ONG1U02_LESSONS: Lesson[] = [
  { id: "ong1u02-1", code: "L1", title: "Sort data by one attribute and predict for another group", outcome: "ON-D1.1" },
];

export interface ONG1U02LessonData {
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

export const ONG1U02_DATA: Record<string, ONG1U02LessonData> = {
  "ong1u02-1": { goal: ONG1U02L1_GOAL, vocab: ONG1U02L1_VOCAB, teaching: ONG1U02L1_TEACHING, items: ONG1U02L1_ITEMS },
};

export const ONG1U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG1U02_QUIZA_ITEMS,
  B: ONG1U02_QUIZB_ITEMS,
};

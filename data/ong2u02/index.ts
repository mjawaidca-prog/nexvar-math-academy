// Unit ONG2U02 Predicting from Data - lesson registry
// ON-only unit. Meta outcome ON-D2.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG2U02L1_GOAL, ONG2U02L1_ITEMS, ONG2U02L1_TEACHING, ONG2U02L1_VOCAB } from "./l1";
import { ONG2U02_QUIZA_ITEMS } from "./quiza";
import { ONG2U02_QUIZB_ITEMS } from "./quizb";

export const ONG2U02_META = {
  unitId: "ong2u02",
  unitSlug: "ong2u02",
  title: "Predicting from Data",
  outcome: "ON-D2.2",
  badge: "Predictor",
};

export const ONG2U02_LESSONS: Lesson[] = [
  { id: "ong2u02-1", code: "L1", title: "Predict the mode for a different population - then test it", outcome: "ON-D2.2" },
];

export interface ONG2U02LessonData {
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

export const ONG2U02_DATA: Record<string, ONG2U02LessonData> = {
  "ong2u02-1": { goal: ONG2U02L1_GOAL, vocab: ONG2U02L1_VOCAB, teaching: ONG2U02L1_TEACHING, items: ONG2U02L1_ITEMS },
};

export const ONG2U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG2U02_QUIZA_ITEMS,
  B: ONG2U02_QUIZB_ITEMS,
};

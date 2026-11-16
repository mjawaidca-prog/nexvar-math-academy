// Unit ON9U03 Appreciation and Depreciation - lesson registry
// Ontario outcome ON-F1.1/F1.2 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ON9U03L1_GOAL, ON9U03L1_ITEMS, ON9U03L1_TEACHING, ON9U03L1_VOCAB } from "./l1";
import { ON9U03L2_GOAL, ON9U03L2_ITEMS, ON9U03L2_TEACHING, ON9U03L2_VOCAB } from "./l2";
import { ON9U03_QUIZA_ITEMS } from "./quiza";
import { ON9U03_QUIZB_ITEMS } from "./quizb";

export const ON9U03_META = {
  unitId: "on9u03",
  unitSlug: "on9u03",
  title: "Appreciation and Depreciation",
  outcome: "ON-F1.1/F1.2",
  badge: "Value Tracker",
};

export const ON9U03_LESSONS: Lesson[] = [
  { id: "on9u03-1", code: "L1", title: "Learning from past financial situations", outcome: "ON-F1.1" },
  { id: "on9u03-2", code: "L2", title: "Appreciation and depreciation", outcome: "ON-F1.2" },
];

export interface ON9U03LessonData {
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

export const ON9U03_DATA: Record<string, ON9U03LessonData> = {
  "on9u03-1": { goal: ON9U03L1_GOAL, vocab: ON9U03L1_VOCAB, teaching: ON9U03L1_TEACHING, items: ON9U03L1_ITEMS },
  "on9u03-2": { goal: ON9U03L2_GOAL, vocab: ON9U03L2_VOCAB, teaching: ON9U03L2_TEACHING, items: ON9U03L2_ITEMS },
};

export const ON9U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ON9U03_QUIZA_ITEMS,
  B: ON9U03_QUIZB_ITEMS,
};

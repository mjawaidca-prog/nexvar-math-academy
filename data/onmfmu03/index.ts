import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMFMU03L1_GOAL, ONMFMU03L1_ITEMS, ONMFMU03L1_TEACHING, ONMFMU03L1_VOCAB } from "./l1";
import { ONMFMU03_QUIZA_ITEMS } from "./quiza";
import { ONMFMU03_QUIZB_ITEMS } from "./quizb";

export const ONMFMU03_META = {
  unitId: "onmfmu03",
  unitSlug: "onmfmu03",
  title: "Trigonometry in an Occupation",
  outcome: "ON-A2.4",
  badge: "Workplace Trig",
};

export const ONMFMU03_LESSONS: Lesson[] = [
  { id: "onmfmu03-1", code: "L1", title: "How Trades and Surveyors Use Trigonometry", outcome: "ON-A2.4" },
];

export interface ONMFMU03LessonData {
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

export const ONMFMU03_DATA: Record<string, ONMFMU03LessonData> = {
  "onmfmu03-1": { goal: ONMFMU03L1_GOAL, vocab: ONMFMU03L1_VOCAB, teaching: ONMFMU03L1_TEACHING, items: ONMFMU03L1_ITEMS },
};

export const ONMFMU03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMFMU03_QUIZA_ITEMS,
  B: ONMFMU03_QUIZB_ITEMS,
};

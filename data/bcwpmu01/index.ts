// Unit BCWPMU01 Experimental Probability - lesson registry
// BC-only unit. BC Content (verbatim): 10-WPM "experimental probability"
// Elaborations: simulations through playing and creating games and connecting
// to theoretical probability where possible.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCWPMU01L1_GOAL, BCWPMU01L1_ITEMS, BCWPMU01L1_TEACHING, BCWPMU01L1_VOCAB } from "./l1";
import { BCWPMU01_QUIZA_ITEMS } from "./quiza";
import { BCWPMU01_QUIZB_ITEMS } from "./quizb";

export const BCWPMU01_META = {
  unitId: "bcwpmu01",
  unitSlug: "bcwpmu01",
  title: "Experimental Probability",
  outcome: "BC-10WPM-EXPERIMENTAL-PROBABILITY",
  badge: "Probability",
};

export const BCWPMU01_LESSONS: Lesson[] = [
  { id: "bcwpmu01-1", code: "L1", title: "Simulations and games: experimental vs theoretical probability", outcome: "BC-10WPM-EXPERIMENTAL-PROBABILITY" },
];

export interface BCWPMU01LessonData {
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

export const BCWPMU01_DATA: Record<string, BCWPMU01LessonData> = {
  "bcwpmu01-1": { goal: BCWPMU01L1_GOAL, vocab: BCWPMU01L1_VOCAB, teaching: BCWPMU01L1_TEACHING, items: BCWPMU01L1_ITEMS },
};

export const BCWPMU01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCWPMU01_QUIZA_ITEMS,
  B: BCWPMU01_QUIZB_ITEMS,
};

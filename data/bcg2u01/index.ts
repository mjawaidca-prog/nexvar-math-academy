// Unit BCG2U01 Likelihood: Familiar Life Events - lesson registry
// BC-only unit. BC Content (verbatim): G2 "likelihood of familiar life events"
// Elaborations: using comparative language (e.g., certain, uncertain; more,
// less, or equally likely).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG2U01L1_GOAL, BCG2U01L1_ITEMS, BCG2U01L1_TEACHING, BCG2U01L1_VOCAB } from "./l1";
import { BCG2U01_QUIZA_ITEMS } from "./quiza";
import { BCG2U01_QUIZB_ITEMS } from "./quizb";

export const BCG2U01_META = {
  unitId: "bcg2u01",
  unitSlug: "bcg2u01",
  title: "Likelihood: Familiar Life Events",
  outcome: "BC-2-LIKELIHOOD",
  badge: "Likelihood",
};

export const BCG2U01_LESSONS: Lesson[] = [
  { id: "bcg2u01-1", code: "L1", title: "Certain, uncertain, and equally likely: comparing chances in familiar events", outcome: "BC-2-LIKELIHOOD" },
];

export interface BCG2U01LessonData {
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

export const BCG2U01_DATA: Record<string, BCG2U01LessonData> = {
  "bcg2u01-1": { goal: BCG2U01L1_GOAL, vocab: BCG2U01L1_VOCAB, teaching: BCG2U01L1_TEACHING, items: BCG2U01L1_ITEMS },
};

export const BCG2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG2U01_QUIZA_ITEMS,
  B: BCG2U01_QUIZB_ITEMS,
};

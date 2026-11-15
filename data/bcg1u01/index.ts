// Unit BCG1U01 Likelihood: Everyday Events - lesson registry
// BC-only unit. BC Content (verbatim): G1 "likelihood of familiar life events"
// Elaborations: using the language of probability (e.g., never, sometimes,
// always, more likely, less likely).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG1U01L1_GOAL, BCG1U01L1_ITEMS, BCG1U01L1_TEACHING, BCG1U01L1_VOCAB } from "./l1";
import { BCG1U01_QUIZA_ITEMS } from "./quiza";
import { BCG1U01_QUIZB_ITEMS } from "./quizb";

export const BCG1U01_META = {
  unitId: "bcg1u01",
  unitSlug: "bcg1u01",
  title: "Likelihood: Everyday Events",
  outcome: "BC-1-LIKELIHOOD",
  badge: "Likelihood",
};

export const BCG1U01_LESSONS: Lesson[] = [
  { id: "bcg1u01-1", code: "L1", title: "Certain, impossible, more likely, less likely: talking about everyday events", outcome: "BC-1-LIKELIHOOD" },
];

export interface BCG1U01LessonData {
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

export const BCG1U01_DATA: Record<string, BCG1U01LessonData> = {
  "bcg1u01-1": { goal: BCG1U01L1_GOAL, vocab: BCG1U01L1_VOCAB, teaching: BCG1U01L1_TEACHING, items: BCG1U01L1_ITEMS },
};

export const BCG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG1U01_QUIZA_ITEMS,
  B: BCG1U01_QUIZB_ITEMS,
};

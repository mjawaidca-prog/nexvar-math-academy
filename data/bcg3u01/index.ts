// Unit BCG3U01 Likelihood: Simulated Events - lesson registry
// BC-only unit. BC Content (verbatim): G3 "likelihood of simulated events"
// Elaborations: using comparative language (e.g., certain, uncertain; more,
// less, or equally likely); developing an understanding of chance (e.g.,
// tossing a coin creates a 50-50 chance of landing a head or tail; drawing
// from a bag, using spinners, and rolling dice all simulate probability
// events).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG3U01L1_GOAL, BCG3U01L1_ITEMS, BCG3U01L1_TEACHING, BCG3U01L1_VOCAB } from "./l1";
import { BCG3U01_QUIZA_ITEMS } from "./quiza";
import { BCG3U01_QUIZB_ITEMS } from "./quizb";

export const BCG3U01_META = {
  unitId: "bcg3u01",
  unitSlug: "bcg3u01",
  title: "Likelihood: Simulated Events",
  outcome: "BC-3-LIKELIHOOD",
  badge: "Likelihood",
};

export const BCG3U01_LESSONS: Lesson[] = [
  { id: "bcg3u01-1", code: "L1", title: "Coins, spinners, dice and bags: simulating chance events", outcome: "BC-3-LIKELIHOOD" },
];

export interface BCG3U01LessonData {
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

export const BCG3U01_DATA: Record<string, BCG3U01LessonData> = {
  "bcg3u01-1": { goal: BCG3U01L1_GOAL, vocab: BCG3U01L1_VOCAB, teaching: BCG3U01L1_TEACHING, items: BCG3U01L1_ITEMS },
};

export const BCG3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG3U01_QUIZA_ITEMS,
  B: BCG3U01_QUIZB_ITEMS,
};

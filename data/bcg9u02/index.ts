// Unit BCG9U02 Statistics: Samples, Bias and Fair Data (BC Grade 9)
// BC Content statement: "statistics" (curriculum.gov.bc.ca, Grade 9) - population vs sample, bias, ethics, sampling

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG9U02L1_GOAL, BCG9U02L1_ITEMS, BCG9U02L1_TEACHING, BCG9U02L1_VOCAB } from "./l1";
import { BCG9U02_QUIZA_ITEMS } from "./quiza";
import { BCG9U02_QUIZB_ITEMS } from "./quizb";

export const BCG9U02_META = {
  unitId: "bcg9u02",
  unitSlug: "bcg9u02",
  title: "Statistics: Samples, Bias and Fair Data",
  outcome: "BC-9-STATS",
  badge: "Statistics",
};

export const BCG9U02_LESSONS: Lesson[] = [
  { id: "bcg9u02-1", code: "L1", title: "Population vs sample, sampling methods, bias and ethics", outcome: "BC-9-STATS" },
];

export interface BCG9U02LessonData {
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

export const BCG9U02_DATA: Record<string, BCG9U02LessonData> = {
  "bcg9u02-1": { goal: BCG9U02L1_GOAL, vocab: BCG9U02L1_VOCAB, teaching: BCG9U02L1_TEACHING, items: BCG9U02L1_ITEMS },
};

export const BCG9U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG9U02_QUIZA_ITEMS,
  B: BCG9U02_QUIZB_ITEMS,
};

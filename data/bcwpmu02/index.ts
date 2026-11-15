// Unit BCWPMU02 Central Tendency and Graphs (BC Workplace Mathematics 10)
// BC Content statements: "central tendency" + "create, interpret, and critique graphs" (curriculum.gov.bc.ca, Workplace Mathematics 10)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCWPMU02L1_GOAL, BCWPMU02L1_ITEMS, BCWPMU02L1_TEACHING, BCWPMU02L1_VOCAB } from "./l1";
import { BCWPMU02L2_GOAL, BCWPMU02L2_ITEMS, BCWPMU02L2_TEACHING, BCWPMU02L2_VOCAB } from "./l2";
import { BCWPMU02_QUIZA_ITEMS } from "./quiza";
import { BCWPMU02_QUIZB_ITEMS } from "./quizb";

export const BCWPMU02_META = {
  unitId: "bcwpmu02",
  unitSlug: "bcwpmu02",
  title: "Central Tendency and Graphs",
  outcome: "BC-10WPM-CT-GRAPH",
  badge: "Data & Graphs",
};

export const BCWPMU02_LESSONS: Lesson[] = [
  { id: "bcwpmu02-1", code: "L1", title: "Mean, median, mode and range in workplace data", outcome: "BC-10WPM-CT" },
  { id: "bcwpmu02-2", code: "L2", title: "Reading and critiquing graphs: histograms, circle graphs and infographics", outcome: "BC-10WPM-GRAPH" },
];

export interface BCWPMU02LessonData {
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

export const BCWPMU02_DATA: Record<string, BCWPMU02LessonData> = {
  "bcwpmu02-1": { goal: BCWPMU02L1_GOAL, vocab: BCWPMU02L1_VOCAB, teaching: BCWPMU02L1_TEACHING, items: BCWPMU02L1_ITEMS },
  "bcwpmu02-2": { goal: BCWPMU02L2_GOAL, vocab: BCWPMU02L2_VOCAB, teaching: BCWPMU02L2_TEACHING, items: BCWPMU02L2_ITEMS },
};

export const BCWPMU02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCWPMU02_QUIZA_ITEMS,
  B: BCWPMU02_QUIZB_ITEMS,
};

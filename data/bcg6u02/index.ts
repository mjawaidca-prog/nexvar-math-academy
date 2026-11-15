// Unit BCG6U02 Line Graphs - lesson registry
// BC-only unit. BC Content (verbatim): G6 "line graphs"
// Elaborations: table of values, data set; creating and interpreting a line
// graph from a given set of data.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG6U02L1_GOAL, BCG6U02L1_ITEMS, BCG6U02L1_TEACHING, BCG6U02L1_VOCAB } from "./l1";
import { BCG6U02L2_GOAL, BCG6U02L2_ITEMS, BCG6U02L2_TEACHING, BCG6U02L2_VOCAB } from "./l2";
import { BCG6U02_QUIZA_ITEMS } from "./quiza";
import { BCG6U02_QUIZB_ITEMS } from "./quizb";

export const BCG6U02_META = {
  unitId: "bcg6u02",
  unitSlug: "bcg6u02",
  title: "Line Graphs",
  outcome: "BC-6-LINE-GRAPHS",
  badge: "Line Graphs",
};

export const BCG6U02_LESSONS: Lesson[] = [
  { id: "bcg6u02-1", code: "L1", title: "Reading line graphs: values, rises, falls and flat parts", outcome: "BC-6-LINE-GRAPHS" },
  { id: "bcg6u02-2", code: "L2", title: "Creating line graphs from a table of values", outcome: "BC-6-LINE-GRAPHS" },
];

export interface BCG6U02LessonData {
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

export const BCG6U02_DATA: Record<string, BCG6U02LessonData> = {
  "bcg6u02-1": { goal: BCG6U02L1_GOAL, vocab: BCG6U02L1_VOCAB, teaching: BCG6U02L1_TEACHING, items: BCG6U02L1_ITEMS },
  "bcg6u02-2": { goal: BCG6U02L2_GOAL, vocab: BCG6U02L2_VOCAB, teaching: BCG6U02L2_TEACHING, items: BCG6U02L2_ITEMS },
};

export const BCG6U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG6U02_QUIZA_ITEMS,
  B: BCG6U02_QUIZB_ITEMS,
};

// Unit ONG8U02 Two-Variable Data and Scatter Plots - lesson registry
// ON-only unit. ON outcomes D1.1/D1.2/D1.3/D1.4 (Grade 8 Data).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U02L1_GOAL, ONG8U02L1_ITEMS, ONG8U02L1_TEACHING, ONG8U02L1_VOCAB } from "./l1";
import { ONG8U02L2_GOAL, ONG8U02L2_ITEMS, ONG8U02L2_TEACHING, ONG8U02L2_VOCAB } from "./l2";
import { ONG8U02L3_GOAL, ONG8U02L3_ITEMS, ONG8U02L3_TEACHING, ONG8U02L3_VOCAB } from "./l3";
import { ONG8U02L4_GOAL, ONG8U02L4_ITEMS, ONG8U02L4_TEACHING, ONG8U02L4_VOCAB } from "./l4";
import { ONG8U02_QUIZA_ITEMS } from "./quiza";
import { ONG8U02_QUIZB_ITEMS } from "./quizb";

export const ONG8U02_META = {
  unitId: "ong8u02",
  unitSlug: "ong8u02",
  title: "Two-Variable Data and Scatter Plots",
  outcome: "ON-D1.1/D1.2/D1.3/D1.4",
  badge: "Scatter Plotter",
};

export const ONG8U02_LESSONS: Lesson[] = [
  { id: "ong8u02-1", code: "L1", title: "One-variable or two-variable? Choosing the data you need", outcome: "ON-D1.1" },
  { id: "ong8u02-2", code: "L2", title: "Collecting two-variable data and building a table of values", outcome: "ON-D1.2" },
  { id: "ong8u02-3", code: "L3", title: "Scatter plots: choosing the graph and describing correlation", outcome: "ON-D1.3" },
  { id: "ong8u02-4", code: "L4", title: "Infographics: telling a story with a scatter plot", outcome: "ON-D1.4" },
];

export interface ONG8U02LessonData {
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

export const ONG8U02_DATA: Record<string, ONG8U02LessonData> = {
  "ong8u02-1": { goal: ONG8U02L1_GOAL, vocab: ONG8U02L1_VOCAB, teaching: ONG8U02L1_TEACHING, items: ONG8U02L1_ITEMS },
  "ong8u02-2": { goal: ONG8U02L2_GOAL, vocab: ONG8U02L2_VOCAB, teaching: ONG8U02L2_TEACHING, items: ONG8U02L2_ITEMS },
  "ong8u02-3": { goal: ONG8U02L3_GOAL, vocab: ONG8U02L3_VOCAB, teaching: ONG8U02L3_TEACHING, items: ONG8U02L3_ITEMS },
  "ong8u02-4": { goal: ONG8U02L4_GOAL, vocab: ONG8U02L4_VOCAB, teaching: ONG8U02L4_TEACHING, items: ONG8U02L4_ITEMS },
};

export const ONG8U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U02_QUIZA_ITEMS,
  B: ONG8U02_QUIZB_ITEMS,
};

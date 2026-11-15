// Unit BCG3U02 Measurement: Capacity, Mass and Area (BC Grade 3)
// BC Content statement: "measurement, using standard units" (curriculum.gov.bc.ca, Grade 3)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG3U02L1_GOAL, BCG3U02L1_ITEMS, BCG3U02L1_TEACHING, BCG3U02L1_VOCAB } from "./l1";
import { BCG3U02L2_GOAL, BCG3U02L2_ITEMS, BCG3U02L2_TEACHING, BCG3U02L2_VOCAB } from "./l2";
import { BCG3U02L3_GOAL, BCG3U02L3_ITEMS, BCG3U02L3_TEACHING, BCG3U02L3_VOCAB } from "./l3";
import { BCG3U02_QUIZA_ITEMS } from "./quiza";
import { BCG3U02_QUIZB_ITEMS } from "./quizb";

export const BCG3U02_META = {
  unitId: "bcg3u02",
  unitSlug: "bcg3u02",
  title: "Measurement: Capacity, Mass and Area",
  outcome: "BC-3-MEAS",
  badge: "Measurement",
};

export const BCG3U02_LESSONS: Lesson[] = [
  { id: "bcg3u02-1", code: "L1", title: "Capacity: millilitres and litres", outcome: "BC-3-MEAS" },
  { id: "bcg3u02-2", code: "L2", title: "Mass: grams and kilograms", outcome: "BC-3-MEAS" },
  { id: "bcg3u02-3", code: "L3", title: "Area in square units", outcome: "BC-3-MEAS" },
];

export interface BCG3U02LessonData {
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

export const BCG3U02_DATA: Record<string, BCG3U02LessonData> = {
  "bcg3u02-1": { goal: BCG3U02L1_GOAL, vocab: BCG3U02L1_VOCAB, teaching: BCG3U02L1_TEACHING, items: BCG3U02L1_ITEMS },
  "bcg3u02-2": { goal: BCG3U02L2_GOAL, vocab: BCG3U02L2_VOCAB, teaching: BCG3U02L2_TEACHING, items: BCG3U02L2_ITEMS },
  "bcg3u02-3": { goal: BCG3U02L3_GOAL, vocab: BCG3U02L3_VOCAB, teaching: BCG3U02L3_TEACHING, items: BCG3U02L3_ITEMS },
};

export const BCG3U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG3U02_QUIZA_ITEMS,
  B: BCG3U02_QUIZB_ITEMS,
};

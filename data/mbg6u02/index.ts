// Unit MBG6U02 Design by Transformation - lesson registry
// MB-only unit. MB outcome 6.SS.7 (verbatim): "Perform a combination of
// successive transformations of 2-D shapes to create a design, and identify
// and describe the transformations." Also serves 6.SS.6 secondarily.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG6U02L1_GOAL, MBG6U02L1_ITEMS, MBG6U02L1_TEACHING, MBG6U02L1_VOCAB } from "./l1";
import { MBG6U02_QUIZA_ITEMS } from "./quiza";
import { MBG6U02_QUIZB_ITEMS } from "./quizb";

export const MBG6U02_META = {
  unitId: "mbg6u02",
  unitSlug: "mbg6u02",
  title: "Design by Transformation",
  outcome: "MB-6.SS.7",
  badge: "Design Maker",
};

export const MBG6U02_LESSONS: Lesson[] = [
  { id: "mbg6u02-1", code: "L1", title: "Combine transformations to make a design", outcome: "MB-6.SS.7" },
];

export interface MBG6U02LessonData {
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

export const MBG6U02_DATA: Record<string, MBG6U02LessonData> = {
  "mbg6u02-1": { goal: MBG6U02L1_GOAL, vocab: MBG6U02L1_VOCAB, teaching: MBG6U02L1_TEACHING, items: MBG6U02L1_ITEMS },
};

export const MBG6U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG6U02_QUIZA_ITEMS,
  B: MBG6U02_QUIZB_ITEMS,
};

// Unit MBG2U02 Turning Doesn't Change It - lesson registry
// MB-only unit. MB outcome 2.SS.5 (verbatim): "Demonstrate that changing
// the orientation of an object does not alter the measurements of its
// attributes."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG2U02L1_GOAL, MBG2U02L1_ITEMS, MBG2U02L1_TEACHING, MBG2U02L1_VOCAB } from "./l1";
import { MBG2U02_QUIZA_ITEMS } from "./quiza";
import { MBG2U02_QUIZB_ITEMS } from "./quizb";

export const MBG2U02_META = {
  unitId: "mbg2u02",
  unitSlug: "mbg2u02",
  title: "Turning Doesn't Change It",
  outcome: "MB-2.SS.5",
  badge: "Measure Keeper",
};

export const MBG2U02_LESSONS: Lesson[] = [
  { id: "mbg2u02-1", code: "L1", title: "Turn it, tilt it, flip it - the measure stays the same", outcome: "MB-2.SS.5" },
];

export interface MBG2U02LessonData {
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

export const MBG2U02_DATA: Record<string, MBG2U02LessonData> = {
  "mbg2u02-1": { goal: MBG2U02L1_GOAL, vocab: MBG2U02L1_VOCAB, teaching: MBG2U02L1_TEACHING, items: MBG2U02L1_ITEMS },
};

export const MBG2U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG2U02_QUIZA_ITEMS,
  B: MBG2U02_QUIZB_ITEMS,
};

// Unit MBG1U01 Shapes in Our Environment - lesson registry
// MB-only unit. MB outcome 1.SS.4 (verbatim): "Compare 2-D shapes to parts
// of 3-D objects in the environment."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG1U01L1_GOAL, MBG1U01L1_ITEMS, MBG1U01L1_TEACHING, MBG1U01L1_VOCAB } from "./l1";
import { MBG1U01_QUIZA_ITEMS } from "./quiza";
import { MBG1U01_QUIZB_ITEMS } from "./quizb";

export const MBG1U01_META = {
  unitId: "mbg1u01",
  unitSlug: "mbg1u01",
  title: "Shapes in Our Environment",
  outcome: "MB-1.SS.4",
  badge: "Shape Spotter",
};

export const MBG1U01_LESSONS: Lesson[] = [
  { id: "mbg1u01-1", code: "L1", title: "Flat parts of objects match 2-D shapes", outcome: "MB-1.SS.4" },
];

export interface MBG1U01LessonData {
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

export const MBG1U01_DATA: Record<string, MBG1U01LessonData> = {
  "mbg1u01-1": { goal: MBG1U01L1_GOAL, vocab: MBG1U01L1_VOCAB, teaching: MBG1U01L1_TEACHING, items: MBG1U01L1_ITEMS },
};

export const MBG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG1U01_QUIZA_ITEMS,
  B: MBG1U01_QUIZB_ITEMS,
};

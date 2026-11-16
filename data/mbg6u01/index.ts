// Unit MBG6U01 Big Numbers, Real Tools - lesson registry
// MB-only unit. MB outcome 6.N.2 (verbatim): "Solve problems involving
// large numbers, using technology."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG6U01L1_GOAL, MBG6U01L1_ITEMS, MBG6U01L1_TEACHING, MBG6U01L1_VOCAB } from "./l1";
import { MBG6U01_QUIZA_ITEMS } from "./quiza";
import { MBG6U01_QUIZB_ITEMS } from "./quizb";

export const MBG6U01_META = {
  unitId: "mbg6u01",
  unitSlug: "mbg6u01",
  title: "Big Numbers, Real Tools",
  outcome: "MB-6.N.2",
  badge: "Big Number Pro",
};

export const MBG6U01_LESSONS: Lesson[] = [
  { id: "mbg6u01-1", code: "L1", title: "Large numbers with a calculator: choose, enter, check", outcome: "MB-6.N.2" },
];

export interface MBG6U01LessonData {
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

export const MBG6U01_DATA: Record<string, MBG6U01LessonData> = {
  "mbg6u01-1": { goal: MBG6U01L1_GOAL, vocab: MBG6U01L1_VOCAB, teaching: MBG6U01L1_TEACHING, items: MBG6U01L1_ITEMS },
};

export const MBG6U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG6U01_QUIZA_ITEMS,
  B: MBG6U01_QUIZB_ITEMS,
};

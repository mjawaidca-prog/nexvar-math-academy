// Unit MBG4U01 Reproduce the Pattern - lesson registry
// MB-only unit. MB outcome 4.PR.2 (verbatim): "Reproduce a pattern
// shown in a table or chart using concrete materials."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG4U01L1_GOAL, MBG4U01L1_ITEMS, MBG4U01L1_TEACHING, MBG4U01L1_VOCAB } from "./l1";
import { MBG4U01_QUIZA_ITEMS } from "./quiza";
import { MBG4U01_QUIZB_ITEMS } from "./quizb";

export const MBG4U01_META = {
  unitId: "mbg4u01",
  unitSlug: "mbg4u01",
  title: "Reproduce the Pattern",
  outcome: "MB-4.PR.2",
  badge: "Pattern Builder",
};

export const MBG4U01_LESSONS: Lesson[] = [
  { id: "mbg4u01-1", code: "L1", title: "Reproduce a pattern from a table or chart using concrete materials", outcome: "MB-4.PR.2" },
];

export interface MBG4U01LessonData {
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

export const MBG4U01_DATA: Record<string, MBG4U01LessonData> = {
  "mbg4u01-1": { goal: MBG4U01L1_GOAL, vocab: MBG4U01L1_VOCAB, teaching: MBG4U01L1_TEACHING, items: MBG4U01L1_ITEMS },
};

export const MBG4U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG4U01_QUIZA_ITEMS,
  B: MBG4U01_QUIZB_ITEMS,
};

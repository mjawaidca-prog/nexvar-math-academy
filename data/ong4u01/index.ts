// Unit ONG4U01 Coding: Nested Events and Changes - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 4 Coding): sequential,
// concurrent, repeating, and nested events.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG4U01L1_GOAL, ONG4U01L1_ITEMS, ONG4U01L1_TEACHING, ONG4U01L1_VOCAB } from "./l1";
import { ONG4U01L2_GOAL, ONG4U01L2_ITEMS, ONG4U01L2_TEACHING, ONG4U01L2_VOCAB } from "./l2";
import { ONG4U01_QUIZA_ITEMS } from "./quiza";
import { ONG4U01_QUIZB_ITEMS } from "./quizb";

export const ONG4U01_META = {
  unitId: "ong4u01",
  unitSlug: "ong4u01",
  title: "Coding: Nested Events and Changes",
  outcome: "ON-C3.1/C3.2",
  badge: "Code Changer",
};

export const ONG4U01_LESSONS: Lesson[] = [
  { id: "ong4u01-1", code: "L1", title: "Nested events: a loop inside a loop", outcome: "ON-C3.1" },
  { id: "ong4u01-2", code: "L2", title: "Read and change nested code", outcome: "ON-C3.2" },
];

export interface ONG4U01LessonData {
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

export const ONG4U01_DATA: Record<string, ONG4U01LessonData> = {
  "ong4u01-1": { goal: ONG4U01L1_GOAL, vocab: ONG4U01L1_VOCAB, teaching: ONG4U01L1_TEACHING, items: ONG4U01L1_ITEMS },
  "ong4u01-2": { goal: ONG4U01L2_GOAL, vocab: ONG4U01L2_VOCAB, teaching: ONG4U01L2_TEACHING, items: ONG4U01L2_ITEMS },
};

export const ONG4U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG4U01_QUIZA_ITEMS,
  B: ONG4U01_QUIZB_ITEMS,
};

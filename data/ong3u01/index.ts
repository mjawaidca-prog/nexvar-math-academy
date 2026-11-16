// Unit ONG3U01 Coding: Loops and Repeating Events - lesson registry
// ON-only unit. ON outcomes C3.1/C3.2 (Grade 3 Coding): sequential,
// concurrent, and repeating events.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG3U01L1_GOAL, ONG3U01L1_ITEMS, ONG3U01L1_TEACHING, ONG3U01L1_VOCAB } from "./l1";
import { ONG3U01L2_GOAL, ONG3U01L2_ITEMS, ONG3U01L2_TEACHING, ONG3U01L2_VOCAB } from "./l2";
import { ONG3U01_QUIZA_ITEMS } from "./quiza";
import { ONG3U01_QUIZB_ITEMS } from "./quizb";

export const ONG3U01_META = {
  unitId: "ong3u01",
  unitSlug: "ong3u01",
  title: "Coding: Loops and Repeating Events",
  outcome: "ON-C3.1/C3.2",
  badge: "Loop Coder",
};

export const ONG3U01_LESSONS: Lesson[] = [
  { id: "ong3u01-1", code: "L1", title: "Repeating events: using a repeat loop", outcome: "ON-C3.1" },
  { id: "ong3u01-2", code: "L2", title: "Read and change code with repeat loops", outcome: "ON-C3.2" },
];

export interface ONG3U01LessonData {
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

export const ONG3U01_DATA: Record<string, ONG3U01LessonData> = {
  "ong3u01-1": { goal: ONG3U01L1_GOAL, vocab: ONG3U01L1_VOCAB, teaching: ONG3U01L1_TEACHING, items: ONG3U01L1_ITEMS },
  "ong3u01-2": { goal: ONG3U01L2_GOAL, vocab: ONG3U01L2_VOCAB, teaching: ONG3U01L2_TEACHING, items: ONG3U01L2_ITEMS },
};

export const ONG3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG3U01_QUIZA_ITEMS,
  B: ONG3U01_QUIZB_ITEMS,
};

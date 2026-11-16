// Unit ONG2U04 Maps and Positions - lesson registry
// ON-only unit. ON expectations E1.4 (verbatim): "create and interpret
// simple maps of familiar places" and E1.5 (verbatim): "describe the
// relative positions of several objects and the movements needed to get
// from one object to another."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG2U04L1_GOAL, ONG2U04L1_ITEMS, ONG2U04L1_TEACHING, ONG2U04L1_VOCAB } from "./l1";
import { ONG2U04_QUIZA_ITEMS } from "./quiza";
import { ONG2U04_QUIZB_ITEMS } from "./quizb";

export const ONG2U04_META = {
  unitId: "ong2u04",
  unitSlug: "ong2u04",
  title: "Maps and Positions",
  outcome: "ON-E1.4/E1.5",
  badge: "Map Maker",
};

export const ONG2U04_LESSONS: Lesson[] = [
  { id: "ong2u04-1", code: "L1", title: "Read simple maps and describe positions and movements", outcome: "ON-E1.4" },
];

export interface ONG2U04LessonData {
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

export const ONG2U04_DATA: Record<string, ONG2U04LessonData> = {
  "ong2u04-1": { goal: ONG2U04L1_GOAL, vocab: ONG2U04L1_VOCAB, teaching: ONG2U04L1_TEACHING, items: ONG2U04L1_ITEMS },
};

export const ONG2U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG2U04_QUIZA_ITEMS,
  B: ONG2U04_QUIZB_ITEMS,
};

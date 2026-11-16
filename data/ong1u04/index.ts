// Unit ONG1U04 Directions and Positions - lesson registry
// ON-only unit. ON expectation E1.5 (verbatim): "give and follow directions
// for moving from one location to another."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG1U04L1_GOAL, ONG1U04L1_ITEMS, ONG1U04L1_TEACHING, ONG1U04L1_VOCAB } from "./l1";
import { ONG1U04_QUIZA_ITEMS } from "./quiza";
import { ONG1U04_QUIZB_ITEMS } from "./quizb";

export const ONG1U04_META = {
  unitId: "ong1u04",
  unitSlug: "ong1u04",
  title: "Directions and Positions",
  outcome: "ON-E1.5",
  badge: "Navigator",
};

export const ONG1U04_LESSONS: Lesson[] = [
  { id: "ong1u04-1", code: "L1", title: "Give and follow directions: moving from place to place", outcome: "ON-E1.5" },
];

export interface ONG1U04LessonData {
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

export const ONG1U04_DATA: Record<string, ONG1U04LessonData> = {
  "ong1u04-1": { goal: ONG1U04L1_GOAL, vocab: ONG1U04L1_VOCAB, teaching: ONG1U04L1_TEACHING, items: ONG1U04L1_ITEMS },
};

export const ONG1U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG1U04_QUIZA_ITEMS,
  B: ONG1U04_QUIZB_ITEMS,
};

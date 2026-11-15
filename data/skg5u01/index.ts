// Unit SKG5U01 Double Bar Graphs - lesson registry
// SK-only unit. SK outcome SP5.2 (verbatim): "Construct and interpret
// double bar graphs to draw conclusions."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { SKG5U01L1_GOAL, SKG5U01L1_ITEMS, SKG5U01L1_TEACHING, SKG5U01L1_VOCAB } from "./l1";
import { SKG5U01L2_GOAL, SKG5U01L2_ITEMS, SKG5U01L2_TEACHING, SKG5U01L2_VOCAB } from "./l2";
import { SKG5U01_QUIZA_ITEMS } from "./quiza";
import { SKG5U01_QUIZB_ITEMS } from "./quizb";

export const SKG5U01_META = {
  unitId: "skg5u01",
  unitSlug: "skg5u01",
  title: "Double Bar Graphs",
  outcome: "SK-SP5.2",
  badge: "Data",
};

export const SKG5U01_LESSONS: Lesson[] = [
  { id: "skg5u01-1", code: "L1", title: "Read a double bar graph: pairs, legends and scales", outcome: "SK-SP5.2" },
  { id: "skg5u01-2", code: "L2", title: "Build a double bar graph and draw conclusions", outcome: "SK-SP5.2" },
];

export interface SKG5U01LessonData {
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

export const SKG5U01_DATA: Record<string, SKG5U01LessonData> = {
  "skg5u01-1": { goal: SKG5U01L1_GOAL, vocab: SKG5U01L1_VOCAB, teaching: SKG5U01L1_TEACHING, items: SKG5U01L1_ITEMS },
  "skg5u01-2": { goal: SKG5U01L2_GOAL, vocab: SKG5U01L2_VOCAB, teaching: SKG5U01L2_TEACHING, items: SKG5U01L2_ITEMS },
};

export const SKG5U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: SKG5U01_QUIZA_ITEMS,
  B: SKG5U01_QUIZB_ITEMS,
};

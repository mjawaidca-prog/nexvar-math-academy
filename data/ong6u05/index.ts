// Unit ONG6U05 Building from Views - lesson registry
// ON-only unit. ON expectation E1.2 (verbatim): "construct
// three-dimensional objects when given their top, front, and side
// views."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG6U05L1_GOAL, ONG6U05L1_ITEMS, ONG6U05L1_TEACHING, ONG6U05L1_VOCAB } from "./l1";
import { ONG6U05_QUIZA_ITEMS } from "./quiza";
import { ONG6U05_QUIZB_ITEMS } from "./quizb";

export const ONG6U05_META = {
  unitId: "ong6u05",
  unitSlug: "ong6u05",
  title: "Building from Views",
  outcome: "ON-E1.2",
  badge: "Builder",
};

export const ONG6U05_LESSONS: Lesson[] = [
  { id: "ong6u05-1", code: "L1", title: "Count and construct objects from top, front and side views", outcome: "ON-E1.2" },
];

export interface ONG6U05LessonData {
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

export const ONG6U05_DATA: Record<string, ONG6U05LessonData> = {
  "ong6u05-1": { goal: ONG6U05L1_GOAL, vocab: ONG6U05L1_VOCAB, teaching: ONG6U05L1_TEACHING, items: ONG6U05L1_ITEMS },
};

export const ONG6U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG6U05_QUIZA_ITEMS,
  B: ONG6U05_QUIZB_ITEMS,
};

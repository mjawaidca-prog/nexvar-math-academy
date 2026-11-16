// Unit ONG5U05 Views of 3-D Objects - lesson registry
// ON-only unit. ON expectation E1.3 (verbatim): "draw top, front, and
// side views of objects, and match drawings with objects."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG5U05L1_GOAL, ONG5U05L1_ITEMS, ONG5U05L1_TEACHING, ONG5U05L1_VOCAB } from "./l1";
import { ONG5U05_QUIZA_ITEMS } from "./quiza";
import { ONG5U05_QUIZB_ITEMS } from "./quizb";

export const ONG5U05_META = {
  unitId: "ong5u05",
  unitSlug: "ong5u05",
  title: "Views of 3-D Objects",
  outcome: "ON-E1.3",
  badge: "View Finder",
};

export const ONG5U05_LESSONS: Lesson[] = [
  { id: "ong5u05-1", code: "L1", title: "Top, front and side views as block grids", outcome: "ON-E1.3" },
];

export interface ONG5U05LessonData {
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

export const ONG5U05_DATA: Record<string, ONG5U05LessonData> = {
  "ong5u05-1": { goal: ONG5U05L1_GOAL, vocab: ONG5U05L1_VOCAB, teaching: ONG5U05L1_TEACHING, items: ONG5U05L1_ITEMS },
};

export const ONG5U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG5U05_QUIZA_ITEMS,
  B: ONG5U05_QUIZB_ITEMS,
};

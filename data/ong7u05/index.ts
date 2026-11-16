// Unit ONG7U05 Views and Perspective - lesson registry
// ON-only unit. ON expectation E1.2 (verbatim): "draw top, front, and
// side views, as well as perspective views, of objects and physical
// spaces, using appropriate scales."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG7U05L1_GOAL, ONG7U05L1_ITEMS, ONG7U05L1_TEACHING, ONG7U05L1_VOCAB } from "./l1";
import { ONG7U05_QUIZA_ITEMS } from "./quiza";
import { ONG7U05_QUIZB_ITEMS } from "./quizb";

export const ONG7U05_META = {
  unitId: "ong7u05",
  unitSlug: "ong7u05",
  title: "Views and Perspective",
  outcome: "ON-E1.2",
  badge: "View Finder",
};

export const ONG7U05_LESSONS: Lesson[] = [
  { id: "ong7u05-1", code: "L1", title: "How views change with viewpoint; perspective views and scale", outcome: "ON-E1.2" },
];

export interface ONG7U05LessonData {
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

export const ONG7U05_DATA: Record<string, ONG7U05LessonData> = {
  "ong7u05-1": { goal: ONG7U05L1_GOAL, vocab: ONG7U05L1_VOCAB, teaching: ONG7U05L1_TEACHING, items: ONG7U05L1_ITEMS },
};

export const ONG7U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG7U05_QUIZA_ITEMS,
  B: ONG7U05_QUIZB_ITEMS,
};

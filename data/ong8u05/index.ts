// Unit ONG8U05 Giant and Tiny Metric Units - lesson registry
// ON-only unit. ON expectation E2.1 (verbatim): "represent very large
// (mega, giga, tera) and very small (micro, nano, pico) metric units
// using models, base ten relationships, and exponential notation."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U05L1_GOAL, ONG8U05L1_ITEMS, ONG8U05L1_TEACHING, ONG8U05L1_VOCAB } from "./l1";
import { ONG8U05_QUIZA_ITEMS } from "./quiza";
import { ONG8U05_QUIZB_ITEMS } from "./quizb";

export const ONG8U05_META = {
  unitId: "ong8u05",
  unitSlug: "ong8u05",
  title: "Giant and Tiny Metric Units",
  outcome: "ON-E2.1",
  badge: "Metric Master",
};

export const ONG8U05_LESSONS: Lesson[] = [
  { id: "ong8u05-1", code: "L1", title: "Mega, giga, tera and micro, nano, pico: powers of ten", outcome: "ON-E2.1" },
];

export interface ONG8U05LessonData {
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

export const ONG8U05_DATA: Record<string, ONG8U05LessonData> = {
  "ong8u05-1": { goal: ONG8U05L1_GOAL, vocab: ONG8U05L1_VOCAB, teaching: ONG8U05L1_TEACHING, items: ONG8U05L1_ITEMS },
};

export const ONG8U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U05_QUIZA_ITEMS,
  B: ONG8U05_QUIZB_ITEMS,
};

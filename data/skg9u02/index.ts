// Unit SKG9U02 Probability in Society - lesson registry
// SK-only unit. SK outcome SP9.3 (verbatim): "Demonstrate an understanding
// of the role of probability in society."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { SKG9U02L1_GOAL, SKG9U02L1_ITEMS, SKG9U02L1_TEACHING, SKG9U02L1_VOCAB } from "./l1";
import { SKG9U02L2_GOAL, SKG9U02L2_ITEMS, SKG9U02L2_TEACHING, SKG9U02L2_VOCAB } from "./l2";
import { SKG9U02_QUIZA_ITEMS } from "./quiza";
import { SKG9U02_QUIZB_ITEMS } from "./quizb";

export const SKG9U02_META = {
  unitId: "skg9u02",
  unitSlug: "skg9u02",
  title: "Probability in Society",
  outcome: "SK-SP9.3",
  badge: "Probability",
};

export const SKG9U02_LESSONS: Lesson[] = [
  { id: "skg9u02-1", code: "L1", title: "What a quoted probability really means", outcome: "SK-SP9.3" },
  { id: "skg9u02-2", code: "L2", title: "One probability, two stories: framing and decisions", outcome: "SK-SP9.3" },
];

export interface SKG9U02LessonData {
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

export const SKG9U02_DATA: Record<string, SKG9U02LessonData> = {
  "skg9u02-1": { goal: SKG9U02L1_GOAL, vocab: SKG9U02L1_VOCAB, teaching: SKG9U02L1_TEACHING, items: SKG9U02L1_ITEMS },
  "skg9u02-2": { goal: SKG9U02L2_GOAL, vocab: SKG9U02L2_VOCAB, teaching: SKG9U02L2_TEACHING, items: SKG9U02L2_ITEMS },
};

export const SKG9U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: SKG9U02_QUIZA_ITEMS,
  B: SKG9U02_QUIZB_ITEMS,
};

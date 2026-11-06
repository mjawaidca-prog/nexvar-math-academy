// Unit G9U06 Surface Area & Volume of Composite Solids - lesson registry
// Data transcribed from curriculum/content/G9U06-composite-solids.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U06L1_GOAL, G9U06L1_ITEMS, G9U06L1_TEACHING, G9U06L1_VOCAB } from "./l1";
import { G9U06L2_GOAL, G9U06L2_ITEMS, G9U06L2_TEACHING, G9U06L2_VOCAB } from "./l2";
import { G9U06L3_GOAL, G9U06L3_ITEMS, G9U06L3_TEACHING, G9U06L3_VOCAB } from "./l3";
import { G9U06L4_GOAL, G9U06L4_ITEMS, G9U06L4_TEACHING, G9U06L4_VOCAB } from "./l4";
import { G9U06_QUIZA_ITEMS } from "./quiza";
import { G9U06_QUIZB_ITEMS } from "./quizb";

export const G9U06_META = {
  unitId: "g9u06",
  unitSlug: "g9u06",
  title: "Surface Area & Volume of Composite Solids",
  outcome: "AB-G9-9M2.1/9M2.2",
  badge: "Composite Solids",
};

export const G9U06_LESSONS: Lesson[] = [
  { id: "g9u06-1", code: "L1", title: "Surface area of right composite 3-D shapes (decompose and add)", outcome: "AB-G9-9M2.1" },
  { id: "g9u06-2", code: "L2", title: "Volume of right composite 3-D shapes (formulas given)", outcome: "AB-G9-9M2.1" },
  { id: "g9u06-3", code: "L3", title: "How surface area and volume relate when a shape changes", outcome: "AB-G9-9M2.2" },
  { id: "g9u06-4", code: "L4", title: "Composite solids clinic", outcome: "AB-G9-9M2.1/9M2.2" },
];

export interface G9U06LessonData {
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

export const G9U06_DATA: Record<string, G9U06LessonData> = {
  "g9u06-1": { goal: G9U06L1_GOAL, vocab: G9U06L1_VOCAB, teaching: G9U06L1_TEACHING, items: G9U06L1_ITEMS },
  "g9u06-2": { goal: G9U06L2_GOAL, vocab: G9U06L2_VOCAB, teaching: G9U06L2_TEACHING, items: G9U06L2_ITEMS },
  "g9u06-3": { goal: G9U06L3_GOAL, vocab: G9U06L3_VOCAB, teaching: G9U06L3_TEACHING, items: G9U06L3_ITEMS },
  "g9u06-4": { goal: G9U06L4_GOAL, vocab: G9U06L4_VOCAB, teaching: G9U06L4_TEACHING, items: G9U06L4_ITEMS },
};

export const G9U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U06_QUIZA_ITEMS,
  B: G9U06_QUIZB_ITEMS,
};

// Unit G9U08 Statistics: Spread - lesson registry
// Data transcribed from curriculum/content/G9U08-spread.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U08L1_GOAL, G9U08L1_ITEMS, G9U08L1_TEACHING, G9U08L1_VOCAB } from "./l1";
import { G9U08L2_GOAL, G9U08L2_ITEMS, G9U08L2_TEACHING, G9U08L2_VOCAB } from "./l2";
import { G9U08L3_GOAL, G9U08L3_ITEMS, G9U08L3_TEACHING, G9U08L3_VOCAB } from "./l3";
import { G9U08L4_GOAL, G9U08L4_ITEMS, G9U08L4_TEACHING, G9U08L4_VOCAB } from "./l4";
import { G9U08_QUIZA_ITEMS } from "./quiza";
import { G9U08_QUIZB_ITEMS } from "./quizb";

export const G9U08_META = {
  unitId: "g9u08",
  unitSlug: "g9u08",
  title: "Statistics: Spread",
  outcome: "AB-G9-9ST1",
  badge: "Spread & Box Plots",
};

export const G9U08_LESSONS: Lesson[] = [
  { id: "g9u08-1", code: "L1", title: "The five-number summary", outcome: "AB-G9-9ST1" },
  { id: "g9u08-2", code: "L2", title: "Interquartile range and the 1.5 x IQR outlier rule", outcome: "AB-G9-9ST1" },
  { id: "g9u08-3", code: "L3", title: "Box plots: building and reading", outcome: "AB-G9-9ST1" },
  { id: "g9u08-4", code: "L4", title: "Comparing distributions by spread: clinic", outcome: "AB-G9-9ST1" },
];

export interface G9U08LessonData {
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

export const G9U08_DATA: Record<string, G9U08LessonData> = {
  "g9u08-1": { goal: G9U08L1_GOAL, vocab: G9U08L1_VOCAB, teaching: G9U08L1_TEACHING, items: G9U08L1_ITEMS },
  "g9u08-2": { goal: G9U08L2_GOAL, vocab: G9U08L2_VOCAB, teaching: G9U08L2_TEACHING, items: G9U08L2_ITEMS },
  "g9u08-3": { goal: G9U08L3_GOAL, vocab: G9U08L3_VOCAB, teaching: G9U08L3_TEACHING, items: G9U08L3_ITEMS },
  "g9u08-4": { goal: G9U08L4_GOAL, vocab: G9U08L4_VOCAB, teaching: G9U08L4_TEACHING, items: G9U08L4_ITEMS },
};

export const G9U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U08_QUIZA_ITEMS,
  B: G9U08_QUIZB_ITEMS,
};

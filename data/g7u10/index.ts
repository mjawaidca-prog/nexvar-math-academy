// Unit G7U10 Probability - lesson registry
// Data transcribed from curriculum/content/G7U10-L1..L4 and G7U10-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U10L1_GOAL, G7U10L1_ITEMS, G7U10L1_TEACHING, G7U10L1_VOCAB } from "./l1";
import { G7U10L2_GOAL, G7U10L2_ITEMS, G7U10L2_TEACHING, G7U10L2_VOCAB } from "./l2";
import { G7U10L3_GOAL, G7U10L3_ITEMS, G7U10L3_TEACHING, G7U10L3_VOCAB } from "./l3";
import { G7U10L4_GOAL, G7U10L4_ITEMS, G7U10L4_TEACHING, G7U10L4_VOCAB } from "./l4";
import { G7U10_QUIZA_ITEMS } from "./quiza";
import { G7U10_QUIZB_ITEMS } from "./quizb";

export const G7U10_META = {
  unitId: "g7u10",
  unitSlug: "g7u10",
  title: "Probability",
  outcome: "AB-G7-SP4/SP5/SP6",
  badge: "Probability",
};

export const G7U10_LESSONS: Lesson[] = [
  { id: "g7u10-1", code: "L1", title: "Expressing probability: ratio, fraction, percent", outcome: "AB-G7-SP4" },
  { id: "g7u10-2", code: "L2", title: "Sample space for two independent events", outcome: "AB-G7-SP5" },
  { id: "g7u10-3", code: "L3", title: "Theoretical probability: tree diagrams and tables", outcome: "AB-G7-SP6" },
  { id: "g7u10-4", code: "L4", title: "Experimental vs theoretical probability", outcome: "AB-G7-SP6" },
];

export interface G7U10LessonData {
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
    };
  };
  items: PracticeItem[];
}

export const G7U10_DATA: Record<string, G7U10LessonData> = {
  "g7u10-1": { goal: G7U10L1_GOAL, vocab: G7U10L1_VOCAB, teaching: G7U10L1_TEACHING, items: G7U10L1_ITEMS },
  "g7u10-2": { goal: G7U10L2_GOAL, vocab: G7U10L2_VOCAB, teaching: G7U10L2_TEACHING, items: G7U10L2_ITEMS },
  "g7u10-3": { goal: G7U10L3_GOAL, vocab: G7U10L3_VOCAB, teaching: G7U10L3_TEACHING, items: G7U10L3_ITEMS },
  "g7u10-4": { goal: G7U10L4_GOAL, vocab: G7U10L4_VOCAB, teaching: G7U10L4_TEACHING, items: G7U10L4_ITEMS },
};

export const G7U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U10_QUIZA_ITEMS,
  B: G7U10_QUIZB_ITEMS,
};

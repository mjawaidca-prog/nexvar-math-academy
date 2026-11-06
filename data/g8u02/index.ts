// Unit G8U02 Irrational Numbers & Square Roots - lesson registry
// Data transcribed from curriculum/content/G8U02-roots-irrationals.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U02L1_GOAL, G8U02L1_ITEMS, G8U02L1_TEACHING, G8U02L1_VOCAB } from "./l1";
import { G8U02L2_GOAL, G8U02L2_ITEMS, G8U02L2_TEACHING, G8U02L2_VOCAB } from "./l2";
import { G8U02L3_GOAL, G8U02L3_ITEMS, G8U02L3_TEACHING, G8U02L3_VOCAB } from "./l3";
import { G8U02L4_GOAL, G8U02L4_ITEMS, G8U02L4_TEACHING, G8U02L4_VOCAB } from "./l4";
import { G8U02_QUIZA_ITEMS } from "./quiza";
import { G8U02_QUIZB_ITEMS } from "./quizb";

export const G8U02_META = {
  unitId: "g8u02",
  unitSlug: "g8u02",
  title: "Irrational Numbers & Square Roots",
  outcome: "AB-G8-8N1.2/8N3",
  badge: "Roots & Irrationals",
};

export const G8U02_LESSONS: Lesson[] = [
  { id: "g8u02-1", code: "L1", title: "Irrational Numbers; the Density of the Number Line", outcome: "AB-G8-8N1.2" },
  { id: "g8u02-2", code: "L2", title: "Perfect Squares and Square Roots (within 144)", outcome: "AB-G8-8N3" },
  { id: "g8u02-3", code: "L3", title: "Approximating Square Roots of Non-Perfect Squares (within 144)", outcome: "AB-G8-8N3" },
  { id: "g8u02-4", code: "L4", title: "Roots and Irrationals Clinic", outcome: "AB-G8-8N1.2/8N3" },
];

export interface G8U02LessonData {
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

export const G8U02_DATA: Record<string, G8U02LessonData> = {
  "g8u02-1": { goal: G8U02L1_GOAL, vocab: G8U02L1_VOCAB, teaching: G8U02L1_TEACHING, items: G8U02L1_ITEMS },
  "g8u02-2": { goal: G8U02L2_GOAL, vocab: G8U02L2_VOCAB, teaching: G8U02L2_TEACHING, items: G8U02L2_ITEMS },
  "g8u02-3": { goal: G8U02L3_GOAL, vocab: G8U02L3_VOCAB, teaching: G8U02L3_TEACHING, items: G8U02L3_ITEMS },
  "g8u02-4": { goal: G8U02L4_GOAL, vocab: G8U02L4_VOCAB, teaching: G8U02L4_TEACHING, items: G8U02L4_ITEMS },
};

export const G8U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U02_QUIZA_ITEMS,
  B: G8U02_QUIZB_ITEMS,
};

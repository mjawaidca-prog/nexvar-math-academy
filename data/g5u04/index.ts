// Unit G5U04 Multiplication & Division within 100 000 - lesson registry
// Data transcribed from curriculum/content/G5U04-multiply-divide.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U04L1_GOAL, G5U04L1_ITEMS, G5U04L1_TEACHING, G5U04L1_VOCAB } from "./l1";
import { G5U04L2_GOAL, G5U04L2_ITEMS, G5U04L2_TEACHING, G5U04L2_VOCAB } from "./l2";
import { G5U04L3_GOAL, G5U04L3_ITEMS, G5U04L3_TEACHING, G5U04L3_VOCAB } from "./l3";
import { G5U04L4_GOAL, G5U04L4_ITEMS, G5U04L4_TEACHING, G5U04L4_VOCAB } from "./l4";
import { G5U04L5_GOAL, G5U04L5_ITEMS, G5U04L5_TEACHING, G5U04L5_VOCAB } from "./l5";
import { G5U04L6_GOAL, G5U04L6_ITEMS, G5U04L6_TEACHING, G5U04L6_VOCAB } from "./l6";
import { G5U04_QUIZA_ITEMS } from "./quiza";
import { G5U04_QUIZB_ITEMS } from "./quizb";

export const G5U04_META = {
  unitId: "g5u04",
  unitSlug: "g5u04",
  title: "Multiplication & Division within 100 000",
  outcome: "AB-G5-5N4",
  badge: "Multiplication & Division",
};

export const G5U04_LESSONS: Lesson[] = [
  { id: "g5u04-1", code: "L1", title: "Multiplying by a 2-digit number: strategies", outcome: "AB-G5-5N4" },
  { id: "g5u04-2", code: "L2", title: "Multiplying 3-digit by 2-digit: standard algorithm", outcome: "AB-G5-5N4" },
  { id: "g5u04-3", code: "L3", title: "Dividing 3-digit by 1-digit: standard algorithm", outcome: "AB-G5-5N4" },
  { id: "g5u04-4", code: "L4", title: "Remainders interpreted by context", outcome: "AB-G5-5N4" },
  { id: "g5u04-5", code: "L5", title: "Estimating products and quotients", outcome: "AB-G5-5N4" },
  { id: "g5u04-6", code: "L6", title: "Multiplication and division problem-solving clinic", outcome: "AB-G5-5N4" },
];

export interface G5U04LessonData {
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

export const G5U04_DATA: Record<string, G5U04LessonData> = {
  "g5u04-1": { goal: G5U04L1_GOAL, vocab: G5U04L1_VOCAB, teaching: G5U04L1_TEACHING, items: G5U04L1_ITEMS },
  "g5u04-2": { goal: G5U04L2_GOAL, vocab: G5U04L2_VOCAB, teaching: G5U04L2_TEACHING, items: G5U04L2_ITEMS },
  "g5u04-3": { goal: G5U04L3_GOAL, vocab: G5U04L3_VOCAB, teaching: G5U04L3_TEACHING, items: G5U04L3_ITEMS },
  "g5u04-4": { goal: G5U04L4_GOAL, vocab: G5U04L4_VOCAB, teaching: G5U04L4_TEACHING, items: G5U04L4_ITEMS },
  "g5u04-5": { goal: G5U04L5_GOAL, vocab: G5U04L5_VOCAB, teaching: G5U04L5_TEACHING, items: G5U04L5_ITEMS },
  "g5u04-6": { goal: G5U04L6_GOAL, vocab: G5U04L6_VOCAB, teaching: G5U04L6_TEACHING, items: G5U04L6_ITEMS },
};

export const G5U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U04_QUIZA_ITEMS,
  B: G5U04_QUIZB_ITEMS,
};

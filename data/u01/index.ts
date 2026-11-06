// Unit U01 Integers & Number Operations — registry for lessons L1-L9 + Quizzes A/B
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U01L1_GOAL, U01L1_VOCAB, U01L1_TEACHING, U01L1_ITEMS } from "./l1";
import { U01L2_GOAL, U01L2_VOCAB, U01L2_TEACHING, U01L2_ITEMS } from "./l2";
import { U01L3_GOAL, U01L3_VOCAB, U01L3_TEACHING, U01L3_ITEMS } from "./l3";
import { U01L4_GOAL, U01L4_VOCAB, U01L4_TEACHING, U01L4_ITEMS } from "./l4";
import { U01L5_GOAL, U01L5_VOCAB, U01L5_TEACHING, U01L5_ITEMS } from "./l5";
import { U01L6_GOAL, U01L6_VOCAB, U01L6_TEACHING, U01L6_ITEMS } from "./l6";
import { U01L7_GOAL, U01L7_VOCAB, U01L7_TEACHING, U01L7_ITEMS } from "./l7";
import { U01L8_GOAL, U01L8_VOCAB, U01L8_TEACHING, U01L8_ITEMS } from "./l8";
import { U01L9_GOAL, U01L9_VOCAB, U01L9_TEACHING, U01L9_ITEMS } from "./l9";
import { U01_QUIZA_ITEMS } from "./quiza";
import { U01_QUIZB_ITEMS } from "./quizb";

export const U01_META = {
  unitId: "u01",
  unitSlug: "u01",
  title: "Integers & Number Operations",
  outcome: "AB-MAT6-N1/N2",
  badge: "Integers",
};

export const U01_LESSONS = [
  { id: "u01-1", code: "L1", title: "Positive and negative numbers in real life" },
  { id: "u01-2", code: "L2", title: "The number line: magnitude and direction" },
  { id: "u01-3", code: "L3", title: "Comparing and ordering positive and negative numbers" },
  { id: "u01-4", code: "L4", title: "Opposites and additive inverses" },
  { id: "u01-5", code: "L5", title: "Adding integers: sums and zero pairs" },
  { id: "u01-6", code: "L6", title: "Subtracting integers: a difference is a sum" },
  { id: "u01-7", code: "L7", title: "Standard algorithm: adding big numbers in context" },
  { id: "u01-8", code: "L8", title: "Standard algorithm: subtracting in context (money and metric)" },
  { id: "u01-9", code: "L9", title: "Add/subtract problem-solving clinic" },
];

export interface U01LessonData {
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

export const U01_DATA: Record<string, U01LessonData> = {
  "u01-1": { goal: U01L1_GOAL, vocab: U01L1_VOCAB, teaching: U01L1_TEACHING, items: U01L1_ITEMS },
  "u01-2": { goal: U01L2_GOAL, vocab: U01L2_VOCAB, teaching: U01L2_TEACHING, items: U01L2_ITEMS },
  "u01-3": { goal: U01L3_GOAL, vocab: U01L3_VOCAB, teaching: U01L3_TEACHING, items: U01L3_ITEMS },
  "u01-4": { goal: U01L4_GOAL, vocab: U01L4_VOCAB, teaching: U01L4_TEACHING, items: U01L4_ITEMS },
  "u01-5": { goal: U01L5_GOAL, vocab: U01L5_VOCAB, teaching: U01L5_TEACHING, items: U01L5_ITEMS },
  "u01-6": { goal: U01L6_GOAL, vocab: U01L6_VOCAB, teaching: U01L6_TEACHING, items: U01L6_ITEMS },
  "u01-7": { goal: U01L7_GOAL, vocab: U01L7_VOCAB, teaching: U01L7_TEACHING, items: U01L7_ITEMS },
  "u01-8": { goal: U01L8_GOAL, vocab: U01L8_VOCAB, teaching: U01L8_TEACHING, items: U01L8_ITEMS },
  "u01-9": { goal: U01L9_GOAL, vocab: U01L9_VOCAB, teaching: U01L9_TEACHING, items: U01L9_ITEMS },
};

export const U01_QUIZ = { A: U01_QUIZA_ITEMS, B: U01_QUIZB_ITEMS };

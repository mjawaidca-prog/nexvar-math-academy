// Unit G1U07 Missing Numbers & Fact Families - lesson registry
// Data transcribed from curriculum/content/G1U07-missing-numbers.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U07L1_GOAL, G1U07L1_ITEMS, G1U07L1_TEACHING, G1U07L1_VOCAB } from "./l1";
import { G1U07L2_GOAL, G1U07L2_ITEMS, G1U07L2_TEACHING, G1U07L2_VOCAB } from "./l2";
import { G1U07L3_GOAL, G1U07L3_ITEMS, G1U07L3_TEACHING, G1U07L3_VOCAB } from "./l3";
import { G1U07L4_GOAL, G1U07L4_ITEMS, G1U07L4_TEACHING, G1U07L4_VOCAB } from "./l4";
import { G1U07L5_GOAL, G1U07L5_ITEMS, G1U07L5_TEACHING, G1U07L5_VOCAB } from "./l5";
import { G1U07_QUIZA_ITEMS } from "./quiza";
import { G1U07_QUIZB_ITEMS } from "./quizb";

export const G1U07_META = {
  unitId: "g1u07",
  unitSlug: "g1u07",
  title: "Missing Numbers & Fact Families",
  outcome: "AB-G1-1N2",
  badge: "Missing Numbers & Fact Families",
};

export const G1U07_LESSONS: Lesson[] = [
  { id: "g1u07-1", code: "L1", title: "The missing part: a + • = c and • + b = c", outcome: "AB-G1-1N2" },
  { id: "g1u07-2", code: "L2", title: "The missing start: • − f = g", outcome: "AB-G1-1N2" },
  { id: "g1u07-3", code: "L3", title: "Fact families: facts that belong together", outcome: "AB-G1-1N2" },
  { id: "g1u07-4", code: "L4", title: "Patterns in addition and subtraction tables", outcome: "AB-G1-1N2" },
  { id: "g1u07-5", code: "L5", title: "Number facts clinic: addends to 10 and their subtraction partners", outcome: "AB-G1-1N2" },
];

export interface G1U07LessonData {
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

export const G1U07_DATA: Record<string, G1U07LessonData> = {
  "g1u07-1": { goal: G1U07L1_GOAL, vocab: G1U07L1_VOCAB, teaching: G1U07L1_TEACHING, items: G1U07L1_ITEMS },
  "g1u07-2": { goal: G1U07L2_GOAL, vocab: G1U07L2_VOCAB, teaching: G1U07L2_TEACHING, items: G1U07L2_ITEMS },
  "g1u07-3": { goal: G1U07L3_GOAL, vocab: G1U07L3_VOCAB, teaching: G1U07L3_TEACHING, items: G1U07L3_ITEMS },
  "g1u07-4": { goal: G1U07L4_GOAL, vocab: G1U07L4_VOCAB, teaching: G1U07L4_TEACHING, items: G1U07L4_ITEMS },
  "g1u07-5": { goal: G1U07L5_GOAL, vocab: G1U07L5_VOCAB, teaching: G1U07L5_TEACHING, items: G1U07L5_ITEMS },
};

export const G1U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U07_QUIZA_ITEMS,
  B: G1U07_QUIZB_ITEMS,
};

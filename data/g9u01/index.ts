// Unit G9U01 Real Numbers & Sets - lesson registry
// Data transcribed from curriculum/content/G9U01-real-numbers-sets.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U01L1_GOAL, G9U01L1_ITEMS, G9U01L1_TEACHING, G9U01L1_VOCAB } from "./l1";
import { G9U01L2_GOAL, G9U01L2_ITEMS, G9U01L2_TEACHING, G9U01L2_VOCAB } from "./l2";
import { G9U01L3_GOAL, G9U01L3_ITEMS, G9U01L3_TEACHING, G9U01L3_VOCAB } from "./l3";
import { G9U01L4_GOAL, G9U01L4_ITEMS, G9U01L4_TEACHING, G9U01L4_VOCAB } from "./l4";
import { G9U01L5_GOAL, G9U01L5_ITEMS, G9U01L5_TEACHING, G9U01L5_VOCAB } from "./l5";
import { G9U01_QUIZA_ITEMS } from "./quiza";
import { G9U01_QUIZB_ITEMS } from "./quizb";

export const G9U01_META = {
  unitId: "g9u01",
  unitSlug: "g9u01",
  title: "Real Numbers & Sets",
  outcome: "AB-G9-9N1",
  badge: "Real Numbers",
};

export const G9U01_LESSONS: Lesson[] = [
  { id: "g9u01-1", code: "L1", title: "The real number sets: natural, whole, integer, rational, irrational", outcome: "AB-G9-9N1" },
  { id: "g9u01-2", code: "L2", title: "Set language: elements, subsets, set-builder notation", outcome: "AB-G9-9N1" },
  { id: "g9u01-3", code: "L3", title: "Classifying and ordering real numbers", outcome: "AB-G9-9N1" },
  { id: "g9u01-4", code: "L4", title: "Sets on the number line; unions and intersections (foundations)", outcome: "AB-G9-9N1" },
  { id: "g9u01-5", code: "L5", title: "Real numbers clinic", outcome: "AB-G9-9N1" },
];

export interface G9U01LessonData {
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

export const G9U01_DATA: Record<string, G9U01LessonData> = {
  "g9u01-1": { goal: G9U01L1_GOAL, vocab: G9U01L1_VOCAB, teaching: G9U01L1_TEACHING, items: G9U01L1_ITEMS },
  "g9u01-2": { goal: G9U01L2_GOAL, vocab: G9U01L2_VOCAB, teaching: G9U01L2_TEACHING, items: G9U01L2_ITEMS },
  "g9u01-3": { goal: G9U01L3_GOAL, vocab: G9U01L3_VOCAB, teaching: G9U01L3_TEACHING, items: G9U01L3_ITEMS },
  "g9u01-4": { goal: G9U01L4_GOAL, vocab: G9U01L4_VOCAB, teaching: G9U01L4_TEACHING, items: G9U01L4_ITEMS },
  "g9u01-5": { goal: G9U01L5_GOAL, vocab: G9U01L5_VOCAB, teaching: G9U01L5_TEACHING, items: G9U01L5_ITEMS },
};

export const G9U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U01_QUIZA_ITEMS,
  B: G9U01_QUIZB_ITEMS,
};

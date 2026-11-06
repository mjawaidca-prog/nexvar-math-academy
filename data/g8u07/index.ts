// Unit G8U07 Similarity & Scale Factor - lesson registry
// Data transcribed from curriculum/content/G8U07-similarity.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U07L1_GOAL, G8U07L1_ITEMS, G8U07L1_TEACHING, G8U07L1_VOCAB } from "./l1";
import { G8U07L2_GOAL, G8U07L2_ITEMS, G8U07L2_TEACHING, G8U07L2_VOCAB } from "./l2";
import { G8U07L3_GOAL, G8U07L3_ITEMS, G8U07L3_TEACHING, G8U07L3_VOCAB } from "./l3";
import { G8U07L4_GOAL, G8U07L4_ITEMS, G8U07L4_TEACHING, G8U07L4_VOCAB } from "./l4";
import { G8U07_QUIZA_ITEMS } from "./quiza";
import { G8U07_QUIZB_ITEMS } from "./quizb";

export const G8U07_META = {
  unitId: "g8u07",
  unitSlug: "g8u07",
  title: "Similarity & Scale Factor",
  outcome: "AB-G8-8G1.1/8G1.2",
  badge: "Similarity",
};

export const G8U07_LESSONS: Lesson[] = [
  { id: "g8u07-1", code: "L1", title: "Scale factor and similar figures", outcome: "AB-G8-8G1.1" },
  { id: "g8u07-2", code: "L2", title: "The area scale factor: the square of the linear scale factor", outcome: "AB-G8-8G1.1" },
  { id: "g8u07-3", code: "L3", title: "Dilations on the coordinate grid (centre at the origin)", outcome: "AB-G8-8G1.2" },
  { id: "g8u07-4", code: "L4", title: "Similarity clinic", outcome: "AB-G8-8G1.1/8G1.2" },
];

export interface G8U07LessonData {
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

export const G8U07_DATA: Record<string, G8U07LessonData> = {
  "g8u07-1": { goal: G8U07L1_GOAL, vocab: G8U07L1_VOCAB, teaching: G8U07L1_TEACHING, items: G8U07L1_ITEMS },
  "g8u07-2": { goal: G8U07L2_GOAL, vocab: G8U07L2_VOCAB, teaching: G8U07L2_TEACHING, items: G8U07L2_ITEMS },
  "g8u07-3": { goal: G8U07L3_GOAL, vocab: G8U07L3_VOCAB, teaching: G8U07L3_TEACHING, items: G8U07L3_ITEMS },
  "g8u07-4": { goal: G8U07L4_GOAL, vocab: G8U07L4_VOCAB, teaching: G8U07L4_TEACHING, items: G8U07L4_ITEMS },
};

export const G8U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U07_QUIZA_ITEMS,
  B: G8U07_QUIZB_ITEMS,
};

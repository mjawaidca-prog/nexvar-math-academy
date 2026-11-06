// Unit G3U05 Multiplication & Division: Strategies & Facts - lesson registry
// Data transcribed from curriculum/content/G3U05-multiply-divide-facts.md
// Stage D (2026-11-04): the original L1 was split into three single-strategy
// lessons. The new lessons carry fresh ids (g3u05-6 compensation, g3u05-7
// partitioning) so every pre-split progress slug keeps its meaning; the
// LESSONS array order below is the teaching sequence (strategies first,
// then L2's mixed practice). See panel/stage-d-g3u05-split.md.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U05L1_GOAL, G3U05L1_ITEMS, G3U05L1_TEACHING, G3U05L1_VOCAB } from "./l1";
import { G3U05L2_GOAL, G3U05L2_ITEMS, G3U05L2_TEACHING, G3U05L2_VOCAB } from "./l2";
import { G3U05L3_GOAL, G3U05L3_ITEMS, G3U05L3_TEACHING, G3U05L3_VOCAB } from "./l3";
import { G3U05L4_GOAL, G3U05L4_ITEMS, G3U05L4_TEACHING, G3U05L4_VOCAB } from "./l4";
import { G3U05L5_GOAL, G3U05L5_ITEMS, G3U05L5_TEACHING, G3U05L5_VOCAB } from "./l5";
import { G3U05L6_GOAL, G3U05L6_ITEMS, G3U05L6_TEACHING, G3U05L6_VOCAB } from "./l6";
import { G3U05L7_GOAL, G3U05L7_ITEMS, G3U05L7_TEACHING, G3U05L7_VOCAB } from "./l7";
import { G3U05_QUIZA_ITEMS } from "./quiza";
import { G3U05_QUIZB_ITEMS } from "./quizb";

export const G3U05_META = {
  unitId: "g3u05",
  unitSlug: "g3u05",
  title: "Multiplication & Division: Strategies & Facts",
  outcome: "AB-G3-3N3",
  badge: "Facts & Strategies",
};

export const G3U05_LESSONS: Lesson[] = [
  { id: "g3u05-1", code: "L1", title: "Strategy 1: multiplying in parts", outcome: "AB-G3-3N3" },
  { id: "g3u05-6", code: "L6", title: "Strategy 2: compensation", outcome: "AB-G3-3N3" },
  { id: "g3u05-7", code: "L7", title: "Strategy 3: partitioning the dividend", outcome: "AB-G3-3N3" },
  { id: "g3u05-2", code: "L2", title: "Multiply and divide within 100; checking with inverse operations", outcome: "AB-G3-3N3" },
  { id: "g3u05-3", code: "L3", title: "Missing quantities: a × □ = c, □ × b = c, e ÷ □ = g, □ ÷ f = g", outcome: "AB-G3-3N3" },
  { id: "g3u05-4", code: "L4", title: "Fact families and patterns in multiplication tables", outcome: "AB-G3-3N3" },
  { id: "g3u05-5", code: "L5", title: "Recall: multiplication facts with factors to 10 and related division facts; problem clinic", outcome: "AB-G3-3N3" },
];

export interface G3U05LessonData {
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

export const G3U05_DATA: Record<string, G3U05LessonData> = {
  "g3u05-1": { goal: G3U05L1_GOAL, vocab: G3U05L1_VOCAB, teaching: G3U05L1_TEACHING, items: G3U05L1_ITEMS },
  "g3u05-6": { goal: G3U05L6_GOAL, vocab: G3U05L6_VOCAB, teaching: G3U05L6_TEACHING, items: G3U05L6_ITEMS },
  "g3u05-7": { goal: G3U05L7_GOAL, vocab: G3U05L7_VOCAB, teaching: G3U05L7_TEACHING, items: G3U05L7_ITEMS },
  "g3u05-2": { goal: G3U05L2_GOAL, vocab: G3U05L2_VOCAB, teaching: G3U05L2_TEACHING, items: G3U05L2_ITEMS },
  "g3u05-3": { goal: G3U05L3_GOAL, vocab: G3U05L3_VOCAB, teaching: G3U05L3_TEACHING, items: G3U05L3_ITEMS },
  "g3u05-4": { goal: G3U05L4_GOAL, vocab: G3U05L4_VOCAB, teaching: G3U05L4_TEACHING, items: G3U05L4_ITEMS },
  "g3u05-5": { goal: G3U05L5_GOAL, vocab: G3U05L5_VOCAB, teaching: G3U05L5_TEACHING, items: G3U05L5_ITEMS },
};

export const G3U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U05_QUIZA_ITEMS,
  B: G3U05_QUIZB_ITEMS,
};

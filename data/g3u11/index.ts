// Unit G3U11 Patterns: Numerical Sequences - lesson registry
// Data transcribed from curriculum/content/G3U11-sequences.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U11L1_GOAL, G3U11L1_ITEMS, G3U11L1_TEACHING, G3U11L1_VOCAB } from "./l1";
import { G3U11L2_GOAL, G3U11L2_ITEMS, G3U11L2_TEACHING, G3U11L2_VOCAB } from "./l2";
import { G3U11L3_GOAL, G3U11L3_ITEMS, G3U11L3_TEACHING, G3U11L3_VOCAB } from "./l3";
import { G3U11L4_GOAL, G3U11L4_ITEMS, G3U11L4_TEACHING, G3U11L4_VOCAB } from "./l4";
import { G3U11_QUIZA_ITEMS } from "./quiza";
import { G3U11_QUIZB_ITEMS } from "./quizb";

export const G3U11_META = {
  unitId: "g3u11",
  unitSlug: "g3u11",
  title: "Patterns: Numerical Sequences",
  outcome: "AB-G3-3P1",
  badge: "Sequences",
};

export const G3U11_LESSONS: Lesson[] = [
  { id: "g3u11-1", code: "L1", title: "Familiar sequences: even and odd numbers; position in ordinal numbers", outcome: "AB-G3-3P1" },
  { id: "g3u11-2", code: "L2", title: "Finite and infinite sequences", outcome: "AB-G3-3P1" },
  { id: "g3u11-3", code: "L3", title: "Skip-counting sequences and the multiplication table; finding a missing term", outcome: "AB-G3-3P1" },
  { id: "g3u11-4", code: "L4", title: "Describing the change from term to term", outcome: "AB-G3-3P1" },
];

export interface G3U11LessonData {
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

export const G3U11_DATA: Record<string, G3U11LessonData> = {
  "g3u11-1": { goal: G3U11L1_GOAL, vocab: G3U11L1_VOCAB, teaching: G3U11L1_TEACHING, items: G3U11L1_ITEMS },
  "g3u11-2": { goal: G3U11L2_GOAL, vocab: G3U11L2_VOCAB, teaching: G3U11L2_TEACHING, items: G3U11L2_ITEMS },
  "g3u11-3": { goal: G3U11L3_GOAL, vocab: G3U11L3_VOCAB, teaching: G3U11L3_TEACHING, items: G3U11L3_ITEMS },
  "g3u11-4": { goal: G3U11L4_GOAL, vocab: G3U11L4_VOCAB, teaching: G3U11L4_TEACHING, items: G3U11L4_ITEMS },
};

export const G3U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U11_QUIZA_ITEMS,
  B: G3U11_QUIZB_ITEMS,
};

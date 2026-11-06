// Unit G3U13 Statistics: Representations of Data - lesson registry
// Data transcribed from curriculum/content/G3U13-data-graphs.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U13L1_GOAL, G3U13L1_ITEMS, G3U13L1_TEACHING, G3U13L1_VOCAB } from "./l1";
import { G3U13L2_GOAL, G3U13L2_ITEMS, G3U13L2_TEACHING, G3U13L2_VOCAB } from "./l2";
import { G3U13L3_GOAL, G3U13L3_ITEMS, G3U13L3_TEACHING, G3U13L3_VOCAB } from "./l3";
import { G3U13L4_GOAL, G3U13L4_ITEMS, G3U13L4_TEACHING, G3U13L4_VOCAB } from "./l4";
import { G3U13L5_GOAL, G3U13L5_ITEMS, G3U13L5_TEACHING, G3U13L5_VOCAB } from "./l5";
import { G3U13_QUIZA_ITEMS } from "./quiza";
import { G3U13_QUIZB_ITEMS } from "./quizb";

export const G3U13_META = {
  unitId: "g3u13",
  unitSlug: "g3u13",
  title: "Statistics: Representations of Data",
  outcome: "AB-G3-3ST1",
  badge: "Data & Graphs",
};

export const G3U13_LESSONS: Lesson[] = [
  { id: "g3u13-1", code: "L1", title: "Statistical questions: questions answered by collecting data; making a prediction", outcome: "AB-G3-3ST1" },
  { id: "g3u13-2", code: "L2", title: "Collecting data: first-hand and second-hand", outcome: "AB-G3-3ST1" },
  { id: "g3u13-3", code: "L3", title: "Dot plots with one-to-one correspondence", outcome: "AB-G3-3ST1" },
  { id: "g3u13-4", code: "L4", title: "Bar graphs with one-to-one correspondence", outcome: "AB-G3-3ST1" },
  { id: "g3u13-5", code: "L5", title: "The story a representation tells (incl. First Nations, Métis and Inuit representations of data); answering the question", outcome: "AB-G3-3ST1" },
];

export interface G3U13LessonData {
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

export const G3U13_DATA: Record<string, G3U13LessonData> = {
  "g3u13-1": { goal: G3U13L1_GOAL, vocab: G3U13L1_VOCAB, teaching: G3U13L1_TEACHING, items: G3U13L1_ITEMS },
  "g3u13-2": { goal: G3U13L2_GOAL, vocab: G3U13L2_VOCAB, teaching: G3U13L2_TEACHING, items: G3U13L2_ITEMS },
  "g3u13-3": { goal: G3U13L3_GOAL, vocab: G3U13L3_VOCAB, teaching: G3U13L3_TEACHING, items: G3U13L3_ITEMS },
  "g3u13-4": { goal: G3U13L4_GOAL, vocab: G3U13L4_VOCAB, teaching: G3U13L4_TEACHING, items: G3U13L4_ITEMS },
  "g3u13-5": { goal: G3U13L5_GOAL, vocab: G3U13L5_VOCAB, teaching: G3U13L5_TEACHING, items: G3U13L5_ITEMS },
};

export const G3U13_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U13_QUIZA_ITEMS,
  B: G3U13_QUIZB_ITEMS,
};

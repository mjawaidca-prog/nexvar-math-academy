// Unit G3U07 Algebra: Equality & Equations - lesson registry
// Data transcribed from curriculum/content/G3U07-equality-equations.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U07L1_GOAL, G3U07L1_ITEMS, G3U07L1_TEACHING, G3U07L1_VOCAB } from "./l1";
import { G3U07L2_GOAL, G3U07L2_ITEMS, G3U07L2_TEACHING, G3U07L2_VOCAB } from "./l2";
import { G3U07L3_GOAL, G3U07L3_ITEMS, G3U07L3_TEACHING, G3U07L3_VOCAB } from "./l3";
import { G3U07L4_GOAL, G3U07L4_ITEMS, G3U07L4_TEACHING, G3U07L4_VOCAB } from "./l4";
import { G3U07_QUIZA_ITEMS } from "./quiza";
import { G3U07_QUIZB_ITEMS } from "./quizb";

export const G3U07_META = {
  unitId: "g3u07",
  unitSlug: "g3u07",
  title: "Algebra: Equality & Equations",
  outcome: "AB-G3-3A1",
  badge: "Equality & Equations",
};

export const G3U07_LESSONS: Lesson[] = [
  { id: "g3u07-1", code: "L1", title: "The equal sign: two expressions with the same value", outcome: "AB-G3-3A1" },
  { id: "g3u07-2", code: "L2", title: "Writing equations: number = expression and expression = expression", outcome: "AB-G3-3A1" },
  { id: "g3u07-3", code: "L3", title: "Unknown values and the balance model", outcome: "AB-G3-3A1" },
  { id: "g3u07-4", code: "L4", title: "Finding an unknown in a one-operation equation (either side); problems with equations", outcome: "AB-G3-3A1" },
];

export interface G3U07LessonData {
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
    teaching2?: {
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
  };
  items: PracticeItem[];
}

export const G3U07_DATA: Record<string, G3U07LessonData> = {
  "g3u07-1": { goal: G3U07L1_GOAL, vocab: G3U07L1_VOCAB, teaching: G3U07L1_TEACHING, items: G3U07L1_ITEMS },
  "g3u07-2": { goal: G3U07L2_GOAL, vocab: G3U07L2_VOCAB, teaching: G3U07L2_TEACHING, items: G3U07L2_ITEMS },
  "g3u07-3": { goal: G3U07L3_GOAL, vocab: G3U07L3_VOCAB, teaching: G3U07L3_TEACHING, items: G3U07L3_ITEMS },
  "g3u07-4": { goal: G3U07L4_GOAL, vocab: G3U07L4_VOCAB, teaching: G3U07L4_TEACHING, items: G3U07L4_ITEMS },
};

export const G3U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U07_QUIZA_ITEMS,
  B: G3U07_QUIZB_ITEMS,
};

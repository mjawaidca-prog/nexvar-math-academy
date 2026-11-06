// Unit G2U10 Time & Duration - lesson registry
// Data transcribed from curriculum/content/G2U10-time-duration.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U10L1_GOAL, G2U10L1_ITEMS, G2U10L1_TEACHING, G2U10L1_VOCAB } from "./l1";
import { G2U10L2_GOAL, G2U10L2_ITEMS, G2U10L2_TEACHING, G2U10L2_VOCAB } from "./l2";
import { G2U10L3_GOAL, G2U10L3_ITEMS, G2U10L3_TEACHING, G2U10L3_VOCAB } from "./l3";
import { G2U10L4_GOAL, G2U10L4_ITEMS, G2U10L4_TEACHING, G2U10L4_VOCAB } from "./l4";
import { G2U10_QUIZA_ITEMS } from "./quiza";
import { G2U10_QUIZB_ITEMS } from "./quizb";

export const G2U10_META = {
  unitId: "g2u10",
  unitSlug: "g2u10",
  title: "Time & Duration",
  outcome: "AB-G2-2T1",
  badge: "Time & Duration",
};

export const G2U10_LESSONS: Lesson[] = [
  { id: "g2u10-1", code: "L1", title: "Calendar dates and significant events", outcome: "AB-G2-2T1" },
  { id: "g2u10-2", code: "L2", title: "Longer or shorter: comparing durations", outcome: "AB-G2-2T1" },
  { id: "g2u10-3", code: "L3", title: "Measuring duration in non-standard units; winter counts", outcome: "AB-G2-2T1" },
  { id: "g2u10-4", code: "L4", title: "Days, weeks, months, and years", outcome: "AB-G2-2T1" },
];

export interface G2U10LessonData {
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

export const G2U10_DATA: Record<string, G2U10LessonData> = {
  "g2u10-1": { goal: G2U10L1_GOAL, vocab: G2U10L1_VOCAB, teaching: G2U10L1_TEACHING, items: G2U10L1_ITEMS },
  "g2u10-2": { goal: G2U10L2_GOAL, vocab: G2U10L2_VOCAB, teaching: G2U10L2_TEACHING, items: G2U10L2_ITEMS },
  "g2u10-3": { goal: G2U10L3_GOAL, vocab: G2U10L3_VOCAB, teaching: G2U10L3_TEACHING, items: G2U10L3_ITEMS },
  "g2u10-4": { goal: G2U10L4_GOAL, vocab: G2U10L4_VOCAB, teaching: G2U10L4_TEACHING, items: G2U10L4_ITEMS },
};

export const G2U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U10_QUIZA_ITEMS,
  B: G2U10_QUIZB_ITEMS,
};

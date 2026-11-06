// Unit G2U08 Measuring Length - lesson registry
// Data transcribed from curriculum/content/G2U08-measuring-length.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U08L1_GOAL, G2U08L1_ITEMS, G2U08L1_TEACHING, G2U08L1_VOCAB } from "./l1";
import { G2U08L2_GOAL, G2U08L2_ITEMS, G2U08L2_TEACHING, G2U08L2_VOCAB } from "./l2";
import { G2U08L3_GOAL, G2U08L3_ITEMS, G2U08L3_TEACHING, G2U08L3_VOCAB } from "./l3";
import { G2U08L4_GOAL, G2U08L4_ITEMS, G2U08L4_TEACHING, G2U08L4_VOCAB } from "./l4";
import { G2U08L5_GOAL, G2U08L5_ITEMS, G2U08L5_TEACHING, G2U08L5_VOCAB } from "./l5";
import { G2U08_QUIZA_ITEMS } from "./quiza";
import { G2U08_QUIZB_ITEMS } from "./quizb";

export const G2U08_META = {
  unitId: "g2u08",
  unitSlug: "g2u08",
  title: "Measuring Length",
  outcome: "AB-G2-2M1",
  badge: "Measuring Length",
};

export const G2U08_LESSONS: Lesson[] = [
  { id: "g2u08-1", code: "L1", title: "Measuring length by tiling and iterating (non-standard units)", outcome: "AB-G2-2M1" },
  { id: "g2u08-2", code: "L2", title: "Same length, different units", outcome: "AB-G2-2M1" },
  { id: "g2u08-3", code: "L3", title: "Measuring in centimetres", outcome: "AB-G2-2M1" },
  { id: "g2u08-4", code: "L4", title: "Referents for a centimetre; estimating length", outcome: "AB-G2-2M1" },
  { id: "g2u08-5", code: "L5", title: "Measuring with referents from the land: clinic", outcome: "AB-G2-2M1" },
];

export interface G2U08LessonData {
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

export const G2U08_DATA: Record<string, G2U08LessonData> = {
  "g2u08-1": { goal: G2U08L1_GOAL, vocab: G2U08L1_VOCAB, teaching: G2U08L1_TEACHING, items: G2U08L1_ITEMS },
  "g2u08-2": { goal: G2U08L2_GOAL, vocab: G2U08L2_VOCAB, teaching: G2U08L2_TEACHING, items: G2U08L2_ITEMS },
  "g2u08-3": { goal: G2U08L3_GOAL, vocab: G2U08L3_VOCAB, teaching: G2U08L3_TEACHING, items: G2U08L3_ITEMS },
  "g2u08-4": { goal: G2U08L4_GOAL, vocab: G2U08L4_VOCAB, teaching: G2U08L4_TEACHING, items: G2U08L4_ITEMS },
  "g2u08-5": { goal: G2U08L5_GOAL, vocab: G2U08L5_VOCAB, teaching: G2U08L5_TEACHING, items: G2U08L5_ITEMS },
};

export const G2U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U08_QUIZA_ITEMS,
  B: G2U08_QUIZB_ITEMS,
};

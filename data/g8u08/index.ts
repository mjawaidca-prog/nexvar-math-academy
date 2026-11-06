// Unit G8U08 Pythagoras & Angle Relationships - lesson registry
// Data transcribed from curriculum/content/G8U08-pythagoras-angles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U08L1_GOAL, G8U08L1_ITEMS, G8U08L1_TEACHING, G8U08L1_VOCAB } from "./l1";
import { G8U08L2_GOAL, G8U08L2_ITEMS, G8U08L2_TEACHING, G8U08L2_VOCAB } from "./l2";
import { G8U08L3_GOAL, G8U08L3_ITEMS, G8U08L3_TEACHING, G8U08L3_VOCAB } from "./l3";
import { G8U08L4_GOAL, G8U08L4_ITEMS, G8U08L4_TEACHING, G8U08L4_VOCAB } from "./l4";
import { G8U08_QUIZA_ITEMS } from "./quiza";
import { G8U08_QUIZB_ITEMS } from "./quizb";

export const G8U08_META = {
  unitId: "g8u08",
  unitSlug: "g8u08",
  title: "Pythagoras & Angle Relationships",
  outcome: "AB-G8-8G2",
  badge: "Pythagoras & Angles",
};

export const G8U08_LESSONS: Lesson[] = [
  { id: "g8u08-1", code: "L1", title: "The Pythagorean theorem", outcome: "AB-G8-8G2" },
  { id: "g8u08-2", code: "L2", title: "Applying Pythagoras: missing sides and real problems", outcome: "AB-G8-8G2" },
  { id: "g8u08-3", code: "L3", title: "Angle relationships in triangles", outcome: "AB-G8-8G2" },
  { id: "g8u08-4", code: "L4", title: "Pythagoras and angles clinic", outcome: "AB-G8-8G2" },
];

export interface G8U08LessonData {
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

export const G8U08_DATA: Record<string, G8U08LessonData> = {
  "g8u08-1": { goal: G8U08L1_GOAL, vocab: G8U08L1_VOCAB, teaching: G8U08L1_TEACHING, items: G8U08L1_ITEMS },
  "g8u08-2": { goal: G8U08L2_GOAL, vocab: G8U08L2_VOCAB, teaching: G8U08L2_TEACHING, items: G8U08L2_ITEMS },
  "g8u08-3": { goal: G8U08L3_GOAL, vocab: G8U08L3_VOCAB, teaching: G8U08L3_TEACHING, items: G8U08L3_ITEMS },
  "g8u08-4": { goal: G8U08L4_GOAL, vocab: G8U08L4_VOCAB, teaching: G8U08L4_TEACHING, items: G8U08L4_ITEMS },
};

export const G8U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U08_QUIZA_ITEMS,
  B: G8U08_QUIZB_ITEMS,
};

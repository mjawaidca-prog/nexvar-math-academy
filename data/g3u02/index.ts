// Unit G3U02 Money: Counting Coins & Bills - lesson registry
// Data transcribed from curriculum/content/G3U02-money.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U02L1_GOAL, G3U02L1_ITEMS, G3U02L1_TEACHING, G3U02L1_VOCAB } from "./l1";
import { G3U02L2_GOAL, G3U02L2_ITEMS, G3U02L2_TEACHING, G3U02L2_VOCAB } from "./l2";
import { G3U02L3_GOAL, G3U02L3_ITEMS, G3U02L3_TEACHING, G3U02L3_VOCAB } from "./l3";
import { G3U02_QUIZA_ITEMS } from "./quiza";
import { G3U02_QUIZB_ITEMS } from "./quizb";

export const G3U02_META = {
  unitId: "g3u02",
  unitSlug: "g3u02",
  title: "Money: Counting Coins & Bills",
  outcome: "AB-G3-3N1",
  badge: "Money",
};

export const G3U02_LESSONS: Lesson[] = [
  { id: "g3u02-1", code: "L1", title: "Counting nickels, dimes and quarters: the value in cents", outcome: "AB-G3-3N1" },
  { id: "g3u02-2", code: "L2", title: "Counting loonies, toonies and bills: the value in dollars", outcome: "AB-G3-3N1" },
  { id: "g3u02-3", code: "L3", title: "Money symbols in English and French; mixed collections clinic", outcome: "AB-G3-3N1" },
];

export interface G3U02LessonData {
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

export const G3U02_DATA: Record<string, G3U02LessonData> = {
  "g3u02-1": { goal: G3U02L1_GOAL, vocab: G3U02L1_VOCAB, teaching: G3U02L1_TEACHING, items: G3U02L1_ITEMS },
  "g3u02-2": { goal: G3U02L2_GOAL, vocab: G3U02L2_VOCAB, teaching: G3U02L2_TEACHING, items: G3U02L2_ITEMS },
  "g3u02-3": { goal: G3U02L3_GOAL, vocab: G3U02L3_VOCAB, teaching: G3U02L3_TEACHING, items: G3U02L3_ITEMS },
};

export const G3U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U02_QUIZA_ITEMS,
  B: G3U02_QUIZB_ITEMS,
};

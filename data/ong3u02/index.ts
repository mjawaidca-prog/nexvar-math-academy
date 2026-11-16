// Unit ONG3U02 Sorting Data, Mean and Mode - lesson registry
// ON-only unit. Meta outcome ON-D1.1/D1.4/D2.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG3U02L1_GOAL, ONG3U02L1_ITEMS, ONG3U02L1_TEACHING, ONG3U02L1_VOCAB } from "./l1";
import { ONG3U02L2_GOAL, ONG3U02L2_ITEMS, ONG3U02L2_TEACHING, ONG3U02L2_VOCAB } from "./l2";
import { ONG3U02_QUIZA_ITEMS } from "./quiza";
import { ONG3U02_QUIZB_ITEMS } from "./quizb";

export const ONG3U02_META = {
  unitId: "ong3u02",
  unitSlug: "ong3u02",
  title: "Sorting Data, Mean and Mode",
  outcome: "ON-D1.1/D1.4/D2.2",
  badge: "Data Detective",
};

export const ONG3U02_LESSONS: Lesson[] = [
  { id: "ong3u02-1", code: "L1", title: "Sort by two and three attributes: Venn, Carroll and tree diagrams", outcome: "ON-D1.1" },
  { id: "ong3u02-2", code: "L2", title: "Mean and mode - and will another population match?", outcome: "ON-D1.4" },
];

export interface ONG3U02LessonData {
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

export const ONG3U02_DATA: Record<string, ONG3U02LessonData> = {
  "ong3u02-1": { goal: ONG3U02L1_GOAL, vocab: ONG3U02L1_VOCAB, teaching: ONG3U02L1_TEACHING, items: ONG3U02L1_ITEMS },
  "ong3u02-2": { goal: ONG3U02L2_GOAL, vocab: ONG3U02L2_VOCAB, teaching: ONG3U02L2_TEACHING, items: ONG3U02L2_ITEMS },
};

export const ONG3U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG3U02_QUIZA_ITEMS,
  B: ONG3U02_QUIZB_ITEMS,
};

// Unit ONG7U02 Financial Decisions and Institutions - lesson registry
// Ontario outcome ON-F1.2/F1.4/F1.6 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG7U02L1_GOAL, ONG7U02L1_ITEMS, ONG7U02L1_TEACHING, ONG7U02L1_VOCAB } from "./l1";
import { ONG7U02L2_GOAL, ONG7U02L2_ITEMS, ONG7U02L2_TEACHING, ONG7U02L2_VOCAB } from "./l2";
import { ONG7U02_QUIZA_ITEMS } from "./quiza";
import { ONG7U02_QUIZB_ITEMS } from "./quizb";

export const ONG7U02_META = {
  unitId: "ong7u02",
  unitSlug: "ong7u02",
  title: "Financial Decisions and Institutions",
  outcome: "ON-F1.2/F1.4/F1.6",
  badge: "Decision Maker",
};

export const ONG7U02_LESSONS: Lesson[] = [
  { id: "ong7u02-1", code: "L1", title: "Reliable information and influences on decisions", outcome: "ON-F1.2" },
  { id: "ong7u02-2", code: "L2", title: "Comparing accounts and loans", outcome: "ON-F1.6" },
];

export interface ONG7U02LessonData {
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

export const ONG7U02_DATA: Record<string, ONG7U02LessonData> = {
  "ong7u02-1": { goal: ONG7U02L1_GOAL, vocab: ONG7U02L1_VOCAB, teaching: ONG7U02L1_TEACHING, items: ONG7U02L1_ITEMS },
  "ong7u02-2": { goal: ONG7U02L2_GOAL, vocab: ONG7U02L2_VOCAB, teaching: ONG7U02L2_TEACHING, items: ONG7U02L2_ITEMS },
};

export const ONG7U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG7U02_QUIZA_ITEMS,
  B: ONG7U02_QUIZB_ITEMS,
};

// Unit ONG6U02 Payment Trade-offs, Interest and Sharing Resources - lesson registry
// Ontario outcome ON-F1.1/F1.4/F1.5 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG6U02L1_GOAL, ONG6U02L1_ITEMS, ONG6U02L1_TEACHING, ONG6U02L1_VOCAB } from "./l1";
import { ONG6U02L2_GOAL, ONG6U02L2_ITEMS, ONG6U02L2_TEACHING, ONG6U02L2_VOCAB } from "./l2";
import { ONG6U02_QUIZA_ITEMS } from "./quiza";
import { ONG6U02_QUIZB_ITEMS } from "./quizb";

export const ONG6U02_META = {
  unitId: "ong6u02",
  unitSlug: "ong6u02",
  title: "Payment Trade-offs, Interest and Sharing Resources",
  outcome: "ON-F1.1/F1.4/F1.5",
  badge: "Smart Spender",
};

export const ONG6U02_LESSONS: Lesson[] = [
  { id: "ong6u02-1", code: "L1", title: "Payment methods: advantages and disadvantages", outcome: "ON-F1.1" },
  { id: "ong6u02-2", code: "L2", title: "Interest rates, fees, and sharing resources", outcome: "ON-F1.4" },
];

export interface ONG6U02LessonData {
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

export const ONG6U02_DATA: Record<string, ONG6U02LessonData> = {
  "ong6u02-1": { goal: ONG6U02L1_GOAL, vocab: ONG6U02L1_VOCAB, teaching: ONG6U02L1_TEACHING, items: ONG6U02L1_ITEMS },
  "ong6u02-2": { goal: ONG6U02L2_GOAL, vocab: ONG6U02L2_VOCAB, teaching: ONG6U02L2_TEACHING, items: ONG6U02L2_ITEMS },
};

export const ONG6U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG6U02_QUIZA_ITEMS,
  B: ONG6U02_QUIZB_ITEMS,
};

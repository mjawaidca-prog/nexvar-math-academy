// Unit ONG1U03 Changing and Constant Quantities - lesson registry
// ON-only unit. ON outcome C2.1 (verbatim): "identify quantities that can
// change and quantities that always remain the same in real-life contexts."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG1U03L1_GOAL, ONG1U03L1_ITEMS, ONG1U03L1_TEACHING, ONG1U03L1_VOCAB } from "./l1";
import { ONG1U03_QUIZA_ITEMS } from "./quiza";
import { ONG1U03_QUIZB_ITEMS } from "./quizb";

export const ONG1U03_META = {
  unitId: "ong1u03",
  unitSlug: "ong1u03",
  title: "Changing and Constant Quantities",
  outcome: "ON-C2.1",
  badge: "Pattern Spotter",
};

export const ONG1U03_LESSONS: Lesson[] = [
  { id: "ong1u03-1", code: "L1", title: "Does it change or stay the same?", outcome: "ON-C2.1" },
];

export interface ONG1U03LessonData {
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

export const ONG1U03_DATA: Record<string, ONG1U03LessonData> = {
  "ong1u03-1": { goal: ONG1U03L1_GOAL, vocab: ONG1U03L1_VOCAB, teaching: ONG1U03L1_TEACHING, items: ONG1U03L1_ITEMS },
};

export const ONG1U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG1U03_QUIZA_ITEMS,
  B: ONG1U03_QUIZB_ITEMS,
};

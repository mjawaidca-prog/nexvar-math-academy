// Unit ONG8U06 Percents Beyond 100% and Below 1% - lesson registry
// ON-only unit (thin upgrade). ON expectation B1.4: "use fractions,
// decimal numbers, and percents, including percents of more than 100%
// or less than 1%, interchangeably and flexibly to solve problems".
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U06L1_GOAL, ONG8U06L1_ITEMS, ONG8U06L1_TEACHING, ONG8U06L1_VOCAB } from "./l1";
import { ONG8U06_QUIZA_ITEMS } from "./quiza";
import { ONG8U06_QUIZB_ITEMS } from "./quizb";

export const ONG8U06_META = {
  unitId: "ong8u06",
  unitSlug: "ong8u06",
  title: "Percents Beyond 100% and Below 1%",
  outcome: "ON-B1.4",
  badge: "Percent Pro",
};

export const ONG8U06_LESSONS: Lesson[] = [
  { id: "ong8u06-1", code: "L1", title: "Percents greater than 100% and less than 1%", outcome: "ON-B1.4" },
];

export interface ONG8U06LessonData {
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

export const ONG8U06_DATA: Record<string, ONG8U06LessonData> = {
  "ong8u06-1": { goal: ONG8U06L1_GOAL, vocab: ONG8U06L1_VOCAB, teaching: ONG8U06L1_TEACHING, items: ONG8U06L1_ITEMS },
};

export const ONG8U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U06_QUIZA_ITEMS,
  B: ONG8U06_QUIZB_ITEMS,
};

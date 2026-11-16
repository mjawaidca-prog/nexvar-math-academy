// Unit ON9U04 Unit Fractions and Transforming Lines - lesson registry
// ON-only unit. ON expectations: B3.2 "apply an understanding of unit
// fractions and their relationship to other fractional amounts, including
// the use of measuring tools"; C4.3 "translate, reflect, and rotate lines
// defined by y = ax, and describe how each transformation affects the
// graphs and equations". One lesson in two parts (B3.2 then C4.3).
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ON9U04L1_GOAL, ON9U04L1_ITEMS, ON9U04L1_TEACHING, ON9U04L1_VOCAB } from "./l1";
import { ON9U04_QUIZA_ITEMS } from "./quiza";
import { ON9U04_QUIZB_ITEMS } from "./quizb";

export const ON9U04_META = {
  unitId: "on9u04",
  unitSlug: "on9u04",
  title: "Unit Fractions and Transforming Lines",
  outcome: "ON-B3.2/C4.3",
  badge: "Line Transformer",
};

export const ON9U04_LESSONS: Lesson[] = [
  { id: "on9u04-1", code: "L1", title: "Unit fractions in measurement; stretching lines y = ax", outcome: "ON-B3.2" },
];

export interface ON9U04LessonData {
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

export const ON9U04_DATA: Record<string, ON9U04LessonData> = {
  "on9u04-1": { goal: ON9U04L1_GOAL, vocab: ON9U04L1_VOCAB, teaching: ON9U04L1_TEACHING, items: ON9U04L1_ITEMS },
};

export const ON9U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ON9U04_QUIZA_ITEMS,
  B: ON9U04_QUIZB_ITEMS,
};

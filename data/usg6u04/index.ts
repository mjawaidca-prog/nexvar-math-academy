// Unit USG6U04 Nets and Surface Area - lesson registry
// US-only unit. CCSS: 6.G.A.4 (L1-L2).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG6U04L1_GOAL, USG6U04L1_ITEMS, USG6U04L1_TEACHING, USG6U04L1_VOCAB } from "./l1";
import { USG6U04L2_GOAL, USG6U04L2_ITEMS, USG6U04L2_TEACHING, USG6U04L2_VOCAB } from "./l2";
import { USG6U04_QUIZA_ITEMS } from "./quiza";
import { USG6U04_QUIZB_ITEMS } from "./quizb";

export const USG6U04_META = {
  unitId: "usg6u04",
  unitSlug: "usg6u04",
  title: "Nets and Surface Area",
  outcome: "US-G6-NETS-SURFACE-AREA",
  badge: "Nets and Surface Area",
};

export const USG6U04_LESSONS: Lesson[] = [
  { id: "usg6u04-1", code: "L1", title: "Representing 3-D figures with nets", outcome: "US-G6-NETS-SURFACE-AREA" },
  { id: "usg6u04-2", code: "L2", title: "Surface area from nets: prisms and pyramids", outcome: "US-G6-NETS-SURFACE-AREA" },
];

export interface USG6U04LessonData {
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

export const USG6U04_DATA: Record<string, USG6U04LessonData> = {
  "usg6u04-1": { goal: USG6U04L1_GOAL, vocab: USG6U04L1_VOCAB, teaching: USG6U04L1_TEACHING, items: USG6U04L1_ITEMS },
  "usg6u04-2": { goal: USG6U04L2_GOAL, vocab: USG6U04L2_VOCAB, teaching: USG6U04L2_TEACHING, items: USG6U04L2_ITEMS },
};

export const USG6U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG6U04_QUIZA_ITEMS,
  B: USG6U04_QUIZB_ITEMS,
};

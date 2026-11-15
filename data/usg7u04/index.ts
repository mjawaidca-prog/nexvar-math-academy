// Unit USG7U04 Angles, Triangles & Cross-Sections - lesson registry
// US-only unit folding three Grade 7 geometry gaps from the band-3 list:
// 7.G.B.5 (angle-pair facts + solving for unknown angles; only a thin
// best-match existed at g4u08-4), 7.G.A.2 (drawing triangles from conditions -
// unique / more than one / none) and 7.G.A.3 (cross-sections) - all ZERO
// coverage. NOTE: the surface-area/volume half of 7.G.B.6 is NOT in this unit -
// it is covered by re-bucketing g9u06-2 (per us-mapping-draft.csv), a placement
// decision, not new authoring.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG7U04L1_GOAL, USG7U04L1_ITEMS, USG7U04L1_TEACHING, USG7U04L1_VOCAB } from "./l1";
import { USG7U04L2_GOAL, USG7U04L2_ITEMS, USG7U04L2_TEACHING, USG7U04L2_VOCAB } from "./l2";
import { USG7U04L3_GOAL, USG7U04L3_ITEMS, USG7U04L3_TEACHING, USG7U04L3_VOCAB } from "./l3";
import { USG7U04_QUIZA_ITEMS } from "./quiza";
import { USG7U04_QUIZB_ITEMS } from "./quizb";

export const USG7U04_META = {
  unitId: "usg7u04",
  unitSlug: "usg7u04",
  title: "Angles, Triangles & Cross-Sections",
  outcome: "US-7-GEOMETRY-INVESTIGATIONS",
  badge: "Angles, Triangles & Cross-Sections",
};

export const USG7U04_LESSONS: Lesson[] = [
  { id: "usg7u04-1", code: "L1", title: "Angle pairs: complementary, supplementary, vertical", outcome: "7.G.B.5" },
  { id: "usg7u04-2", code: "L2", title: "Drawing triangles from given conditions", outcome: "7.G.A.2" },
  { id: "usg7u04-3", code: "L3", title: "Cross-sections of 3-D figures", outcome: "7.G.A.3" },
];

export interface USG7U04LessonData {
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

export const USG7U04_DATA: Record<string, USG7U04LessonData> = {
  "usg7u04-1": { goal: USG7U04L1_GOAL, vocab: USG7U04L1_VOCAB, teaching: USG7U04L1_TEACHING, items: USG7U04L1_ITEMS },
  "usg7u04-2": { goal: USG7U04L2_GOAL, vocab: USG7U04L2_VOCAB, teaching: USG7U04L2_TEACHING, items: USG7U04L2_ITEMS },
  "usg7u04-3": { goal: USG7U04L3_GOAL, vocab: USG7U04L3_VOCAB, teaching: USG7U04L3_TEACHING, items: USG7U04L3_ITEMS },
};

export const USG7U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG7U04_QUIZA_ITEMS,
  B: USG7U04_QUIZB_ITEMS,
};

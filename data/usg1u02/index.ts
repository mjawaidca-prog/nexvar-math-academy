// Unit USG1U02 Ten More, Ten Less, and Adding Three Numbers - lesson registry
// US-only unit. CCSS 1.NBT.C.5 (ten more/less), 1.NBT.C.6 (subtract multiples of 10), 1.OA.A.2 (add three whole numbers, sum <= 20).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG1U02L1_GOAL, USG1U02L1_ITEMS, USG1U02L1_TEACHING, USG1U02L1_VOCAB } from "./l1";
import { USG1U02L2_GOAL, USG1U02L2_ITEMS, USG1U02L2_TEACHING, USG1U02L2_VOCAB } from "./l2";
import { USG1U02L3_GOAL, USG1U02L3_ITEMS, USG1U02L3_TEACHING, USG1U02L3_VOCAB } from "./l3";
import { USG1U02_QUIZA_ITEMS } from "./quiza";
import { USG1U02_QUIZB_ITEMS } from "./quizb";

export const USG1U02_META = {
  unitId: "usg1u02",
  unitSlug: "usg1u02",
  title: "Ten More, Ten Less, and Adding Three Numbers",
  outcome: "US-G1-TENS-AND-THREES",
  badge: "Tens and Threes",
};

export const USG1U02_LESSONS: Lesson[] = [
  { id: "usg1u02-1", code: "L1", title: "Ten more and ten less without counting", outcome: "US-G1-TENS-AND-THREES" },
  { id: "usg1u02-2", code: "L2", title: "Subtracting multiples of 10", outcome: "US-G1-TENS-AND-THREES" },
  { id: "usg1u02-3", code: "L3", title: "Adding three whole numbers", outcome: "US-G1-TENS-AND-THREES" },
];

export interface USG1U02LessonData {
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

export const USG1U02_DATA: Record<string, USG1U02LessonData> = {
  "usg1u02-1": { goal: USG1U02L1_GOAL, vocab: USG1U02L1_VOCAB, teaching: USG1U02L1_TEACHING, items: USG1U02L1_ITEMS },
  "usg1u02-2": { goal: USG1U02L2_GOAL, vocab: USG1U02L2_VOCAB, teaching: USG1U02L2_TEACHING, items: USG1U02L2_ITEMS },
  "usg1u02-3": { goal: USG1U02L3_GOAL, vocab: USG1U02L3_VOCAB, teaching: USG1U02L3_TEACHING, items: USG1U02L3_ITEMS },
};

export const USG1U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG1U02_QUIZA_ITEMS,
  B: USG1U02_QUIZB_ITEMS,
};

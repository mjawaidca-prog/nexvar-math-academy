// Unit ONG3U04 Congruence, Movement and Capacity - lesson registry
// ON-only unit. ON expectations E1.3 (verbatim): "identify congruent
// lengths, angles, and faces of three-dimensional objects by mentally
// and physically matching them, and determine if the objects are
// congruent"; E1.4 (verbatim): "give and follow multistep instructions
// involving movement from one location to another, including distances
// and half- and quarter-turns"; E2.3 (verbatim): "use non-standard units
// appropriately to estimate, measure, and compare capacity, and explain
// the effect that overfilling or underfilling, and gaps between units,
// have on accuracy."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG3U04L1_GOAL, ONG3U04L1_ITEMS, ONG3U04L1_TEACHING, ONG3U04L1_VOCAB } from "./l1";
import { ONG3U04L2_GOAL, ONG3U04L2_ITEMS, ONG3U04L2_TEACHING, ONG3U04L2_VOCAB } from "./l2";
import { ONG3U04_QUIZA_ITEMS } from "./quiza";
import { ONG3U04_QUIZB_ITEMS } from "./quizb";

export const ONG3U04_META = {
  unitId: "ong3u04",
  unitSlug: "ong3u04",
  title: "Congruence, Movement and Capacity",
  outcome: "ON-E1.3/E1.4/E2.3",
  badge: "Shape Matcher",
};

export const ONG3U04_LESSONS: Lesson[] = [
  { id: "ong3u04-1", code: "L1", title: "Congruent lengths, angles and faces; multistep movement instructions", outcome: "ON-E1.3" },
  { id: "ong3u04-2", code: "L2", title: "Measure capacity with non-standard units fairly", outcome: "ON-E2.3" },
];

export interface ONG3U04LessonData {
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

export const ONG3U04_DATA: Record<string, ONG3U04LessonData> = {
  "ong3u04-1": { goal: ONG3U04L1_GOAL, vocab: ONG3U04L1_VOCAB, teaching: ONG3U04L1_TEACHING, items: ONG3U04L1_ITEMS },
  "ong3u04-2": { goal: ONG3U04L2_GOAL, vocab: ONG3U04L2_VOCAB, teaching: ONG3U04L2_TEACHING, items: ONG3U04L2_ITEMS },
};

export const ONG3U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG3U04_QUIZA_ITEMS,
  B: ONG3U04_QUIZB_ITEMS,
};

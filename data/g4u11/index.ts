// Unit G4U11 Time: Duration - lesson registry
// Data transcribed from curriculum/content/G4U11-time-duration.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U11L1_GOAL, G4U11L1_ITEMS, G4U11L1_TEACHING, G4U11L1_VOCAB } from "./l1";
import { G4U11L2_GOAL, G4U11L2_ITEMS, G4U11L2_TEACHING, G4U11L2_VOCAB } from "./l2";
import { G4U11L3_GOAL, G4U11L3_ITEMS, G4U11L3_TEACHING, G4U11L3_VOCAB } from "./l3";
import { G4U11L4_GOAL, G4U11L4_ITEMS, G4U11L4_TEACHING, G4U11L4_VOCAB } from "./l4";
import { G4U11_QUIZA_ITEMS } from "./quiza";
import { G4U11_QUIZB_ITEMS } from "./quizb";

export const G4U11_META = {
  unitId: "g4u11",
  unitSlug: "g4u11",
  title: "Time: Duration",
  outcome: "AB-G4-4T1",
  badge: "Time & Duration",
};

export const G4U11_LESSONS: Lesson[] = [
  { id: "g4u11-1", code: "L1", title: "Time of Day in Fractions: Quarter Past, Half Past, Quarter To", outcome: "AB-G4-4T1" },
  { id: "g4u11-2", code: "L2", title: "Determining Duration: Start Time to End Time", outcome: "AB-G4-4T1" },
  { id: "g4u11-3", code: "L3", title: "Converting Hours, Minutes and Seconds", outcome: "AB-G4-4T1" },
  { id: "g4u11-4", code: "L4", title: "Duration Problem Solving", outcome: "AB-G4-4T1" },
];

export interface G4U11LessonData {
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

export const G4U11_DATA: Record<string, G4U11LessonData> = {
  "g4u11-1": { goal: G4U11L1_GOAL, vocab: G4U11L1_VOCAB, teaching: G4U11L1_TEACHING, items: G4U11L1_ITEMS },
  "g4u11-2": { goal: G4U11L2_GOAL, vocab: G4U11L2_VOCAB, teaching: G4U11L2_TEACHING, items: G4U11L2_ITEMS },
  "g4u11-3": { goal: G4U11L3_GOAL, vocab: G4U11L3_VOCAB, teaching: G4U11L3_TEACHING, items: G4U11L3_ITEMS },
  "g4u11-4": { goal: G4U11L4_GOAL, vocab: G4U11L4_VOCAB, teaching: G4U11L4_TEACHING, items: G4U11L4_ITEMS },
};

export const G4U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U11_QUIZA_ITEMS,
  B: G4U11_QUIZB_ITEMS,
};

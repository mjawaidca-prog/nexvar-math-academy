// Unit C10U07 Linear Relations & Functions - lesson registry
// Data transcribed from curriculum/content/C10U07-linear-relations-functions.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U07L1_GOAL, C10U07L1_ITEMS, C10U07L1_TEACHING, C10U07L1_VOCAB } from "./l1";
import { C10U07L2_GOAL, C10U07L2_ITEMS, C10U07L2_TEACHING, C10U07L2_VOCAB } from "./l2";
import { C10U07L3_GOAL, C10U07L3_ITEMS, C10U07L3_TEACHING, C10U07L3_VOCAB } from "./l3";
import { C10U07L4_GOAL, C10U07L4_ITEMS, C10U07L4_TEACHING, C10U07L4_VOCAB } from "./l4";
import { C10U07L5_GOAL, C10U07L5_ITEMS, C10U07L5_TEACHING, C10U07L5_VOCAB } from "./l5";
import { C10U07L6_GOAL, C10U07L6_ITEMS, C10U07L6_TEACHING, C10U07L6_VOCAB } from "./l6";
import { C10U07L7_GOAL, C10U07L7_ITEMS, C10U07L7_TEACHING, C10U07L7_VOCAB } from "./l7";
import { C10U07L8_GOAL, C10U07L8_ITEMS, C10U07L8_TEACHING, C10U07L8_VOCAB } from "./l8";
import { C10U07L9_GOAL, C10U07L9_ITEMS, C10U07L9_TEACHING, C10U07L9_VOCAB } from "./l9";
import { C10U07L10_GOAL, C10U07L10_ITEMS, C10U07L10_TEACHING, C10U07L10_VOCAB } from "./l10";
import { C10U07_QUIZA_ITEMS } from "./quiza";
import { C10U07_QUIZB_ITEMS } from "./quizb";

export const C10U07_META = {
  unitId: "c10u07",
  unitSlug: "c10u07",
  title: "Linear Relations & Functions",
  outcome: "RF1-RF8",
  badge: "Linear Functions",
};

export const C10U07_LESSONS: Lesson[] = [
  { id: "c10u07-1", code: "L1", title: "Interpreting Graphs That Tell a Story", outcome: "RF1" },
  { id: "c10u07-2", code: "L2", title: "Relations and Functions: What Makes It a Function", outcome: "RF2" },
  { id: "c10u07-3", code: "L3", title: "Slope: Rise over Run, and Slope as Rate of Change", outcome: "RF3" },
  { id: "c10u07-4", code: "L4", title: "Parallel and Perpendicular Slopes", outcome: "RF3" },
  { id: "c10u07-5", code: "L5", title: "Representing a Linear Relation: Words, Pairs, Tables, Graphs, Equations", outcome: "RF4" },
  { id: "c10u07-6", code: "L6", title: "Characteristics of a Graph: Intercepts", outcome: "RF5" },
  { id: "c10u07-7", code: "L7", title: "Domain and Range: Descriptions, Lists, Set-Builder, Interval Notation", outcome: "RF1/RF5" },
  { id: "c10u07-8", code: "L8", title: "Three Forms of a Line: Slope-Intercept, General, Slope-Point", outcome: "RF6" },
  { id: "c10u07-9", code: "L9", title: "Writing the Equation of a Line", outcome: "RF7" },
  { id: "c10u07-10", code: "L10", title: "Function Notation for Linear Functions", outcome: "RF8" },
];

export interface C10U07LessonData {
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
    };
  };
  items: PracticeItem[];
}

export const C10U07_DATA: Record<string, C10U07LessonData> = {
  "c10u07-1": { goal: C10U07L1_GOAL, vocab: C10U07L1_VOCAB, teaching: C10U07L1_TEACHING, items: C10U07L1_ITEMS },
  "c10u07-2": { goal: C10U07L2_GOAL, vocab: C10U07L2_VOCAB, teaching: C10U07L2_TEACHING, items: C10U07L2_ITEMS },
  "c10u07-3": { goal: C10U07L3_GOAL, vocab: C10U07L3_VOCAB, teaching: C10U07L3_TEACHING, items: C10U07L3_ITEMS },
  "c10u07-4": { goal: C10U07L4_GOAL, vocab: C10U07L4_VOCAB, teaching: C10U07L4_TEACHING, items: C10U07L4_ITEMS },
  "c10u07-5": { goal: C10U07L5_GOAL, vocab: C10U07L5_VOCAB, teaching: C10U07L5_TEACHING, items: C10U07L5_ITEMS },
  "c10u07-6": { goal: C10U07L6_GOAL, vocab: C10U07L6_VOCAB, teaching: C10U07L6_TEACHING, items: C10U07L6_ITEMS },
  "c10u07-7": { goal: C10U07L7_GOAL, vocab: C10U07L7_VOCAB, teaching: C10U07L7_TEACHING, items: C10U07L7_ITEMS },
  "c10u07-8": { goal: C10U07L8_GOAL, vocab: C10U07L8_VOCAB, teaching: C10U07L8_TEACHING, items: C10U07L8_ITEMS },
  "c10u07-9": { goal: C10U07L9_GOAL, vocab: C10U07L9_VOCAB, teaching: C10U07L9_TEACHING, items: C10U07L9_ITEMS },
  "c10u07-10": { goal: C10U07L10_GOAL, vocab: C10U07L10_VOCAB, teaching: C10U07L10_TEACHING, items: C10U07L10_ITEMS },
};

export const C10U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U07_QUIZA_ITEMS,
  B: C10U07_QUIZB_ITEMS,
};

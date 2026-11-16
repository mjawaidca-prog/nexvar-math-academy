// Unit MBG3U01 Facts to 18: Recall - lesson registry
// MB-only unit. MB outcome 3.N.10 (verbatim): "Apply mental math
// strategies to determine addition facts and related subtraction facts
// to 18 (9 + 9). Recall of addition and related subtraction facts to 18
// is expected by the end of Grade 3."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { MBG3U01L1_GOAL, MBG3U01L1_ITEMS, MBG3U01L1_TEACHING, MBG3U01L1_VOCAB } from "./l1";
import { MBG3U01L2_GOAL, MBG3U01L2_ITEMS, MBG3U01L2_TEACHING, MBG3U01L2_VOCAB } from "./l2";
import { MBG3U01_QUIZA_ITEMS } from "./quiza";
import { MBG3U01_QUIZB_ITEMS } from "./quizb";

export const MBG3U01_META = {
  unitId: "mbg3u01",
  unitSlug: "mbg3u01",
  title: "Facts to 18: Recall",
  outcome: "MB-3.N.10",
  badge: "Fact Finder",
};

export const MBG3U01_LESSONS: Lesson[] = [
  { id: "mbg3u01-1", code: "L1", title: "Addition facts to 18: doubles, near doubles, make-10 and count on", outcome: "MB-3.N.10" },
  { id: "mbg3u01-2", code: "L2", title: "Related subtraction facts to 18: fact families and think-addition", outcome: "MB-3.N.10" },
];

export interface MBG3U01LessonData {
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

export const MBG3U01_DATA: Record<string, MBG3U01LessonData> = {
  "mbg3u01-1": { goal: MBG3U01L1_GOAL, vocab: MBG3U01L1_VOCAB, teaching: MBG3U01L1_TEACHING, items: MBG3U01L1_ITEMS },
  "mbg3u01-2": { goal: MBG3U01L2_GOAL, vocab: MBG3U01L2_VOCAB, teaching: MBG3U01L2_TEACHING, items: MBG3U01L2_ITEMS },
};

export const MBG3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: MBG3U01_QUIZA_ITEMS,
  B: MBG3U01_QUIZB_ITEMS,
};

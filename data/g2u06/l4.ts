// Lesson G2U06 L4 - transcribed from curriculum/content/G2U06-unit-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U06L4_GOAL =
  "I can say how many unit fractions make 1 whole.";

export const G2U06L4_VOCAB = [
  { term: "One whole", def: "all the parts put together: 4 fourths put together make one whole." },
  { term: "Set", def: "a group of objects counted together, like 12 counters." },
  { term: "Group", def: "one part of a set split into equal groups." },
  { term: "Equal groups", def: "groups with the same number of objects in each group." },
];

export const G2U06L4_TEACHING = {
  workedExample:
    "How many fourths make 1 whole? Step 1: A fourth is 1 part of a whole split into 4 equal parts. Step 2: Count parts until the whole is back: 1 fourth, 2 fourths, 3 fourths, 4 fourths. Step 3: 4 fourths make 1 whole. The count you need is the same as the count of parts in the whole.",
  selfExplanation: {
    prompt: "It takes 5 fifths to make 1 whole because:",
    choices: [
      "fifths are small parts",
      "the whole was split into 5 parts, so 5 parts make the whole",
      "fifths are the biggest parts",
    ],
    answer: "the whole was split into 5 parts, so 5 parts make the whole",
  },
  paired: "How many halves make 1 whole? -> 2 halves",
  faded:
    "\"A whole is split into 7 equal parts. It takes ___ sevenths to make 1 whole.\" -> 7",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "4/4", parts: 4, shaded: 4 }], caption: "Count the fourths as they fill the bar: 1 fourth, 2 fourths, 3 fourths, 4 fourths. 4 fourths make 1 whole." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "2/2", parts: 2, shaded: 2 }], caption: "2 halves fill the whole: 2 halves make 1 whole." } satisfies VisualSpec,
  },
};

export const G2U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many thirds make 1 whole?",
    answer: "3 thirds", accept: ["3"],
    hints: [
      "A third is 1 part of a whole split into how many parts?",
      "Count the parts up to the whole: 1, 2, 3 thirds.",
      "It takes ___ thirds to make 1 whole.",
    ],
    wrongFeedback:
      "The whole was split into 3 equal parts. You need all 3 parts to build the whole again: 3 thirds.",
  },
  {
    n: 2, type: "short",
    question: "How many fifths make 1 whole?",
    answer: "5 fifths", accept: ["5"],
    hints: [
      "A fifth is 1 part of a whole split into how many parts?",
      "Count the parts up to the whole: 1, 2, 3, 4, 5 fifths.",
      "It takes ___ fifths to make 1 whole.",
    ],
    wrongFeedback:
      "The whole was split into 5 equal parts. You need all 5 parts to build the whole again: 5 fifths.",
  },
  {
    n: 3, type: "mc",
    question: "How many tenths make 1 whole?",
    choices: ["9", "10", "11"], answer: "10",
    hints: [
      "How many equal parts is a whole in tenths split into?",
      "You need every part to rebuild the whole - all of the tenths.",
      "The count of tenths in 1 whole is ___.",
    ],
    wrongFeedback:
      "A tenth is 1 of 10 equal parts. All 10 parts together make the whole: 10 tenths.",
  },
  {
    n: 4, type: "short",
    question: "A pie is in 4 equal parts. You eat 1 part. How many fourths are left?",
    answer: "3 fourths", accept: ["3"],
    visual: { kind: "fraction", bars: [{ label: "3/4", parts: 4, shaded: 4, crossedOut: 1 }], caption: "The crossed-out fourth is the part you eat. Count what's left: 3 fourths." },
    hints: [
      "How many fourths did the pie start with?",
      "Show 4 fingers; fold 1 down for the part eaten.",
      "4 - 1 = ___ fourths left.",
    ],
    wrongFeedback:
      "The pie had 4 fourths. Eating 1 part takes 1 fourth away: 4 - 1 = 3 fourths left.",
  },
  {
    n: 5, type: "short",
    question: "Mia joins 1/8 parts to build a strip. She uses 8 parts. What did she build?",
    answer: "1 whole strip", accept: ["1 whole", "a whole strip"],
    visual: { kind: "fraction", bars: [{ label: "8/8", parts: 8, shaded: 8 }], caption: "Mia joins 1/8 parts until the strip is full: 8 parts build 1 whole strip." },
    hints: [
      "An eighth is 1 part of a whole split into how many parts?",
      "Mia used 8 parts - all of the parts of that whole.",
      "All 8 eighths put together make ___.",
    ],
    wrongFeedback:
      "Eighths come from a whole split into 8 parts. 8 eighths is all the parts - that makes 1 whole strip.",
  },
  {
    n: 6, type: "short",
    question: "8 counters are split into 4 equal groups. How many counters in 1 group?",
    answer: "2 counters", accept: ["2"],
    visual: { kind: "array", layout: "grid", rows: 4, cols: 2, shadeRows: 1, caption: "8 counters split into 4 equal groups of 2. The shaded row is 1 group: 2 counters." },
    hints: [
      "The groups are equal, so each group gets the same count.",
      "Deal the counters out: 1 to each group, again and again, until all 8 are placed.",
      "Each group ends with ___ counters.",
    ],
    wrongFeedback:
      "Share 8 counters into 4 groups, 1 at a time to each group. Each group ends with 2 counters.",
  },
  {
    n: 7, type: "mc",
    question: "12 stickers are split into 3 equal groups. 1 group is what fraction of the set?",
    choices: ["1/2", "1/3", "1/4"], answer: "1/3",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 4, shadeRows: 1, caption: "12 stickers in 3 equal groups of 4. The shaded group is 1 group of the 3 — 1/3 of the set." },
    hints: [
      "The fraction of a set counts groups. How many equal groups are there?",
      "1 group out of 3 equal groups - write 1 over the count of groups.",
      "1 group is 1/__ of the set.",
    ],
    wrongFeedback:
      "Count the groups, not the stickers: 3 equal groups, so 1 group is 1 of 3 - 1/3 of the set.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue says: \"2 fourths make 1 whole.\" Is Sue right?",
    answer: "No - 4 fourths", accept: ["No. 4 fourths make 1 whole", "4 fourths", "No, it takes 4"],
    visual: { kind: "fraction", bars: [{ label: "2/4", parts: 4, shaded: 2 }], caption: "Sue's 2 fourths fill only half the bar. It takes 4 fourths to make 1 whole — Sue is wrong." },
    hints: [
      "How many fourths are in a whole split into 4 equal parts?",
      "Sue used only 2 of the 4 parts - that is half the whole, not the whole.",
      "Sue is wrong: it takes ___ fourths to make 1 whole.",
    ],
    wrongFeedback:
      "A whole split into fourths has 4 parts. 2 fourths is only half the parts - Sue needs all 4 fourths to make the whole.",
  },
  {
    n: 9, type: "short",
    question: "10 apples are split into 5 equal groups. How many apples are in 1 group?",
    answer: "2 apples", accept: ["2"],
    visual: { kind: "array", layout: "grid", rows: 5, cols: 2, shadeRows: 1, caption: "10 apples in 5 equal groups. The shaded group is 1 group: 2 apples." },
    hints: [
      "The groups are equal. How many groups are the apples shared into?",
      "Deal the apples out 1 at a time to the 5 groups until all 10 are placed.",
      "Each group ends with ___ apples.",
    ],
    wrongFeedback:
      "Share 10 apples into 5 groups, 1 at a time to each group. Each group gets 2 apples.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A whole is split into 6 equal parts. How many sixths make 1 whole?",
    answer: "6 sixths", accept: ["6"],
    hints: [
      "How many equal parts is this whole split into?",
      "The whole is all of its parts put together - count every sixth.",
      "It takes ___ sixths to make 1 whole.",
    ],
    wrongFeedback:
      "The whole has 6 equal parts, and the whole is all of its parts. 6 sixths make 1 whole.",
  },
];

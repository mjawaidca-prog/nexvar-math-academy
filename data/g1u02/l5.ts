// Lesson G1U02 L5 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U02L5_GOAL =
  "I can skip count by twos to 20.";

export const G1U02L5_VOCAB = [
  { term: "Skip count", def: "count by jumping the same amount each time." },
  { term: "By twos", def: "each jump adds two." },
  { term: "Pair", def: "two things that go together, like two shoes." },
  { term: "Jump", def: "one hop in a skip count." },
];

export const G1U02L5_TEACHING = {
  workedExample:
    "Five pairs of shoes are in a row. Skip count by 2s to count the shoes: 2, 4, 6, 8, ___. Step 1: One pair is 2 shoes. The count starts: 2. Step 2: One pair at a time: 4, 6, 8. Step 3: The fifth pair lands the count on 10. Five pairs are 10 shoes.",
  selfExplanation: {
    prompt: "Each jump adds how many?",
    choices: [
      "2",
      "5",
      "10",
    ],
    answer: "2",
  },
  paired: "Skip count by 2s: 12, 14, ___. -> 16",
  faded:
    "\"Skip count by 2s: 6, 8, ___.\" -> 10",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2], caption: "Five pairs of shoes. Skip count by 2s, one pair at a time: 2, 4, 6, 8, 10." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 10, max: 18, step: 2, start: 12, jumps: [{ from: 12, to: 14 }, { from: 14, to: 16 }], caption: "Skip count by 2s from 12: 14, 16." } satisfies VisualSpec,
  },
};

export const G1U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Skip count by 2s: 2, 4, ___, 8. Write the missing number.",
    answer: "6",
    hints: [
      "How much does each jump add?",
      "Start at 2 and jump: 4 is one jump. Jump again.",
      "2, 4, ___, 8 - the missing landing is one jump of 2 past 4: ___.",
    ],
    wrongFeedback:
      "Each jump adds 2: 2, 4, then 6, then 8.",
  },
  {
    n: 2, type: "short",
    question: "What number comes after 12 when you skip count by 2s?",
    answer: "14",
    hints: [
      "Are you counting by ones or jumping by twos?",
      "From 12, one jump of one pair.",
      "12 plus one jump of 2 lands on ___.",
    ],
    wrongFeedback:
      "Add one jump of 2 to 12. The next landing is 14.",
  },
  {
    n: 3, type: "mc",
    question: "Which list skip counts by 2s?",
    choices: ["2, 4, 6, 8", "2, 3, 4, 5", "2, 4, 5, 6"], answer: "2, 4, 6, 8",
    hints: [
      "In which list does every jump add the same amount?",
      "Check list B: 2 to 3 adds 1, not 2.",
      "The list where each jump adds one whole pair is your answer.",
    ],
    wrongFeedback:
      "2, 4, 6, 8 jumps by 2 each time. 2, 3, 4, 5 counts by ones — those are not jumps of 2.",
  },
  {
    n: 4, type: "short",
    question: "4 pairs of mittens. Skip count by 2s to count them. How many mittens?",
    answer: "8",
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2], caption: "4 pairs of mittens. Count by 2s: 2, 4, 6, 8 mittens." } satisfies VisualSpec,
    hints: [
      "How many jumps do you make - one for each what?",
      "Four pairs means four jumps: 2, 4, 6, and one more.",
      "The fourth landing is ___.",
    ],
    wrongFeedback:
      "One jump for each pair: 2, 4, 6, 8. Four pairs are 8 mittens.",
  },
  {
    n: 5, type: "short",
    question: "Skip count by 2s: 16, 18, ___. Write the next number.",
    answer: "20",
    hints: [
      "Where does the by-2s chain end?",
      "From 18, one jump of 2 reaches the end.",
      "18 plus one jump of 2 lands on ___.",
    ],
    wrongFeedback:
      "Jump by twos: 16, 18, then 20 - the end of the by-2s chain.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo skip counts by 2s: 2, 4, 6, 9, 10. What went wrong?",
    choices: ["9 is wrong. It should be 8.", "Nothing is wrong. 9 comes after 6.", "10 is wrong. It should be 9."], answer: "9 is wrong. It should be 8.",
    visual: { kind: "numberLine", min: 0, max: 12, step: 2, points: [{ value: 2, label: "2" }, { value: 4, label: "4" }, { value: 6, label: "6" }, { value: 8, label: "8", tone: "a" }], caption: "Skip counting by 2s lands only on these numbers. After 6 comes 8 — never 9." } satisfies VisualSpec,
    hints: [
      "Check each of Leo's jumps: does each one add 2?",
      "2 to 4 adds 2. 4 to 6 adds 2. 6 to 9 adds 3.",
      "The bad jump lands on 9 - it should land one jump of 2 past 6: ___.",
    ],
    wrongFeedback:
      "Check the jumps: 6 plus one jump of 2 is 8. 9 is only 3 more than 6 - not a jump of 2.",
  },
  {
    n: 7, type: "short",
    question: "Skip count by 2s: 8, 10, ___, 14. Write the missing number.",
    answer: "12",
    hints: [
      "Jump by twos from 10. Where do you land?",
      "One jump of 2 past 10 fills the gap before 14.",
      "8, 10, ___, 14 - the gap is ___.",
    ],
    wrongFeedback:
      "Jump by twos: 8, 10, then 12, then 14.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Skip count by 2s from 0: 0, 2, ___, 6, ___, 10, 12, ___, 16, 18, ___. Write the missing numbers.",
    answer: "4, 8, 14, 20", accept: ["4,8,14,20", "4 8 14 20"],
    hints: [
      "Jump by twos and say every landing out loud.",
      "The landings are: 2, a gap, 6, a gap, 10, 12, a gap, 16, 18, a gap.",
      "The gaps are one jump past 2, past 6, past 12, and the last landing: 4, 8, 14, ___.",
    ],
    wrongFeedback:
      "Jump by twos and fill the gaps: 4 after 2, 8 after 6, 14 after 12, and 20 at the end.",
  },
];

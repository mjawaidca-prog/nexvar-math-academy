// Lesson G1U02 L4 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U02L4_GOAL =
  "I can skip count by fives to 100.";

export const G1U02L4_VOCAB = [
  { term: "Skip count", def: "count by jumping the same amount each time." },
  { term: "By fives", def: "each jump adds five." },
  { term: "Jump", def: "one hop in a skip count." },
  { term: "Pattern", def: "something that happens again and again the same way." },
];

export const G1U02L4_TEACHING = {
  workedExample:
    "Skip count by 5s: 5, 10, 15, ___. What comes next? Step 1: One hand shows 5 fingers. The count starts: 5. Step 2: One more hand: 10. One more: 15. Step 3: Each jump adds 5. The next jump lands on 20.",
  selfExplanation: {
    prompt: "Each jump adds how many?",
    choices: [
      "5",
      "10",
      "1",
    ],
    answer: "5",
  },
  paired: "Skip count by 5s: 25, 30, ___. -> 35",
  faded:
    "\"Skip count by 5s: 40, 45, ___.\" -> 50",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 25, step: 5, start: 0, jumps: [{ from: 0, to: 5 }, { from: 5, to: 10 }, { from: 10, to: 15 }, { from: 15, to: 20 }], caption: "Each hop adds 5 — one more hand of fingers: 5, 10, 15, 20." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 20, max: 40, step: 5, start: 25, jumps: [{ from: 25, to: 30 }, { from: 30, to: 35 }], caption: "Keep hopping by 5s: 25, 30, 35." } satisfies VisualSpec,
  },
};

export const G1U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Skip count by 5s: 5, 10, ___, 20. Write the missing number.",
    answer: "15",
    hints: [
      "How much does each jump add?",
      "Start at 5 and jump: 10 is one jump. Jump again.",
      "5, 10, ___, 20 - the missing landing is one jump of 5 past 10: ___.",
    ],
    wrongFeedback:
      "Each jump adds 5: 5, 10, then 15, then 20.",
  },
  {
    n: 2, type: "short",
    question: "What number comes after 45 when you skip count by 5s?",
    answer: "50",
    hints: [
      "Are you counting by ones or jumping by fives?",
      "From 45, one jump of 5 - the landing ends in 0.",
      "45 plus one jump of 5 lands on ___.",
    ],
    wrongFeedback:
      "Add one jump of 5 to 45. The next landing is 50.",
  },
  {
    n: 3, type: "mc",
    question: "Which list skip counts by 5s?",
    choices: ["5, 10, 15, 20", "5, 6, 7, 8", "5, 10, 20, 25"], answer: "5, 10, 15, 20",
    hints: [
      "In which list does every jump add the same amount?",
      "Check list B: 5 to 6 adds 1, not 5.",
      "The list where each jump adds a whole hand of 5 is your answer.",
    ],
    wrongFeedback:
      "5, 10, 15, 20 jumps by 5 each time. 5, 6, 7, 8 counts by ones — those are not jumps of 5.",
  },
  {
    n: 4, type: "short",
    question: "Skip count by 5s: 80, 85, 90, ___. Write the next number.",
    answer: "95",
    hints: [
      "Look at the endings: 80 ends in 0, 85 ends in 5. What ending comes next?",
      "The landings take turns: 0, 5, 0, 5. After 90 (ends in 0) comes a landing that ends in 5.",
      "One jump of 5 past 90 lands on ___.",
    ],
    wrongFeedback:
      "Keep jumping by fives: 80, 85, 90, then 95.",
  },
  {
    n: 5, type: "short",
    question: "6 groups of 5 dots. Skip count by 5s: 5, 10, 15, 20, 25, ___. How many dots in all?",
    answer: "30",
    visual: { kind: "array", layout: "grid", rowCounts: [5, 5, 5, 5, 5, 5], caption: "6 groups of 5 dots. Skip count the groups: 5, 10, 15, 20, 25, 30." } satisfies VisualSpec,
    hints: [
      "How many jumps do you make - one for each what?",
      "Six groups means six jumps. You are given five landings; make one more jump.",
      "The sixth landing is one jump of 5 past 25: ___.",
    ],
    wrongFeedback:
      "One jump for each group: the sixth landing is 30. Count the landings: 5, 10, 15, 20, 25, 30.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia skip counts by 5s: 5, 10, 15, 25, 30. What went wrong?",
    choices: ["20 is missing. After 15 comes 20.", "Nothing is wrong. 25 comes after 15.", "30 is wrong. It should be 20."], answer: "20 is missing. After 15 comes 20.",
    visual: { kind: "numberLine", min: 0, max: 35, step: 5, start: 5, jumps: [{ from: 5, to: 20, hops: 3 }], caption: "Hop by 5s from 5: 10, 15, 20. After 15 comes 20 — Nia jumped right over it." } satisfies VisualSpec,
    hints: [
      "Check each of Nia's jumps: does each one add 5?",
      "5 to 10 adds 5. 10 to 15 adds 5. 15 to 25 adds 10.",
      "The missing landing sits between 15 and 25: it is ___.",
    ],
    wrongFeedback:
      "Check the jumps: 15 to 25 adds 10, not 5. One landing is missing between them.",
  },
  {
    n: 7, type: "short",
    question: "Skip count by 5s: 35, 40, ___, 50. Write the missing number.",
    answer: "45",
    hints: [
      "Jump by fives from 40. Where do you land?",
      "One jump of 5 past 40 fills the gap before 50.",
      "35, 40, ___, 50 - the gap is ___.",
    ],
    wrongFeedback:
      "Jump by fives: 35, 40, then 45, then 50.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Skip count by 5s from 0: 0, 5, ___, 15, ___, 25, 30, ___, 40. Write the missing numbers.",
    answer: "10, 20, 35", accept: ["10,20,35", "10 20 35"],
    hints: [
      "Jump by fives and say every landing out loud.",
      "The landings are: 5, a gap, 15, a gap, 25, 30, a gap, 40.",
      "The gaps are one jump past 5, one jump past 15, and one jump past 30: 10, 20, ___.",
    ],
    wrongFeedback:
      "Jump by fives and fill the gaps: 10 after 5, 20 after 15, and 35 after 30.",
  },
];

// Lesson G2U01 L5 - transcribed from curriculum/content/G2U01-place-value-1000.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U01L5_GOAL =
  "I can count forward and backward by 1s from any number within 1000.";

export const G2U01L5_VOCAB = [
  { term: "Forward", def: "counting in the order 1, 2, 3, ... toward bigger numbers." },
  { term: "Backward", def: "counting in the reverse order, toward smaller numbers." },
  { term: "Before", def: "the number right in front: 299 comes just before 300." },
  { term: "After", def: "the number right behind: 301 comes just after 300." },
];

export const G2U01L5_TEACHING = {
  workedExample:
    "Count on from 296: 296, 297, 298, 299, ___, ___. Step 1 (the ones flip): 297, 298, 299 - the ones digit climbs 7, 8, 9. Step 2 (the hundred flips): after 299, the ones run out. A new hundred starts: 300. Step 3 (keep going): after 300 comes 301. Say it plainly: 299 is the last number of the 200s. The number after it opens the 300s: 300.",
  selfExplanation: {
    prompt: "After 299 comes 300 because...",
    choices: [
      "299 is the last 200-number; counting on rolls into the next hundred",
      "300 is a rounder number, so it jumps ahead",
      "We skip 200 numbers and start again",
    ],
    answer: "299 is the last 200-number; counting on rolls into the next hundred",
  },
  paired: "Count on: 497, 498, 499, ___, ___ -> 500, 501",
  faded:
    "\"Count on: 698, 699, ___, ___\" -> 700, 701",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 294, max: 303, start: 296,
      jumps: [{ from: 296, to: 300, hops: 4 }, { from: 300, to: 301 }],
      caption: "Count on from 296: 297, 298, 299 — then the ones run out and a new hundred opens: 300, 301.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 495, max: 503, start: 497,
      jumps: [{ from: 497, to: 500, hops: 3 }, { from: 500, to: 501 }],
      caption: "497, 498, 499 — then 500 opens the next hundred, and 501 follows.",
    } satisfies VisualSpec,
  },
};

export const G2U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count on by 1s: 458, 459, ___, ___.",
    answer: "460, 461", accept: ["460,461"],
    hints: [
      "Are the numbers growing or shrinking? By how much each step?",
      "Walk the number line in your head: after 459 the ones digit rolls from 9 to 0 and the tens grow.",
      "The number after 459 is 460; count on one more step and say both numbers.",
    ],
    wrongFeedback: "After 459 the ones roll from 9 to 0 and the tens grow: 460. Count on one more: 461.",
  },
  {
    n: 2, type: "short",
    question: "Count back by 1s: 725, 724, ___, ___.",
    answer: "723, 722", accept: ["723,722"],
    hints: [
      "Counting back, what happens to the ones digit each step?",
      "725, 724 - the ones go 5, 4, and keep dropping by 1.",
      "The number after 724 counting back is 723; drop one more and say both numbers.",
    ],
    wrongFeedback: "Counting back, the ones drop by 1 each step: after 724 comes 723, then 722.",
  },
  {
    n: 3, type: "mc",
    question: "Which list counts forward by 1s?",
    choices: ["388, 389, 400, 401", "388, 389, 390, 391", "388, 390, 392, 394", "391, 390, 389, 388"], answer: "388, 389, 390, 391",
    hints: [
      "Forward by 1s means each number grows by exactly 1. Check the jumps in each list.",
      "List A jumps from 389 to 400 - that is a jump of 11, not 1. List C grows by 2s. List D shrinks.",
      "Find the list where every step adds exactly 1, with no jumps.",
    ],
    wrongFeedback: "Counting forward by 1s means every step adds exactly 1 - no jumps, no steps of 2. Only one list does that all the way: 388, 389, 390, 391.",
  },
  {
    n: 4, type: "short",
    question: "What number comes just after 899?",
    answer: "900",
    hints: [
      "899 is the last number of which hundred family?",
      "After the last 800-number, a new hundred opens - like after 299 comes 300.",
      "The new hundred after the 800s is the 900s; its first number is 900. Say it.",
    ],
    wrongFeedback: "899 is the last number of the 800s. After it, a new hundred opens: 900.",
  },
  {
    n: 5, type: "short",
    question: "A counter shows 567. The class counts on 3 more counts, by 1s. What is the last number they say?",
    answer: "570",
    hints: [
      "Count on from 567, one number per count. Say the counts quietly.",
      "The counts are 568 (1st), 569 (2nd), and one more (3rd).",
      "569 + 1 gives the 3rd count - say the last number.",
    ],
    wrongFeedback: "Count on 3 from 567: 568, 569, 570. The last number the class says is 570.",
  },
  {
    n: 6, type: "short",
    question: "What number comes just before 300?",
    answer: "299",
    hints: [
      "Counting back from 300 steps into which hundred family?",
      "Before a whole hundred comes the \"99\" number of the family below - before 400 is 399. Use the same pattern.",
      "The family below the 300s is the 200s; its last number is 299. Say it.",
    ],
    wrongFeedback: "Just before a whole hundred comes the 99 number of the family below. Before 300 comes 299.",
  },
  {
    n: 7, type: "mc",
    question: "We count back by 1s: 508, 507, 506, 505, ___. What comes next?",
    choices: ["504", "506", "510", "500"], answer: "504",
    hints: [
      "Counting back, each number drops by how much?",
      "The ones digits go 8, 7, 6, 5 - dropping by 1 each time. The next ones digit is 4.",
      "Keep the 50 in front and drop the ones to 4 - choose that number.",
    ],
    wrongFeedback: "Counting back drops the ones by 1 each time: 8, 7, 6, 5, then 4. The next number is 504.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam counts: 297, 298, 299, 200, 201. Is Sam right? Write the number Sam got wrong?",
    answer: "300", accept: ["Sam is wrong. After 299 comes 300, not 200. 299 is the last number of the 200s, and counting on opens the 300s.", "No, 300", "No - 300"],
    visual: {
      kind: "numberLine",
      min: 296, max: 303, start: 299,
      jumps: [{ from: 299, to: 300 }],
      caption: "After 299 comes 300 — not 200. 299 is the last number of the 200s; the next number opens the 300s.",
    },
    hints: [
      "299 is the last number of the 200s. What hundred family opens next?",
      "Think of the number line: 299 sits right before the 300 mark. The next step lands on 300 itself.",
      "The number after 299 is the first 300-number - say it, then judge Sam's count.",
    ],
    wrongFeedback:
      "299 is the end of the 200s, not the start. The number line does not loop back - after the last 200 comes the first 300: 300.",
  },
  {
    n: 9, type: "short",
    question: "Mia counts back from 1000 by 1s, for 4 counts. What is the last number she says?",
    answer: "996",
    hints: [
      "Start at 1000 and count back, one number per count.",
      "Her counts are 999 (1st), 998 (2nd), 997 (3rd), and one more.",
      "997 - 1 gives the 4th count - say the last number.",
    ],
    wrongFeedback: "Count back 4 from 1000: 999, 998, 997, 996. The last number Mia says is 996.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count on by 1s: 995, 996, ___, ___, ___, ___.",
    answer: "997, 998, 999, 1000", accept: ["997,998,999,1000"],
    visual: {
      kind: "numberLine",
      min: 993, max: 1001, start: 995,
      jumps: [{ from: 995, to: 1000, hops: 5 }],
      caption: "Count on from 995: 996, 997, 998, 999, 1000.",
    },
    hints: [
      "The ones digit climbs 5, 6, and keeps going. What happens when it reaches 9?",
      "After 999 the count rolls into a new thousand: the very next number is 1000, the top of our counting range.",
      "Say the counts in order: after 996 comes 997, then two more ones-steps, then the roll-over number.",
    ],
    wrongFeedback: "Stop at the end of the count: after 999 comes 1000, the first number of a new thousand. The count runs 997, 998, 999, 1000.",
  },
];

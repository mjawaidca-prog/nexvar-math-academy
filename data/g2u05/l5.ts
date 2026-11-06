// Lesson G2U05 L5 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U05L5_GOAL =
  "I can subtract two-digit numbers: take the tens first, or count on.";

export const G2U05L5_VOCAB = [
  { term: "Difference", def: "the answer to a subtraction. In 87 - 24 = 63, the difference is 63." },
  { term: "Count on", def: "to start at the smaller number and jump up to the bigger number. The jumps together make the difference." },
  { term: "Count back", def: "to start at the bigger number and jump back by the smaller number." },
  { term: "Number line", def: "a line of numbers in order. Jumps on the line show adding and subtracting." },
];

export const G2U05L5_TEACHING = {
  workedExample:
    "Subtract 87 - 24. Step 1 - SPLIT THE 24: 24 is 20 and 4. Step 2 - TAKE THE TENS: 87 - 20 = 67. Step 3 - TAKE THE ONES: 67 - 4 = 63. So 87 - 24 = 63. Big bites first, small bites last.",
  selfExplanation: {
    prompt: "Why do we split 24 into 20 and 4 in 87 - 24?",
    choices: [
      "Taking the tens first, then the ones, keeps every step easy",
      "So the ones come off first",
      "So we can cross out the 2 and the 4",
    ],
    answer: "Taking the tens first, then the ones, keeps every step easy",
  },
  paired: "76 - 35: take 30, then 5. -> 76 - 30 = 46, then 46 - 5 = 41",
  faded: "68 - 23: 68 - 20 = 48, then 48 - ___ = ___ -> 3; 45",
  visuals: {
    workedExample: { kind: "numberLine", min: 60, max: 90, start: 87, jumps: [{ from: 87, to: 67, label: "−20" }, { from: 67, to: 63, label: "−4" }], caption: "Split 24 into 20 and 4. Big bite first: 87 − 20 = 67. Small bite last: 67 − 4 = 63." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 38, max: 79, start: 76, jumps: [{ from: 76, to: 46, label: "−30" }, { from: 46, to: 41, label: "−5" }], caption: "76 − 35: take the 30 first (46), then the 5: 41." } satisfies VisualSpec,
  },
};

export const G2U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "97 - 43 = ___",
    answer: "54",
    hints: [
      "Split 43 into tens and ones. Which part leaves first?",
      "97 - 40 = 57.",
      "Now take the ones: 57 - 3.",
    ],
    wrongFeedback: "Take the tens first: 97 - 40, then take the 3 ones.",
  },
  {
    n: 2, type: "short",
    question: "84 - 37 = ___",
    answer: "47",
    visual: { kind: "numberLine", min: 44, max: 87, start: 84, jumps: [{ from: 84, to: 54, label: "−30" }, { from: 54, to: 47, label: "−7" }], caption: "84 − 37: jump back 30 to 54, then back 7 to 47." },
    hints: [
      "Taking 37 away crosses a ten. Which strategy hops up instead?",
      "Jump 37 -> 40 (that is 3), then 40 -> 80 (that is 40).",
      "One last jump lands on 84; add the three jumps.",
    ],
    wrongFeedback: "Count on from 37: jump to 40, then to 80, then to 84. Add the jumps.",
  },
  {
    n: 3, type: "mc",
    question: "65 - 28 = ___",
    choices: ["47", "43", "37", "33"], answer: "37",
    hints: [
      "One choice came from flipping the ones. Which strategy avoids flipping?",
      "Count on: 28 -> 30 is 2, 30 -> 60 is 30.",
      "Add the last jump, 60 -> 65, to the jumps you have.",
    ],
    wrongFeedback: "Do not flip the ones. Count on from 28 to 65 and add the jumps.",
  },
  {
    n: 4, type: "short",
    question: "100 - 46 = ___",
    answer: "54",
    visual: { kind: "numberLine", min: 43, max: 103, start: 46, jumps: [{ from: 46, to: 50, label: "+4" }, { from: 50, to: 100, label: "+50" }], caption: "Count on from 46 up to 100: +4 lands on 50, +50 lands on 100. The jumps total 54 — so 100 − 46 = 54." },
    hints: [
      "The start is 100 - the biggest minuend we use. Count on or count back?",
      "Count on from 46: 46 -> 50 is 4, 50 -> 100 is 50.",
      "Add the two jumps.",
    ],
    wrongFeedback: "Count back from 100, or count on from 46 to 100. The jumps must total the difference.",
  },
  {
    n: 5, type: "short",
    question: "There were 92 ducks on a pond. 47 flew away. How many ducks are left?",
    answer: "45 ducks", accept: ["45"],
    hints: [
      "Ducks leave the pond - which operation tells how many stay?",
      "Count on from 47: jump 3 to 50, then 40 to 90.",
      "Add the last jump, 90 -> 92, to your jumps.",
    ],
    wrongFeedback: "Count on from 47 to 92: land on 50, then on 90, then on 92.",
  },
  {
    n: 6, type: "short",
    question: "71 - 45 = ___",
    answer: "26",
    hints: [
      "Count on from 45. Which ten do you land on first?",
      "45 -> 50 is 5, and 50 -> 70 is 20.",
      "Add the final jump, 70 -> 71, to 5 and 20.",
    ],
    wrongFeedback: "Count on from 45: jump to 50, then to 70, then to 71.",
  },
  {
    n: 7, type: "mc",
    question: "53 - 26 = ___",
    choices: ["27", "37", "33", "29"], answer: "27",
    hints: [
      "Which choice was built by flipping the ones, 6 - 3?",
      "Count on from 26: 26 -> 30 is 4, 30 -> 50 is 20.",
      "Add the last jump, 50 -> 53, to your jumps and match the choice.",
    ],
    wrongFeedback: "Flipping the ones (6 - 3 and 5 - 2) builds the wrong difference. Count on from 26 to 53 and add the jumps: 27.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia does 63 - 28. She says: \"8 - 3 = 5 and 6 - 2 = 4, so the answer is 45.\" What is the correct difference?",
    answer: "35",
    accept: ["Mia flipped the ones: she took 3 from 8, but the problem takes 8 from 3. Counting on from 28 to 63 gives 35.", "Mia flipped the ones; correct difference 35"],
    visual: { kind: "numberLine", min: 32, max: 66, start: 63, jumps: [{ from: 63, to: 43, label: "−20" }, { from: 43, to: 35, label: "−8" }], caption: "Mia swapped the ones digits (8 − 3). Subtraction does not swap: take 20 first — 63 − 20 = 43 — then take 8: 43 − 8 = 35." },
    hints: [
      "In 63 - 28, which number is taken from which?",
      "Mia took 3 from 8 - the ones are upside down. 8 cannot come off 3.",
      "Count on from 28 to 63 to find the true difference.",
    ],
    wrongFeedback:
      "In subtraction the top number stays on top. When the ones do not reach, count on - do not flip.",
  },
  {
    n: 9, type: "short",
    question: "A rope is 88 cm long. Lee cuts off 39 cm. How much rope is left?",
    answer: "49 cm", accept: ["49"],
    hints: [
      "\"How much is left\" after cutting - add or subtract?",
      "Count on from 39: 39 -> 40 is 1, 40 -> 80 is 40.",
      "Add the last jump, 80 -> 88, to your jumps.",
    ],
    wrongFeedback: "What is left is a difference: 88 - 39. Count on from 39 to 88.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "76 - 48 = ___",
    answer: "28",
    visual: { kind: "numberLine", min: 25, max: 79, start: 76, jumps: [{ from: 76, to: 36, label: "−40" }, { from: 36, to: 28, label: "−8" }], caption: "76 − 48: back 40 to 36, then back 8 to 28." },
    hints: [
      "Start at 48 and hop to 76. Which tens will you land on?",
      "48 -> 50 is 2, and 50 -> 70 is 20.",
      "Add the final jump, 70 -> 76, to your jumps.",
    ],
    wrongFeedback: "Count on from 48: land on 50, then on 70, then on 76. Add the jumps.",
  },
];

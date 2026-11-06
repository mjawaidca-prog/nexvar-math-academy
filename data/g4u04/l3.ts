// Lesson G4U04 L3 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U04L3_GOAL =
  "I can multiply a 3-digit number by a 1-digit number with the standard algorithm - multiplying ones, tens, then hundreds, carrying (regrouping) whenever a column product is 10 or more - and I can check my answer with a quick estimate.";

export const G4U04L3_VOCAB = [
  { term: "Standard algorithm", def: "the conventional step-by-step written method: same moves every time, ones column first, working right to left." },
  { term: "Carry (regroup)", def: "when a column product is 10 or more, write the ones digit and carry the tens digit to the next column. In 7 x 3 = 21: write 1, carry 2." },
  { term: "Digit", def: "a single symbol 0-9. The number 247 has three digits: 2, 4 and 7." },
];

export const G4U04L3_TEACHING = {
  workedExample:
    "247 x 3. First, estimate: 247 is about 250, and 250 x 3 = 750. The answer should land near 750. Step 1 (ones): 7 x 3 = 21. Write 1 in the ones place; carry the 2 (it is 2 TENS) above the tens column. Step 2 (tens): 4 x 3 = 12, then ADD the carried 2: 12 + 2 = 14. Write 4; carry 1. Step 3 (hundreds): 2 x 3 = 6, then add the carried 1: 6 + 1 = 7. Write 7. Answer: 741. Estimate said about 750 - reasonable. Say it plainly: the algorithm is L2's partial products in a tighter coat. The \"carry\" is just a partial product's tens digit moving to its proper column - nothing is magic, and the carried digit must be ADDED after multiplying the next column, never before.",
  selfExplanation: {
    prompt: "After multiplying the tens column, we add the carried digit because...",
    choices: [
      "The carried digit is part of the ones column's product - it belongs to the tens value and would be lost otherwise",
      "Adding makes the answer bigger",
    ],
    answer: "The carried digit is part of the ones column's product - it belongs to the tens value and would be lost otherwise",
  },
  paired: "165 x 4 -> ones: 5 x 4 = 20, write 0 carry 2; tens: 6 x 4 = 24 + 2 = 26, write 6 carry 2; hundreds: 1 x 4 = 4 + 2 = 6 -> 660.",
  faded:
    "\"384 x 2: ones 4 x 2 = 8; tens 8 x 2 = 16, write 6 carry 1; hundreds 3 x 2 = 6, plus the carried 1 = ___.\" -> 7 - the product is 768",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 800, step: 100,
      points: [{ value: 750, label: "estimate: about 750", tone: "attention" }, { value: 741, label: "exact: 741", tone: "result" }],
      caption: "Estimate first: 250 x 3 = 750. The algorithm's 741 lands right beside it — reasonable.",
    } satisfies VisualSpec,
  },
};

export const G4U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "134 x 4 = ___",
    answer: "536",
    hints: [
      "Which column do you multiply first? What is 4 x 4?",
      "16 - write 6, carry 1. Tens: 3 x 4 = 12, now add the waiting carry.",
      "Tens gives 13 (write 3, carry 1); hundreds: 1 x 4, plus 1 more. The answer has three digits in the 500s.",
    ],
    wrongFeedback:
      "Work right to left: 4 x 4 = 16 (write 6, carry 1); 3 x 4 = 12 + 1 = 13 (write 3, carry 1); 1 x 4 + 1 = 5. If you got 426, the carries were dropped at every step (16 -> 6, 12 -> 2, 4).",
  },
  {
    n: 2, type: "short",
    question: "257 x 2 = ___",
    answer: "514",
    hints: [
      "Start at the ones: 7 x 2 = 14. What do you write, what do you carry?",
      "Write 4, carry 1. Tens: 5 x 2 = 10 - the carry is still waiting.",
      "10 + 1 = 11 (write 1, carry 1); hundreds: 2 x 2 + 1. The answer is just past 500.",
    ],
    wrongFeedback:
      "Ones: 7 x 2 = 14 - write 4, carry 1. Tens: 5 x 2 = 10 + 1 = 11 - write 1, carry 1. Hundreds: 2 x 2 + 1 = 5.",
  },
  {
    n: 3, type: "mc",
    question: "389 x 3 =",
    choices: ["1,067", "1,167", "1,157", "967"], answer: "1,167",
    hints: [
      "Estimate first: 389 is about 400, x 3 is about 1,200. Which choices are already too small?",
      "Ones: 9 x 3 = 27 - write 7, carry 2. Tens: 8 x 3 = 24, plus the carry.",
      "Tens: 26 (write 6, carry 2); hundreds: 3 x 3 = 9, plus 2 = 11. The answer is 1,1_7 - match the choice.",
    ],
    wrongFeedback:
      "Ones: 9 x 3 = 27 (write 7, carry 2); tens: 8 x 3 = 24 + 2 = 26 (write 6, carry 2); hundreds: 3 x 3 + 2 = 11. 1,067 and 1,157 each lose a carry; 967 loses the thousands digit.",
  },
  {
    n: 4, type: "short",
    question: "516 x 3 = ___",
    answer: "1,548", accept: ["1548"],
    hints: [
      "Ones column: 6 x 3 = 18. Write 8 - where does the 1 go?",
      "Tens: 1 x 3 = 3, plus the carried 1 = 4. No new carry.",
      "Hundreds: 5 x 3 = 15, written as two digits at the front. The answer is 1,5_8.",
    ],
    wrongFeedback:
      "Ones: 6 x 3 = 18 (write 8, carry 1); tens: 1 x 3 + 1 = 4; hundreds: 5 x 3 = 15. If your tens digit is not 4, the 1 carried from 18 never joined the tens column.",
  },
  {
    n: 5, type: "short",
    question: "A tour bus carries 148 passengers on each trip. How many passengers does it carry in 5 trips?",
    answer: "740 passengers", accept: ["740"],
    visual: {
      kind: "numberLine",
      min: 0, max: 800, step: 100,
      points: [{ value: 750, label: "estimate: 150 x 5 = 750", tone: "attention" }, { value: 740, label: "?", tone: "a" }],
      caption: "Your estimate is 750. The exact product should land just under it: ?",
    },
    hints: [
      "5 trips of 148 - multiply. Estimate with 150 x 5 first.",
      "Ones: 8 x 5 = 40. Tens: 4 x 5 = 20, plus carried 4.",
      "Tens gives 24 (write 4, carry 2); hundreds: 1 x 5 + 2 = 7. The answer is just under your 750 estimate.",
    ],
    wrongFeedback:
      "Estimate first: 150 x 5 = 750. Algorithm: 8 x 5 = 40 (0, carry 4); 4 x 5 + 4 = 24 (4, carry 2); 1 x 5 + 2 = 7.",
  },
  {
    n: 6, type: "short",
    question: "675 x 4 = ___",
    answer: "2,700", accept: ["2700"],
    hints: [
      "Ones: 5 x 4 = 20 - a carry of 2 is born. Tens: 7 x 4 = 28 - plus what?",
      "Tens total is 30: write 0, carry 3.",
      "Hundreds: 6 x 4 = 24 + 3 = 27, written whole at the front. The answer rounds to 2,700 - exactly.",
    ],
    wrongFeedback:
      "Ones: 5 x 4 = 20 (0, carry 2); tens: 7 x 4 + 2 = 30 (0, carry 3); hundreds: 6 x 4 + 3 = 27. Two zeros in the answer is correct here - the carries did the work.",
  },
  {
    n: 7, type: "short",
    question: "509 x 6 = ___",
    answer: "3,054", accept: ["3054"],
    hints: [
      "The middle digit of 509 is 0. Does its column still get multiplied?",
      "Ones: 9 x 6 = 54 (write 4, carry 5). Tens: 0 x 6 = 0 - but 5 is carried and waiting.",
      "Tens digit is 0 + 5 = 5; hundreds: 5 x 6 = 30. The answer is 3,0_4.",
    ],
    wrongFeedback:
      "The zero tens column still gets its turn: 9 x 6 = 54 (4, carry 5); 0 x 6 + 5 = 5; 5 x 6 = 30. Skip the zero column and every digit after it collapses into the wrong place.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah computes 246 x 4 like this: \"6 x 4 = 24, write 4, carry 2. 4 x 4 = 16, write 6, carry 1. 2 x 4 = 8, write 8. Answer: 864.\" Find Noah's mistake and give the correct product.",
    answer: "984", accept: ["In the tens step Noah multiplied 4 x 4 = 16 but never ADDED the carried 2: 16 + 2 = 18 - write 8, carry 1. Then hundreds: 2 x 4 + 1 = 9. Correct product: 984"],
    hints: [
      "Noah's multiplications: 24, 16, 8 - all correct. So his error is an ADD he skipped. Which column had a carried digit waiting?",
      "Tens step: he wrote 6 from 16 - but 2 was carried into that column. 16 + 2 = ?",
      "Corrected tens: 18 (write 8, carry 1); hundreds: 8 + 1 = 9. The true product is in the 980s.",
    ],
    wrongFeedback:
      "His multiplications are all right; one ADD is missing. Find the step where a carried digit was waiting and never got added.",
  },
  {
    n: 9, type: "short",
    question: "A machine fills 275 bottles every hour. How many bottles does it fill in 6 hours?",
    answer: "1,650 bottles", accept: ["1,650", "1650"],
    visual: {
      kind: "numberLine",
      min: 0, max: 2000, step: 200,
      points: [{ value: 1800, label: "estimate: 300 x 6 = 1,800", tone: "attention" }, { value: 1650, label: "?", tone: "a" }],
      caption: "Your estimate is 1,800. The exact product should land below it: ?",
    },
    hints: [
      "Estimate: 275 is close to 300. 300 x 6 = ?",
      "Ones: 5 x 6 = 30 (write 0, carry 3). Tens: 7 x 6 = 42, plus 3.",
      "Tens gives 45 (write 5, carry 4); hundreds: 2 x 6 + 4 = 16. Answer: 1,6_0, below your estimate as expected.",
    ],
    wrongFeedback:
      "Estimate: 300 x 6 = 1,800, so expect a bit less. Algorithm: 5 x 6 = 30 (0, carry 3); 7 x 6 + 3 = 45 (5, carry 4); 2 x 6 + 4 = 16.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "728 x 5 = ___",
    answer: "3,640", accept: ["3640"],
    visual: {
      kind: "numberLine",
      min: 0, max: 4000, step: 500,
      points: [{ value: 3500, label: "estimate: 700 x 5 = 3,500", tone: "attention" }, { value: 3640, label: "?", tone: "a" }],
      caption: "Your estimate is 3,500. The exact product must beat it slightly: ?",
    },
    hints: [
      "Estimate: 728 is about 700. 700 x 5 = 3,500 - the answer must beat it slightly.",
      "Ones: 8 x 5 = 40 (write 0, carry 4). Tens: 2 x 5 = 10, plus 4 = 14 (write 4, carry 1).",
      "Hundreds: 7 x 5 = 35, plus 1 = 36, written whole. The answer is 3,6_0.",
    ],
    wrongFeedback:
      "Three honest steps: 8 x 5 = 40 (0, carry 4); 2 x 5 + 4 = 14 (4, carry 1); 7 x 5 + 1 = 36. Estimate check: 700 x 5 = 3,500 - your answer should sit just above it.",
  },
];

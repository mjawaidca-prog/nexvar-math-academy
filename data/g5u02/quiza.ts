// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U02-add-subtract.md (outcome AB-G5-5N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "386,542 + 297,418 = ___",
    answer: "683,960", accept: ["683960"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "720,000 - 458,236 = ___",
    answer: "261,764", accept: ["261764"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "7.35 + 2.8 = ___",
    choices: ["10.15", "9.43", "10.43", "7.63"], answer: "10.15",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "18.4 - 9.275 = ___",
    answer: "9.125",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A store sells a sofa for $1,899.99 and a chair for $649.50. What is the total cost of the two items?",
    answer: "$2,549.49", accept: ["2,549.49", "2549.49", "$2549.49"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A student answers 65,208 - 28,491 = 46,717. Use estimation to decide whether this answer is reasonable. Show your estimate.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 65,000 - 28,000 = 37,000. The claimed 46,717 is nearly 10,000 too big. (Exact difference: 36,717 - a ten-thousands digit slip.)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: ___ - 186,540 = 450,000.",
    answer: "636,540", accept: ["636540"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Farah computes 3.06 - 1.48 and gets 2.42. She explains: \"In each column I subtracted the smaller digit from the bigger digit.\" Find Farah's mistake and give the correct difference.",
    answer: "1.58", accept: ["Subtraction is not \"smaller from bigger\" per column - the top number stays on top and short columns regroup. In 3.06 - 1.48 the hundredths (6 - 8) won't go and the tenths place is 0, so the chain runs from the ones: the top number becomes ones 2, tenths 9, hundredths 16. Then: hundredths 16 - 8 = 8; tenths 9 - 4 = 5; ones 2 - 1 = 1. Correct difference: 1.58. Inverse check: 1.58 + 1.48 = 3.06."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A warehouse stored 485,250 kg of potatoes. It shipped out 129,680 kg on Monday and 148,375 kg on Tuesday. How many kilograms of potatoes are left?",
    answer: "207,195 kg", accept: ["207,195", "207195", "207195 kg"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A town had 912,640 people. In one year, 48,275 people moved in and 63,908 people moved out. What is the town's population now?",
    answer: "897,007", accept: ["897007"],
    hints: ["", "", ""],
  },
];

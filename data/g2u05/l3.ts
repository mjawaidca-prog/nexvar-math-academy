// Lesson G2U05 L3 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";

export const G2U05L3_GOAL =
  "I can add by making a multiple of ten first, and I can use a double I know to answer a near double.";

export const G2U05L3_VOCAB = [
  { term: "Multiple of ten", def: "a number made only of tens: 10, 20, 30, 40, and so on." },
  { term: "Double", def: "a number added to itself, like 6 + 6 or 20 + 20." },
  { term: "Near double", def: "an addition one more or one less than a double, like 25 + 26." },
  { term: "Strategy", def: "a smart way you choose to solve a problem." },
];

export const G2U05L3_TEACHING = {
  workedExample:
    "Add 38 + 7. Step 1 - LOOK AHEAD: 38 is close to 40, a multiple of ten. Step 2 - SPLIT THE 7: 38 needs 2 to reach 40, so split 7 into 2 and 5. Step 3 - JUMP: 38 + 2 = 40, then 40 + 5 = 45. So 38 + 7 = 45. Land on the ten first; the rest is easy.",
  selfExplanation: {
    prompt: "Why do we split 7 into 2 and 5 in 38 + 7?",
    choices: [
      "38 + 2 makes 40, and 40 is easy to add",
      "7 is too big to add at all",
    ],
    answer: "38 + 2 makes 40, and 40 is easy to add",
  },
  paired: "46 + 5: split the 5 to land on 50. -> 46 + 4 = 50, then 50 + 1 = 51",
  faded: "29 + 8: 29 + 1 = 30, then 30 + ___ = ___ -> 7; 37",
};

export const G2U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "27 + 6 = ___",
    answer: "33",
    hints: [
      "Which multiple of ten sits just past 27?",
      "27 needs 3 to reach 30, so split 6 into 3 and 3.",
      "27 + 3 = 30; now add the other 3.",
    ],
    wrongFeedback: "27 needs 3 to land on 30. Split the 6 into 3 and 3.",
  },
  {
    n: 2, type: "short",
    question: "14 + 14 = ___",
    answer: "28",
    hints: [
      "Are the two addends equal? Then it is a double.",
      "Double the tens, then double the ones: 10 + 10 and 4 + 4.",
      "Join the two doubles: 20 + 8.",
    ],
    wrongFeedback: "This is a double. Double 14: double 10, then double 4.",
  },
  {
    n: 3, type: "mc",
    question: "58 + 5 = ___",
    choices: ["62", "63", "53", "73"], answer: "63",
    hints: [
      "58 is close to which multiple of ten?",
      "Split 5 into 2 and 3 to land on 60.",
      "58 + 2 = 60; now add the 3 that is left.",
    ],
    wrongFeedback: "Land on 60 first: 58 + 2, then add what is left of the 5.",
  },
  {
    n: 4, type: "short",
    question: "24 + 25 = ___",
    answer: "49",
    hints: [
      "Which double hides inside 24 + 25?",
      "Do the double 24 + 24 first.",
      "The double makes 48; now add the 1 extra from the 25.",
    ],
    wrongFeedback: "It is a near double: 24 + 24, plus 1 more.",
  },
  {
    n: 5, type: "short",
    question: "Noah has 45 stickers. He buys 8 more. How many stickers now?",
    answer: "53 stickers", accept: ["53"],
    hints: [
      "Noah gains stickers - add. Which ten is 45 close to?",
      "Split 8 into 5 and 3 to land on 50.",
      "45 + 5 = 50; now add the 3 that is left.",
    ],
    wrongFeedback: "Land on 50 first: 45 + 5, then add the rest of the 8.",
  },
  {
    n: 6, type: "short",
    question: "36 + 7 = ___",
    answer: "43",
    hints: [
      "How far is 36 from 40?",
      "Split 7 into 4 and 3.",
      "36 + 4 = 40; now add the 3 that is left.",
    ],
    wrongFeedback: "36 needs 4 to land on 40. Split the 7 into 4 and 3.",
  },
  {
    n: 7, type: "mc",
    question: "Which addition is a double?",
    choices: ["18 + 19", "20 + 20", "21 + 19", "30 + 15"], answer: "20 + 20",
    hints: [
      "What makes an addition a double?",
      "Look for two addends that are exactly the same.",
      "Only one choice has matching addends.",
    ],
    wrongFeedback: "In a double, both addends are the same number.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana adds 38 + 6. She says: \"38 + 2 = 40, and 40 + 3 = 43, so 38 + 6 = 43.\" Find Ana's mistake.",
    answer: "44",
    accept: ["Ana split 6 into 2 and 3, but 2 + 3 is only 5 - she lost 1. The split must still make 6: 38 + 2 = 40, then 40 + 4 = 44.", "Ana's parts make 5, not 6; correct sum 44"],
    hints: [
      "Ana split 6 into two parts. Add her parts - do they make 6?",
      "2 + 3 makes 5, not 6. One part is too small.",
      "Keep the 2 that lands on 40; the other part must be what is left of 6.",
    ],
    wrongFeedback:
      "When you split a number, the parts must still add to that number. Check Ana's parts: 2 + 3 does not make 6.",
  },
  {
    n: 9, type: "short",
    question: "Two ribbons are 28 cm and 28 cm. How long are they together?",
    answer: "56 cm", accept: ["56"],
    hints: [
      "The two lengths are equal. Which strategy loves equal numbers?",
      "Double 28: double 20, then double 8.",
      "40 + 16 gives the double.",
    ],
    wrongFeedback: "Equal lengths mean a double: double 28.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "67 + 8 = ___",
    answer: "75",
    hints: [
      "Which multiple of ten sits just past 67?",
      "Split 8 into 3 and 5 to land on 70.",
      "67 + 3 = 70; now add the 5 that is left.",
    ],
    wrongFeedback: "Land on 70 first: 67 + 3, then add what is left of the 8.",
  },
];

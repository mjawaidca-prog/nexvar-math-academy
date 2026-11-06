// Lesson G2U05 L1 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U05L1_GOAL =
  "I can use an addition fact to answer its subtraction facts.";

export const G2U05L1_VOCAB = [
  { term: "Addend", def: "a number we add. In 7 + 5, the addends are 7 and 5." },
  { term: "Sum", def: "the answer to an addition. In 7 + 5 = 12, the sum is 12." },
  { term: "Fact family", def: "addition and subtraction facts that use the same three numbers, like 6 + 7 = 13 and 13 - 6 = 7." },
  { term: "Ten frame", def: "a frame with 10 boxes in two rows of 5. Dots in the frame help us see facts." },
];

export const G2U05L1_TEACHING = {
  workedExample:
    "Add 8 + 5 on a ten frame. Step 1 - LOOK AT THE FRAME: 8 dots sit on the frame. 2 boxes are empty. Step 2 - MAKE TEN: move 2 of the 5 loose counters onto the frame. 8 + 2 = 10. Step 3 - ADD THE REST: 3 counters are still loose. 10 + 3 = 13. So 8 + 5 = 13. Making ten turns a hard fact into an easy one.",
  selfExplanation: {
    prompt: "Why do we move 2 counters first in 8 + 5?",
    choices: [
      "To fill the frame and make 10, an easy number to add",
      "To move all 5 counters at once",
      "2 counters make a pair, and pairs are easy to count",
    ],
    answer: "To fill the frame and make 10, an easy number to add",
  },
  paired: "9 + 6: move 1 counter to make 10, then add the rest. -> 9 + 1 = 10, then 10 + 5 = 15",
  faded: "7 + 6: 7 + 3 = 10, then 10 + ___ = ___ -> 3; 13",
  visuals: {
    workedExample: { kind: "tenFrame", filledA: 8, filledB: 2, moved: 2, extras: 3, extrasTone: "b", caption: "8 dots sit on the frame, with 2 boxes empty. Move 2 of the 5 loose counters in (the ringed ones): the frame makes 10. 3 counters are still loose: 10 + 3 = 13. So 8 + 5 = 13." } satisfies VisualSpec,
    paired: { kind: "tenFrame", filledA: 9, filledB: 1, moved: 1, extras: 5, extrasTone: "b", caption: "9 + 6: move just 1 counter to make 10, then add the 5 that are left: 10 + 5 = 15." } satisfies VisualSpec,
  },
};

export const G2U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7 + 5 = ___",
    answer: "12",
    hints: [
      "How many more does 7 need to fill the ten frame?",
      "Split 5 into 3 and 2: 7 + 3 = 10 first.",
      "Now add what is left of the 5: 10 + 2.",
    ],
    wrongFeedback: "Make ten: 7 + 3 fills the frame, then add what is left.",
  },
  {
    n: 2, type: "short",
    question: "6 + 8 = ___",
    answer: "14",
    hints: [
      "Which addend is closer to 10? Start there.",
      "8 needs 2 more, and 2 can come from the 6.",
      "8 + 2 = 10; now add the 4 that are left.",
    ],
    wrongFeedback: "Make ten: 8 needs 2 more. Take 2 from the 6.",
  },
  {
    n: 3, type: "mc",
    question: "Which pair of addends makes 10?",
    choices: ["6 and 5", "7 and 3", "8 and 4", "9 and 2"], answer: "7 and 3",
    hints: [
      "What must a pair that \"makes 10\" add up to?",
      "Try pair B on the frame: 7 dots and 3 dots.",
      "Count each pair's dots; one pair fills all 10 boxes.",
    ],
    wrongFeedback: "Add each pair. Only one pair fills the whole ten frame.",
  },
  {
    n: 4, type: "short",
    question: "13 - 5 = ___",
    answer: "8",
    hints: [
      "Which addition fact uses 13 and 5?",
      "Think of the family: 5 + ___ = 13.",
      "The missing addend in 5 + ___ = 13 is the answer.",
    ],
    wrongFeedback: "Use the family: 5 + 8 = 13, so 13 - 5 is the other addend.",
  },
  {
    n: 5, type: "short",
    question: "Sara has 7 red pens and 8 blue pens. How many pens in all?",
    answer: "15 pens", accept: ["15"],
    hints: [
      "Are the pens joined or taken away?",
      "Join 7 and 8 on the ten frame.",
      "Make ten first: 7 + 3 = 10, then add the rest of the 8.",
    ],
    wrongFeedback: "\"In all\" means add the two groups: 7 + 8.",
  },
  {
    n: 6, type: "short",
    question: "9 + 7 = ___",
    answer: "16",
    hints: [
      "9 is one away from which easy number?",
      "Take 1 from the 7 to make 10.",
      "9 + 1 = 10; now add the 6 that are left.",
    ],
    wrongFeedback: "Make ten: 9 + 1 = 10, then add the 6 that are left.",
  },
  {
    n: 7, type: "mc",
    question: "15 - 7 = ___",
    choices: ["6", "7", "8", "9"], answer: "8",
    hints: [
      "Which three numbers make this family?",
      "One addend is 7 and the sum is 15.",
      "Find the other addend: 7 + ___ = 15.",
    ],
    wrongFeedback: "Use the family of 7, 8, 15: 7 + 8 = 15.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says: \"9 + 6 = 15, so 15 - 6 = 6.\" Is Sam right? What is 15 - 6?",
    answer: "9",
    accept: ["No, 9", "No - 15 - 6 = 9", "No, 15 - 6 = 9", "No - 9", "No, the answer is 9", "15 - 6 = 9"],
    hints: [
      "What are the three numbers in Sam's family?",
      "In a family, the subtraction answer is always one of the addends.",
      "Sam's answer repeats 6. Check: does 15 - 6 leave 6, or the other addend?",
    ],
    wrongFeedback:
      "The three numbers never change inside a family. Taking 6 away from 15 must leave the other addend.",
  },
  {
    n: 9, type: "short",
    question: "There are 17 birds on a fence. 9 fly away. How many birds stay?",
    answer: "8 birds", accept: ["8"],
    hints: [
      "Birds fly away - which operation tells how many stay?",
      "Use the family of 9, 8, and 17.",
      "9 + ___ = 17; the missing addend is how many stay.",
    ],
    wrongFeedback: "Use the family: 9 + 8 = 17, so 17 - 9 leaves 8.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "You know 8 + 7 = 15. Which pair shows BOTH subtraction facts for this family?",
    choices: ["15 - 8 = 7 and 15 - 7 = 8", "15 - 8 = 8 and 15 - 7 = 7", "15 - 7 = 8 and 15 - 8 = 8", "8 - 7 = 1 and 15 - 8 = 7"], answer: "15 - 8 = 7 and 15 - 7 = 8",
    hints: [
      "What number starts both subtraction facts in a family?",
      "The sum, 15, goes first both times.",
      "Take away 8 in one fact and 7 in the other; each answer is the addend you did not take away.",
    ],
    wrongFeedback: "A family has two subtraction facts. Start from the sum, 15, each time.",
  },
];

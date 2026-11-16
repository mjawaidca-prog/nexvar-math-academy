// Lesson ONG4U04 L1 - ON G4 B1.6 "count to 10 by halves, thirds, fourths,
// fifths, sixths, eighths, and tenths, with and without the use of tools."
import type { PracticeItem } from "../u04";
import type { ONG4U04LessonData } from "./index";

export const ONG4U04L1_GOAL =
  "I can count forward and backward to 10 by halves, thirds, fourths, fifths, sixths, eighths, and tenths.";

export const ONG4U04L1_VOCAB = [
  { term: "Step", def: "the size of each jump when counting. Counting by halves uses a step of 1/2." },
  { term: "Mixed number", def: "a whole number and a fraction together, like 1 1/2." },
  { term: "Number line", def: "a line marked with numbers in order, used to show counting steps." },
  { term: "Count back", def: "to count in the reverse order, subtracting the step each time." },
];

export const ONG4U04L1_TEACHING: ONG4U04LessonData["teaching"] = {
  workedExample:
    "Count forward by halves from 0: 0, 1/2, 1, 1 1/2, 2, 2 1/2, 3, and so on up to 10. Each step adds 1/2. Watch what happens at the wholes: after 1/2 comes 1 (two halves), after 1 1/2 comes 2 (four halves). A number line makes this easy to see: each whole is split into 2 equal parts, and we land on every mark. Counting by a fraction works like counting by a whole number - you just add the same step each time, and rename when the parts fill a whole.",
  selfExplanation: {
    prompt: "When counting by halves, why does 1 come right after 1/2?",
    choices: [
      "Because two halves make one whole, so the next mark is the whole number 1",
      "Because 1 is always the second number in any count you start from zero",
      "Because halves stop at 1/2 and whole numbers take over from there",
    ],
    answer: "Because two halves make one whole, so the next mark is the whole number 1",
  },
  paired:
    "Count by thirds from 0: 0, 1/3, 2/3, 1, 1 1/3, 1 2/3, 2. -> Each step adds 1/3, and every 3 thirds rename as the next whole.",
  faded:
    "Count by fourths from 0: 0, 1/4, 2/4, 3/4, 1, 1 1/4, ___. The step is 1/4, so the next number is ___. -> 1 2/4 (which is 1 1/2)",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "1/2", parts: 2, shaded: 1 }],
      line: {
        max: 2,
        divisions: 2,
        points: [
          { at: { n: 1, d: 2 }, label: "1/2" },
          { at: { n: 1, d: 1 }, label: "1" },
          { at: { n: 3, d: 2 }, label: "1 1/2" },
          { at: { n: 2, d: 1 }, label: "2" },
        ],
      },
      caption: "A number line from 0 to 2 split into halves. Counting by halves lands on 1/2, 1, 1 1/2, 2 - every mark, including the wholes.",
    },
  },
};

export const ONG4U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward by halves: 0, 1/2, 1, ___. What number comes next?",
    answer: "1 1/2", accept: ["3/2", "1.5"],
    hints: [
      "Each step adds 1/2.",
      "Add 1/2 to 1.",
      "1 + 1/2 = 1 1/2.",
    ],
    wrongFeedback:
      "Counting by halves adds 1/2 each time. After 1, adding one more half gives 1 1/2.",
  },
  {
    n: 2, type: "mc",
    question: "Count forward by thirds: 0, 1/3, 2/3, 1, ___. What number comes next?",
    choices: ["1 1/3", "2/3", "1 2/3"],
    answer: "1 1/3",
    hints: [
      "Each step adds 1/3.",
      "You are one third past the whole number 1.",
      "1 + 1/3 = 1 1/3.",
    ],
    wrongFeedback:
      "The step is 1/3. After 1, one more third gives 1 1/3. (1 2/3 comes one step later, after two more thirds.)",
  },
  {
    n: 3, type: "short",
    question: "Count forward by fourths: 1, 1 1/4, 1 1/2, ___. What number comes next?",
    answer: "1 3/4", accept: ["7/4", "1.75"],
    hints: [
      "Each step adds 1/4. Note 1 1/2 is the same as 1 2/4.",
      "Add 1/4 to 1 2/4.",
      "1 2/4 + 1/4 = 1 3/4.",
    ],
    wrongFeedback:
      "The step is 1/4. Writing 1 1/2 as 1 2/4, adding one more fourth gives 1 3/4.",
  },
  {
    n: 4, type: "short",
    question: "Count backward by halves: 3, 2 1/2, 2, ___. What number comes next?",
    answer: "1 1/2", accept: ["3/2", "1.5"],
    hints: [
      "Counting backward subtracts the step each time.",
      "Subtract 1/2 from 2.",
      "2 - 1/2 = 1 1/2.",
    ],
    wrongFeedback:
      "Counting back by halves subtracts 1/2 each time: 3, 2 1/2, 2, then 2 - 1/2 = 1 1/2.",
  },
  {
    n: 5, type: "mc",
    question: "Count forward by fifths: 0, 1/5, 2/5, 3/5, ___. What number comes next?",
    choices: ["4/5", "3/5", "1"],
    answer: "4/5",
    hints: [
      "Each step adds 1/5 - just count the fifths: 1, 2, 3, ...",
      "After 3 fifths comes 4 fifths.",
      "The next number is 4/5. (5/5 would be 1, one step later.)",
    ],
    wrongFeedback:
      "Counting by fifths counts the parts: 1/5, 2/5, 3/5, 4/5. The next number is 4/5; 1 would be 5/5, which comes after that.",
  },
  {
    n: 6, type: "short",
    question: "Count forward by tenths: 3/10, 4/10, 5/10, ___. What number comes next?",
    answer: "6/10", accept: ["3/5", "0.6"],
    hints: [
      "Each step adds 1/10 - count the tenths: 3, 4, 5, ...",
      "After 5 tenths comes 6 tenths.",
      "The next number is 6/10.",
    ],
    wrongFeedback:
      "Counting by tenths counts the parts: 3/10, 4/10, 5/10, 6/10. The next number is 6/10.",
  },
  {
    n: 7, type: "mc",
    question: "Count forward by sixths: 0, 1/6, 2/6, 3/6, 4/6, ___. What number comes next?",
    choices: ["5/6", "4/6", "1"],
    answer: "5/6",
    hints: [
      "Each step adds 1/6 - count the sixths.",
      "After 4 sixths comes 5 sixths.",
      "The next number is 5/6. (6/6 = 1 comes after that.)",
    ],
    wrongFeedback:
      "Counting by sixths counts the parts: 1/6, 2/6, 3/6, 4/6, 5/6. The next number is 5/6; 1 is 6/6, one step later.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Count forward by eighths: 0, 1/8, 2/8, 3/8, 4/8, 5/8, ___. What number comes next?",
    answer: "6/8", accept: ["3/4", "0.75"],
    hints: [
      "Each step adds 1/8 - count the eighths: 1, 2, 3, 4, 5, ...",
      "After 5 eighths comes 6 eighths.",
      "The next number is 6/8.",
    ],
    wrongFeedback:
      "Counting by eighths counts the parts: 1/8, 2/8, 3/8, 4/8, 5/8, 6/8. The next number is 6/8 (the same as 3/4).",
  },
  {
    n: 9, type: "short",
    question: "How many steps of 1/2 does it take to count from 0 up to 4?",
    answer: "8", accept: ["8 steps", "eight"],
    hints: [
      "Count by halves and keep track: 1/2 is step 1, 1 is step 2...",
      "Each whole number takes 2 half-steps.",
      "4 wholes x 2 steps each = 8 steps.",
    ],
    wrongFeedback:
      "Each whole is made of 2 halves, so reaching 4 takes 4 x 2 = 8 steps of 1/2: 1/2, 1, 1 1/2, 2, 2 1/2, 3, 3 1/2, 4.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - value",
    question: "Count backward by thirds: 2, 1 2/3, 1 1/3, 1, ___. What number comes next?",
    choices: ["2/3", "1/3", "1 1/3"],
    answer: "2/3",
    hints: [
      "Counting backward subtracts 1/3 each time.",
      "Subtract 1/3 from 1, that is, from 3/3.",
      "3/3 - 1/3 = 2/3.",
    ],
    wrongFeedback:
      "Counting back by thirds subtracts 1/3 each time. From 1 (which is 3/3), subtracting 1/3 gives 2/3.",
  },
];

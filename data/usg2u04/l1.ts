// Lesson USG2U04 L1 - US G2 "how much longer one object is than another" (CCSS 2.MD.A.4)
import type { PracticeItem } from "../u04";
import type { USG2U04LessonData } from "./index";

export const USG2U04L1_GOAL = "I can measure two objects and say how much longer one is than the other, in inches or centimeters: I subtract the shorter length from the longer length.";

export const USG2U04L1_VOCAB = [{"term": "Length", "def": "how long something is, measured in inches, feet or centimeters."}, {"term": "Inch", "def": "a unit of length. A paper clip is about 1 inch long."}, {"term": "Centimeter", "def": "a unit of length, smaller than an inch. Your fingernail is about 1 centimeter wide."}, {"term": "Difference", "def": "how much longer (or bigger) one amount is than another. You find it by subtracting."}];

export const USG2U04L1_TEACHING: USG2U04LessonData["teaching"] = {
  workedExample: "A pencil measures 7 inches and a crayon measures 4 inches. How much longer is the pencil? Step 1: name the two lengths: 7 inches and 4 inches - both in the SAME unit, inches. Step 2: subtract the shorter length from the longer length: 7 - 4 = 3. Step 3: answer with the unit: the pencil is 3 inches longer than the crayon. Check by adding back: 4 + 3 = 7. Rule: 'how much longer' always means subtract shorter from longer, and the answer keeps the same unit.",
  selfExplanation: { prompt: "Finding how much longer the pencil is works by subtracting because...", choices: ["A difference compares two lengths", "Longer objects always have bigger numbers written on them in every store", "You must subtract whenever you see two numbers in any math problem"], answer: "A difference compares two lengths" },
  paired: "A ribbon measures 9 centimeters and a string measures 6 centimeters. How much longer is the ribbon? -> Subtract shorter from longer: 9 - 6 = 3, so the ribbon is 3 centimeters longer. Check: 6 + 3 = 9.",
  faded: "\"A stick is 11 inches and a straw is 5 inches, so the stick is ___ inches longer\" -> 6 (11 - 5)"
};

export const USG2U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A pencil is 7 inches long. A crayon is 4 inches long. How much longer is the pencil than the crayon? Answer in inches.",
    answer: "3 inches",
    accept: ["3", "3 in"],
    hints: ["Subtract the shorter length from the longer length.", "The lengths are 7 inches and 4 inches.", "Compute: 7 - 4."],
    wrongFeedback: "How much longer means subtract: 7 - 4 = 3, so the pencil is 3 inches longer.",
  },
  {
    n: 2,
    type: "short",
    question: "A book is 10 centimeters long. A bookmark is 6 centimeters long. How much longer is the book than the bookmark? Answer in centimeters.",
    answer: "4 centimeters",
    accept: ["4", "4 cm", "4 centimeters"],
    hints: ["Both lengths are in centimeters, so you can subtract directly.", "Subtract shorter from longer: 10 - 6.", "That difference is the answer."],
    wrongFeedback: "10 - 6 = 4, so the book is 4 centimeters longer than the bookmark.",
  },
  {
    n: 3,
    type: "mc",
    question: "A stick is 12 inches long and a straw is 9 inches long. How much longer is the stick?",
    choices: ["21 inches", "3 inches", "9 inches"],
    answer: "3 inches",
    hints: ["Subtract shorter from longer.", "12 - 9 = ?", "Count up from 9 to 12 if that helps."],
    wrongFeedback: "12 - 9 = 3, so the stick is 3 inches longer. Adding (21) does not compare the lengths.",
  },
  {
    n: 4,
    type: "short",
    question: "A red ribbon is 15 centimeters long. A blue ribbon is 8 centimeters long. How much longer is the red ribbon? Answer in centimeters.",
    answer: "7 centimeters",
    accept: ["7", "7 cm"],
    hints: ["Subtract the shorter length (blue) from the longer length (red).", "Compute: 15 - 8.", "Check by adding back: 8 + your answer should make 15."],
    wrongFeedback: "15 - 8 = 7, so the red ribbon is 7 centimeters longer. Check: 8 + 7 = 15.",
  },
  {
    n: 5,
    type: "short",
    question: "A toy car is 6 inches long. A toy train is 11 inches long. How much longer is the train than the car? Answer in inches.",
    answer: "5 inches",
    accept: ["5", "5 in"],
    hints: ["The train is the longer object: 11 inches.", "Subtract the car's length from the train's length.", "Compute: 11 - 6."],
    wrongFeedback: "11 - 6 = 5, so the train is 5 inches longer than the car.",
  },
  {
    n: 6,
    type: "short",
    question: "A noodle is 17 centimeters long. A piece of spaghetti is 9 centimeters long. How much longer is the noodle? Answer in centimeters.",
    answer: "8 centimeters",
    accept: ["8", "8 cm"],
    hints: ["Both lengths are in centimeters, so subtract directly.", "Subtract shorter from longer: 17 - 9.", "Check: 9 + your answer should make 17."],
    wrongFeedback: "17 - 9 = 8, so the noodle is 8 centimeters longer. Check: 9 + 8 = 17.",
  },
  {
    n: 7,
    type: "short",
    question: "A piece of string is 5 inches long. A piece of yarn is 11 inches long. How much longer is the yarn than the string? Answer in inches.",
    answer: "6 inches",
    accept: ["6", "6 in"],
    hints: ["Subtract shorter from longer.", "The lengths are 11 inches and 5 inches.", "Compute: 11 - 5."],
    wrongFeedback: "11 - 5 = 6, so the yarn is 6 inches longer than the string.",
  },
  {
    n: 8,
    type: "short",
    question: "Ana measures a ribbon at 9 inches and a lace at 4 inches. Ana says: \"The ribbon is 13 inches longer, because 9 + 4 = 13.\" Find Ana's mistake: how much longer is the ribbon really? Answer in inches.",
    answer: "5 inches",
    accept: ["5", "5 in"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Ana ADDED the lengths. 'How much longer' compares them - which operation compares?", "Subtract the shorter length from the longer length.", "Compute: 9 - 4."],
    wrongFeedback: "Ana added instead of subtracting. Comparing lengths means 9 - 4 = 5, so the ribbon is 5 inches longer, not 13.",
  },
  {
    n: 9,
    type: "short",
    question: "A board is 18 inches long. A block is 12 inches long. How much longer is the board than the block? Answer in inches.",
    answer: "6 inches",
    accept: ["6", "6 in"],
    hints: ["Subtract shorter from longer.", "Compute: 18 - 12.", "Check: 12 + your answer should make 18."],
    wrongFeedback: "18 - 12 = 6, so the board is 6 inches longer. Check: 12 + 6 = 18.",
  },
  {
    n: 10,
    type: "short",
    question: "(a) A plant is 20 centimeters tall. A seedling is 13 centimeters tall. How much taller is the plant? Answer in centimeters. (b) Which is longer: the plant or the seedling? Answer with one word: plant or seedling.",
    answer: "(a) 7 centimeters (b) plant",
    accept: ["7; plant", "(a) 7 centimeters. (b) plant"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): subtract shorter from longer: 20 - 13.", "For (b): the bigger length belongs to the taller one.", "20 is bigger than 13."],
    wrongFeedback: "Part (a): 20 - 13 = 7 centimeters taller. Part (b): 20 > 13, so the plant is longer (taller).",
  },
];

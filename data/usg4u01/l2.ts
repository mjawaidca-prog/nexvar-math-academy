// Lesson USG4U01 L2 - US G4 multiplicative comparison word problems (CCSS 4.OA.A.1)
import type { PracticeItem } from "../u04";
import type { USG4U01LessonData } from "./index";

export const USG4U01L2_GOAL =
  "I can solve multiplicative comparison word problems - find the bigger amount, find the times-number, or find the small amount - and I can tell 'times as many' apart from 'more than'.";

export const USG4U01L2_VOCAB = [
  { term: "Times as many", def: "multiplication language: '4 times as many as 7' means 4 x 7." },
  { term: "More than", def: "addition language: '4 more than 7' means 7 + 4." },
  { term: "Multiplicative comparison", def: "a comparison built on multiplication: one amount is a number of times the other." },
  { term: "Additive comparison", def: "a comparison built on addition or subtraction: one amount is a number more or less than the other." },
];

export const USG4U01L2_TEACHING: USG4U01LessonData["teaching"] = {
  workedExample:
    "Ben has 7 stickers. Sara has 4 times as many stickers as Ben. How many stickers does Sara have? The words 'times as many' mean multiply: 4 x 7 = 28 stickers. Now watch the trap: if the problem said Sara has 4 MORE stickers than Ben, the answer would be 7 + 4 = 11 - a completely different amount. 'Times as many' copies the amount; 'more than' just adds on. Read the comparison words before you compute. The same equation can also hide other unknowns: if Sara's 28 is 4 times as many as Ben's amount, Ben's amount is 28 / 4 = 7; and 28 compared with 7 has times-number 28 / 7 = 4.",
  selfExplanation: {
    prompt: "How do you know the sticker problem is multiplication, not addition?",
    choices: [
      "The words say 'times as many'",
      "The numbers are small",
      "Word problems about stickers are always multiplication problems, no matter what words the problem uses to compare the amounts",
    ],
    answer: "The words say 'times as many'",
  },
  paired:
    "Tom has 5 marbles. Ana has 3 times as many marbles as Tom. How many marbles does Ana have? -> 3 x 5 = 15 marbles",
  faded:
    "\"The small amount is 8 and the times-number is 4, so the big amount is 4 x 8 = ___.\" -> 32",
};

export const USG4U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A puppy weighs 6 pounds. An adult dog weighs 5 times as much as the puppy. How many pounds does the adult dog weigh?",
    answer: "30", accept: ["30 pounds", "30 lbs"],
    hints: ["'Times as much' means multiply the small amount.", "5 groups of 6 pounds.", "5 x 6 = the weight."],
    wrongFeedback: "5 times as much as 6 pounds is 5 x 6 = 30 pounds.",
  },
  {
    n: 2, type: "short",
    question: "Mia read 36 pages. That is 4 times as many pages as Noah read. How many pages did Noah read?",
    answer: "9", accept: ["9 pages"],
    hints: [
      "Noah's amount is the small amount: 36 is 4 copies of it.",
      "Divide 36 into 4 equal groups.",
      "36 / 4 = Noah's pages.",
    ],
    wrongFeedback: "36 = 4 x (Noah's pages), so Noah read 36 / 4 = 9 pages. Check: 4 x 9 = 36.",
  },
  {
    n: 3, type: "short",
    question: "A red ribbon is 48 inches long. A blue ribbon is 6 inches long. The red ribbon is how many times as long as the blue ribbon?",
    answer: "8", accept: ["8 times"],
    hints: ["How many groups of 6 inches make 48 inches?", "48 / 6 = the times-number.", "Check by multiplying: times-number x 6 = 48."],
    wrongFeedback: "48 / 6 = 8, so the red ribbon is 8 times as long as the blue ribbon. Check: 8 x 6 = 48.",
  },
  {
    n: 4, type: "mc",
    question: "Which sentence is a multiplicative comparison?",
    choices: [
      "Ella has 3 times as many pencils as Liam",
      "Ella has 3 more pencils than Liam",
      "Ella has 3 fewer pencils than Liam",
      "Ella and Liam have 3 pencils in all",
    ],
    answer: "Ella has 3 times as many pencils as Liam",
    hints: [
      "Multiplicative language copies an amount a number of times.",
      "Look for the words 'times as many'.",
      "'More' and 'fewer' are addition and subtraction language.",
    ],
    wrongFeedback:
      "'Times as many' is the multiplicative comparison. 'More' and 'fewer' compare by adding or subtracting, and 'in all' just totals.",
  },
  {
    n: 5, type: "short",
    question: "A paperback book costs $9. A video game costs 4 times as much as the book. How many dollars does the video game cost?",
    answer: "36", accept: ["36 dollars", "$36"],
    hints: ["Multiply the book's price by the times-number.", "4 groups of $9.", "4 x 9 = the game's cost."],
    wrongFeedback: "4 times as much as $9 is 4 x 9 = $36.",
  },
  {
    n: 6, type: "short",
    question: "Team A scored 12 points. Team B scored 2 points. Team A scored how many times as many points as Team B?",
    answer: "6", accept: ["6 times"],
    hints: ["How many groups of 2 make 12?", "12 / 2 = the times-number.", "Check: times-number x 2 = 12."],
    wrongFeedback: "12 / 2 = 6, so Team A scored 6 times as many points. Check: 6 x 2 = 12.",
  },
  {
    n: 7, type: "mc",
    question: "Which equation solves this problem? 'A jar holds 5 red beads. A box holds 7 times as many beads as the jar. How many beads are in the box?'",
    choices: ["35 = 7 x 5", "12 = 7 + 5", "7 = 35 x 5", "35 = 7 + 5 + 5"], answer: "35 = 7 x 5",
    hints: [
      "Big amount = times-number x small amount.",
      "Times-number 7, small amount 5 - multiply them for the big amount.",
      "The big amount is 7 groups of 5.",
    ],
    wrongFeedback: "The box holds 7 copies of 5 beads: 35 = 7 x 5. Adding 7 + 5 = 12 would answer a 'more than' problem, not this one.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana has 10 trading cards. Kai has 5 MORE cards than Ana. Drew says Kai has 50 cards, because 5 x 10 = 50. Find Drew's mistake: how many cards does Kai have?",
    answer: "15", accept: ["15 cards"],
    hints: [
      "Read the comparison words in the problem: 'more' or 'times as many'?",
      "'5 more than 10' is addition, not multiplication.",
      "Compute 10 + 5.",
    ],
    wrongFeedback:
      "The problem says 5 MORE than Ana - that is addition: 10 + 5 = 15 cards. Drew multiplied as if the problem said '5 times as many', which it does not.",
  },
  {
    n: 9, type: "short",
    question: "One rope is 7 feet long. A second rope is 6 times as long as the first rope. How many feet long is the second rope?",
    answer: "42", accept: ["42 feet", "42 ft"],
    hints: ["Multiply the first rope's length by the times-number.", "6 groups of 7 feet.", "6 x 7 = the length."],
    wrongFeedback: "6 times as long as 7 feet is 6 x 7 = 42 feet.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A school collected 9 boxes of cans. The library collected 8 times as many boxes as the school. How many boxes did the library collect?",
    answer: "72", accept: ["72 boxes"],
    hints: ["'Times as many' means multiply.", "8 groups of 9 boxes.", "8 x 9 = the boxes."],
    wrongFeedback: "8 times as many as 9 boxes is 8 x 9 = 72 boxes.",
  },
];

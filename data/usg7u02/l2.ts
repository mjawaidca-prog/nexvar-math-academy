// Lesson USG7U02 L2 - CCSS 7.RP.A.1 (complex fractions; comparing unit rates)
import type { PracticeItem } from "../u04";
import type { USG7U02LessonData } from "./index";

export const USG7U02L2_GOAL =
  "I can simplify a complex fraction to find a unit rate, and compare two fractional rates - like two unit prices - to choose the better one.";

export const USG7U02L2_VOCAB = [
  { term: "Complex fraction", def: "a fraction whose numerator, denominator, or both are themselves fractions. Its value is found by dividing: (a/b)/(c/d) = (a/b) / (c/d)." },
  { term: "Unit price", def: "the cost for one unit of an item - dollars per pound, per liter, per ounce - found by dividing the price by the amount." },
  { term: "Reciprocal", def: "the fraction flipped: the reciprocal of 2/3 is 3/2. Dividing by a fraction means multiplying by its reciprocal." },
  { term: "Unit rate", def: "a rate with denominator 1 - how much of one quantity goes with one unit of another." },
];

export const USG7U02L2_TEACHING: USG7U02LessonData["teaching"] = {
  workedExample:
    "Two juice deals: Brand A costs $5 for 2/3 gallon. Brand B costs $4 for 1/2 gallon. Which is cheaper per gallon? Unit price = price / amount. Brand A: 5 / (2/3) - written as the complex fraction 5/(2/3) - equals 5 x (3/2) = 15/2 = $7.50 per gallon. Brand B: 4 / (1/2) = 4 x 2 = $8 per gallon. Compare the unit prices: $7.50 < $8, so Brand A is cheaper per gallon - even though its sticker price ($5) is higher. To simplify any complex fraction, multiply the numerator by the reciprocal of the denominator.",
  selfExplanation: {
    prompt: "The complex fraction (3/4)/(1/2) simplifies to:",
    choices: ["3/8", "3/2", "2/3"],
    answer: "3/2",
  },
  paired:
    "Simplify (5/6)/(2/3) to a single fraction. -> (5/6) / (2/3) = (5/6) x (3/2) = 15/12 = 5/4.",
  faded:
    "\"(2/3) / (4/5) = (2/3) x ___ = ___.\" -> 5/4; 5/6",
};

export const USG7U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify the complex fraction (1/2)/(3/4).",
    answer: "2/3", accept: ["0.67", "0.667"],
    hints: [
      "A complex fraction means division: (1/2) / (3/4).",
      "Multiply 1/2 by the reciprocal of 3/4, which is 4/3.",
      "(1/2) x (4/3) = 4/6 - simplify.",
    ],
    wrongFeedback: "(1/2)/(3/4) = (1/2) / (3/4) = (1/2) x (4/3) = 4/6 = 2/3.",
  },
  {
    n: 2, type: "short",
    question: "A scooter travels 5/8 mile on 1/4 gallon of gas. How many miles per gallon is that?",
    answer: "2.5 miles per gallon", accept: ["5/2", "2.5", "2 1/2", "2.5 mpg"],
    hints: [
      "Miles per gallon = miles divided by gallons.",
      "Compute (5/8) / (1/4) using the reciprocal of 1/4.",
      "(5/8) x 4 = ?",
    ],
    wrongFeedback: "(5/8) / (1/4) = (5/8) x 4 = 5/2 = 2.5 miles per gallon.",
  },
  {
    n: 3, type: "mc",
    question: "Which coffee has the lower unit price? A: $3 for 1/2 pound. B: $5 for 3/4 pound.",
    choices: [
      "Brand A, at $6 per pound",
      "Brand B, at about $6.67 per pound",
      "They cost the same per pound",
      "It cannot be determined",
    ],
    answer: "Brand A, at $6 per pound",
    hints: [
      "Compute each unit price: price divided by pounds.",
      "A: 3 / (1/2) = $6 per pound. B: 5 / (3/4) = 20/3, about $6.67 per pound.",
      "Compare $6 with about $6.67.",
    ],
    wrongFeedback: "A costs 3 / (1/2) = $6 per pound. B costs 5 / (3/4) = 20/3 = about $6.67 per pound. Brand A's unit price is lower.",
  },
  {
    n: 4, type: "short",
    question: "Simplify the complex fraction (7/8)/(1/4).",
    answer: "7/2", accept: ["3.5", "3 1/2"],
    hints: [
      "Read it as division: (7/8) / (1/4).",
      "Multiply by the reciprocal of 1/4, which is 4.",
      "(7/8) x 4 = 28/8 - simplify.",
    ],
    wrongFeedback: "(7/8)/(1/4) = (7/8) x 4 = 28/8 = 7/2 = 3.5.",
  },
  {
    n: 5, type: "short",
    question: "Ana runs 3/4 mile in 1/8 hour. Ben runs 5/6 mile in 1/6 hour. Who runs faster?",
    answer: "Ana", accept: ["ana", "Ana is faster"],
    hints: [
      "Compute each runner's speed in miles per hour.",
      "Ana: (3/4) / (1/8) = (3/4) x 8. Ben: (5/6) / (1/6) = (5/6) x 6.",
      "Ana's speed is 6 mph; Ben's is 5 mph.",
    ],
    wrongFeedback: "Ana: (3/4) / (1/8) = 6 mph. Ben: (5/6) / (1/6) = 5 mph. Ana runs faster.",
  },
  {
    n: 6, type: "mc",
    question: "The reciprocal of 4/7 is:",
    choices: ["7/4", "4/7", "1/4", "1/7"], answer: "7/4",
    hints: [
      "A reciprocal flips the numerator and denominator.",
      "Flip 4/7 upside down.",
      "4/7 flipped is...?",
    ],
    wrongFeedback: "The reciprocal flips the fraction: the reciprocal of 4/7 is 7/4. (Check: 4/7 x 7/4 = 1.)",
  },
  {
    n: 7, type: "short",
    question: "A worker completes 1/2 of a job in 3/4 of a day. What fraction of the job does the worker complete per day?",
    answer: "2/3 of the job per day", accept: ["2/3", "0.67"],
    hints: [
      "Rate = job divided by days: (1/2) / (3/4).",
      "Multiply 1/2 by the reciprocal of 3/4.",
      "(1/2) x (4/3) = 4/6 - simplify.",
    ],
    wrongFeedback: "(1/2) / (3/4) = (1/2) x (4/3) = 4/6 = 2/3 of the job per day.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the complex fraction (2/5)/(3/4), Jess writes (2/5) x (3/4) = 3/10. Find Jess's mistake: what should she have multiplied by, and what is the correct value?",
    answer: "She multiplied by 3/4 instead of its reciprocal 4/3 - the value is 8/15",
    accept: ["8/15", "use the reciprocal: 8/15", "multiply by 4/3 to get 8/15"],
    hints: [
      "Dividing by a fraction means multiplying by its reciprocal.",
      "The reciprocal of 3/4 is 4/3, not 3/4 itself.",
      "Compute (2/5) x (4/3).",
    ],
    wrongFeedback:
      "Jess multiplied by the denominator fraction itself. Division by 3/4 means multiplying by its reciprocal 4/3: (2/5) x (4/3) = 8/15.",
  },
  {
    n: 9, type: "short",
    question: "Maple syrup: 2/3 of a liter costs $6. What is the unit price per liter?",
    answer: "$9 per liter", accept: ["9", "$9", "9 dollars per liter"],
    hints: [
      "Unit price = price divided by amount: 6 / (2/3).",
      "Multiply 6 by the reciprocal of 2/3, which is 3/2.",
      "6 x (3/2) = ?",
    ],
    wrongFeedback: "6 / (2/3) = 6 x (3/2) = 9, so the unit price is $9 per liter.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Simplify the complex fraction (9/10)/(3/5). (b) A bag of trail mix costs $8 for 4/5 pound. Find the unit price per pound.",
    answer: "(a) 3/2 (b) $10 per pound", accept: ["3/2; 10", "1.5; $10", "(a) 1.5. (b) $10 per pound."],
    hints: [
      "For (a): (9/10) / (3/5) = (9/10) x (5/3).",
      "45/30 simplifies to...?",
      "For (b): 8 / (4/5) = 8 x (5/4).",
    ],
    wrongFeedback:
      "(a) (9/10) / (3/5) = (9/10) x (5/3) = 45/30 = 3/2. (b) 8 / (4/5) = 8 x (5/4) = $10 per pound.",
  },
];

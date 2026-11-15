// Lesson BCG3U02 L2 - BC Grade 3 "measurement, using standard units" (mass)
import type { PracticeItem } from "../u04";
import type { BCG3U02LessonData } from "./index";

export const BCG3U02L2_GOAL =
  "I can measure mass in grams (g) and kilograms (kg), and switch between them using 1 kg = 1,000 g.";

export const BCG3U02L2_VOCAB = [
  { term: "Mass", def: "how much matter is in an object — measured with a scale or balance." },
  { term: "Gram (g)", def: "a small unit of mass. A paperclip has a mass of about 1 g." },
  { term: "Kilogram (kg)", def: "a larger unit of mass. 1 kg = 1,000 g. A bag of sugar has a mass of about 1 kg." },
];

export const BCG3U02L2_TEACHING: BCG3U02LessonData["teaching"] = {
  workedExample:
    "A bag of rice has a mass of 2 kg 300 g. Write its mass in grams only. Step 1 (the key fact): 1 kg = 1,000 g. Step 2 (change the kilograms): 2 kg = 2 x 1,000 g = 2,000 g. Step 3 (add the grams that are already in grams): 2,000 + 300 = 2,300 g. Check the size: grams are the smaller unit, so the number in grams (2,300) must be bigger than the number of kilograms (2). It is — good.",
  selfExplanation: {
    prompt: "Why is 2 kg 300 g equal to 2,300 g and not 230 g?",
    choices: [
      "Because the 3 in 300 stands for 3 thousands once the number is written in grams only",
      "Because 2 kg = 2,000 g, and 2,000 + 300 = 2,300",
      "Because you join the digits 2 and 3 together",
    ],
    answer: "Because 2 kg = 2,000 g, and 2,000 + 300 = 2,300",
  },
  paired: "Write 4 kg in grams. -> 4 x 1,000 = 4,000 g",
  faded: "\"1 kg 750 g = 1,000 g + ___ g = ___ g\" -> 750; 1,750 g",
};

export const BCG3U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many grams are in 3 kg?",
    answer: "3,000 g", accept: ["3000 g", "3000"],
    hints: [
      "Use the key fact: 1 kg = how many grams?",
      "Multiply the kilograms by 1,000.",
      "3 x 1,000 = 3,000 g.",
    ],
    wrongFeedback: "Each kilogram is 1,000 g, so 3 kg = 3 x 1,000 = 3,000 g.",
  },
  {
    n: 2, type: "short",
    question: "Write 1 kg 500 g in grams only.",
    answer: "1,500 g", accept: ["1500 g", "1500"],
    hints: [
      "Change the kilogram part first.",
      "1 kg = 1,000 g. Add the 500 g.",
      "1,000 + 500 = 1,500 g.",
    ],
    wrongFeedback: "Convert in parts: 1 kg = 1,000 g, then add the 500 g: 1,000 + 500 = 1,500 g.",
  },
  {
    n: 3, type: "mc",
    question: "Which object has a mass of about 1 kg?",
    choices: ["A paperclip", "A bag of sugar", "A small car", "A feather"], answer: "A bag of sugar",
    hints: [
      "1 kg = 1,000 g — a solid handful, not tiny and not huge.",
      "A paperclip is about 1 g and a feather is even lighter. A car is about 1,000 kg.",
      "A bag of sugar is the everyday 1 kg object.",
    ],
    wrongFeedback: "Use benchmarks: paperclip ≈ 1 g, feather < 1 g, car ≈ 1,000 kg. The bag of sugar is the one that is about 1 kg.",
  },
  {
    n: 4, type: "short",
    question: "Which is heavier: 900 g or 1 kg?",
    answer: "1 kg", accept: ["one kilogram", "the 1 kg"],
    hints: [
      "Write 1 kg in grams so both use the same unit.",
      "1 kg = 1,000 g. Compare 900 and 1,000.",
      "1,000 g > 900 g, so 1 kg is heavier.",
    ],
    wrongFeedback: "Compare in the same unit: 1 kg is 1,000 g, which is heavier than 900 g.",
  },
  {
    n: 5, type: "short",
    question: "A puppy has a mass of 4 kg. A kitten has a mass of 1,500 g. How many more grams is the puppy's mass than the kitten's?",
    answer: "2,500 g", accept: ["2500 g", "2500"],
    hints: [
      "Write the puppy's mass in grams first.",
      "4 kg = 4,000 g. Subtract the kitten's 1,500 g.",
      "4,000 - 1,500 = 2,500 g.",
    ],
    wrongFeedback: "Use one unit: the puppy is 4,000 g, and 4,000 - 1,500 = 2,500 g more than the kitten.",
  },
  {
    n: 6, type: "mc",
    question: "5,000 g is the same as:",
    choices: ["50 kg", "500 kg", "5 kg", "0.5 kg"], answer: "5 kg",
    hints: [
      "Every 1,000 g makes 1 kg. How many thousands are in 5,000?",
      "5,000 / 1,000 = 5.",
      "5,000 g = 5 kg.",
    ],
    wrongFeedback: "Count the thousands: 5,000 g holds five groups of 1,000 g, and each group is 1 kg, so 5,000 g = 5 kg.",
  },
  {
    n: 7, type: "short",
    question: "Would you measure the mass of an elephant in grams or in kilograms? Name the better unit.",
    answer: "Kilograms", accept: ["kg", "in kilograms"],
    hints: [
      "An elephant's mass is several thousand kilograms. What would the number look like in grams?",
      "In grams the number would be in the millions — very hard to read.",
      "Kilograms give a number you can say and compare easily.",
    ],
    wrongFeedback: "Grams are for small masses. An elephant measured in grams would need a number in the millions; kilograms are the sensible unit for very heavy objects.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says: \"1 kg = 100 g, so this 2 kg bag of dog food has a mass of 200 g.\" Find Sam's mistake and give the correct mass of the bag in grams.",
    answer: "2,000 g", accept: ["2000 g", "2000", "1 kg = 1,000 g, not 100 g, so 2 kg = 2,000 g"],
    hints: [
      "What is the true number of grams in 1 kg?",
      "Sam used 100 instead of 1,000. Redo it with 1,000.",
      "2 x 1,000 = 2,000 g.",
    ],
    wrongFeedback: "Sam's key fact was wrong: 1 kg = 1,000 g, not 100 g. The bag's mass is 2 x 1,000 = 2,000 g.",
  },
  {
    n: 9, type: "short",
    question: "Two bags of flour each have a mass of 500 g. What is their total mass in kilograms?",
    answer: "1 kg", accept: ["1", "one kilogram"],
    hints: [
      "Add the grams first: 500 + 500.",
      "The total is 1,000 g. How many kilograms is that?",
      "1,000 g = 1 kg.",
    ],
    wrongFeedback: "500 g + 500 g = 1,000 g, and 1,000 g is exactly 1 kg.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many grams are in 6 kg? (b) Write 2,500 g using kilograms and grams.",
    answer: "(a) 6,000 g (b) 2 kg 500 g", accept: ["6000 g; 2 kg 500 g", "(a) 6000 (b) 2 kg 500 g"],
    hints: [
      "For (a), multiply by 1,000. For (b), each full 1,000 g is one kilogram.",
      "(a) 6 x 1,000. (b) 2,500 g holds two full thousands with some left over.",
      "(a) 6,000 g. (b) 2 kg and 500 g left over.",
    ],
    wrongFeedback: "Part (a): 6 x 1,000 = 6,000 g. Part (b): 2,500 g = 2 full kilograms (2,000 g) plus 500 g, so 2 kg 500 g.",
  },
];

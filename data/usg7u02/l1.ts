// Lesson USG7U02 L1 - CCSS 7.RP.A.1 (unit rates from ratios of fractions)
import type { PracticeItem } from "../u04";
import type { USG7U02LessonData } from "./index";

export const USG7U02L1_GOAL =
  "I can compute a unit rate when the ratio involves fractions - like 3/4 mile in 1/2 hour - by dividing the two fractions.";

export const USG7U02L1_VOCAB = [
  { term: "Unit rate", def: "a rate with denominator 1: how much of the first quantity goes with ONE unit of the second, like 1.5 miles per 1 hour." },
  { term: "Ratio", def: "a comparison of two quantities by division, like 3/4 mile to 1/2 hour." },
  { term: "Complex fraction", def: "a fraction whose numerator, denominator, or both are themselves fractions, like (3/4)/(1/2)." },
  { term: "Reciprocal", def: "the fraction flipped: the reciprocal of 1/2 is 2/1 = 2. Dividing by a fraction means multiplying by its reciprocal." },
];

const RATE_TABLE = {
  kind: "ratioTable" as const,
  rowLabels: ["Miles", "Hours"] as [string, string],
  columns: [
    { top: "3/4", bottom: "1/2" },
    { top: "3/2", bottom: "1" },
  ],
  highlightCol: 1,
  caption: "3/4 mile in 1/2 hour scales to a unit rate of 3/2 miles in 1 hour.",
};

export const USG7U02L1_TEACHING: USG7U02LessonData["teaching"] = {
  workedExample:
    "A hiker walks 3/4 mile in 1/2 hour. What is the unit rate in miles per hour? A unit rate means 'per 1 hour', so divide miles by hours: (3/4) / (1/2). Dividing by a fraction means multiplying by its reciprocal: (3/4) x (2/1) = 6/4 = 3/2. The unit rate is 3/2 = 1.5 miles per hour. Check by scaling: in twice the time (1 hour instead of 1/2), the hiker walks twice as far: 2 x 3/4 = 3/2 miles. The written form (3/4)/(1/2) is a complex fraction - a fraction built from fractions - and its value is the unit rate, 3/2.",
  selfExplanation: {
    prompt: "To find miles per hour from 3/4 mile in 1/2 hour, which computation is right?",
    choices: ["3/4 x 1/2", "3/4 / 1/2", "1/2 / 3/4"],
    answer: "3/4 / 1/2",
  },
  paired:
    "A snail crawls 2/3 meter in 1/6 hour. Find its speed in meters per hour. -> (2/3) / (1/6) = (2/3) x 6 = 4 meters per hour.",
  faded:
    "\"Unit rate = amount / time. For 5/6 km in 1/3 hour: (5/6) / (1/3) = (5/6) x ___ = ___ km/h.\" -> 3/1; 5/2 (2.5)",
  visuals: {
    workedExample: RATE_TABLE,
  },
};

export const USG7U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pump moves 3/4 liter of water in 1/2 minute. How many liters does it move per minute?",
    answer: "1.5 liters per minute", accept: ["1.5", "3/2", "1 1/2", "1.5 L/min"],
    hints: [
      "Unit rate = liters divided by minutes.",
      "Compute (3/4) / (1/2): multiply 3/4 by the reciprocal of 1/2.",
      "(3/4) x (2/1) = ?",
    ],
    wrongFeedback: "Divide, do not multiply the two fractions: (3/4) / (1/2) = (3/4) x 2 = 3/2 = 1.5 liters per minute.",
  },
  {
    n: 2, type: "short",
    question: "A recipe uses 2/3 cup of flour for 1/2 of a batch. How many cups of flour does one full batch need?",
    answer: "4/3 cups", accept: ["4/3", "1 1/3", "1.33", "1 1/3 cups"],
    hints: [
      "You need the amount per ONE batch: divide cups by batches.",
      "Compute (2/3) / (1/2) using the reciprocal of 1/2.",
      "(2/3) x (2/1) = ?",
    ],
    wrongFeedback: "(2/3) / (1/2) = (2/3) x 2 = 4/3 cups for one full batch.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the unit rate for 4/5 mile in 2/3 hour?",
    choices: ["8/15 mph", "6/5 mph", "5/6 mph", "2/3 mph"], answer: "6/5 mph",
    hints: [
      "Divide miles by hours: (4/5) / (2/3).",
      "Multiply 4/5 by the reciprocal of 2/3, which is 3/2.",
      "(4/5) x (3/2) = 12/10 - simplify.",
    ],
    wrongFeedback: "(4/5) / (2/3) = (4/5) x (3/2) = 12/10 = 6/5 mph. The choice 8/15 comes from multiplying the fractions instead of dividing.",
  },
  {
    n: 4, type: "short",
    question: "A machine bottles 5/6 of a case in 1/3 hour. How many cases does it bottle per hour?",
    answer: "2.5 cases per hour", accept: ["5/2", "2.5", "2 1/2", "2.5 cases"],
    hints: [
      "Unit rate = cases divided by hours.",
      "Compute (5/6) / (1/3): multiply by the reciprocal of 1/3.",
      "(5/6) x 3 = ?",
    ],
    wrongFeedback: "(5/6) / (1/3) = (5/6) x 3 = 15/6 = 5/2 = 2.5 cases per hour.",
  },
  {
    n: 5, type: "short",
    question: "It takes 3/4 hour to paint 2/3 of a wall. At this rate, how many hours does the whole wall take?",
    answer: "9/8 hours", accept: ["9/8", "1 1/8", "1.125", "1 1/8 hours"],
    hints: [
      "You need hours per ONE wall: divide hours by walls painted.",
      "Compute (3/4) / (2/3) using the reciprocal of 2/3.",
      "(3/4) x (3/2) = ?",
    ],
    wrongFeedback: "(3/4) / (2/3) = (3/4) x (3/2) = 9/8 = 1 1/8 hours for the whole wall.",
  },
  {
    n: 6, type: "mc",
    question: "A complex fraction is:",
    choices: [
      "A fraction with very large numbers",
      "A fraction whose numerator or denominator is a fraction",
      "A fraction greater than 1",
      "A fraction in lowest terms",
    ],
    answer: "A fraction whose numerator or denominator is a fraction",
    hints: [
      "Think of the example from the lesson: (3/4)/(1/2).",
      "What makes it 'complex' is what sits inside it.",
      "The numerator 3/4 and denominator 1/2 are themselves fractions.",
    ],
    wrongFeedback: "A complex fraction is one whose numerator, denominator, or both are fractions themselves - like (3/4)/(1/2). Its size does not matter.",
  },
  {
    n: 7, type: "short",
    question: "A cyclist rides 7/8 mile in 1/4 hour. What is her speed in miles per hour?",
    answer: "3.5 mph", accept: ["7/2", "3.5", "3 1/2", "3.5 miles per hour"],
    hints: [
      "Speed = miles divided by hours.",
      "Compute (7/8) / (1/4): multiply by the reciprocal of 1/4.",
      "(7/8) x 4 = ?",
    ],
    wrongFeedback: "(7/8) / (1/4) = (7/8) x 4 = 7/2 = 3.5 mph.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom computes the unit rate for 2/3 cup in 1/2 serving as (2/3) x (1/2) = 1/3 cup per serving. Find Tom's mistake: what should he have done, and what is the correct unit rate?",
    answer: "He multiplied instead of dividing - the unit rate is 4/3 cups per serving",
    accept: ["4/3", "4/3 cups per serving", "he should divide: 4/3 cups per serving", "divide, not multiply - 4/3"],
    hints: [
      "A unit rate is a division: amount per ONE serving.",
      "Dividing by 1/2 means multiplying by its reciprocal, 2.",
      "Compute (2/3) / (1/2).",
    ],
    wrongFeedback:
      "Tom multiplied the fractions. A unit rate divides: (2/3) / (1/2) = (2/3) x 2 = 4/3 cups per serving. (Sanity check: half a serving uses 2/3 cup, so a full serving must use MORE than 2/3 - 1/3 is impossible.)",
  },
  {
    n: 9, type: "short",
    question: "A garden hose delivers 4/5 gallon in 2/3 minute. How many gallons per minute is that?",
    answer: "6/5 gallons per minute", accept: ["6/5", "1.2", "1 1/5", "1.2 gallons per minute"],
    hints: [
      "Unit rate = gallons divided by minutes.",
      "Compute (4/5) / (2/3) using the reciprocal of 2/3.",
      "(4/5) x (3/2) = 12/10 - simplify.",
    ],
    wrongFeedback: "(4/5) / (2/3) = (4/5) x (3/2) = 12/10 = 6/5 = 1.2 gallons per minute.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A printer prints 9/10 of a page in 3/5 minute. (a) Find the unit rate in pages per minute. (b) At this rate, how many pages does it print in 10 minutes?",
    answer: "(a) 3/2 pages per minute (b) 15 pages", accept: ["3/2; 15", "1.5; 15", "(a) 1.5 pages per minute. (b) 15 pages."],
    hints: [
      "For (a): divide pages by minutes, (9/10) / (3/5).",
      "(9/10) x (5/3) = 45/30 - simplify.",
      "For (b): multiply the unit rate by 10 minutes.",
    ],
    wrongFeedback:
      "(a) (9/10) / (3/5) = (9/10) x (5/3) = 45/30 = 3/2 pages per minute. (b) 3/2 x 10 = 15 pages in 10 minutes.",
  },
];

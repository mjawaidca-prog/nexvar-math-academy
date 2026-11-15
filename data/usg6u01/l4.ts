// Lesson USG6U01 L4 - US G6 6.RP.A.3d converting measurement units with ratio reasoning (folded into 6.NS.A.1 unit)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG6U01LessonData } from "./index";

export const USG6U01L4_GOAL =
  "I can convert measurement units using ratio reasoning - unit rates and ratio tables - for lengths, time, capacity and weight in US customary units.";

export const USG6U01L4_VOCAB = [
  { term: "Unit rate", def: "a rate with denominator 1, like 12 inches per 1 foot." },
  { term: "Ratio table", def: "a table of equivalent ratios in two rows, used to scale up or down to a target value." },
  { term: "Convert", def: "to rewrite a measurement in a different unit without changing the amount, like 2 feet = 24 inches." },
];

const FEET_IN: VisualSpec = {
  kind: "ratioTable" as const,
  rowLabels: ["Feet", "Inches"],
  columns: [
    { top: "1", bottom: "12" },
    { top: "2", bottom: "24" },
    { top: "2.5", bottom: "30" },
  ],
  highlightCol: 2,
  caption: "Feet to inches: each foot is 12 inches, so multiply feet by 12. 2.5 feet x 12 = 30 inches.",
};

const HOUR_MIN: VisualSpec = {
  kind: "ratioTable" as const,
  rowLabels: ["Hours", "Minutes"],
  columns: [
    { top: "1", bottom: "60" },
    { top: "1/2", bottom: "30" },
    { top: "3/4", bottom: "?" },
  ],
  highlightCol: 2,
  caption: "Hours to minutes: 1 hour = 60 minutes. Half an hour is 30 minutes; find 3/4 hour the same way, by scaling.",
};

export const USG6U01L4_TEACHING: USG6U01LessonData["teaching"] = {
  workedExample:
    "Convert 2.5 feet to inches. The unit rate is 12 inches per 1 foot. In the ratio table, the columns are equivalent ratios: 1 foot to 12 inches, 2 feet to 24 inches. To reach 2.5 feet, multiply the unit rate by 2.5: 2.5 x 12 = 30. So 2.5 feet = 30 inches. Going the other way - inches to feet - you divide by 12, because each group of 12 inches makes 1 foot: that is the same measurement division idea from this unit. Always ask first: is the new unit smaller (multiply, there will be more of them) or larger (divide, there will be fewer)?",
  selfExplanation: {
    prompt: "Converting feet to inches means multiplying by 12 because...",
    choices: [
      "Feet are always multiplied, never divided",
      "Each foot contains 12 inches, so the count grows 12 times",
      "Twelve is the largest conversion number used anywhere in measurement, so it is the safe choice for every unit",
    ],
    answer: "Each foot contains 12 inches, so the count grows 12 times",
  },
  paired:
    "Use the hours-to-minutes table. How many minutes are in 3/4 hour? -> 1 hour = 60 minutes, and 3/4 of 60 is 45, so 3/4 hour = 45 minutes. The missing entry in the table is 45.",
  faded:
    "\"Convert 3 gallons to quarts. The unit rate is ___ quarts per gallon, so multiply 3 x ___ = ___ quarts.\" -> 4; 4; 12",
  visuals: {
    workedExample: FEET_IN,
    paired: HOUR_MIN,
  },
};

export const USG6U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many minutes are in 3/4 hour?",
    answer: "45 minutes", accept: ["45", "45 min"],
    hints: [
      "Use the unit rate: 60 minutes per 1 hour.",
      "Find 3/4 of 60.",
      "60 / 4 = 15 per quarter hour; count 3 quarters.",
    ],
    wrongFeedback:
      "3/4 of 60 minutes is 45 minutes (each quarter hour is 15 minutes, and 3 x 15 = 45). An hour has 60 minutes, not 100, so decimal-style answers like 75 minutes use the wrong unit rate.",
    visual: HOUR_MIN,
  },
  {
    n: 2, type: "short",
    question: "How many quarts are in 2 gallons? (1 gallon = 4 quarts)",
    answer: "8 quarts", accept: ["8", "8 qt"],
    hints: [
      "Quarts are smaller than gallons, so the count grows: multiply.",
      "Use the unit rate of 4 quarts per gallon.",
      "Compute 2 x 4.",
    ],
    wrongFeedback:
      "Each gallon holds 4 quarts, so 2 gallons hold 2 x 4 = 8 quarts. Dividing would give the gallons in 2 quarts, the reverse conversion.",
  },
  {
    n: 3, type: "short",
    question: "How many inches are in 5 feet?",
    answer: "60 inches", accept: ["60", "60 in"],
    hints: [
      "Use the ratio table's unit rate: 12 inches per foot.",
      "Inches are smaller, so multiply.",
      "Compute 5 x 12.",
    ],
    wrongFeedback:
      "5 feet x 12 inches per foot = 60 inches. The table shows the pattern: 1 foot is 12 inches and 2 feet are 24 inches, so 5 feet must be 60 inches.",
    visual: FEET_IN,
  },
  {
    n: 4, type: "short",
    question: "How many hours are in 90 minutes? Give your answer as a mixed number.",
    answer: "1 1/2 hours", accept: ["1.5 hours", "3/2 hours", "1 1/2"],
    hints: [
      "Hours are larger than minutes, so the count shrinks: divide by 60.",
      "Compute 90 / 60 and simplify the fraction.",
      "90/60 = 3/2 - write it as a mixed number.",
    ],
    wrongFeedback:
      "90 / 60 = 3/2 = 1 1/2 hours. Multiplying would give 5,400, which cannot be right: 90 minutes is only a little more than the 60 minutes in one hour.",
  },
  {
    n: 5, type: "short",
    question: "How many feet are in 3 1/2 yards? (1 yard = 3 feet)",
    answer: "10 1/2 feet", accept: ["10.5 feet", "21/2 feet", "10 1/2"],
    hints: [
      "Feet are smaller than yards, so multiply by the unit rate.",
      "The unit rate is 3 feet per yard.",
      "Compute 3 1/2 x 3: 3 x 3 plus 1/2 x 3.",
    ],
    wrongFeedback:
      "3 1/2 x 3 = 10 1/2 feet (9 feet from the whole yards plus 1 1/2 feet from the half yard). Forgetting the half yard gives 9 feet, which leaves part of the length unconverted.",
  },
  {
    n: 6, type: "mc",
    question: "48 inches is how many feet?",
    choices: ["4 feet", "576 feet", "12 feet", "36 feet"], answer: "4 feet",
    hints: [
      "Feet are larger than inches, so the count shrinks: divide.",
      "Group the inches into sets of 12.",
      "Compute 48 / 12.",
    ],
    wrongFeedback:
      "48 / 12 = 4 feet. The choice 576 feet comes from multiplying 48 x 12 - that converts in the wrong direction, from a smaller unit count to an even bigger count.",
  },
  {
    n: 7, type: "short",
    question: "How many gallons are in 5 quarts? Give your answer as a mixed number. (1 gallon = 4 quarts)",
    answer: "1 1/4 gallons", accept: ["5/4 gallons", "1.25 gallons", "1 1/4"],
    hints: [
      "Gallons are larger than quarts, so divide by 4.",
      "Compute 5 / 4 as a fraction.",
      "Write 5/4 as a mixed number.",
    ],
    wrongFeedback:
      "5 / 4 = 5/4 = 1 1/4 gallons. Five quarts is just over one gallon (4 quarts), so an answer like 20 gallons - the product - is far too big.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana converts 3/4 hour to minutes by treating an hour as 100 minutes: she writes 75 minutes. Find Ana's mistake: how many minutes are really in 3/4 hour?",
    answer: "45 minutes", accept: ["45", "45 min"],
    hints: [
      "Ana's unit rate is the problem. How many minutes are actually in 1 hour?",
      "Use 60 minutes per hour, as in the lesson's ratio table.",
      "Find 3/4 of 60.",
    ],
    wrongFeedback:
      "An hour is 60 minutes, not 100 - time is not a decimal unit. 3/4 of 60 is 45 minutes. Ana's method would only work for a unit that really does split into 100 parts.",
  },
  {
    n: 9, type: "short",
    question: "How many tons are in 6,000 pounds? (1 ton = 2,000 pounds)",
    answer: "3 tons", accept: ["3", "3 t"],
    hints: [
      "Tons are larger than pounds, so the count shrinks: divide.",
      "Group the pounds into sets of 2,000.",
      "Compute 6,000 / 2,000.",
    ],
    wrongFeedback:
      "6,000 / 2,000 = 3 tons. Each ton accounts for 2,000 pounds, so 6,000 pounds makes exactly 3 groups of one ton.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many inches are in 1 1/2 feet? (b) How many quarts are in 2 1/4 gallons?",
    answer: "(a) 18 inches (b) 9 quarts", accept: ["18; 9", "(a) 18. (b) 9"],
    hints: [
      "Both new units are smaller, so multiply by each unit rate.",
      "(a) 1 1/2 x 12 inches per foot. (b) 2 1/4 x 4 quarts per gallon.",
      "For each part, multiply the whole and the fraction separately if that helps.",
    ],
    wrongFeedback:
      "(a) 1 1/2 x 12 = 18 inches (12 plus half of 12). (b) 2 1/4 x 4 = 9 quarts (8 plus a quarter of 4). Both conversions multiply because inches and quarts are the smaller units.",
  },
];

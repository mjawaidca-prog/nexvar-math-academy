// Lesson USG6U03 L3 - US G6 6.NS.C.7d distinguishing absolute-value comparisons from order
import type { PracticeItem } from "../u04";
import type { USG6U03LessonData } from "./index";

export const USG6U03L3_GOAL =
  "I can distinguish order from distance from zero: a negative number can be smaller in order yet larger in absolute value, like a bigger debt or a colder temperature.";

export const USG6U03L3_VOCAB = [
  { term: "Absolute value", def: "a number's distance from 0 on the number line, written |x|. It is never negative: |-5| = 5." },
  { term: "Magnitude", def: "the size of a quantity measured from zero - the absolute value in a real-world setting, like the size of a debt." },
  { term: "Debt", def: "money owed, shown as a negative balance. A balance of -$30 is a debt of $30 - a bigger debt than -$20." },
  { term: "Order", def: "position on the number line: -2 is greater than -5 because -2 sits to its right, even though |-2| is smaller." },
];

export const USG6U03L3_TEACHING: USG6U03LessonData["teaching"] = {
  workedExample:
    "Compare two bank balances: -$30 and -$25. As NUMBERS in order, -30 < -25, because -30 sits farther left. But as DEBTS, the magnitude is the absolute value: |-30| = 30 dollars owed, |-25| = 25 dollars owed. A balance of -$30 is a GREATER debt - you owe $5 more - even though -30 is the smaller number. Temperatures work the same way: -5 degrees Fahrenheit is COLDER than -2 degrees Fahrenheit, because -5 is farther below zero, even though as distances from zero |-5| = 5 is greater than |-2| = 2. Always ask which comparison the question wants: order (position on the line) or magnitude (distance from zero). They can give opposite answers, and both are correct - for different questions.",
  selfExplanation: {
    prompt: "Absolute value measures...",
    choices: [
      "Distance from zero",
      "How far right a number sits compared with every other number on the entire number line",
      "Whether a number is positive",
    ],
    answer: "Distance from zero",
  },
  paired:
    "Which is colder, -8 degrees Fahrenheit or -3 degrees Fahrenheit, and which has the greater absolute value? -> -8 degrees is colder (farther below zero). It also has the greater absolute value: |-8| = 8 > |-3| = 3. Here the colder temperature is the one farther from zero in the negative direction.",
  faded:
    "\"The absolute value of -17 is ___, because -17 is ___ units from 0. As a number, -17 is ___ than -4 (greater or less?).\" -> 17; 17; less",
};

export const USG6U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is |-8|?",
    answer: "8", accept: ["8 units"],
    hints: [
      "Absolute value is distance from 0.",
      "Count the units from -8 to 0 on the number line.",
      "Distance is never negative.",
    ],
    wrongFeedback:
      "|-8| is the distance from -8 to 0, which is 8. Absolute value drops the sign because distance cannot be negative - it is not 'the same number back'.",
  },
  {
    n: 2, type: "short",
    question: "Which temperature is colder: -12 degrees Fahrenheit or -7 degrees Fahrenheit? Write the colder temperature as a number.",
    answer: "-12", accept: ["-12 degrees", "-12 degrees Fahrenheit"],
    hints: [
      "Colder means farther below zero.",
      "Compare distances below zero: 12 below versus 7 below.",
      "The temperature farther below zero is the colder one.",
    ],
    wrongFeedback:
      "-12 degrees is colder: it is 12 degrees below zero, while -7 is only 7 below. On the number line -12 sits to the LEFT of -7 - smaller in order, and colder.",
  },
  {
    n: 3, type: "short",
    question: "Which balance represents the greater debt: -$40 or -$25? Write the balance.",
    answer: "-$40", accept: ["-40", "-40 dollars"],
    hints: [
      "A debt's size is its magnitude - the absolute value of the balance.",
      "|-40| = 40 dollars owed and |-25| = 25 dollars owed.",
      "The greater debt is the one with the greater absolute value.",
    ],
    wrongFeedback:
      "Owing $40 is a greater debt than owing $25: |-40| = 40 > |-25| = 25. As plain numbers -40 < -25, but the question asks about the size of the debt, which is magnitude, not order.",
  },
  {
    n: 4, type: "mc",
    question: "Which number has the greater absolute value: -3 or 5?",
    choices: ["-3", "5", "They are equal", "Neither has one"], answer: "5",
    hints: [
      "Compute both absolute values: distance from 0 for each.",
      "|-3| = 3 and |5| = 5.",
      "Compare 3 and 5.",
    ],
    wrongFeedback:
      "|-3| = 3 and |5| = 5, and 5 > 3, so 5 has the greater absolute value. A negative sign does not make a magnitude bigger - only distance from zero matters.",
  },
  {
    n: 5, type: "short",
    question: "Which number is greater: -2 or -9? Write the greater number.",
    answer: "-2", accept: ["negative 2"],
    hints: [
      "Greater means farther right on the number line - this is an order question.",
      "-2 sits to the right of -9.",
      "Ignore absolute value here; position decides order.",
    ],
    wrongFeedback:
      "In order, -2 > -9 because -2 sits farther right on the number line. The trap: |-9| is bigger, but absolute value answers a distance question, not this order question.",
  },
  {
    n: 6, type: "short",
    question: "A diver is at -15 feet relative to the surface. How far is the diver from the surface (0 feet)?",
    answer: "15 feet", accept: ["15", "15 ft"],
    hints: [
      "Distance from 0 is absolute value.",
      "Compute |-15|.",
      "Give the distance as a positive number of feet.",
    ],
    wrongFeedback:
      "The distance is |-15| = 15 feet. The position is -15 feet (below the surface), but a distance is never negative - position and distance are different questions.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement is true?",
    choices: ["-6 is greater than -1, and |-6| is greater than |-1|", "-6 is less than -1, but |-6| is greater than |-1|", "-6 is less than -1, and |-6| is less than |-1|", "-6 and -1 are equal"], answer: "-6 is less than -1, but |-6| is greater than |-1|",
    hints: [
      "Settle order first: -6 sits left of -1, so -6 is less.",
      "Then settle magnitude: |-6| = 6 and |-1| = 1.",
      "Pick the statement that gets BOTH parts right.",
    ],
    wrongFeedback:
      "Order: -6 < -1 (farther left). Magnitude: |-6| = 6 > |-1| = 1 (farther from zero). Only the second statement has both parts right - order and distance can point opposite ways.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Alex says: \"-20 degrees Fahrenheit is warmer than -5 degrees Fahrenheit, because 20 is greater than 5.\" Is -20 degrees warmer or colder than -5 degrees? Answer with one word: Warmer or Colder.",
    answer: "Colder", accept: ["colder"],
    hints: [
      "Alex compared absolute values - distances from zero - and treated the bigger distance as warmer.",
      "Below zero, a bigger distance from zero means farther DOWN the thermometer.",
      "Picture both temperatures on a vertical thermometer: which sits lower?",
    ],
    wrongFeedback:
      "-20 degrees is COLDER: it is 20 degrees below zero, while -5 is only 5 below. Alex used magnitude (20 > 5) to answer a temperature question - below zero, greater magnitude means colder, not warmer.",
  },
  {
    n: 9, type: "short",
    question: "Which elevation is farther below sea level: -30 feet or -12 feet? Write the elevation.",
    answer: "-30 feet", accept: ["-30", "-30 ft"],
    hints: [
      "'Farther below' is a distance-from-zero question in the negative direction.",
      "Compare |-30| and |-12|.",
      "The elevation with the greater absolute value is farther below.",
    ],
    wrongFeedback:
      "-30 feet is 30 feet below sea level, farther than 12 feet below. Its absolute value is greater (30 > 12), even though as a number -30 is less than -12.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) What is |-17|? (b) Which number is greater: -3 or -17? Write that number.",
    answer: "(a) 17 (b) -3", accept: ["17; -3", "(a) 17. (b) -3"],
    hints: [
      "(a) Distance from -17 to 0. (b) An order question: which sits farther right?",
      "(a) Count units to zero. (b) -3 sits to the right of -17 on the number line.",
      "Notice the two answers use the same numbers in opposite ways - that is the point.",
    ],
    wrongFeedback:
      "(a) |-17| = 17, the distance from zero. (b) -3 is greater in order because it sits farther right - even though |-17| is the greater absolute value. Distance and order are different comparisons.",
  },
];

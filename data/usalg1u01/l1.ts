// Lesson USALG1U01 L1 - Algebra I HSF-LE.A.1 (linear vs exponential growth)
import type { PracticeItem } from "../u04";
import type { USALG1U01LessonData } from "./index";

export const USALG1U01L1_GOAL =
  "I can tell linear growth from exponential growth in a table, a description or a situation: linear growth adds the same amount each step, and exponential growth multiplies by the same factor each step.";

export const USALG1U01L1_VOCAB = [
  { term: "Linear function", def: "a function whose values grow by a constant difference: the same amount is added (or subtracted) at each step." },
  { term: "Exponential function", def: "a function whose values grow by a constant ratio: each value is multiplied by the same factor to get the next." },
  { term: "Constant difference", def: "the fixed amount added between consecutive values in a linear pattern, found by subtracting one value from the next." },
  { term: "Constant ratio", def: "the fixed factor between consecutive values in an exponential pattern, found by dividing one value by the value before it." },
];

export const USALG1U01L1_TEACHING: USALG1U01LessonData["teaching"] = {
  workedExample:
    "Two growth stories, side by side in tables. A plant starts at 10 cm and grows 3 cm every week: Week 0: 10, Week 1: 13, Week 2: 16, Week 3: 19. The differences are 13 - 10 = 3, 16 - 13 = 3, 19 - 16 = 3 - a CONSTANT DIFFERENCE of 3, so the plant's growth is LINEAR. A bacteria colony starts at 100 and doubles every hour: Hour 0: 100, Hour 1: 200, Hour 2: 400, Hour 3: 800. The ratios are 200 / 100 = 2, 400 / 200 = 2, 800 / 400 = 2 - a CONSTANT RATIO of 2, so the colony's growth is EXPONENTIAL. The test is always the same: subtract consecutive values to look for a constant difference, and divide consecutive values to look for a constant ratio.",
  selfExplanation: {
    prompt: "The plant's growth is linear because...",
    choices: [
      "Its height gets bigger every week",
      "Each week adds the same 3 cm, so the differences are constant",
      "The height in centimeters is always exactly three times the number of weeks plus ten more centimeters on top of that",
    ],
    answer: "Each week adds the same 3 cm, so the differences are constant",
  },
  paired:
    "A savings jar starts with $40 and you add $15 every week: Week 0: 40, Week 1: 55, Week 2: 70, Week 3: 85. Is the growth linear or exponential, and why? -> Linear. The differences are 55 - 40 = 15, 70 - 55 = 15, 85 - 70 = 15 - a constant difference of 15, while the ratios (55 / 40, 70 / 55) are not equal.",
  faded:
    "\"Values 5, 15, 45, 135: the ratios are 15 / 5 = 3, 45 / 15 = 3, 135 / 45 = 3, so the pattern is ___ growth with constant ratio 3.\" -> exponential",
};

export const USALG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A table shows x = 0, 1, 2, 3 with y = 5, 9, 13, 17. Which statement is correct?",
    choices: ["Exponential - it multiplies by 4 each time", "Linear - it adds 4 each time", "Exponential - it adds 4 each time", "Linear - it multiplies by 4 each time"], answer: "Linear - it adds 4 each time",
    hints: [
      "Look at how y changes from one row to the next.",
      "The changes are 9 - 5 = 4, 13 - 9 = 4, 17 - 13 = 4.",
      "A constant difference (not a constant ratio) means the growth is linear.",
    ],
    wrongFeedback:
      "The differences are all 4: the pattern ADDS the same amount each step, which is linear growth. Multiplying by 4 would give 5, 20, 80, 320 - a constant ratio is what makes a pattern exponential.",
  },
  {
    n: 2, type: "short",
    question: "A pattern starts 2, 6, 18, 54. What is the next value?",
    answer: "162", accept: ["162"],
    hints: [
      "First decide: are the steps adding or multiplying?",
      "6 / 2 = 3, 18 / 6 = 3, 54 / 18 = 3 - the constant ratio is 3.",
      "Multiply the last value, 54, by the ratio 3.",
    ],
    wrongFeedback:
      "Each value is 3 times the one before (a constant ratio of 3), so the next value is 54 x 3 = 162. Adding a fixed amount would be linear growth, but the additions here (4, 12, 36) keep changing.",
  },
  {
    n: 3, type: "short",
    question: "An account starts with $1,000 and $50 is added every month. How much is in the account after 4 months?",
    answer: "$1,200", accept: ["1200", "1200 dollars", "$1200"],
    hints: [
      "The same $50 is added each month - this is linear growth.",
      "Total added in 4 months: 4 x 50 = 200.",
      "Add that to the starting $1,000.",
    ],
    wrongFeedback:
      "Four months of $50 deposits add 4 x $50 = $200, so the balance is $1,000 + $200 = $1,200. Because the deposits are a constant amount, the balance grows by addition, not by a percent of the balance.",
  },
  {
    n: 4, type: "mc",
    question: "Which list of values shows exponential growth?",
    choices: ["7, 10, 13, 16", "3, 6, 12, 24", "20, 18, 16, 14", "5, 10, 15, 20"], answer: "3, 6, 12, 24",
    hints: [
      "Exponential growth multiplies by the same factor each step - test the ratios.",
      "Three of the lists add or subtract the same amount each step.",
      "Find the list where each value is double the one before.",
    ],
    wrongFeedback:
      "In 3, 6, 12, 24 each value is 2 times the previous one - a constant ratio, so it is exponential. The other lists change by a constant difference (+3, -2, +5), which is linear.",
  },
  {
    n: 5, type: "short",
    question: "A pattern starts 80, 40, 20, 10. What is the constant ratio?",
    answer: "1/2", accept: ["0.5", "(1/2)"],
    hints: [
      "Divide each value by the value before it.",
      "40 / 80, 20 / 40 and 10 / 20 all give the same decimal.",
      "40 / 80 = 0.5 - write it as a fraction.",
    ],
    wrongFeedback:
      "Each value is half the one before: 40 / 80 = 1/2, and the same for the other steps, so the constant ratio is 1/2. A ratio below 1 still gives exponential growth - exponential decay - not linear change.",
  },
  {
    n: 6, type: "mc",
    question: "A worker's salary starts at $40,000 and increases by $2,000 every year. What kind of growth is this?",
    choices: ["Exponential, because the salary gets bigger", "Linear, because the same $2,000 is added each year", "Exponential, because $2,000 is a lot of money", "Neither, because salaries are not functions"], answer: "Linear, because the same $2,000 is added each year",
    hints: [
      "Ask what stays the same each year: the amount added, or the multiplier?",
      "Every year the raise is exactly $2,000 - the same amount.",
      "A constant amount added each step is the definition of linear growth.",
    ],
    wrongFeedback:
      "The raise is a constant $2,000 added each year - a constant difference - so the growth is linear. Getting bigger is not enough for exponential growth; exponential growth needs a constant ratio, like a 5% raise each year.",
  },
  {
    n: 7, type: "short",
    question: "What is the constant difference in the pattern 7, 12, 17, 22?",
    answer: "5", accept: ["5"],
    hints: [
      "Subtract each value from the next one.",
      "12 - 7 = 5. Check the next step too: 17 - 12.",
      "Both subtractions give the same number - that is the constant difference.",
    ],
    wrongFeedback:
      "12 - 7 = 5, 17 - 12 = 5 and 22 - 17 = 5, so the constant difference is 5. The constant difference is the step size you ADD, not the ratio between values.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"The pattern 4, 8, 16, 32 is linear, because the values keep increasing.\" Is Maya's classification correct? Answer with the correct classification: linear or exponential?",
    answer: "Exponential", accept: ["exponential", "Exponential - each value is multiplied by 2, a constant ratio"],
    hints: [
      "Increasing is not the test. Check differences AND ratios.",
      "Differences: 8 - 4 = 4, 16 - 8 = 8 - they are not constant. Ratios: 8 / 4 = 2, 16 / 8 = 2.",
      "A constant ratio of 2 decides the classification.",
    ],
    wrongFeedback:
      "Maya used the wrong test: many patterns increase. Here the differences (4, 8, 16) are not constant, but the ratios are all 2, so the pattern is exponential. Linear requires a constant difference.",
  },
  {
    n: 9, type: "mc",
    question: "Which pattern grows by a constant ratio of 3?",
    choices: ["10, 13, 16, 19", "2, 5, 8, 11", "4, 12, 36, 108", "9, 12, 15, 18"], answer: "4, 12, 36, 108",
    hints: [
      "Divide consecutive values in each list and look for 3 every time.",
      "Three lists add 3 each step - adding is not a ratio.",
      "Check: 12 / 4 = 3 and 36 / 12 = 3 in one of the lists.",
    ],
    wrongFeedback:
      "4, 12, 36, 108 multiplies by 3 each step (12 / 4 = 3, 36 / 12 = 3, 108 / 36 = 3). The other lists ADD 3 each step - a constant difference of 3, which is linear, not a constant ratio of 3.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Table A shows 10, 15, 20, 25. Table B shows 10, 20, 40, 80. (a) Is Table A linear or exponential? (b) Is Table B linear or exponential?",
    answer: "(a) Linear (b) Exponential", accept: ["Linear; Exponential", "(a) linear (b) exponential", "A is linear (adds 5 each time) and B is exponential (multiplies by 2 each time)"],
    hints: [
      "Test each table separately: differences first, then ratios.",
      "Table A adds 5 each step. Table B doubles each step: 20 / 10 = 2, 40 / 20 = 2.",
      "Constant difference means linear; constant ratio means exponential.",
    ],
    wrongFeedback:
      "Table A: the differences are all 5, so it is linear. Table B: the ratios are all 2, so it is exponential. Each table gets its own test - do not let one table's pattern decide the other.",
  },
];

// Lesson ONG7U04 L1 - ON G7 B1.6: round decimal numbers to the nearest
// tenth, hundredth, or whole number, as applicable, in various contexts.
import type { PracticeItem } from "../u04";
import type { ONG7U04LessonData } from "./index";

export const ONG7U04L1_GOAL =
  "I can round a decimal number to the nearest tenth, hundredth, or whole number and choose the rounding a context needs.";

export const ONG7U04L1_VOCAB = [
  { term: "Rounding digit", def: "the digit in the place you are rounding to. The digit immediately to its right decides whether it stays or goes up by 1." },
  { term: "Nearest hundredth", def: "rounding to two decimal places - the place used for money in dollars and cents." },
  { term: "Halfway rule", def: "when the deciding digit is 5 or more, round up; when it is 4 or less, round down (keep the rounding digit the same)." },
];

export const ONG7U04L1_TEACHING: ONG7U04LessonData["teaching"] = {
  workedExample:
    "Round 4.376 three ways. Nearest hundredth: the deciding digit is the thousandths digit, 6, which is 5 or more, so the hundredths digit rounds up: 4.376 becomes 4.38. Nearest tenth: the deciding digit is the hundredths digit, 7, so the tenths digit rounds up: 4.376 becomes 4.4. Nearest whole number: the deciding digit is the tenths digit, 3, which is less than 5, so round down: 4.376 becomes 4. The method works because you only look one place to the right of the place you keep.",
  selfExplanation: {
    prompt: "To round 4.376 to the nearest hundredth, which digit do you look at?",
    choices: [
      "The tenths digit, which is 3",
      "The thousandths digit, 6",
      "The ones digit, which is 4",
    ],
    answer: "The thousandths digit, 6",
  },
  paired:
    "Round 7.249 to the nearest hundredth. -> The deciding digit is the thousandths digit, 9, which is 5 or more, so the hundredths digit 4 rounds up to 5: 7.25.",
  faded:
    "Round 12.683 to the nearest tenth. The deciding digit is the hundredths digit, ___, so the answer is ___. -> 8; 12.7",
};

export const ONG7U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Round 3.67 to the nearest tenth.",
    choices: ["3.6", "3.7", "4"],
    answer: "3.7",
    hints: [
      "Look at the hundredths digit to decide.",
      "The hundredths digit is 7, which is 5 or more.",
      "The tenths digit rounds up: 3.7.",
    ],
    wrongFeedback: "The hundredths digit is 7, so the tenths digit rounds up from 6 to 7: 3.67 rounds to 3.7.",
  },
  {
    n: 2, type: "short",
    question: "Round 8.234 to the nearest hundredth.",
    answer: "8.23", accept: ["8.23 dollars", "$8.23"],
    hints: [
      "Look at the thousandths digit to decide.",
      "The thousandths digit is 4, which is less than 5, so round down.",
      "8.234 rounds to 8.23.",
    ],
    wrongFeedback: "The thousandths digit is 4, so the hundredths digit stays at 3: 8.234 rounds to 8.23.",
  },
  {
    n: 3, type: "short",
    question: "A ribbon in Kingston measures 14.6 cm. Round this length to the nearest whole number of centimetres.",
    answer: "15 cm", accept: ["15", "15 centimetres"],
    hints: [
      "Look at the tenths digit to decide.",
      "The tenths digit is 6, which is 5 or more, so round up.",
      "14.6 rounds to 15 cm.",
    ],
    wrongFeedback: "The tenths digit is 6, so round up: 14.6 cm rounds to 15 cm.",
  },
  {
    n: 4, type: "mc",
    question: "A snack costs $6.849 before rounding to cents. Rounded to the nearest cent (nearest hundredth of a dollar), the price is...",
    choices: ["$6.84", "$6.85", "$6.80"],
    answer: "$6.85",
    hints: [
      "Nearest cent means nearest hundredth: look at the thousandths digit.",
      "The thousandths digit is 9, which is 5 or more.",
      "The hundredths digit rounds up: $6.85.",
    ],
    wrongFeedback: "The thousandths digit is 9, so the hundredths digit rounds up from 4 to 5: $6.849 rounds to $6.85.",
  },
  {
    n: 5, type: "short",
    question: "Round 0.475 to the nearest hundredth.",
    answer: "0.48", accept: ["0.48 units"],
    hints: [
      "Look at the thousandths digit to decide.",
      "The thousandths digit is 5, so round up.",
      "The hundredths digit rounds up from 7 to 8: 0.48.",
    ],
    wrongFeedback: "The thousandths digit is 5, so round up: the hundredths digit goes from 7 to 8, giving 0.48.",
  },
  {
    n: 6, type: "mc",
    question: "Round 19.45 to the nearest tenth.",
    choices: ["19.4", "19.5", "20"],
    answer: "19.5",
    hints: [
      "Look at the hundredths digit to decide.",
      "The hundredths digit is 5, so round up.",
      "The tenths digit rounds up from 4 to 5: 19.5.",
    ],
    wrongFeedback: "The hundredths digit is 5, so the tenths digit rounds up from 4 to 5: 19.45 rounds to 19.5.",
  },
  {
    n: 7, type: "short",
    question: "A cyclist in Waterloo rode 102.381 km this week. Round the distance to the nearest tenth of a kilometre.",
    answer: "102.4 km", accept: ["102.4", "102.4 kilometres"],
    hints: [
      "Look at the hundredths digit to decide.",
      "The hundredths digit is 8, which is 5 or more.",
      "102.381 rounds to 102.4 km.",
    ],
    wrongFeedback: "The hundredths digit is 8, so the tenths digit rounds up from 3 to 4: 102.381 km rounds to 102.4 km.",
  },
  {
    n: 8, type: "short",
    question: "Maya says 4.564 rounded to the nearest hundredth is 4.57. (a) Is Maya right? Answer yes or no. (b) Give the correct rounding.",
    answer: "(a) No (b) 4.56", accept: ["no; 4.56", "No - 4.56", "(a) No (b) 4.56"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: [
      "Look at the thousandths digit of 4.564.",
      "The thousandths digit is 4, which is less than 5.",
      "(a) No. (b) 4.56.",
    ],
    wrongFeedback: "The thousandths digit is 4, which is less than 5, so the hundredths digit stays at 6: 4.564 rounds to 4.56. Maya rounded up when she should have rounded down, so (a) No and (b) 4.56.",
  },
  {
    n: 9, type: "short",
    question: "Round 23.499 to the nearest whole number.",
    answer: "23", accept: ["23 units", "twenty-three"],
    hints: [
      "Look at the tenths digit to decide.",
      "The tenths digit is 4, which is less than 5, so round down.",
      "23.499 rounds to 23.",
    ],
    wrongFeedback: "The tenths digit is 4, so round down: 23.499 rounds to 23. (Only the tenths digit decides - the 99 after it does not change that.)",
  },
  {
    n: 10, type: "short",
    question: "(a) Round 6.738 to the nearest tenth. (b) Round 6.738 to the nearest hundredth.",
    answer: "(a) 6.7 (b) 6.74", accept: ["6.7; 6.74", "6.7 and 6.74", "(a) 6.7 (b) 6.74"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: [
      "(a) Look at the hundredths digit, 3. (b) Look at the thousandths digit, 8.",
      "(a) 3 is less than 5, so round down. (b) 8 is 5 or more, so round up.",
      "(a) 6.7. (b) 6.74.",
    ],
    wrongFeedback: "(a) The hundredths digit is 3, so round down: 6.7. (b) The thousandths digit is 8, so the hundredths digit rounds up from 3 to 4: 6.74.",
  },
];

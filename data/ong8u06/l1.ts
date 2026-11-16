// Lesson ONG8U06 L1 - ON G8 B1.4 (thin upgrade): use fractions, decimals
// and percents, including percents of more than 100% or less than 1%,
// interchangeably and flexibly to solve problems.
import type { PracticeItem } from "../u04";
import type { ONG8U06LessonData } from "./index";

export const ONG8U06L1_GOAL =
  "I can convert between fractions, decimals and percents - including percents greater than 100% and less than 1% - and use them to solve problems.";

export const ONG8U06L1_VOCAB = [
  { term: "Percent over 100%", def: "a percent greater than 100% means more than one whole: 250% = 2.50 = 5/2, or two and a half wholes." },
  { term: "Percent under 1%", def: "a percent less than 1% means less than one hundredth of the whole: 0.5% = 0.005 = 1/200." },
  { term: "Convert percent to decimal", def: "divide by 100 (move the decimal point two places left): 175% becomes 1.75, and 0.4% becomes 0.004." },
  { term: "Percent of a quantity", def: "multiply the quantity by the percent written as a decimal: 250% of 80 = 2.50 x 80 = 200." },
];

export const ONG8U06L1_TEACHING: ONG8U06LessonData["teaching"] = {
  workedExample:
    "Two conversions beyond the usual range. First, 250% of 80: write 250% as a decimal by dividing by 100: 250% = 2.50. Then multiply: 2.50 x 80 = 200. The answer is bigger than 80 because 250% is two and a half wholes. Second, 0.5% of 400: 0.5% = 0.005 as a decimal (divide 0.5 by 100). Then 0.005 x 400 = 2. The answer is tiny because 0.5% is only half of one hundredth. As fractions: 250% = 5/2 and 0.5% = 1/200. The method is the same at any size - percent means per hundred, so always divide by 100 to get the decimal.",
  selfExplanation: {
    prompt: "Why is 250% of 80 larger than 80 itself?",
    choices: [
      "Because 250% is more than one whole (100%), so the result is more than the full quantity",
      "Because multiplication always makes numbers larger, no matter what numbers you start with",
      "Because 80 is an even number, and even numbers grow when you multiply them by a percent",
    ],
    answer: "Because 250% is more than one whole (100%), so the result is more than the full quantity",
  },
  paired:
    "Compute 120% of 250. -> 120% = 1.20 as a decimal. 1.20 x 250 = 300. So 120% of 250 is 300.",
  faded:
    "Compute 0.8% of 500. As a decimal, 0.8% = ___. Then 500 x that decimal = ___. -> 0.008; 4",
};

export const ONG8U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Write 150% as a decimal.",
    choices: ["0.15", "1.5", "15"],
    answer: "1.5",
    hints: [
      "Divide the percent by 100 - move the decimal point two places left.",
      "150 / 100 = ?",
      "150% = 1.5.",
    ],
    wrongFeedback: "Percent means per hundred: 150% = 150/100 = 1.5 as a decimal.",
  },
  {
    n: 2, type: "short",
    question: "Write 0.5% as a decimal.",
    answer: "0.005", accept: ["0.0050", "5/1000"],
    hints: [
      "Divide by 100 - move the decimal point two places left.",
      "0.5 / 100: the 5 moves from the tenths place to the thousandths place.",
      "0.5% = 0.005.",
    ],
    wrongFeedback: "Dividing 0.5 by 100 gives 0.005, so 0.5% = 0.005.",
  },
  {
    n: 3, type: "short",
    question: "A warehouse in Mississauga stored 60 tonnes of grain last year and 250% of that amount this year. How many tonnes is that?",
    answer: "150 tonnes", accept: ["150", "150 t"],
    hints: [
      "First write 250% as a decimal: 2.50.",
      "Multiply 60 by 2.50.",
      "60 x 2.5 = 150 tonnes.",
    ],
    wrongFeedback: "250% = 2.50, and 2.50 x 60 = 150, so the warehouse stored 150 tonnes.",
  },
  {
    n: 4, type: "mc",
    question: "Write 0.25% as a fraction in lowest terms.",
    choices: ["1/40", "1/400", "1/4"],
    answer: "1/400",
    hints: [
      "First write 0.25% as a decimal: 0.0025.",
      "0.0025 = 25/10000. Now reduce.",
      "25/10000 = 1/400.",
    ],
    wrongFeedback: "0.25% = 0.25/100 = 0.0025 = 25/10000, which reduces to 1/400.",
  },
  {
    n: 5, type: "short",
    question: "Compute: 120% of 250",
    answer: "300", accept: ["300 units", "three hundred"],
    hints: [
      "Write 120% as a decimal first.",
      "120% = 1.20. Multiply 250 by 1.20.",
      "120% of 250 = 300.",
    ],
    wrongFeedback: "120% = 1.20, and 1.20 x 250 = 300.",
  },
  {
    n: 6, type: "short",
    question: "Compute: 0.8% of 500",
    answer: "4", accept: ["4 units", "four"],
    hints: [
      "Write 0.8% as a decimal first: divide by 100.",
      "0.8% = 0.008. Multiply 500 by 0.008.",
      "0.8% of 500 = 4.",
    ],
    wrongFeedback: "0.8% = 0.008, and 0.008 x 500 = 4.",
  },
  {
    n: 7, type: "mc",
    question: "Which is the largest value?",
    choices: ["0.9", "95%", "0.85"],
    answer: "95%",
    hints: [
      "Convert everything to decimals to compare.",
      "95% = 0.95. Compare 0.9, 0.95 and 0.85.",
      "0.95 is the largest, so 95% is the largest.",
    ],
    wrongFeedback: "As decimals: 0.9 = 0.90, 95% = 0.95, and 0.85 stays 0.85. The largest is 0.95, which is 95%.",
  },
  {
    n: 8, type: "short",
    question: "Compute: 300% of 45",
    answer: "135", accept: ["135 units", "one hundred thirty-five"],
    gate: true, gateLabel: "Gate - computed value",
    hints: [
      "Write 300% as a decimal first.",
      "300% = 3. Multiply 45 by 3.",
      "300% of 45 = 135.",
    ],
    wrongFeedback: "300% = 3 exactly (three wholes), and 3 x 45 = 135.",
  },
  {
    n: 9, type: "short",
    question: "A survey in Brampton reached 2000 people, and 0.1% of them reported a rare hobby. How many people is that?",
    answer: "2 people", accept: ["2", "two people", "two"],
    hints: [
      "Write 0.1% as a decimal first: divide by 100.",
      "0.1% = 0.001. Multiply 2000 by 0.001.",
      "0.1% of 2000 = 2 people.",
    ],
    wrongFeedback: "0.1% = 0.001, and 0.001 x 2000 = 2, so 2 people reported the hobby.",
  },
  {
    n: 10, type: "short",
    question: "(a) Write 175% as a decimal. (b) Write 0.4% as a decimal.",
    answer: "(a) 1.75 (b) 0.004", accept: ["1.75; 0.004", "1.75 and 0.004", "(a) 1.75 (b) 0.004"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: [
      "Divide each percent by 100 - move the decimal point two places left.",
      "(a) 175 / 100 = 1.75. (b) 0.4 / 100 = 0.004 - the 4 lands in the thousandths place.",
      "(a) 1.75. (b) 0.004.",
    ],
    wrongFeedback: "(a) 175% = 175/100 = 1.75. (b) 0.4% = 0.4/100 = 0.004. Watch the second one: 0.4% is less than 1%, so its decimal is less than 0.01.",
  },
];

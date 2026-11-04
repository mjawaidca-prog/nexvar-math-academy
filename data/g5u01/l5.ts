// Lesson G5U01 L5 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";

export const G5U01L5_GOAL =
  "I can read, write, compare, order, and round money amounts in decimal notation - dollars and cents - converting between cents and dollars and using place value to keep every digit honest.";

export const G5U01L5_VOCAB = [
  { term: "Cent", def: "one hundredth of a dollar: $0.01. The hundredths place in a money amount counts cents." },
  { term: "Decimal notation", def: "writing money (or any quantity) as a decimal number: 375 cents in decimal notation is $3.75." },
  { term: "Amount in words", def: "the way an amount is written on a cheque: \"two thousand four hundred six dollars and thirty-five cents.\"" },
  { term: "Nearest dollar", def: "rounding a money amount to whole dollars, the precision a flyer or a budget usually needs." },
];

export const G5U01L5_TEACHING = {
  workedExample:
    "Write \"two thousand four hundred six dollars and thirty-five cents\" in decimal notation. Step 1 (dollars first): 2,406 dollars -> 2,406. Step 2 (cents become hundredths): 35 cents = 35 hundredths of a dollar -> .35. Step 3 (join): $2,406.35. Now the trap twin: 4 dollars and 7 cents is $4.07, NOT $4.7. Seven cents is 7 hundredths ($0.07); $4.7 is $4.70 - seventy cents. The zero in $4.07 is not decoration; it pushes the 7 into the hundredths place where cents live. Converting the other way: cents / 100 gives dollars - 1,250 cents = $12.50.",
  selfExplanation: {
    prompt: "$4.07 and $4.70 differ because...",
    choices: [
      "The 7 sits in the hundredths place in one and the tenths place in the other - place value changes its worth from 7 cents to 70 cents",
      "One of them is written wrong",
    ],
    answer: "The 7 sits in the hundredths place in one and the tenths place in the other - place value changes its worth from 7 cents to 70 cents",
  },
  paired: "Write in decimal notation: 9 dollars and 3 cents -> $9.03",
  faded:
    "\"850 cents = 850 / 100 = ___ dollars, written $___\" -> 8.50",
};

export const G5U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write $2,406.35 in words.",
    answer: "Two thousand four hundred six dollars and thirty-five cents", accept: ["two thousand four hundred six dollars and thirty-five cents"],
    hints: [
      "Split the amount at the decimal point - what does each side count?",
      "Left of the point: 2,406 dollars, read in periods. Right of the point: 35 hundredths of a dollar = 35 cents.",
      "Join the two readings with \"dollars and ... cents.\"",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write as a decimal amount: 4 dollars and 7 cents.",
    answer: "$4.07", accept: ["4.07"],
    hints: [
      "Cents belong in which decimal place?",
      "7 cents = 7 hundredths. The hundredths place is the second one after the point - the tenths place needs a digit too.",
      "Write 4, then the point, then a 0 in tenths, then the 7 in hundredths.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which amount is the same as 1,250 cents?",
    choices: ["$1.25", "$12.50", "$125.00", "$0.125"], answer: "$12.50",
    hints: [
      "Convert: dollars = cents / 100. What is 1,250 / 100?",
      "Dividing by 100 shifts every digit two places right: 1,250 becomes 12.50. Option A divided by 1,000; option C only by 10.",
      "Match the shifted value to the option with the point in the matching spot.",
    ],
  },
  {
    n: 4, type: "short",
    question: "In $6,308.49, what is the value of the digit 4?",
    answer: "$0.40 (40 cents)", accept: ["$0.40", "0.40", "40 cents"],
    hints: [
      "The 4 is a decimal digit - count its place after the point.",
      "First decimal place = tenths. In money, tenths of a dollar are dimes: 4 tenths of a dollar.",
      "Write 4 x 0.10 as a money value - or say it in cents.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A laptop costs $1,299.99. A store flyer shows prices rounded to the nearest dollar. What price does the flyer show?",
    answer: "$1,300", accept: ["1300", "$1300"],
    hints: [
      "The context (a flyer) sets the place - whole dollars. Which digit decides?",
      "The cents are 99 - far past the 50-cent halfway point.",
      "Round the dollars up by 1 and drop the cents.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Order the prices from least to greatest: $12.09, $12.90, $12.19, $11.99.",
    answer: "$11.99, $12.09, $12.19, $12.90", accept: ["$11.99; $12.09; $12.19; $12.90"],
    hints: [
      "First split by dollars - one price has fewer dollars than the rest.",
      "Among the $12 prices, compare tenths: 0, 9, 1.",
      "Write the $11 price first, then the three $12 prices in tenths order.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Name a price between $5.60 and $5.70.",
    answer: "$5.65", accept: ["Any price strictly between $5.60 and $5.70, e.g. $5.65 (also $5.61, $5.69, $5.625)", "Any price between $5.60 and $5.70"],
    hints: [
      "The gap is ten cents wide - what cent amounts fit inside it?",
      "Every price from $5.61 to $5.69 sits in the gap.",
      "Pick one and check: greater than $5.60 AND less than $5.70.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A sign shows a toy priced at $4.07. Jake says: \"That's four dollars and seven tenths of a dollar.\" Find Jake's mistake and give the correct reading.",
    answer: "Four dollars and seven cents", accept: ["The 7 in $4.07 is in the hundredths place, so it is 7 hundredths of a dollar - seven cents - not seven tenths. Seven tenths of a dollar would be $0.70. Correct reading: four dollars and seven cents.", "Seven cents"],
    hints: [
      "Count the 7's place after the decimal point - first or second?",
      "Second place = hundredths. Money hundredths are cents; tenths would be dimes (70 cents).",
      "Restate the amount naming the 7's true unit.",
    ],
    wrongFeedback:
      "Cents are hundredths. Seven cents is $0.07 - the 7 must reach the hundredths place, and a 0 holds the tenths place for it. $0.7 is seventy cents: ten times as much.",
  },
  {
    n: 9, type: "short",
    question: "Last year the school fair earned $986,450. A newspaper rounds the earnings to the nearest ten thousand dollars. What amount does the newspaper print?",
    answer: "$990,000", accept: ["990000", "$990000"],
    hints: [
      "The context sets the place: ten-thousands. Look at the digit after it.",
      "The thousands digit is 6 - past the halfway digit 5, so the ten-thousands digit rounds up.",
      "Raise the 8 (ten-thousands) to 9 and zero out everything after it.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cheque is written for \"seven million, forty thousand, ninety dollars and five cents.\" Write the amount in numerals.",
    answer: "$7,040,090.05", accept: ["7,040,090.05", "7040090.05"],
    hints: [
      "Build the dollars on the chart first: millions, then thousands, then ones - which places get zeros?",
      "7 millions; 0 hundred-thousands; 4 ten-thousands; 0 thousands; 0 hundreds; 9 tens; 0 ones. Then the cents: 5 cents = 5 hundredths - the tenths place needs its digit.",
      "Write the dollars with commas, then the point, then 0 in tenths and 5 in hundredths.",
    ],
  },
];

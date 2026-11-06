// Lesson G5U01 L5 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "The first decimal digit counts dimes and the second counts cents, so 0.7 is 7 dimes",
      "One of them is written wrong",
      "Money amounts are read like whole numbers after the point, so 07 and 70 are the same",
    ],
    answer: "The first decimal digit counts dimes and the second counts cents, so 0.7 is 7 dimes",
  },
  paired: "Write in decimal notation: 9 dollars and 3 cents -> $9.03",
  faded:
    "\"850 cents = 850 / 100 = ___ dollars, written $___\" -> 8.50",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "2,406.35",
      highlightPlace: "hundredths",
      showExpanded: true,
      caption:
        "$2,406.35 on the chart: 2,406 dollars left of the point, then 3 tenths and the ringed 5 in the hundredths place — 35 hundredths of a dollar, 35 cents. Its trap twin is $4.07: seven cents must reach the hundredths place, so a 0 holds the tenths place — $4.7 would be seventy cents.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "9.03",
      highlightPlace: "hundredths",
      caption:
        "9 dollars and 3 cents: 9 ones, 0 tenths, and the ringed 3 in the hundredths place — $9.03.",
    } satisfies VisualSpec,
  },
};

export const G5U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write $3,508.24 in words.",
    answer: "Three thousand five hundred eight dollars and twenty-four cents", accept: ["three thousand five hundred eight dollars and twenty-four cents"],
    hints: [
      "Split the amount at the decimal point - what does each side count?",
      "Left of the point: 3,508 dollars, read in periods. Right of the point: 24 hundredths of a dollar = 24 cents.",
      "Join the two readings with \"dollars and ... cents.\"",
    ],
    wrongFeedback:
      "Split at the point: the left side is 3,508 dollars, read in periods; the right side is 24 hundredths of a dollar, which is 24 cents. Join them: 'Three thousand five hundred eight dollars and twenty-four cents.'",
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
    wrongFeedback:
      "Cents live in the hundredths place. Seven cents is $0.07 - the tenths place needs a 0 to hold the 7 back: $4.07. Writing $4.7 prices it at four dollars and seventy cents.",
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
    wrongFeedback:
      "Dollars = cents / 100: dividing by 100 shifts every digit two places. 1,250 cents becomes $12.50. $1.25 divided by 1,000 instead; $125.00 only by 10.",
  },
  {
    n: 4, type: "short",
    question: "In $6,308.49, what is the value of the digit 4?",
    answer: "$0.40 (40 cents)", accept: ["$0.40", "0.40", "40 cents"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "6,308.49",
      highlightPlace: "tenths",
      caption:
        "In $6,308.49 the 4 is ringed in the first place after the point — the tenths place. In money, tenths of a dollar are dimes: the 4's value is 4 copies of that place.",
    },
    hints: [
      "The 4 is a decimal digit - count its place after the point.",
      "First decimal place = tenths. In money, tenths of a dollar are dimes: 4 tenths of a dollar.",
      "Write 4 x 0.10 as a money value - or say it in cents.",
    ],
    wrongFeedback:
      "The 4 sits in the tenths place - the FIRST decimal place. In money, tenths of a dollar are dimes: 4 x $0.10 = $0.40, forty cents - not four cents.",
  },
  {
    n: 5, type: "short",
    question: "A laptop costs $1,299.99. A store flyer shows prices rounded to the nearest dollar. What price does the flyer show?",
    answer: "$1,300", accept: ["1300", "$1300"],
    visual: {
      kind: "numberLine",
      min: 1299,
      max: 1300,
      step: 0.5,
      points: [
        { value: 1299.99, label: "$1,299.99" },
        { value: 1299.5, label: "halfway: $1,299.50", tone: "attention" },
      ],
      bracket: { from: 1299, to: 1300, label: "neighbours: $1,299 and $1,300" },
      caption:
        "The laptop's price sits far past the 50-cent halfway point between its two dollar neighbours. The flyer prints the neighbour it belongs to.",
    },
    hints: [
      "The context (a flyer) sets the place - whole dollars. Which digit decides?",
      "The cents are 99 - far past the 50-cent halfway point.",
      "Round the dollars up by 1 and drop the cents.",
    ],
    wrongFeedback:
      "The flyer rounds to whole dollars. The cents, 99, are far past the 50-cent halfway point, so the dollars round up: $1,299.99 becomes $1,300.",
  },
  {
    n: 6, type: "short",
    question: "Order the prices from least to greatest: $12.09, $12.90, $12.19, $11.99.",
    answer: "$11.99, $12.09, $12.19, $12.90", accept: ["$11.99; $12.09; $12.19; $12.90"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["12.09", "12.90", "12.19", "11.99"],
      highlightFirstDifference: true,
      caption:
        "The four prices stacked and lined up on the point. One price falls behind at the ringed column; the three $12 prices are then settled by their tenths digits.",
    },
    hints: [
      "First split by dollars - one price has fewer dollars than the rest.",
      "Among the $12 prices, compare tenths: 0, 9, 1.",
      "Write the $11 price first, then the three $12 prices in tenths order.",
    ],
    wrongFeedback:
      "Split by dollars first - the $11.99 price is smallest on dollars alone. Among the $12 prices the tenths digit rules: 0, then 1, then 9: $12.09, $12.19, $12.90.",
  },
  {
    n: 7, type: "short",
    question: "Name a price between $5.60 and $5.70.",
    answer: "$5.65", accept: ["Any price strictly between $5.60 and $5.70, e.g. $5.65 (also $5.61, $5.69, $5.625)", "Any price between $5.60 and $5.70"],
    visual: {
      kind: "numberLine",
      min: 5.5,
      max: 5.8,
      step: 0.1,
      points: [{ value: 5.6, label: "$5.60" }, { value: 5.7, label: "$5.70" }],
      bracket: { from: 5.6, to: 5.7, label: "the gap: ?" },
      caption:
        "The gap between $5.60 and $5.70 is ten cents wide. Every cent price inside the bracket — $5.61 to $5.69 — is a correct answer; name one.",
    },
    hints: [
      "The gap is ten cents wide - what cent amounts fit inside it?",
      "Every price from $5.61 to $5.69 sits in the gap.",
      "Pick one and check: greater than $5.60 AND less than $5.70.",
    ],
    wrongFeedback:
      "The gap is exactly the cents from $5.61 to $5.69 - any of those prices works. $5.60 and $5.70 are the fences themselves, not prices between them.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A sign shows a toy priced at $4.07. Jake says: \"That's four dollars and seven tenths of a dollar.\" Find Jake's mistake and give the correct reading.",
    answer: "Four dollars and seven cents", accept: ["The 7 in $4.07 is in the hundredths place, so it is 7 hundredths of a dollar - seven cents - not seven tenths. Seven tenths of a dollar would be $0.70. Correct reading: four dollars and seven cents.", "Seven cents"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "4.07",
      highlightPlace: "hundredths",
      caption:
        "$4.07 with the 7 ringed in the SECOND place after the point — the hundredths place. Jake read it as tenths; hundredths of a dollar are cents, and that is the unit the 7 must be named in.",
    },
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
    visual: {
      kind: "numberLine",
      min: 980000,
      max: 990000,
      step: 5000,
      points: [
        { value: 986450, label: "$986,450" },
        { value: 985000, label: "halfway: $985,000", tone: "attention" },
      ],
      bracket: { from: 980000, to: 990000, label: "neighbours: $980,000 and $990,000" },
      caption:
        "The fair's $986,450 between its ten-thousands neighbours, past the halfway point. The newspaper prints the neighbour on the far side of halfway, with everything after the ten-thousands place zeroed.",
    },
    hints: [
      "The context sets the place: ten-thousands. Look at the digit after it.",
      "The thousands digit is 6 - past the halfway digit 5, so the ten-thousands digit rounds up.",
      "Raise the 8 (ten-thousands) to 9 and zero out everything after it.",
    ],
    wrongFeedback:
      "The place is ten-thousands, so read the digit after it: the thousands digit is 6, past halfway. The ten-thousands digit rounds up - 8 becomes 9 - and everything after it zeroes: $990,000.",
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
    wrongFeedback:
      "Build the dollars place by place and let the zeros hold their places: 7,040,090 dollars. Then the cents: 5 cents is 5 hundredths, so the tenths place needs a 0 - the amount is $7,040,090.05.",
  },
];

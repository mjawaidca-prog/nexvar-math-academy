// Lesson G5U01 L2 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U01L2_GOAL =
  "I can write a number in expanded form, build a number back from its expanded form, and compose the same number in different ways by trading between places - including decimals to thousandths.";

export const G5U01L2_VOCAB = [
  { term: "Expanded form", def: "a number written as the sum of the values of its digits: 4,382 = 4,000 + 300 + 80 + 2." },
  { term: "Standard form", def: "the usual way of writing a number with digits: 4,382." },
  { term: "Compose", def: "to build a number up from parts, e.g. 30 tens compose 300." },
  { term: "Decompose", def: "to break a number into parts, e.g. decomposing 300 into 30 tens." },
];

export const G5U01L2_TEACHING = {
  workedExample:
    "Write 6,304,518 in expanded form. Step 1 (digit by digit, left to right): 6 is 6,000,000; 3 is 300,000; 0 - skip (a zero digit adds nothing); 4 is 4,000; 5 is 500; 1 is 10; 8 is 8. Step 2 (write the sum): 6,304,518 = 6,000,000 + 300,000 + 4,000 + 500 + 10 + 8. Step 3 (refold to check): 6,000,000 + 300,000 = 6,300,000; + 4,000 = 6,304,000; + 500 = 6,304,500; + 10 = 6,304,510; + 8 = 6,304,518. The zeros in the number are the places that contribute no addend - but they still hold their columns in standard form.",
  selfExplanation: {
    prompt: "The zero in 6,304,518 produces no addend in expanded form because...",
    choices: [
      "Zero times any place value is zero - it adds nothing, but it still holds its place in standard form",
      "Zero digits are skipped when reading a number",
      "A zero digit means that place is skipped in the number too",
    ],
    answer: "Zero times any place value is zero - it adds nothing, but it still holds its place in standard form",
  },
  paired: "Write 2,450,706 in expanded form -> 2,000,000 + 400,000 + 50,000 + 700 + 6",
  faded:
    "\"9,000,000 + 80,000 + 300 + 5 = ___\" -> 9,080,305",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "6,304,518",
      showExpanded: true,
      caption:
        "6,304,518 taken apart under the chart: 6,000,000 + 300,000 + 4,000 + 500 + 10 + 8. The zero digit adds no addend, but it still holds its column in standard form.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "2,450,706",
      showExpanded: true,
      caption:
        "2,450,706 in expanded form: 2,000,000 + 400,000 + 50,000 + 700 + 6 — the two zero digits contribute nothing and are skipped.",
    } satisfies VisualSpec,
  },
};

export const G5U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 4,072,519 in expanded form.",
    answer: "4,000,000 + 70,000 + 2,000 + 500 + 10 + 9", accept: ["4000000 + 70000 + 2000 + 500 + 10 + 9"],
    hints: [
      "Go digit by digit from the left - what is each digit worth?",
      "4: millions, 0: nothing to add, 7: ten-thousands, 2: thousands, 5: hundreds, 1: tens, 9: ones.",
      "Write each digit x its place as an addend, skipping the zero digit, in order.",
    ],
    wrongFeedback:
      "Go digit by digit from the left and write each digit times its place: 4,000,000 + 70,000 + 2,000 + 500 + 10 + 9. The zero digit adds no addend - but every non-zero digit must appear exactly once.",
  },
  {
    n: 2, type: "short",
    question: "Write in standard form: 7,000,000 + 20,000 + 900 + 40 + 3.",
    answer: "7,020,943", accept: ["7020943"],
    hints: [
      "Which places have addends, and which places are missing?",
      "Missing addends mean digit 0: the hundred-thousands and thousands columns have no addend.",
      "Fill the chart: 7, 0, 2, 0, 9, 4, 3, then read it as one number.",
    ],
    wrongFeedback:
      "Places with no addend are zeros, not gaps: hundred-thousands and thousands get 0. Fill the chart 7, 0, 2, 0, 9, 4, 3 - leaving a column out moves every later digit one place too big.",
  },
  {
    n: 3, type: "mc",
    question: "Which is another way to write 45,300?",
    choices: ["453 hundreds", "45 hundreds + 3 tens", "4 ten-thousands + 5 hundreds + 3 tens", "4,530 ones"], answer: "453 hundreds",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "45,300",
      showExpanded: true,
      caption:
        "45,300 on the chart: 4 ten-thousands, 5 thousands, 3 hundreds — 40,000 + 5,000 + 300. Each choice rewrites these same parts a different way; check which rewrite still totals 45,300.",
    },
    hints: [
      "Compute the value of each option - which ones actually total 45,300?",
      "B totals 4,530; C totals 40,530; D totals 4,530. Each drops or moves a place.",
      "Count 45,300 in hundreds: divide the number by 100 and check whether the count times 100 rebuilds it.",
    ],
    wrongFeedback:
      "Compute each option's value before you choose: B totals 4,530, C totals 40,530, and D totals 4,530 - each drops or shifts a place. Count 45,300 in hundreds: 453 hundreds rebuilds it exactly.",
  },
  {
    n: 4, type: "short",
    question: "Write 8.572 in expanded form.",
    answer: "8 + 0.5 + 0.07 + 0.002",
    hints: [
      "The decimal places are tenths, hundredths, thousandths - what is each decimal digit worth?",
      "5 tenths = 0.5; 7 hundredths = 0.07; 2 thousandths = 0.002.",
      "Write the ones value first, then the three decimal addends in place order.",
    ],
    wrongFeedback:
      "The decimal addends follow the places: 5 tenths = 0.5, 7 hundredths = 0.07, 2 thousandths = 0.002. Writing 0.7 or 0.2 gives those digits the wrong places - and the wrong values.",
  },
  {
    n: 5, type: "short",
    question: "Fill in the blank: 3.46 = 3 + 0.4 + ___.",
    answer: "0.06",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "3.46",
      highlightPlace: "hundredths",
      caption:
        "3.46 on the chart, with the 6 ringed in the hundredths place. The sum already shows 3 and 0.4 — the missing addend is the ringed digit's value: ?",
    },
    hints: [
      "Which place is missing from the sum - the 6 in 3.46 stands where?",
      "6 is in the hundredths place. Its value is 6 x 0.01.",
      "Write 6 copies of 0.01 as a single decimal.",
    ],
    wrongFeedback:
      "The missing addend is the 6's value: the 6 stands in the hundredths place, so it is worth 6 x 0.01 = 0.06 - not 0.6, which would be 6 tenths.",
  },
  {
    n: 6, type: "short",
    question: "A bottling plant fills 36,000 bottles in a day. The manager counts production in hundreds. How many hundreds is that?",
    answer: "360 hundreds", accept: ["360"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "36,000",
      highlightPlace: "hundreds",
      caption:
        "36,000 on the chart. Counting in hundreds means asking how many groups of 100 fit inside it — the ringed column is the counting unit.",
    },
    hints: [
      "Counting in hundreds means: how many groups of 100 fit in 36,000?",
      "Each thousand holds 10 hundreds; there are 36 thousands.",
      "Multiply the number of thousands by the hundreds in each thousand.",
    ],
    wrongFeedback:
      "Count in hundreds by grouping: each thousand holds 10 hundreds, and 36,000 has 36 thousands. 36 x 10 = 360 hundreds.",
  },
  {
    n: 7, type: "short",
    question: "How many hundredths are in 5.28 altogether?",
    answer: "528 hundredths", accept: ["528"],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "5.28",
      highlightPlace: "hundredths",
      caption:
        "5.28 on the chart, hundredths ringed. Count EVERYTHING in hundredths: the 5 ones and the 2 tenths must be traded into hundredths before they can join the 8.",
    },
    hints: [
      "Count the whole number in hundredths: 5 ones is how many hundredths?",
      "5 x 100 = 500 hundredths, and 0.28 is 28 more hundredths.",
      "Add the hundredths from the ones and the hundredths already showing.",
    ],
    wrongFeedback:
      "Count the WHOLE number in hundredths, not just the part after the point: 5 ones = 500 hundredths, plus the 28 already showing: 528 hundredths.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nadia writes 40,902 in expanded form as 400,000 + 900 + 2. Find Nadia's mistake and give the correct expanded form.",
    answer: "40,000 + 900 + 2", accept: ["Nadia gave the 4 ten times too much value: 40,902 has 4 ten-thousands (40,000), not 4 hundred-thousands. Correct expanded form: 40,000 + 900 + 2."],
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "40,902",
      highlightPlace: "tenThousands",
      caption:
        "40,902 has five digits, and its 4 is ringed. Count the 4's column from the right — can a five-digit number reach a hundred-thousands addend at all?",
    },
    hints: [
      "Count the digits in 40,902 - can a five-digit number have a hundred-thousands addend?",
      "The 4 is the first of five digits: millions needs seven digits, hundred-thousands six. Five digits tops out at ten-thousands.",
      "Rewrite with the 4 x 10,000 as the first addend, then the 9 x 100 and the 2 x 1.",
    ],
    wrongFeedback:
      "Count the digits first. Five digits can reach no further than ten-thousands - a number needs six digits before anything is worth hundred-thousands.",
  },
  {
    n: 9, type: "short",
    question: "A number is made of 23 hundreds, 6 tens, and 14 ones. What is the number?",
    answer: "2,374", accept: ["2374"],
    hints: [
      "Turn each part into a value first: 23 hundreds = ?, 6 tens = ?, 14 ones = ?",
      "2,300 + 60 + 14 - the 14 ones overflow the ones place by 4, carrying 1 extra ten.",
      "Add the three values in order and write the total.",
    ],
    wrongFeedback:
      "Value each part first: 2,300 + 60 + 14. The 14 ones overflow - they carry 1 extra ten into the tens place. Add the three values in order: 2,374.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write 1,405,060 in expanded form.",
    answer: "1,000,000 + 400,000 + 5,000 + 60", accept: ["1000000 + 400000 + 5000 + 60"],
    hints: [
      "Name every digit's place, including the zeros - which digits add an addend and which add nothing?",
      "Non-zero digits: 1 (millions), 4 (hundred-thousands), 5 (thousands), 6 (tens). The three zeros contribute no addends.",
      "Write digit x place for each of the four non-zero digits, largest first.",
    ],
    wrongFeedback:
      "Build the addends digit by digit, largest place first: 1 x 1,000,000, 4 x 100,000, 5 x 1,000, 6 x 10. The zeros hold places but add no addends - if your form has more than four addends, a zero slipped in.",
  },
];

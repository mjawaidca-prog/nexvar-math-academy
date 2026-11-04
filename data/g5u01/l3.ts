// Lesson G5U01 L3 - transcribed from curriculum/content/G5U01-place-value.md
import type { PracticeItem } from "../u04";

export const G5U01L3_GOAL =
  "I can compare and order whole numbers and decimals using place value and the signs <, > and =, annex zeros to line decimals up, and find a decimal number between any two decimal numbers.";

export const G5U01L3_VOCAB = [
  { term: "Compare", def: "to examine two numbers place by place to decide which is greater, which is less, or whether they are equal." },
  { term: "Order", def: "to arrange three or more numbers from least to greatest (or greatest to least)." },
  { term: "Inequality", def: "a statement using < (less than) or > (greater than), e.g. 4.65 < 4.70." },
  { term: "Benchmark", def: "a familiar number used as a measuring stick; 0.5 is the benchmark halfway between 0 and 1." },
];

export const G5U01L3_TEACHING = {
  workedExample:
    "Compare 4,508,316 and 4,508,361. Step 1 (count digits): both have 7 digits, so neither wins on size alone. Step 2 (walk the places): millions 4 = 4; hundred-thousands 5 = 5; ten-thousands 0 = 0; thousands 8 = 8; hundreds 3 = 3; tens: 1 vs 6 - first difference. 1 ten < 6 tens. Step 3 (conclude): 4,508,316 < 4,508,361. Everything after the first difference is irrelevant - the ones digits (6 vs 1) never get a vote.",
  selfExplanation: {
    prompt: "Once the tens place differs, we stop comparing because...",
    choices: [
      "The places to the right are each worth less than one unit of the place that already differs - they can never make up the gap",
      "Comparing is finished after six places by rule",
    ],
    answer: "The places to the right are each worth less than one unit of the place that already differs - they can never make up the gap",
  },
  paired: "Compare 7,230,845 ___ 7,230,854 -> < (tens: 4 < 5)",
  faded:
    "\"916,402 and 916,420 agree until the tens place: 0 vs 2, so 916,402 ___ 916,420\" -> <",
};

export const G5U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compare, using <, > or =: 4,508,316 ___ 4,508,361.",
    answer: "<",
    hints: [
      "Walk the places from the left - where do the two numbers first disagree?",
      "Millions through hundreds are identical (4,508,3...). The race reaches the tens column: 1 against 6.",
      "1 ten is less than 6 tens, and no later digit can undo that - choose the sign that says the first number is smaller.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Which number is the greatest?",
    choices: ["7.608", "7.68", "7.086", "7.8"], answer: "7.8",
    hints: [
      "Annex zeros so every option has three decimal places - what do the four numbers become?",
      "7.608, 7.680, 7.086, 7.800. Now compare tenths first: three options have 6 or 0 tenths; one has 8 tenths.",
      "The option with 8 tenths (0.8) beats every 6-tenths number before hundredths are even read.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Order from least to greatest: 2.45, 2.405, 2.54, 2.045.",
    answer: "2.045, 2.405, 2.45, 2.54", accept: ["2.045; 2.405; 2.45; 2.54"],
    hints: [
      "Annex zeros to three decimal places - rewrite all four numbers first.",
      "2.450, 2.405, 2.540, 2.045. Compare tenths: 0, 4, 4, 5 - the 0-tenths number is smallest, the 5-tenths number largest.",
      "Break the tie between the two 4-tenths numbers at the hundredths place (0 vs 5), then write the full order.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Name a decimal number between 5.6 and 5.7.",
    answer: "5.65", accept: ["Any decimal strictly between 5.6 and 5.7, e.g. 5.65 (also 5.61, 5.68, 5.605)", "Any decimal between 5.6 and 5.7"],
    hints: [
      "Annex a zero to both ends: 5.60 and 5.70. What numbers live between those?",
      "Read the gap in hundredths: 5.61, 5.62, ... up to 5.69.",
      "Pick any one of those hundredths - or split further into thousandths - and check it is bigger than 5.60 and smaller than 5.70.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Name a decimal number between 0.3 and 0.4 that has exactly three decimal places.",
    answer: "0.375", accept: ["Any of 0.301-0.399, e.g. 0.375", "Any decimal between 0.300 and 0.400 with exactly three decimal places"],
    hints: [
      "Annex zeros: the gap runs from 0.300 to 0.400. How many thousandths fit inside?",
      "Every thousandths number from 0.301 to 0.399 sits in the gap.",
      "Choose one, keeping the tenths digit 3 and a non-zero thousandths digit so it truly has three decimal places.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Three towns have populations of 78,540, 78,405, and 79,045. Order the towns' populations from smallest to largest.",
    answer: "78,405; 78,540; 79,045", accept: ["78,405, 78,540, 79,045"],
    hints: [
      "All three numbers have five digits - walk the places. Which number has the biggest ten-thousands digit?",
      "79,045 stands apart (9 ten-thousands). The other two agree until the hundreds place: 4 against 5.",
      "Write the two 78-thousand numbers in order first, then place 79,045.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Which number is closer to 1: 0.95 or 1.06?",
    answer: "0.95",
    hints: [
      "\"Closer\" means smaller distance on the number line. How far is each number from 1?",
      "1 - 0.95 = 0.05 on one side; 1.06 - 1 = 0.06 on the other.",
      "Compare the two distances (0.05 vs 0.06) and name the number with the smaller distance.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"4.65 is greater than 4.7, because 65 is greater than 7.\" Find Leo's mistake and write the correct comparison.",
    answer: "4.7 > 4.65", accept: ["Leo compared the decimal parts as if they were whole numbers (65 vs 7). Annex a zero: 4.7 = 4.70, which is 70 hundredths; 70 hundredths > 65 hundredths, so 4.7 > 4.65 - Leo's conclusion is backwards."],
    hints: [
      "Line the two numbers up by place: what is 4.7 with a hundredths digit showing?",
      "4.70 vs 4.65: compare the tenths first - 7 tenths against 6 tenths - and the tenths already decide it.",
      "Write the comparison with the correct sign, using the tenths place as your reason.",
    ],
    wrongFeedback:
      "65 is NOT greater than 7 in this race - the 65 means 65 hundredths and the 7 means 7 tenths, which is 70 hundredths. Annex a zero so both numbers show the same places, then compare place by place.",
  },
  {
    n: 9, type: "short",
    question: "In a 100 m race, Maya's time is 14.205 seconds, Chen's is 14.25 seconds, and Ava's is 14.19 seconds. Who was fastest? (The smallest time wins.)",
    answer: "Ava (14.19 s)", accept: ["Ava", "14.19 s"],
    hints: [
      "Annex zeros so all three times have three decimal places.",
      "14.190, 14.205, 14.250. The tenths are equal; hundredths: 9, 0, 5 - one time is under 14.20.",
      "Name the runner whose time is smallest after annexing.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from greatest to least: 9.09, 9.9, 9.909, 9.099.",
    answer: "9.909, 9.9, 9.099, 9.09", accept: ["9.909; 9.9; 9.099; 9.09"],
    hints: [
      "Annex zeros to three decimal places for all four numbers.",
      "9.090, 9.900, 9.909, 9.099. Tenths split them: two have 9 tenths, two have 0 tenths.",
      "Within the 9-tenths pair, hundredths decide (0 vs 0 - then thousandths: 0 vs 9); within the 0-tenths pair, hundredths decide (9 vs 9 - then thousandths: 9 vs 0). Write the full order.",
    ],
  },
];

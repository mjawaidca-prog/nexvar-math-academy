// Lesson G4U01 L3 - transcribed from curriculum/content/G4U01-place-value-decimals.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U01L3_GOAL =
  "I can compare and order whole numbers and decimals by looking at place value, and use the symbols <, > and = to write true comparisons.";

export const G4U01L3_VOCAB = [
  { term: "Compare", def: "to decide which of two numbers is greater, or if they are equal." },
  { term: "Greater than (>)", def: "the symbol for \"is bigger than\": 7 > 5." },
  { term: "Less than (<)", def: "the symbol for \"is smaller than\": 3 < 8. The open side of the symbol faces the bigger number." },
  { term: "Order", def: "to list numbers from smallest to largest (or largest to smallest)." },
];

export const G4U01L3_TEACHING = {
  workedExample:
    "Compare 45,382 and 45,295. Line them up by place. Ten thousands: 4 and 4 - tie. Thousands: 5 and 5 - tie. Hundreds: 3 and 2 - stop! 3 hundreds beats 2 hundreds, so 45,382 > 45,295. You never needed the rest of the digits. Say it plainly: compare from the LEFT, and the first place that differs decides everything.",
  selfExplanation: {
    prompt: "We compare from the left because...",
    choices: [
      "The left places are worth the most, so a difference there cannot be undone by smaller places",
      "Reading is always done left to right, even in math",
    ],
    answer: "The left places are worth the most, so a difference there cannot be undone by smaller places",
  },
  paired: "Compare 9,087 and 9,108 -> thousands tie (9), hundreds: 0 vs 1 -> 9,087 < 9,108",
  faded:
    "\"Compare 234,510 and 234,501: the first different place is the ___ place, so 234,510 ___ 234,501.\" -> tens; >",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["45,382", "45,295"],
      highlightFirstDifference: true,
      caption:
        "Compare from the left: ten-thousands tie, thousands tie — the hundreds place decides it, 3 hundreds beat 2 hundreds, so 45,382 > 45,295.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["9,087", "9,108"],
      highlightFirstDifference: true,
      caption:
        "Thousands tie at 9. The hundreds place is the first difference: 0 hundreds against 1 hundred, so 9,087 < 9,108.",
    } satisfies VisualSpec,
  },
};

export const G4U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write <, > or =: 8,406 ___ 8,460",
    answer: "<", accept: ["less than"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["8,406", "8,460"],
      highlightFirstDifference: true,
      caption:
        "The numbers agree until the tens place: 0 tens against 6 tens — 8,406 < 8,460.",
    },
    hints: [
      "Line the numbers up. Which is the first place, from the left, where the digits differ?",
      "Thousands 8 = 8; hundreds 4 = 4; look at the next place.",
      "In the tens place you are comparing 0 against 6. The symbol points its open side at the bigger number.",
    ],
    wrongFeedback:
      "Thousands tie, hundreds tie (4 and 4), tens: 0 vs 6. The first different place is tens, and 0 tens loses to 6 tens.",
  },
  {
    n: 2, type: "short",
    question: "Write <, > or =: 0.9 ___ 0.85",
    answer: ">", accept: ["greater than"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        { value: 0.85, label: "0.85", tone: "b" },
        { value: 0.9, label: "0.9" },
      ],
      caption:
        "On the line, 0.9 sits further right than 0.85 — further right means greater: 0.9 > 0.85.",
    },
    hints: [
      "One number has hundredths and the other does not. What can you write first?",
      "Pad: 0.90 vs 0.85. Now compare tenths.",
      "Tenths: 9 against 8. The open side of the symbol faces the 0.9 side.",
    ],
    wrongFeedback:
      "Pad the shorter one: 0.9 = 0.90. Compare 0.90 and 0.85 - 9 tenths beats 8 tenths. Never compare 9 with 85 as whole numbers.",
  },
  {
    n: 3, type: "mc",
    question: "Which list is in order from smallest to largest?",
    choices: ["0.3, 0.25, 0.8", "0.25, 0.3, 0.8", "0.8, 0.3, 0.25", "0.25, 0.8, 0.3"], answer: "0.25, 0.3, 0.8",
    hints: [
      "Pad all three numbers to hundredths first. What do you get?",
      "The padded numbers are 0.30, 0.25, 0.80. Which is smallest?",
      "Sort the padded numbers: 25, 30, 80 hundredths - then match to a choice.",
    ],
    wrongFeedback:
      "Pad everything to hundredths: 0.30, 0.25, 0.80. Smallest is 0.25, then 0.30, then 0.80. A puts 0.30 before 0.25; C is backwards; D puts 0.80 in the middle.",
  },
  {
    n: 4, type: "short",
    question: "Write these numbers from smallest to largest: 125,630; 125,063; 125,603",
    answer: "125,063; 125,603; 125,630", accept: ["125,063, 125,603, 125,630"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["125,630", "125,063", "125,603"],
      highlightFirstDifference: true,
      caption:
        "All three agree until the hundreds place: 0, then 6 and 6 — and the tens place splits those two. Smallest to largest: 125,063; 125,603; 125,630.",
    },
    hints: [
      "What part of the three numbers is identical? What part decides?",
      "Compare the endings: 063, 603, 630 - treat them as 63, 603, 630.",
      "Order the endings, then write the full numbers in that order.",
    ],
    wrongFeedback:
      "All three share 125 thousand. The decider is what follows: 063, 603, 630. Compare those three parts as numbers: 63 < 603 < 630.",
  },
  {
    n: 5, type: "short",
    question: "Three jump ropes measure 2.4 m, 2.35 m and 2.45 m. Which rope is the longest?",
    answer: "The 2.45 m rope", accept: ["2.45 m", "2.45"],
    visual: {
      kind: "numberLine",
      min: 2.3,
      max: 2.5,
      step: 0.05,
      points: [
        { value: 2.35, label: "2.35 m", tone: "b" },
        { value: 2.4, label: "2.4 m" },
        { value: 2.45, label: "2.45 m" },
      ],
      caption:
        "The ropes on one line: the longest rope is the one that reaches furthest right — 2.45 m.",
    },
    hints: [
      "The whole metres all tie at 2. What will decide it?",
      "Pad: 2.40, 2.35, 2.45. Compare the decimal parts.",
      "The decimal parts are 40, 35, 45 hundredths. The largest belongs to which rope?",
    ],
    wrongFeedback:
      "Pad all three to hundredths: 2.40, 2.35, 2.45. Hundredths: 40, 35, 45 - the biggest hundredths wins.",
  },
  {
    n: 6, type: "short",
    question: "True or false: 0.6 = 0.60. Explain in one sentence.",
    answer: "True", accept: ["True - a zero placed to the right of the last digit in a decimal number does not change its value, so 0.6 and 0.60 name the same number", "True, 0.6 = 60 hundredths = 0.60"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      filledCells: 60,
      caption:
        "60 of the 100 squares are shaded — that is 0.60. The same shading fills exactly 6 full rows: 6 tenths, 0.6. Same amount, so 0.6 = 0.60.",
    },
    hints: [
      "How many hundredths is 0.6 worth?",
      "6 tenths = 60 hundredths; 0.60 = 60 hundredths.",
      "Both names give the same count of hundredths, so the numbers are equal.",
    ],
    wrongFeedback:
      "0.60 is 60 hundredths, and 60 hundredths is 6 tenths - the same amount split into smaller pieces.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is between 5.3 and 5.4?",
    choices: ["5.29", "5.3", "5.35", "5.45"], answer: "5.35",
    visual: {
      kind: "numberLine",
      min: 5.2,
      max: 5.5,
      step: 0.1,
      points: [
        { value: 5.3, label: "5.3" },
        { value: 5.4, label: "5.4" },
      ],
      bracket: { from: 5.3, to: 5.4, label: "between" },
      caption:
        "A number between 5.3 and 5.4 must land inside the bracket — check each choice against the gap.",
    },
    hints: [
      "Rewrite the endpoints with hundredths: 5.30 and 5.40.",
      "Each choice in hundredths: 5.29, 5.30, 5.35, 5.45. Which falls strictly inside?",
      "The inside number has hundredths between 30 and 40, not equal to either end.",
    ],
    wrongFeedback:
      "Between 5.3 and 5.4 means bigger than 5.30 and smaller than 5.40. 5.29 is just below 5.3; 5.3 is an endpoint, not between; 5.45 is past 5.4. 5.35 sits in the middle.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says: \"0.7 is less than 0.65, because 7 is less than 65.\" Find Sofia's mistake and write the correct comparison.",
    answer: "0.7 > 0.65", accept: ["Sofia's mistake: she compared the decimal digits as whole numbers. Decimal places must be compared place by place after padding: 0.7 = 0.70, and 0.70 > 0.65. Correct comparison: 0.7 > 0.65.", "0.70 > 0.65"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        { value: 0.65, label: "0.65", tone: "b" },
        { value: 0.7, label: "0.7" },
      ],
      caption:
        "Line the numbers up by place, not by size of digit-string: 0.7 is 7 tenths, and 0.65 is only 6 tenths and 5 hundredths. 0.7 sits further right, so 0.7 > 0.65 — Sofia compared 7 with 65 instead of comparing places.",
    },
    hints: [
      "Pad 0.7 so both numbers have hundredths. What do you get?",
      "Compare 0.70 and 0.65 in the tenths place first: 7 against 6.",
      "The tenths place decides it before hundredths are even reached. State the correct symbol.",
    ],
    wrongFeedback:
      "Pad first: 0.7 = 0.70. Compare tenths: 7 tenths beats 6 tenths, so 0.70 > 0.65. Do not compare 7 with 65 as whole numbers.",
  },
  {
    n: 9, type: "short",
    question: "Four classes collected cans: Class A 1,248; Class B 1,284; Class C 1,238; Class D 1,248. Write the classes in order from most cans to fewest cans.",
    answer: "Class B (1,284), then Class A and Class D tied (1,248 each), then Class C (1,238)", accept: ["B, A and D tied, C", "Class B, Class A and Class D tied, Class C"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["1,248", "1,284", "1,238", "1,248"],
      highlightFirstDifference: true,
      caption:
        "Class A 1,248; Class B 1,284; Class C 1,238; Class D 1,248. The tens place is the first difference: B's 8 tens lead, C's 3 tens trail, and A and D tie exactly.",
    },
    hints: [
      "All four numbers start with 1,2. Which place decides between them?",
      "Tens digits: A 4, B 8, C 3, D 4. Biggest tens wins first place; smallest is last.",
      "Two classes share the same tens and ones - they are tied. Place them side by side in the middle.",
    ],
    wrongFeedback:
      "A and D collected exactly the same number - a tie is a correct and important part of the answer, not a mistake.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Use the numbers 9.06, 9.6, 9.16, 9.61. (a) Which number is the greatest? (b) Write all four numbers from least to greatest.",
    answer: "(a) 9.61 (b) 9.06, 9.16, 9.6, 9.61", accept: ["9.61; 9.06, 9.16, 9.6, 9.61", "9.06, 9.16, 9.6, 9.61", "Greatest is 9.61; order: 9.06, 9.16, 9.6, 9.61"],
    visual: {
      kind: "numberLine",
      min: 9,
      max: 9.7,
      step: 0.1,
      points: [
        { value: 9.06, label: "9.06" },
        { value: 9.16, label: "9.16" },
        { value: 9.6, label: "9.6", labelSide: "below" },
        { value: 9.61, label: "9.61" },
      ],
      caption:
        "Read the line left to right: 9.06, 9.16, 9.6, 9.61. The greatest number sits furthest right: 9.61.",
    },
    hints: [
      "Pad each number to hundredths. What four numbers do you have?",
      "Compare the hundredths counts: 906, 960, 916, 961.",
      "Sort the counts, then write the original numbers in that order; the greatest is the one with count 961.",
    ],
    wrongFeedback:
      "Pad everything: 9.06, 9.60, 9.16, 9.61. As hundredths: 906, 960, 916, 961. Now the order reads off directly - 9.6 is 9.60, not '9 and a bit less than the others.'",
  },
];

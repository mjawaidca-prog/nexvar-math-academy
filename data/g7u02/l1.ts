// Lesson G7U02 L1 - transcribed from curriculum/content/G7U02-L1-adding-subtracting-decimals.md
import type { PracticeItem } from "../u04";

export const G7U02L1_GOAL =
  "I can add and subtract decimals accurately by lining up the decimal points, use estimation to check that my answer is reasonable, and solve multi-step problems with decimals in money, length and mass contexts.";

export const G7U02L1_VOCAB = [
  { term: "Align", def: "to line up the decimal points (and therefore every place value) before adding or subtracting." },
  { term: "Estimate", def: "a quick rough calculation with rounded numbers, used to predict and check an answer." },
  { term: "Sum", def: "the result of an addition." },
  { term: "Difference", def: "the result of a subtraction." },
];

export const G7U02L1_TEACHING = {
  workedExample:
    "4.86 + 2.37. Step 1 (estimate first): 4.86 is about 5 and 2.37 is about 2, so the answer should be near 7. Step 2 (align): write the numbers with decimal points in a column. Tenths under tenths, hundredths under hundredths. The decimal point is the fence post everything hangs on. Step 3 (add right to left): 6 + 7 = 13 hundredths - write 3, carry 1 tenth. 8 + 3 + 1 = 12 tenths - write 2, carry 1 one. 4 + 2 + 1 = 7 ones. Step 4: Sum = 7.23. The estimate said about 7 - reasonable. Say it plainly: lining up the decimal points is not a ritual - it is what makes tenths add to tenths and hundredths to hundredths.",
  selfExplanation: {
    prompt: "We line up decimal points because...",
    choices: [
      "It makes the columns look neat",
      "It guarantees digits of the same place value are added together",
    ],
    answer: "It guarantees digits of the same place value are added together",
  },
  paired: "6.4 + 0.38 -> pad 6.4 as 6.40: 6.40 + 0.38 = 6.78",
  faded:
    "\"12.9 + 3.45: estimate about 13 + 3 = 16; aligned: 12.90 + 3.45 = ___\" -> 16.35",
};

export const G7U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "4.86 + 2.37 = ___",
    answer: "7.23",
    hints: [
      "Estimate first: what should the answer be near?",
      "On the place-value chart, line up the points: hundredths 6 + 7, tenths 8 + 3, ones 4 + 2 - with carries.",
      "13 hundredths -> 3 carry 1; 12 tenths -> 2 carry 1; 7 ones. 7.23, matching the estimate of about 7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "9.5 - 3.75 = ___",
    answer: "5.75",
    hints: [
      "One number has hundredths and the other does not - what do you write first?",
      "Pad: 9.50 - 3.75. Subtract hundredths: 0 - 5 won't go; borrow through the tenths.",
      "9.50 - 3.75 = 5.75. Check by adding back: 5.75 + 3.75 = 9.50.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "6.4 + 0.38 =",
    choices: ["6.82", "6.78", "6.42", "10.2"], answer: "6.78",
    hints: [
      "Estimate: 6.4 + 0.38 is near 6.8 - which options are already dead?",
      "Align and pad: 6.40 + 0.38. Tenths: 4 + 3 = 7; hundredths: 0 + 8 = 8.",
      "6.78. (6.82 adds the 8 into the tenths; 6.42 ignores the 0.38's tenths digit entirely.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "12.05 - 4.6 = ___",
    answer: "7.45",
    hints: [
      "Pad 4.6 to hundredths, then estimate: near what?",
      "12.05 - 4.60. Tenths: 0 - 6 won't go - borrow 1 one as 10 tenths.",
      "Hundredths 5, tenths 4, ones 11 - 4 = 7 -> 7.45.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Priya buys groceries for $23.47 and a notebook for $18.29. What is her total?",
    answer: "$41.76", accept: ["41.76"],
    hints: [
      "Joining two amounts - add or subtract? Estimate the total first.",
      "Align: 23.47 + 18.29. Hundredths 7 + 9 = 16 - carry.",
      "23.47 + 18.29 = 41.76. Estimate about 23 + 18 = 41 - checks out.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A runner covers 3.75 km before lunch and 2.9 km after lunch. How far did she run in total?",
    answer: "6.65 km", accept: ["6.65"],
    hints: [
      "Total distance - which operation?",
      "Pad the second number: 3.75 + 2.90. Watch the tenths: 7 + 9 = 16 tenths.",
      "3.75 + 2.90 = 6.65 km.",
    ],
  },
  {
    n: 7, type: "short",
    question: "25.6 - 8.95 = ___",
    answer: "16.65",
    hints: [
      "Estimate: 26 - 9 is about 17. Your answer should land just under that.",
      "Pad: 25.60 - 8.95. Hundredths: 0 - 5 won't go; the borrowing chain runs through the tenths.",
      "25.60 - 8.95 = 16.65. Check: 16.65 + 8.95 = 25.60.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marta computes 3.5 + 0.25 and gets 0.60. She explains: \"I lined up the last digits - the 5 and the 5 - and added.\" Find Marta's mistake and give the correct sum.",
    answer: "3.75", accept: ["Marta aligned the last digits instead of the decimal points, so she really added 0.35 + 0.25. Aligning the points (tenths under tenths) gives 3.50 + 0.25 = 3.75. Her estimate should have caught it too: 3.5 + 0.25 must be more than 3.5, and 0.60 is less.", "3.50 + 0.25 = 3.75"],
    hints: [
      "Quick estimate: 3.5 + 0.25 - can the answer possibly be SMALLER than 3.5?",
      "Marta's alignment put the 3 in the tenths column - what number did she actually add to 0.25?",
      "She added 0.35 + 0.25 = 0.60. Correct alignment: 3.50 + 0.25 = 3.75.",
    ],
    wrongFeedback:
      "The last digits are only in line when the decimal points are. Line up the points and pad with zeros - then every column holds one place value, and the addition is the whole-number addition you already know.",
  },
  {
    n: 9, type: "short",
    question: "You pay for a $13.65 game with a $20 bill. How much change do you get?",
    answer: "$6.35", accept: ["6.35"],
    hints: [
      "Change = what you gave minus what it cost. Write 20 with places: 20.00.",
      "20.00 - 13.65. The borrowing chain runs from the ones.",
      "20.00 - 13.65 = 6.35.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass, two-step",
    question:
      "Amara has a 15.75 m ribbon. She cuts off 4.5 m for one project and 6.25 m for another. How much ribbon is left?",
    answer: "5.00 m", accept: ["5 m", "5.00", "5"],
    hints: [
      "Two cuts - will you subtract twice, or add the cuts first? Either works; pick one and estimate.",
      "Cuts total: 4.50 + 6.25 = 10.75 m. Now subtract from the whole.",
      "15.75 - 10.75 = 5.00 m exactly.",
    ],
  },
];

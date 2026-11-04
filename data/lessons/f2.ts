// Lesson F2 — transcribed from curriculum/content/U04-F2-fraction-to-decimal.md
import type { PracticeItem } from "../u04";

export const F2_GOAL =
  "I can turn any fraction into a division, divide to find its decimal, and turn a decimal back into a fraction — and show that the fraction and the decimal sit at the same point on the number line.";

export const F2_VOCAB = [
  { term: "Decimal", def: "a number written with a decimal point, using place value after the point." },
  { term: "Place value", def: "the value of a digit because of where it sits: tenths, hundredths, thousandths." },
  { term: "Remainder", def: "what is left over in a division after a step. We keep dividing it into smaller place values." },
  { term: "Equivalent", def: "different names for the same value. 3/4, 3 ÷ 4, and 0.75 are equivalent." },
];

export const F2_TEACHING = {
  workedExample:
    "Write 3/4 as a decimal. Step 1: A fraction is a division — 3/4 means 3 ÷ 4. Step 2: 4 does not go into 3, so write 0. and keep going into tenths: 3.0 is 30 tenths. Step 3: 30 tenths ÷ 4 = 7 tenths, remainder 2 tenths; 2 tenths is 20 hundredths. Step 4: 20 hundredths ÷ 4 = 5 hundredths. So 3 ÷ 4 = 0.75. Model: a bar split into 4 equal parts with 3 shaded (3/4), beside a 0–2 number line marked in quarters where the mark for 3/4 is also labelled 0.75 — one point, two names.",
  selfExplanation: {
    prompt: "Why do we write 3 as 3.0 before dividing?",
    choices: [
      "It changes the value of 3",
      "It lets us keep dividing into tenths and hundredths",
      "It makes the answer bigger",
    ],
    answer: "It lets us keep dividing into tenths and hundredths",
  },
  paired: "Write 1/2 as a decimal. → 1 ÷ 2 = 0.5",
  faded: "“3/5 = 3 ÷ 5. 30 tenths ÷ 5 = 6 tenths, so 3/5 = 0.___” → 0.6",
};

export const F2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 1/4 as a decimal.",
    answer: "0.25",
    hints: [
      "What division does 1/4 mean?",
      "Divide into tenths, then hundredths: 10 tenths ÷ 4 = 2, remainder 2; 20 hundredths ÷ 4 = 5.",
      "1 ÷ 4 = 0.25.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write 0.6 as a fraction in lowest terms.",
    answer: "3/5",
    hints: [
      "0.6 is 6 of which place value?",
      "0.6 = 6/10. Now scale 6/10 down by dividing both numbers by 2.",
      "6/10 = 3/5.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Write 7 ÷ 10 as a fraction and as a decimal. (Answer like: 7/10 and 0.7)",
    answer: "7/10 and 0.7", accept: ["7/10, 0.7", "7/10 and .7", "7/10; 0.7"],
    hints: [
      "A division and a fraction are the same quotient. What is the decimal for tenths?",
      "On the line, 7/10 is 7 tenth-steps from 0.",
      "7 ÷ 10 = 7/10 = 0.7.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "5/8 as a decimal is:",
    choices: ["0.58", "0.625", "0.85", "1.6"], answer: "0.625",
    hints: [
      "Which division — 5 ÷ 8 or 8 ÷ 5?",
      "Divide: 50 tenths ÷ 8 = 6, remainder 2; 20 hundredths ÷ 8 = 2, remainder 4; 40 thousandths ÷ 8 = 5.",
      "5 ÷ 8 = 0.625.",
    ],
    wrongFeedback:
      "You divided the denominator by the numerator. The numerator is the amount being divided. 5/8 is less than 1, so its decimal must be too.",
  },
  {
    n: 5, type: "mc",
    question: "Which fraction equals 0.45?",
    choices: ["45/10", "9/20", "4/5", "5/4"], answer: "9/20",
    hints: [
      "Read 0.45 in place value: 45 of what?",
      "0.45 = 45/100. Scale down by 5. Or check the line: 0.45 sits just under one half.",
      "45/100 = 9/20.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A 3 m ribbon is cut into 4 equal pieces. How long is each piece, as a decimal of a metre?",
    answer: "0.75 m", accept: ["0.75", "0.75 metres", ".75 m"],
    hints: [
      "What fraction of a metre is each piece?",
      "Each piece is 3/4 m. Use the bar from Chunk A: 3 of 4 parts.",
      "3 ÷ 4 = 0.75 m.",
    ],
  },
  {
    n: 7, type: "short",
    question: "$5 is shared equally among 4 kids. How much does each kid get, as a decimal of a dollar?",
    answer: "$1.25", accept: ["1.25", "1.25 dollars", "$1.25 each"],
    hints: [
      "Write the share as a fraction first.",
      "The share is 5/4 dollars. On the line it sits past 1.",
      "5 ÷ 4 = $1.25.",
    ],
  },
  {
    n: 8, type: "short",
    question: "On a 0–2 line marked in eighths, the decimal 0.375 sits exactly on a fraction mark. Which fraction?",
    answer: "3/8",
    hints: [
      "0.375 has thousandths. Which eighths land on thousandths?",
      "Count eighth-steps: 1/8 = 0.125, 2/8 = 0.25. Keep counting.",
      "3/8 = 0.375.",
    ],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Omar says: “3/5 = 0.35, because the fraction has a 3 and a 5.” Find Omar's mistake and write the correct decimal.",
    answer: "0.6", accept: ["3 ÷ 5 = 0.6", "0.60", "Omar joined the digits; 3 ÷ 5 = 0.6"],
    hints: [
      "What does 3/5 tell you to do with 3 and 5?",
      "Check on the line: 3/5 is more than one half, but 0.35 is less than one half. They cannot match.",
      "3 ÷ 5 = 0.6.",
    ],
    wrongFeedback:
      "You placed the 3 and the 5 side by side. A fraction is a division — divide 3 by 5. Check your answer on the line: 3/5 is more than one half.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — bigger than 1",
    question: "Write 9/4 as a decimal.",
    answer: "2.25",
    hints: [
      "Is 9/4 bigger or smaller than 1? What division does it mean?",
      "4 goes into 9 two times, remainder 1. Keep going into tenths: 10 tenths ÷ 4 = 2, remainder 2; 20 hundredths ÷ 4 = 5.",
      "9 ÷ 4 = 2.25.",
    ],
    wrongFeedback:
      "A decimal can be bigger than 1, exactly like a fraction can — 9/4 = 2.25 sits past 2 on the number line.",
  },
];

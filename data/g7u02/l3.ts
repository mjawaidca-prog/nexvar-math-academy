// Lesson G7U02 L3 - transcribed from curriculum/content/G7U02-L3-dividing-decimals.md
import type { PracticeItem } from "../u04";

export const G7U02L3_GOAL =
  "I can divide decimals by 1-digit whole numbers (and divide whole numbers to get a decimal answer), place the decimal point correctly, check with multiplication - and I know when a problem is a technology problem: a divisor with more than one digit.";

export const G7U02L3_VOCAB = [
  { term: "Dividend", def: "the number being divided: in 8.4 / 2, the dividend is 8.4." },
  { term: "Divisor", def: "the number dividing: in 8.4 / 2, the divisor is 2." },
  { term: "Quotient", def: "the answer to a division." },
  { term: "Technology problem", def: "a computation the curriculum expects you to do with a calculator or computer - here, any division whose divisor has more than 1 digit. Your job there is a smart estimate and a reasonableness check." },
];

export const G7U02L3_TEACHING = {
  workedExample:
    "8.4 / 2. Step 1 (estimate): 8.4 split in half is a bit more than 4. Expect about 4.2. Step 2 (place the point FIRST): in long division, the quotient's decimal point sits directly above the dividend's. Put it there before computing - the places then take care of themselves. Step 3 (divide place by place): 8 ones / 2 = 4 ones. 4 tenths / 2 = 2 tenths. Quotient: 4.2. Step 4 (check): 4.2 x 2 = 8.4 - the multiplication check from G7U01 L4, still the referee.",
  selfExplanation: {
    prompt: "Placing the quotient's point before dividing helps because...",
    choices: [
      "It guarantees every quotient digit lands in the same place value as the dividend digit it came from",
      "Because the dividend's point is easier to see than the quotient's",
      "Because the quotient's digits have to be written from right to left",
    ],
    answer: "It guarantees every quotient digit lands in the same place value as the dividend digit it came from",
  },
  paired: "9.6 / 4 -> point up; 9 / 4 = 2 r1; continue: 16 tenths / 4 = 4 -> 2.4",
  faded:
    "\"7.65 / 3: point above the point; 7 / 3 = 2 r1; 16 tenths / 3 = 5 r1; 15 hundredths / 3 = ___; quotient = ___\" -> 5; 2.55",
};

export const G7U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "8.8 / 2 = ___",
    answer: "4.4",
    hints: [
      "Estimate: half of 8.8 is a bit more than...?",
      "Put the quotient's point above the dividend's, then divide place by place: ones, then tenths.",
      "8 / 2 = 4 ones; 8 tenths / 2 = 4 tenths -> 4.4. Check: 4.4 x 2 = 8.8.",
    ],
    wrongFeedback:
      "Place the quotient's point above the dividend's first, then divide place by place: 8 ones / 2 = 4 ones and 8 tenths / 2 = 4 tenths. The quotient is 4.4 - and the check agrees: 4.4 x 2 = 8.8.",
  },
  {
    n: 2, type: "short",
    question: "8.55 / 3 = ___",
    answer: "2.85",
    hints: [
      "Estimate: 8.55 / 3 is between 2 and 3 - nearer which end?",
      "Point up first. 8 / 3 = 2 r2; carry the 2 ones as 20 tenths: 25 tenths / 3 = 8 r1; 15 hundredths / 3 = 5.",
      "2.85. Check: 2.85 x 3 = 8.55.",
    ],
    wrongFeedback:
      "Point up first, then divide down the places, carrying remainders into the next place: 8 / 3 = 2 r2; 25 tenths / 3 = 8 r1; 15 hundredths / 3 = 5. The quotient is 2.85 - check: 2.85 x 3 = 8.55.",
  },
  {
    n: 3, type: "mc",
    question: "12.6 / 3 =",
    choices: ["4.2", "42", "0.42", "3.4"], answer: "4.2",
    hints: [
      "Estimate first: 12.6 / 3 is a bit more than 12 / 3 = 4. Which options does that kill?",
      "Only one option sits between 4 and 5. Confirm with the check: 4.2 x 3 = 12.6.",
      "4.2. (42 forgot the point; 0.42 added a place; 3.4 reverses the digits.)",
    ],
    wrongFeedback:
      "Estimate first: 12.6 / 3 must be a little more than 12 / 3 = 4, which kills 42 and 0.42 immediately. Divide place by place - 12 / 3 = 4, 6 tenths / 3 = 2 tenths - for 4.2. Check: 4.2 x 3 = 12.6.",
  },
  {
    n: 4, type: "short",
    question: "5 / 4 = ___ (Give a decimal, not a remainder.)",
    answer: "1.25",
    hints: [
      "The whole-number answer is \"1 r1\" - where does the leftover 1 go if you pad 5 as 5.00?",
      "Remainder 1 = 10 tenths: 10 / 4 = 2 r2; then 20 hundredths / 4 = 5.",
      "1.25. Check: 1.25 x 4 = 5.",
    ],
    wrongFeedback:
      "\"1 r1\" is unfinished when the quantity is continuous. Pad the dividend with zeros and keep dividing - 5 / 4 = 1.25 is a real, complete answer.",
  },
  {
    n: 5, type: "short",
    question: "A 22.5 L water cooler empties equally into 5 jugs. How many litres go into each jug?",
    answer: "4.5 L", accept: ["4.5"],
    hints: [
      "Splitting a quantity into 5 equal parts - division. Estimate: 22.5 / 5 is between 4 and 5.",
      "Point up: 22 / 5 = 4 r2; 25 tenths / 5 = 5.",
      "4.5 L. Check: 4.5 x 5 = 22.5.",
    ],
    wrongFeedback:
      "Equal shares mean division, with the point placed before you start: 22 / 5 = 4 r2, then the remainder joins the tenths - 25 tenths / 5 = 5. Each jug gets 4.5 L; check: 4.5 x 5 = 22.5.",
  },
  {
    n: 6, type: "short",
    question: "0.96 / 8 = ___",
    answer: "0.12",
    hints: [
      "The dividend is less than 1 - so the quotient is smaller still. Estimate: 0.96 / 8 is about 0.1.",
      "Point up: 0 ones; 9 tenths / 8 = 1 r1; 16 hundredths / 8 = 2.",
      "0.12. Check: 0.12 x 8 = 0.96.",
    ],
    wrongFeedback:
      "The dividend is under 1, so expect a quotient near 0.1, not near 1: point up, then 9 tenths / 8 = 1 r1 and 16 hundredths / 8 = 2. The quotient is 0.12 - check: 0.12 x 8 = 0.96.",
  },
  {
    n: 7, type: "short",
    question: "47.8 / 12 has a 2-digit divisor, so it is a technology problem. (a) Give an estimate by rounding. (b) A classmate's calculator shows 39.83 - without calculating, explain why that must be wrong.",
    answer: "(a) About 4 (b) 39.83 is about ten times too big - the real value is about 3.98", accept: ["(a) 4 (b) The true quotient must be near 4 - a bit less, since 47.8 < 48; 39.83 is a misplaced decimal point"],
    hints: [
      "Round the dividend to a friendly multiple of 12.",
      "48 / 12 = 4 sets the scale. Compare 39.83 with that scale - how many times bigger is it?",
      "About 10x too big. The estimate is the referee: the answer must be about 3.98, so 39.83 fails.",
    ],
    wrongFeedback:
      "The calculator computes; YOU referee. For 47.8 / 12 the estimate says \"about 4\", so 39.83 is a misplaced point, not an answer. Technology problems test your estimate, not your trust.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 50,
      step: 10,
      points: [
        {
          value: 4,
          label: "estimate ≈ 4",
          tone: "a"
        },
        {
          value: 39.83,
          label: "calculator: 39.83",
          tone: "attention"
        }
      ],
      caption: "The estimate and the calculator claim plotted together: rounding gives 48 ÷ 12 = 4, so the true quotient lives beside the 4 — the claim at 39.83 sits about ten times too far right. The calculator computes; you referee."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ruth computes 6.3 / 3 = 21. She says: \"6 / 3 = 2 and 3 / 3 = 1, so I wrote the digits 2 and 1.\" Find Ruth's mistake and give the correct quotient.",
    answer: "2.1", accept: ["Ruth's digits are right but her places are wrong: the 2 is 2 ONES and the 1 is 1 TENTH, so the quotient is 2.1, not 21. Her estimate should have caught it: 6.3 / 3 must be a little more than 2 (since 6 / 3 = 2), never 21. Check: 2.1 x 3 = 6.3, while 21 x 3 = 63.", "6.3 / 3 = 2.1"],
    hints: [
      "Run Ruth's answer through the multiplication check: 21 x 3 = ? Does it give back 6.3?",
      "Name the place value of each of Ruth's digits as it comes out of the division: 6 ONES / 3, then 3 TENTHS / 3.",
      "2 ones and 1 tenth = 2.1. The missing piece was the decimal point, placed above the dividend's point.",
    ],
    wrongFeedback:
      "Your digits are perfect - your places are not. Place the quotient's decimal point above the dividend's BEFORE dividing, and let the multiplication check judge: 21 x 3 = 63, not 6.3.",
  },
  {
    n: 9, type: "short",
    question: "Five friends split a pizza bill of $37.50 equally. How much does each friend pay?",
    answer: "$7.50", accept: ["7.50", "7.5", "$7.5"],
    hints: [
      "Equal split of money - division by 5. Estimate: between $7 and $8.",
      "Point up: 37 / 5 = 7 r2; 25 tenths / 5 = 5; hundredths 0 / 5 = 0.",
      "$7.50. Check: 7.5 x 5 = 37.5.",
    ],
    wrongFeedback:
      "An equal split is a division: $37.50 / 5, point up first. 37 / 5 = 7 r2, then 25 tenths / 5 = 5 and the hundredths are 0 - each friend pays $7.50. Check: 7.5 x 5 = 37.5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "13.5 / 6 = ___",
    answer: "2.25",
    hints: [
      "Estimate: 13.5 / 6 is between 12 / 6 = 2 and 18 / 6 = 3, nearer 2.",
      "Point up: 13 / 6 = 2 r1; 15 tenths / 6 = 2 r3; 30 hundredths / 6 = 5.",
      "2.25. Check: 2.25 x 6 = 13.5.",
    ],
    wrongFeedback:
      "Place the decimal point in the quotient FIRST - directly above the point in 13.5 - then divide place by place and check with multiplication: your quotient times 6 must give back 13.5.",
  },
];

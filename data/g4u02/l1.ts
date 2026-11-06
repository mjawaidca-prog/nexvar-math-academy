// Lesson G4U02 L1 - transcribed from curriculum/content/G4U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U02L1_GOAL =
  "I can add whole numbers and decimals within 10 000 using the standard algorithm - lining up place values, regrouping when a place reaches 10 - and check my sum against an estimate.";

export const G4U02L1_VOCAB = [
  { term: "Sum", def: "the result of an addition." },
  { term: "Standard algorithm", def: "the conventional step-by-step method for adding or subtracting in columns, place by place, from the right." },
  { term: "Regroup", def: "to trade 10 of one place for 1 of the next place (also called carrying in addition)." },
  { term: "Estimate", def: "a quick rough calculation with rounded numbers, used to predict and check an answer." },
];

export const G4U02L1_TEACHING = {
  workedExample:
    "4,386 + 2,547. Step 1 (estimate first): 4,386 is about 4,400 and 2,547 is about 2,500, so the answer should be near 6,900. Step 2 (align): ones under ones, tens under tens - the chart does the organizing. Step 3 (add right to left): ones 6 + 7 = 13 - write 3, regroup 1 ten. Tens: 8 + 4 + 1 = 13 - write 3, regroup 1 hundred. Hundreds: 3 + 5 + 1 = 9. Thousands: 4 + 2 = 6. Step 4: Sum = 6,933. The estimate said about 6,900 - reasonable. Say it plainly: regrouping is just trading - 10 ones are 1 ten, 10 tens are 1 hundred. You learned trading in place value; the algorithm is trading while you add.",
  selfExplanation: {
    prompt: "We start adding at the ones place because...",
    choices: [
      "Regrouped trades have to be ready before the next place is added, and trades flow from right to left",
      "The ones place is the easiest",
    ],
    answer: "Regrouped trades have to be ready before the next place is added, and trades flow from right to left",
  },
  paired: "3,275 + 1,468 -> 4,743 (ones 5+8=13 write 3 carry 1; tens 7+6+1=14 write 4 carry 1; hundreds 2+4+1=7; thousands 3+1=4)",
  faded:
    "\"5,649 + 2,386: ones 9+6=15 write 5 carry 1; tens 4+8+1=13 write 3 carry 1; hundreds 6+3+1=10 write 0 carry 1; thousands 5+2+1 = ___\" -> 8 (sum 8,035)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "4386", bottom: "2547", carriesAbove: { 1: 1, 2: 1 }, result: "6933" },
      caption:
        "Add right to left and trade as you go: 6 + 7 = 13 — write 3, carry the gold 1 ten; 8 + 4 + 1 = 13 — write 3, carry 1 hundred. Sum: 6,933, close to the estimate of about 6,900.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "3275", bottom: "1468", carriesAbove: { 1: 1, 2: 1 }, result: "4743" },
      caption:
        "Ones trade into a ten, tens trade into a hundred: 3,275 + 1,468 = 4,743.",
    } satisfies VisualSpec,
  },
};

export const G4U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "2,468 + 1,375 = ___",
    answer: "3,843", accept: ["3843"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "2468", bottom: "1375", result: "?" },
      caption:
        "Ones under ones, tens under tens: 2,468 + 1,375 lined up and ready — add right to left and trade when a column passes 9.",
    },
    hints: [
      "Estimate first: about how big should the sum be?",
      "Start at the ones: 8 + 5 makes more than 9 - what do you write and what do you regroup?",
      "Ones give 3 with 1 regrouped; tens 6 + 7 + 1 give 4 with 1 regrouped; the rest is single digits.",
    ],
    wrongFeedback:
      "Work right to left: ones 8 + 5 = 13 (write 3, regroup 1); tens 6 + 7 + 1 = 14 (write 4, regroup 1); hundreds 4 + 3 + 1 = 8; thousands 2 + 1 = 3.",
  },
  {
    n: 2, type: "short",
    question: "5.6 + 3.25 = ___",
    answer: "8.85",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "5.6", bottom: "3.25", result: "?" },
      caption:
        "Line up the POINTS, then pad: 5.6 is written 5.60 so the hundredths column has a partner. Hundredths first, then tenths, then ones.",
    },
    hints: [
      "One number has hundredths and the other does not. What do you write before adding?",
      "Pad: 5.60 + 3.25, points in a column. Add hundredths first.",
      "Hundredths 5, tenths 8, ones 8 - read the sum off the columns.",
    ],
    wrongFeedback:
      "Pad 5.6 to 5.60 first. Hundredths: 0 + 5 = 5. Tenths: 6 + 2 = 8. Ones: 5 + 3 = 8. If you got 8.31 or 2.91, the points were not lined up.",
  },
  {
    n: 3, type: "mc",
    question: "7,482 + 1,369 = ___",
    choices: ["8,741", "8,851", "8,751", "9,851"], answer: "8,851",
    hints: [
      "Estimate: 7,500 + 1,400 is about 8,900. Which options are already too big or too small?",
      "Add the ones and tens columns - both regroup.",
      "Ones give 1 (carry), tens give 5 (carry), hundreds 4 + 3 + 1 = 8, thousands stay in single digits.",
    ],
    wrongFeedback:
      "Ones 2 + 9 = 11 (write 1, regroup); tens 8 + 6 + 1 = 15 (write 5, regroup); hundreds 4 + 3 + 1 = 8; thousands 7 + 1 = 8. C forgot one regrouped 1; D regrouped into the thousands twice.",
  },
  {
    n: 4, type: "short",
    question: "45.37 + 28.6 = ___",
    answer: "73.97",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "45.37", bottom: "28.6", result: "?" },
      caption:
        "Pad 28.6 to 28.60 so the points line up and every column is filled. Hundredths and tenths add cleanly — the ones column is the one that regroups.",
    },
    hints: [
      "Pad the shorter decimal, then estimate: about what?",
      "Align: 45.37 + 28.60. The ones column regroups.",
      "Hundredths 7, tenths 9, ones 3 with a regroup, tens 7.",
    ],
    wrongFeedback:
      "Pad 28.6 to 28.60. Hundredths 7 + 0 = 7; tenths 3 + 6 = 9; ones 5 + 8 = 13 (write 3, regroup 1 ten); tens 4 + 2 + 1 = 7.",
  },
  {
    n: 5, type: "short",
    question: "A school collected 1,284 bottles in May and 1,097 bottles in June. How many bottles did the school collect in all?",
    answer: "2,381 bottles", accept: ["2,381", "2381"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "1284", bottom: "1097", result: "?" },
      caption:
        "May's 1,284 bottles over June's 1,097, place under place — one column addition finds the total collected in all.",
    },
    hints: [
      "Two monthly amounts become one total - which operation? Estimate the total.",
      "Two columns regroup in this addition: ones and tens.",
      "Ones give 1 (carry), tens give 8 (carry), hundreds give 3, thousands give 2.",
    ],
    wrongFeedback:
      "Joining two amounts means add. Ones 4 + 7 = 11 (regroup); tens 8 + 9 + 1 = 18 (regroup); hundreds 2 + 0 + 1 = 3; thousands 1 + 1 = 2.",
  },
  {
    n: 6, type: "short",
    question: "0.78 + 0.56 = ___",
    answer: "1.34",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "0.78", bottom: "0.56", result: "?" },
      caption:
        "Both numbers are more than a half, so the sum passes 1: the hundredths regroup into the tenths, and the tenths regroup into the ones.",
    },
    hints: [
      "Both numbers are over a half. Should the sum be over 1?",
      "The hundredths column makes 14 - regroup. Then the tenths column also passes 9.",
      "Hundredths 4 (carry), tenths 3 (carry), ones 1.",
    ],
    wrongFeedback:
      "Hundredths 8 + 6 = 14 - write 4, regroup 1 tenth. Tenths: 7 + 5 + 1 = 13 - write 3, regroup 1 one. Ones: 0 + 0 + 1 = 1. A sum bigger than 1 makes sense: both numbers are more than a half.",
  },
  {
    n: 7, type: "short",
    question: "6,095 + 2,876 = ___",
    answer: "8,971", accept: ["8971"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "6095", bottom: "2876", result: "?" },
      caption:
        "6,095 + 2,876 aligned by place. Watch the ones and tens columns: both will need a trade.",
    },
    hints: [
      "Estimate: 6,100 + 2,900 is about 9,000.",
      "Two columns regroup here: the ones AND the tens. The zero in the hundreds place ends up holding a carried 1.",
      "Ones give 1 (carry), tens give 7 (carry), hundreds 0 + 8 + 1 = 9, thousands 8.",
    ],
    wrongFeedback:
      "Ones: 5 + 6 = 11 - write 1, regroup 1 ten. Tens: 9 + 7 + 1 = 17 - write 7, regroup 1 hundred. Hundreds: 0 + 8 + 1 = 9. Thousands: 6 + 2 = 8. The zero in 6,095 is a real digit - it still receives the regrouped 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev adds 3.4 + 2.75 and gets 5.79. He says: \"I lined up the last digits - the 4 and the 5 - and added.\" Find Dev's mistake and give the correct sum.",
    answer: "6.15", accept: ["Dev's mistake: he aligned the LAST digits instead of the decimal points, so the columns mixed different place values. Aligning the points and padding gives 3.40 + 2.75 = 6.15.", "The correct sum is 6.15"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "3.4", bottom: "2.75", result: "?" },
      caption:
        "The fix is the setup: decimal points in one column, and 3.4 padded to 3.40. Now tenths sit over tenths and hundredths over hundredths — add, and find the true sum.",
    },
    hints: [
      "Quick estimate: 3.4 + 2.75 - can the answer possibly be LESS than 6?",
      "When Dev lined up the last digits, the 4 of 3.4 sat under the 5 of 2.75. Which place is that column?",
      "He added tenths as hundredths. Rewrite with points aligned and 3.4 padded, then add.",
    ],
    wrongFeedback:
      "Line up the decimal POINTS, not the last digits. Pad 3.4 to 3.40, then add: 3.40 + 2.75 = 6.15. Dev added tenths as if they were hundredths.",
  },
  {
    n: 9, type: "short",
    question: "A bike costs $459.99 and a helmet costs $68.50. What is the total cost?",
    answer: "$528.49", accept: ["528.49"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "add", top: "459.99", bottom: "68.50", result: "?" },
      caption:
        "Points aligned: 459.99 over 68.50. Three columns regroup in a row, starting at the tenths — work right to left and trade as you go.",
    },
    hints: [
      "Estimate: about 460 + 70 = 530.",
      "Three columns regroup in a row starting at the tenths.",
      "Hundredths 9; tenths 4 (carry), ones 8 (carry), tens 2 (carry), hundreds 5.",
    ],
    wrongFeedback:
      "Align the points: 459.99 + 68.50. Hundredths 9 + 0 = 9; tenths 9 + 5 = 14 (regroup); ones 9 + 8 + 1 = 18 (regroup); tens 5 + 6 + 1 = 12 (regroup); hundreds 4 + 0 + 1 = 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three classes raised money for a field trip: $1,275.50, $986.25 and $1,438.00. What is the total amount raised?",
    answer: "$3,699.75", accept: ["3,699.75", "3699.75"],
    hints: [
      "Add the first two amounts. Estimate the running total before you start.",
      "First sum: 1,275.50 + 986.25 - the ones, tens and hundreds columns all regroup in this one.",
      "Take that running total and add the third amount, 1,438.00, keeping the points in one column.",
    ],
    wrongFeedback:
      "Add two at a time, points aligned: 1,275.50 + 986.25 = 2,261.75; then 2,261.75 + 1,438.00 = 3,699.75. The total stays under $10,000 - if your answer has five digits before the point, a regroup went wrong.",
  },
];

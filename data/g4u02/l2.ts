// Lesson G4U02 L2 - transcribed from curriculum/content/G4U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U02L2_GOAL =
  "I can subtract whole numbers and decimals within 10 000 using the standard algorithm - regrouping from the place to the left when a column does not have enough - and check my answer by adding it back.";

export const G4U02L2_VOCAB = [
  { term: "Difference", def: "the result of a subtraction." },
  { term: "Regroup (borrowing)", def: "in subtraction, trading 1 of a place for 10 of the place to its right so a column has enough to subtract." },
  { term: "Check by adding", def: "adding the difference to the number you subtracted; if you get the starting number back, the subtraction is right." },
];

export const G4U02L2_TEACHING = {
  workedExample:
    "5,032 - 1,847. Step 1 (estimate): 5,000 - 1,800 is about 3,200. Step 2 (align and subtract right to left): ones 2 - 7 will not go - the ones need a trade from the tens: regroup 1 ten into 10 ones (tens 3 -> 2, ones 2 -> 12). Now look at the tens: 2 - 4 will not go either, and the hundreds place is 0, so the tens trade has to travel from the thousands: regroup 1 thousand into 10 hundreds (thousands 5 -> 4, hundreds 0 -> 10), then regroup 1 of those hundreds into 10 tens (hundreds 10 -> 9, tens 2 -> 12). Now every column can subtract. Step 3 (subtract): ones 12 - 7 = 5; tens 12 - 4 = 8; hundreds 9 - 8 = 1; thousands 4 - 1 = 3. Step 4: Difference = 3,185. Check by adding: 3,185 + 1,847 = 5,032. Estimate about 3,200 - reasonable.",
  selfExplanation: {
    prompt: "In 5,032 - 1,847, one of the trades had to travel all the way from the thousands place because...",
    choices: [
      "The tens place lent to the ones first (3 -> 2), leaving the tens too small to subtract 4, and the hundreds place was 0 - so the tens trade came from the thousands, passing through the hundreds",
      "Subtraction is not allowed with zeros",
    ],
    answer: "The tens place lent to the ones first (3 -> 2), leaving the tens too small to subtract 4, and the hundreds place was 0 - so the tens trade came from the thousands, passing through the hundreds",
  },
  paired: "6,403 - 2,568 -> 3,835 (regroup chain through the 0 tens: ones 13 - 8 = 5; tens 9 - 6 = 3; hundreds needs a regroup from the thousands: 13 - 5 = 8; thousands 5 - 2 = 3)",
  faded:
    "\"8,120 - 3,475: after regrouping, ones 10 - 5 = 5; tens 11 - 7 = 4; hundreds 0 - 4 needs a trade from thousands: 10 - 4 = 6; thousands 7 - 3 = ___\" -> 4 (difference 4,645)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "5032", bottom: "1847", digitOverrides: { 0: "12", 1: "12", 2: "9", 3: "4" }, result: "3185" },
      caption:
        "Two trades: the ones borrow from the tens (tens 3 become 2, ones grow to 12), then the tens borrow through the empty hundreds from the thousands (thousands 5 become 4, hundreds fill to 9, tens grow to 12). Now every column can subtract: difference 3,185.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "6403", bottom: "2568", digitOverrides: { 0: "13", 1: "9", 2: "13", 3: "5" }, result: "3835" },
      caption:
        "Two trades: the ones borrow through the empty tens from the hundreds, then the hundreds borrow from the thousands. 6,403 − 2,568 = 3,835.",
    } satisfies VisualSpec,
  },
};

export const G4U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7,650 - 2,384 = ___",
    answer: "5,266", accept: ["5266"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "7650", bottom: "2384", digitOverrides: { 0: "10", 1: "14", 2: "5" }, result: "?" },
      caption:
        "Two trades: the ones take a ten (tens 5 become 4, ones 0 become 10), then the tens take a hundred (hundreds 6 become 5, tens 4 become 14). Now every column can subtract.",
    },
    hints: [
      "Estimate: about what? Then look at the ones column - can you subtract right away?",
      "Two columns need trades: ones and tens. Mark them before you compute.",
      "Ones become 10 - 4; tens become 14 - 8 after two trades; the hundreds digit drops by one because it lent.",
    ],
    wrongFeedback:
      "Ones 0 - 4 needs a trade: 10 - 4 = 6 (tens drop 5 -> 4). Tens 4 - 8 needs a trade: 14 - 8 = 6 (hundreds drop 6 -> 5). Hundreds 5 - 3 = 2. Thousands 7 - 2 = 5.",
  },
  {
    n: 2, type: "short",
    question: "9.3 - 4.57 = ___",
    answer: "4.73",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "9.3", bottom: "4.57", digitOverrides: { "-2": "10", "-1": "12", 0: "8" }, result: "?" },
      caption:
        "Pad 9.3 to 9.30 first. Both decimal columns trade: the hundredths take a tenth (tenths 3 become 2, hundredths 0 become 10), then the tenths take a one (ones 9 become 8, tenths 2 become 12). Now subtract.",
    },
    hints: [
      "Pad 9.3 to hundredths first. What does it become?",
      "Both decimal columns need a trade; the second trade comes from the ones place.",
      "Hundredths: 10 - 7. Tenths: 12 - 5 after the ones lend. Ones: the 9 has lent one, so it is 8 - 4.",
    ],
    wrongFeedback:
      "Pad to 9.30. Hundredths 0 - 7: trade -> 10 - 7 = 3. Tenths: 2 - 5 after lending: trade from the ones -> 12 - 5 = 7. Ones: 8 - 4 = 4.",
  },
  {
    n: 3, type: "mc",
    question: "6,000 - 2,475 = ___",
    choices: ["3,525", "3,625", "4,525", "3,475"], answer: "3,525",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "6000", bottom: "2475", digitOverrides: { 0: "10", 1: "9", 2: "9", 3: "5" }, result: "?" },
      caption:
        "6,000 − 2,475: the trade chain runs thousands → hundreds → tens → ones, leaving 5, 9, 9, 10 across the top. Now subtract each column.",
    },
    hints: [
      "Three columns in 6,000 are zeros. Where does the first trade come from?",
      "After the chain, every column of the top number is 9 or 10 except the thousands, which is 5.",
      "Subtract column by column from the right using the traded digits: 5, 2, 5, 3.",
    ],
    wrongFeedback:
      "The trade chain runs through BOTH zeros: 6,000 becomes 5 thousands, 9 hundreds, 9 tens, 10 ones. Then 10 - 5 = 5; 9 - 7 = 2; 9 - 4 = 5; 5 - 2 = 3 -> 3,525. Check: 3,525 + 2,475 = 6,000.",
  },
  {
    n: 4, type: "short",
    question: "52.08 - 17.5 = ___",
    answer: "34.58",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "52.08", bottom: "17.5", digitOverrides: { "-1": "10", 0: "11", 1: "4" }, result: "?" },
      caption:
        "Pad 17.5 to 17.50. The tenths borrow from the ones, then the ones borrow from the tens: the top row becomes 4 tens, 11 ones, 10 tenths, 8 hundredths. Subtract each column.",
    },
    hints: [
      "Pad the shorter decimal. Which columns will need trades?",
      "The tenths column borrows from the ones; the ones then borrow from the tens.",
      "Hundredths 8; tenths 10 - 5; ones 11 - 7 after trades; tens 4 - 1.",
    ],
    wrongFeedback:
      "Pad 17.5 to 17.50. Hundredths 8 - 0 = 8. Tenths 0 - 5: trade from the ones -> 10 - 5 = 5 (ones drop 2 -> 1). Ones 1 - 7: trade from the tens -> 11 - 7 = 4 (tens drop 5 -> 4). Tens 4 - 1 = 3.",
  },
  {
    n: 5, type: "short",
    question: "A library has 4,820 books. 1,365 are checked out. How many books are on the shelves?",
    answer: "3,455 books", accept: ["3,455", "3455"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "4820", bottom: "1365", digitOverrides: { 0: "10", 1: "11", 2: "7" }, result: "?" },
      caption:
        "4,820 books, 1,365 checked out. Two trades: the ones take a ten (tens 2 become 1, ones 0 become 10), then the tens take a hundred (hundreds 8 become 7, tens 1 become 11). Now subtract to find how many are on the shelves.",
    },
    hints: [
      "Are we joining or taking away? Estimate the answer.",
      "The ones and tens columns both need trades from their left neighbours.",
      "Ones: 10 - 5. Tens: 11 - 6 after the hundreds lend. Hundreds: the 8 lent one, so 7 - 3.",
    ],
    wrongFeedback:
      "Taking away means subtract: 4,820 - 1,365. Ones 0 - 5: trade -> 10 - 5 = 5. Tens: 1 - 6 after lending: trade -> 11 - 6 = 5. Hundreds 7 - 3 = 4. Thousands 4 - 1 = 3.",
  },
  {
    n: 6, type: "short",
    question: "10.00 - 6.84 = ___",
    answer: "3.16",
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "10.00", bottom: "6.84", digitOverrides: { 1: "0", 0: "9", "-1": "9", "-2": "10" }, result: "?" },
      caption:
        "The top is all zeros after the 1, so the trade chain starts at the tens: 10.00 becomes 0 tens, 9 ones, 9 tenths, 10 hundredths. Now every column can subtract.",
    },
    hints: [
      "The top number is all zeros after the 1. Where must the trades start?",
      "Trade step by step: tens -> ones -> tenths -> hundredths, leaving 9, 9, 10.",
      "Now subtract each column with the traded top digits.",
    ],
    wrongFeedback:
      "The chain runs from the tens: 10.00 becomes 9 ones, 9 tenths, 10 hundredths. Hundredths 10 - 4 = 6; tenths 9 - 8 = 1; ones 9 - 6 = 3.",
  },
  {
    n: 7, type: "short",
    question: "8,204 - 5,678 = ___",
    answer: "2,526", accept: ["2526"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "8204", bottom: "5678", digitOverrides: { 0: "14", 1: "9", 2: "11", 3: "7" }, result: "?" },
      caption:
        "8,204 − 5,678 after both trades: ones 14, tens 9, hundreds 11, thousands 7. Subtract column by column.",
    },
    hints: [
      "Estimate first. Then find the columns that cannot subtract as written.",
      "The ones trade must travel through the empty tens place from the hundreds.",
      "After trades: ones 14 - 8; tens 9 - 7; hundreds 11 - 6 (after a thousand trade); thousands 7 - 5.",
    ],
    wrongFeedback:
      "Ones 4 - 8: the tens place is 0, so the trade travels from the hundreds: ones become 14 - 8 = 6, tens become 9 - 7 = 2, hundreds drop 2 -> 1, and 1 - 6 needs a thousand trade: 11 - 6 = 5, thousands 7 - 5 = 2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa computes 7.2 - 3.47 and gets 4.27. She padded 7.2 as 7.20, but when a column would not subtract, she just wrote the difference between the two digits (for 0 - 7 she wrote 7). Find Rosa's mistake and give the correct difference.",
    answer: "3.73", accept: ["Rosa's mistake: in the standard algorithm you may never subtract a larger digit from a smaller one by flipping them. When a column is short, you REGROUP from the place to the left. Correct difference = 3.73. Check by adding: 3.73 + 3.47 = 7.20.", "The correct difference is 3.73"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "7.2", bottom: "3.47", digitOverrides: { "-2": "10", "-1": "11", 0: "6" }, result: "?" },
      caption:
        "The repair, column by column: the hundredths take a tenth (tenths 2 become 1, hundredths 0 become 10), then the tenths take a one (ones 7 become 6, tenths 1 become 11). No column is ever flipped — now subtract.",
    },
    hints: [
      "Check Rosa's answer by adding: does 4.27 + 3.47 give back 7.20? (It gives 7.74 - so something is wrong.)",
      "Look at her hundredths column: 0 - 7. What must happen BEFORE subtracting there?",
      "Trade 1 tenth for 10 hundredths and redo the column; then the tenths column needs its own trade from the ones.",
    ],
    wrongFeedback:
      "Never flip the digits in a column. When a column is short, regroup from the place to the left: 7.20 - 3.47 = 3.73. Check by adding: 3.73 + 3.47 = 7.20.",
  },
  {
    n: 9, type: "short",
    question: "Sam has $50.00. He buys a game for $37.85. How much money does he have left?",
    answer: "$12.15", accept: ["12.15"],
    visual: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: { op: "sub", top: "50.00", bottom: "37.85", digitOverrides: { 1: "4", 0: "9", "-1": "9", "-2": "10" }, result: "?" },
      caption:
        "50.00 after its trade chain: 4 tens, 9 ones, 9 tenths, 10 hundredths. Subtract the traded columns to find what Sam has left.",
    },
    hints: [
      "Money left means subtract. Estimate: 50 - 38 is about 12.",
      "All the action is in the trading chain - rewrite 50.00 after trades as 49.9(10).",
      "Subtract the traded columns: hundredths from 10, tenths from 9, ones from 9, tens from 4.",
    ],
    wrongFeedback:
      "50.00 - 37.85: the trade chain turns 50.00 into 4 tens, 9 ones, 9 tenths, 10 hundredths. Hundredths 10 - 5 = 5; tenths 9 - 8 = 1; ones 9 - 7 = 2; tens 4 - 3 = 1.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A warehouse had 9,240 boxes. Trucks took away 3,875 boxes in the morning and 2,460 boxes in the afternoon. How many boxes are left?",
    answer: "2,905 boxes", accept: ["2,905", "2905"],
    hints: [
      "Two take-aways happen. Will you subtract twice, or combine the loads first? Estimate the final answer.",
      "First step: 9,240 - 3,875. The ones and hundreds columns trade.",
      "Take that result and subtract the afternoon load, 2,460.",
    ],
    wrongFeedback:
      "Work in two steps: 9,240 - 3,875 = 5,365; then 5,365 - 2,460 = 2,905. (Or add the loads first: 3,875 + 2,460 = 6,335; 9,240 - 6,335 = 2,905.) Check by adding back: 2,905 + 2,460 + 3,875 = 9,240.",
  },
];

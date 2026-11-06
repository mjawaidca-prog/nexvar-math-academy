// Lesson U01 L8 — transcribed from curriculum/content/U01-L8-standard-algorithm-subtracting.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L8_GOAL =
  "I can subtract large numbers, money amounts, and metric measurements with the standard algorithm - including regrouping across zeros - and give change and differences in context.";

export const U01L8_VOCAB = [
  { term: "Difference", def: "the result of a subtraction (review from L6 - today it is computed by algorithm, in context)." },
  { term: "Regroup (borrow)", def: "trading 1 of a higher place for 10 of the place you need: 1 hundred becomes 10 tens so a column can be subtracted." },
  { term: "Change", def: "in money problems, the money returned after a purchase: change = amount paid - price." },
  { term: "Check by adding", def: "verifying a subtraction with its inverse: if a - b = c, then c + b must equal a." },
];

export const U01L8_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "5,203 - 2,847. Step 1: Ones: 3 - 7 won't go. Regroup from the tens - but the tens digit is 0. Keep walking left: the hundreds digit 2 gives 1 hundred to the tens (hundreds 2 becomes 1, tens 0 becomes 10), then the tens give 1 ten to the ones (tens 10 becomes 9, ones 3 becomes 13). Step 2: Ones: 13 - 7 = 6. Tens: 9 - 4 = 5. Hundreds: 1 - 8 won't go: regroup from the thousands (5 becomes 4, hundreds 1 becomes 11): 11 - 8 = 3. Thousands: 4 - 2 = 2. Step 3: 5,203 - 2,847 = 2,356. Check by adding: 2,356 + 2,847 = 5,203. Model both ways, side by side: the column grid with the regrouping written above each digit. A zero in the way is not a dead end - you trade from the nearest place that HAS something, one step at a time.",
  selfExplanation: {
    prompt: "In 5,203, why did the tens column pass through 10 and end at 9?",
    choices: [
      "The tens received 10 from the hundreds, then gave 1 ten (10 ones) to the ones column",
      "Zeros can be ignored in subtraction",
    ],
    answer: "The tens received 10 from the hundreds, then gave 1 ten (10 ones) to the ones column",
  },
  paired: "7,004 - 3,658 = 3,346 (ones: regroup chain thousands to hundreds to tens to ones: 14 - 8 = 6; tens 9 - 5 = 4; hundreds 9 - 6 = 3; thousands 6 - 3 = 3; check: 3,346 + 3,658 = 7,004)",
  faded: "\"6,020 - 1,485: ones 10 - 5 = 5; tens 1 - 8 won't go, regroup from hundreds (0 is empty, go to thousands: thousands 6 becomes 5, hundreds 0 becomes 10 then 9, tens 1 becomes 11): 11 - 8 = 3; hundreds 9 - 4 = ___; thousands 5 - 1 = ___.\" -> 5; 4 - total 4,535",
  visuals: {
    workedExample: {
      kind: "placeValue", variant: "algorithm",
      algorithm: { op: "sub", top: "5203", bottom: "2847", digitOverrides: { 0: "13", 1: "9", 2: "11", 3: "4" }, result: "2356" },
      caption: "A zero in the way is not a dead end: trade from the nearest place that has something — thousands → hundreds → tens → ones — one step at a time.",
    },
    paired: {
      kind: "placeValue", variant: "algorithm",
      algorithm: { op: "sub", top: "7004", bottom: "3658", digitOverrides: { 0: "14", 1: "9", 2: "9", 3: "6" }, result: "3346" },
      caption: "The trade chain runs through both zeros. Check by adding: 3,346 + 3,658 = 7,004.",
    },
  },
};

export const U01L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "8,462 - 3,275 = ___",
    answer: "5,187",
    hints: [
      "Which column refuses first, and where does its trade come from?",
      "Ones: regroup, 12 - 5 = 7. Tens: 5 - 7 won't go - regroup again.",
      "Tens 15 - 7 = 8; hundreds 3 - 2 = 1 (after the trade); thousands 8 - 3 = 5: 5,187. Check: 5,187 + 3,275 = 8,462.",
    ],
    wrongFeedback:
      "Swapping a column to 5 - 2 instead of regrouping manufactures value in the ones column. Regroup twice: ones 12 - 5 = 7 after trading from the tens, then tens 15 - 7 = 8 after trading from the hundreds; hundreds 3 - 2 = 1 and thousands 8 - 3 = 5, so 8,462 - 3,275 = 5,187.",
  },
  {
    n: 2, type: "short",
    question: "6,000 - 2,438 = ___",
    answer: "3,562",
    hints: [
      "Three zeros in a row - where does the FIRST trade come from?",
      "Thousands lend down the chain: ones become 10, tens 9, hundreds 9, thousands 5.",
      "Ones 10 - 8 = 2; tens 9 - 3 = 6; hundreds 9 - 4 = 5; thousands 5 - 2 = 3: 3,562.",
    ],
    wrongFeedback:
      "A zero column is not empty of value - it is a hallway. Trade from the nearest non-zero place, one step at a time, and leave 9s behind you as you pass.",
  },
  {
    n: 3, type: "mc",
    question: "9,105 - 4,678 =",
    choices: ["4,427", "4,437", "4,527", "5,427"], answer: "4,427",
    hints: [
      "Estimate first: 9,100 - 4,700 is about 4,400 - which choices survive?",
      "Ones: 15 - 8 = 7 (chain through the zero); tens: 9 - 7 = 2; hundreds: 10 - 6 = 4 after regrouping; thousands: 8 - 4 = 4.",
      "4,427. Check by adding: 4,427 + 4,678 = 9,105.",
    ],
    wrongFeedback:
      "The tempting slips here all come from the zero in the tens column - stopping the trade chain early leaves the tens at the wrong value. Run the chain through: ones 15 - 8 = 7, tens 9 - 7 = 2, hundreds 10 - 6 = 4 after trading from the thousands, thousands 8 - 4 = 4, so 9,105 - 4,678 = 4,427.",
  },
  {
    n: 4, type: "short",
    question: "$75.50 - $28.95 = ___",
    answer: "$46.55", accept: ["46.55"],
    hints: [
      "Align what, before anything else?",
      "Hundredths: 0 - 5 won't go - trade from the tenths: 10 - 5 = 5. Tenths: 4 - 9 won't go either - keep trading left.",
      "Tenths 14 - 9 = 5; ones 14 - 8 = 6 after the chain; tens 6 - 2 = 4: $46.55. Check: 46.55 + 28.95 = 75.50.",
    ],
    wrongFeedback:
      "Stopping after the first trade leaves the tenths column still unable to subtract 9. Keep trading left: hundredths 10 - 5 = 5, tenths 14 - 9 = 5 after trading from the ones, ones 14 - 8 = 6 after trading from the tens, tens 6 - 2 = 4, so $75.50 - $28.95 = $46.55.",
  },
  {
    n: 5, type: "short",
    question: "A water tank holds 4,500 L. During the day, 1,876 L are used. How many litres remain in the tank?",
    answer: "2,624 L", accept: ["2,624", "2624"],
    hints: [
      "\"Remain\" signals which operation - and set up the columns before computing.",
      "Ones: 0 - 6 starts the regrouping chain through both zeros.",
      "Ones 10 - 6 = 4; tens 9 - 7 = 2; hundreds 4 - 8 needs a regroup: 14 - 8 = 6; thousands 3 - 1 = 2: 2,624 L.",
    ],
    wrongFeedback:
      "Treating the two zeros as if there is nothing to trade from stops the subtraction in the ones column. Trade through them: ones 10 - 6 = 4, tens 9 - 7 = 2, hundreds 14 - 8 = 6 after trading from the thousands, thousands 3 - 1 = 2, so 4,500 - 1,876 = 2,624 L.",
  },
  {
    n: 6, type: "mc",
    question: "You buy an item for $37.45 and pay with a $50 bill. How much change do you get?",
    choices: ["$12.55", "$13.55", "$12.45", "$22.55"], answer: "$12.55",
    hints: [
      "Change = amount paid - price. Write 50 as 50.00 and align.",
      "Hundredths: 10 - 5 = 5; tenths: 9 - 4 = 5; ones: 9 - 7 = 2; tens: 4 - 3 = 1.",
      "Change is $12.55. ($13.55 is the classic \"counted the dollar wrong\" slip; checking 12.55 + 37.45 = 50.00 proves it.)",
    ],
    wrongFeedback:
      "Line up the decimal points first: dollars under dollars, cents under cents. 50 must be written as 50.00 before the change can be computed.",
  },
  {
    n: 7, type: "short",
    question: "8.3 m - 2.75 m = ___",
    answer: "5.55 m", accept: ["5.55"],
    hints: [
      "8.3 needs a hundredths digit before you start - write it as what?",
      "Align points: 8.30 - 2.75; hundredths 10 - 5 = 5 after a trade.",
      "Tenths 12 - 7 = 5 after the next trade; ones 7 - 2 = 5: 5.55 m.",
    ],
    wrongFeedback:
      "Writing 8.3 without its hundredths digit lets 2.75 line up in the wrong places. Write it as 8.30 and align the points: hundredths 10 - 5 = 5 after a trade, tenths 12 - 7 = 5 after the next trade, ones 7 - 2 = 5, so 8.3 m - 2.75 m = 5.55 m.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sue computes 4,032 - 1,574 and gets 3,542. Find Sue's method mistake and write the correct difference.",
    answer: "2,458",
    hints: [
      "Quick size check: 4,032 - 1,574 should be LESS than 4,032 - 1,500 = 2,532. Is 3,542 even possible?",
      "Look at Sue's ones column: she did 4 - 2 because 2 - 4 \"won't go.\" What SHOULD happen when a column won't go?",
      "Regroup properly: ones 12 - 4 = 8; tens 12 - 7 = 5 (after trades); hundreds 9 - 5 = 4; thousands 3 - 1 = 2: 2,458.",
    ],
    wrongFeedback:
      "Subtraction is not digit-by-digit in whichever order fits. When a column won't go, you REGROUP - trade 1 from the place on the left for 10 of the place you need. Your method made the answer bigger than the starting number minus a rough estimate allows.",
  },
  {
    n: 9, type: "short",
    question: "A stadium has 12,500 seats. For tonight's game, 9,875 tickets were sold. How many seats are still available?",
    answer: "2,625 seats", accept: ["2,625", "2625"],
    hints: [
      "Available = total - sold. Estimate: 12,500 - 10,000 is about 2,500, so expect something a little above that.",
      "Ones: 0 - 5 starts the chain through the zeros; tens end at 9, hundreds at 4 after trades.",
      "Ones 10 - 5 = 5; tens 9 - 7 = 2; hundreds 14 - 8 = 6; thousands 11 - 9 = 2: 2,625 seats.",
    ],
    wrongFeedback:
      "An answer far above about 2,500 means a trade was skipped or a column was swapped instead of regrouped. Run the chain: ones 10 - 5 = 5, tens 9 - 7 = 2, hundreds 14 - 8 = 6 after trading, thousands 11 - 9 = 2 after trading from the ten-thousands, so 12,500 - 9,875 = 2,625 seats.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - across the zeros, big",
    question: "30,000 - 17,856 = ___",
    answer: "12,144",
    hints: [
      "Check by size first: 30,000 - 18,000 = 12,000, so the answer is a little MORE than 12,000.",
      "Run the full chain: the 3 in ten-thousands lends down - ones become 10, tens 9, hundreds 9, thousands 9, ten-thousands 2.",
      "Ones 10 - 6 = 4; tens 9 - 5 = 4; hundreds 9 - 8 = 1; thousands 9 - 7 = 2; ten-thousands 2 - 1 = 1: 12,144. Check: 12,144 + 17,856 = 30,000.",
    ],
    wrongFeedback:
      "Four zeros in a row are a hallway, not a dead end - stopping the trade halfway leaves 9s out of the middle columns. Trade from the 3 in the ten-thousands all the way down: ones 10 - 6 = 4, tens 9 - 5 = 4, hundreds 9 - 8 = 1, thousands 9 - 7 = 2, ten-thousands 2 - 1 = 1, so 30,000 - 17,856 = 12,144.",
  },
];

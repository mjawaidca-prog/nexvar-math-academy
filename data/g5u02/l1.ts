// Lesson G5U02 L1 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U02L1_GOAL =
  "I can add whole numbers and decimals up to 1,000,000 with the standard algorithm - aligning places, regrouping when a column reaches ten, and estimating first to check that my sum is reasonable.";

export const G5U02L1_VOCAB = [
  { term: "Standard algorithm", def: "the conventional column procedure: align the places, add right to left, regroup when needed. It works for any size of number, which is why the curriculum names it." },
  { term: "Align", def: "to line up digits of the same place value in columns; with decimals, lining up the decimal points aligns everything." },
  { term: "Regroup", def: "to trade 10 of one place for 1 of the next place left (also called carrying in addition)." },
  { term: "Sum", def: "the result of an addition." },
];

export const G5U02L1_TEACHING = {
  workedExample:
    "268,415 + 437,286. Step 1 (estimate first): 268,000 + 437,000 is about 705,000. The sum should land near there. Step 2 (align): ones under ones, tens under tens, and so on, commas matching. Step 3 (add right to left, regrouping aloud): ones 5 + 6 = 11 - write 1, regroup 1 ten. Tens: 1 + 8 + 1 = 10 - write 0, regroup 1 hundred. Hundreds: 4 + 2 + 1 = 7. Thousands: 8 + 7 = 15 - write 5, regroup 1 ten-thousand. Ten-thousands: 6 + 3 + 1 = 10 - write 0, regroup 1 hundred-thousand. Hundred-thousands: 2 + 4 + 1 = 7. Step 4 (check): sum = 705,701 - the estimate said about 705,000. Reasonable. Say it plainly: regrouping is not a rule to memorize - 10 ones really ARE 1 ten, so the trade never changes the value, it just moves it to the column where it belongs.",
  selfExplanation: {
    prompt: "When the ones column totals 11, we write 1 and regroup 1 because...",
    choices: [
      "11 ones is the same value as 1 ten and 1 one - the trade keeps the total identical",
      "A column is only allowed one digit, by style",
      "Regrouping moves the extra ten into the answer's final digit",
    ],
    answer: "11 ones is the same value as 1 ten and 1 one - the trade keeps the total identical",
  },
  paired: "154,382 + 267,459 = ___ -> 421,841",
  faded:
    "\"375,908 + 248,376: ones 8 + 6 = 14 -> write 4, regroup 1; tens 0 + 7 + 1 = 8; hundreds 9 + 3 = 12 -> write 2, regroup 1; thousands 5 + 8 + 1 = 14 -> write 4, regroup 1; ten-thousands 7 + 4 + 1 = 12 -> write 2, regroup 1; hundred-thousands 3 + 2 + 1 = ___ hundred-thousands\" -> 6 (sum 624,284)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: {
        op: "add",
        top: "268415",
        bottom: "437286",
        carriesAbove: { 1: 1, 2: 1, 4: 1, 5: 1 },
        result: "705701",
      },
      caption:
        "268,415 + 437,286 in columns, estimate about 705,000 beside it. Ones 5 + 6 = 11 — write 1, regroup 1 ten; the carried 1s above the tens, hundreds, ten-thousands and hundred-thousands columns are the four trades. Sum: 705,701 — the estimate agrees.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: {
        op: "add",
        top: "154382",
        bottom: "267459",
        carriesAbove: { 1: 1, 2: 1, 4: 1, 5: 1 },
        result: "421841",
      },
      caption:
        "154,382 + 267,459: ones and tens both regroup, then thousands and ten-thousands. Four carried 1s, and the rows assemble to 421,841.",
    } satisfies VisualSpec,
  },
};

export const G5U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "374,526 + 258,349 = ___",
    answer: "632,875", accept: ["632875"],
    hints: [
      "Estimate first: round both addends to the nearest thousand - near what should the sum land?",
      "Add right to left. The ones (6 + 9 = 15), thousands (4 + 8 = 12) and ten-thousands (7 + 5 + 1 = 13) columns regroup; watch the carried 1s as they land.",
      "Column sums with trades give the digits 6, 3, 2, 8, 7, 5 from the left - assemble them and compare with your estimate (about 633,000).",
    ],
    wrongFeedback:
      "Add right to left and announce every trade: ones 6 + 9 = 15, thousands 4 + 8 = 12, ten-thousands 7 + 5 + 1 = 13. A missed regroup in any of those columns shrinks the sum - check it against the estimate, about 633,000.",
  },
  {
    n: 2, type: "short",
    question: "45.72 + 128.6 = ___",
    answer: "174.32",
    hints: [
      "Align the points. Which number needs an annexed zero so both show hundredths?",
      "45.72 + 128.60. Hundredths 2 + 0; tenths 7 + 6 = 13 - regroup into the ones.",
      "Finish the ones and tens columns with the regrouped 1 included, then place the point straight below the aligned points.",
    ],
    wrongFeedback:
      "Align the points and annex: 45.72 + 128.60. If your answer slid a place, the 6 was probably added in the wrong column - 128.6 is 128 ones and 6 TENTHS, not 6 hundredths.",
  },
  {
    n: 3, type: "mc",
    question: "6.4 + 0.285 = ___",
    choices: ["6.685", "6.325", "9.25", "6.69"], answer: "6.685",
    hints: [
      "Estimate: 6.4 + 0.285 is a little more than 6.4 and nowhere near 9 - which options die immediately?",
      "Align and annex: 6.400 + 0.285. Add thousandths, hundredths, tenths column by column.",
      "Option B is what you get if the 4 slides into the hundredths column (adding 6.04 + 0.285). Add the correctly aligned columns and match.",
    ],
    wrongFeedback:
      "Annex before you add: 6.400 + 0.285 = 6.685. Option B, 6.325, comes from sliding the 4 into the hundredths column; option C forgets the decimal point's size entirely - the sum must sit just above 6.4.",
  },
  {
    n: 4, type: "short",
    question: "462,517 + 189,384 = ___",
    answer: "651,901", accept: ["651901"],
    hints: [
      "Estimate: 463,000 + 189,000 is about 652,000. Keep it beside you.",
      "Four columns regroup: ones (7 + 4 = 11), tens (1 + 8 + 1 = 10), thousands (2 + 9 = 11) and ten-thousands (6 + 8 + 1 = 15). Work right to left, announcing each trade.",
      "The hundred-thousands column is 4 + 1 plus the regrouped 1 from the ten-thousands - write the six digits in order and check against the estimate.",
    ],
    wrongFeedback:
      "Four columns regroup here - ones, tens, thousands and ten-thousands. Work right to left, feeding each regrouped 1 into the next column BEFORE summing it, and check the total against the estimate, about 652,000.",
  },
  {
    n: 5, type: "short",
    question: "A laptop costs $1,299.99 and a carrying case costs $45.50. What is the total cost?",
    answer: "$1,345.49", accept: ["1,345.49", "1345.49", "$1345.49"],
    hints: [
      "Total cost - add or subtract? Estimate the total first (about $1,300 + $50).",
      "Align the points: 1,299.99 + 45.50. Hundredths 9 + 0; tenths 9 + 5 = 14 - regroup.",
      "Carry the regrouped dollar through the ones column (9 + 5 + 1) and finish the thousands; write the total with $ and two decimal places.",
    ],
    wrongFeedback:
      "Align the points: 1,299.99 + 45.50. The tenths regroup (9 + 5 = 14) carries a whole dollar into the ones column - if your total is a dollar short, that carry was dropped.",
  },
  {
    n: 6, type: "short",
    question: "A fair welcomed 236,580 visitors last year and 198,742 visitors this year. How many visitors is that in the two years combined?",
    answer: "435,322", accept: ["435322"],
    hints: [
      "\"Combined\" means join the two counts - which operation? Estimate first.",
      "Align by place: the regrouping columns are ones (0 + 2 stays), tens (8 + 4), hundreds (5 + 7), thousands (6 + 8), ten-thousands (3 + 9).",
      "Work right to left through the trades and write the total; check it sits near 437,000.",
    ],
    wrongFeedback:
      "'Combined' means add. The trades run through the tens, hundreds, thousands and ten-thousands columns - a sum near 435,000 is expected; one near 425,000 or 445,000 points to a dropped or doubled regroup.",
  },
  {
    n: 7, type: "short",
    question: "8.375 + 0.46 + 12 = ___",
    answer: "20.835",
    hints: [
      "Three addends - write 12 with decimal places so all three align: 12.000. And 0.46 needs a third decimal place too.",
      "Aligned: 8.375 + 0.460 + 12.000. Add thousandths (5), hundredths (7 + 6 = 13 - regroup), tenths.",
      "Finish the tenths and ones columns including the regrouped tenth, and write the sum.",
    ],
    wrongFeedback:
      "Write all three addends in thousandths: 8.375 + 0.460 + 12.000. The hundredths regroup (7 + 6 = 13) feeds the tenths column - leaving 12 as a whole number at the side breaks the alignment.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia adds 5.8 + 0.375 and gets 0.935. She explains: \"I lined up the last digits - the 8 under the 5 - and added.\" Find Mia's mistake and give the correct sum.",
    answer: "6.175", accept: ["Mia aligned the last digits instead of the decimal points, so she actually added 0.58 + 0.375 = 0.935. Aligning the points and annexing zeros (5.800 + 0.375) gives the correct sum, 6.175. Her estimate should have caught it: 5.8 + 0.375 must be MORE than 5.8, and 0.935 is less."],
    hints: [
      "Quick estimate: can 5.8 + 0.375 be less than 5.8?",
      "Mia's alignment slid 5.8 two places right - what number did she really add to 0.375?",
      "Rebuild the addition with the points aligned and 5.8 annexed to thousandths, then add the columns.",
    ],
    wrongFeedback:
      "The last digits line up only when the decimal points do. Align the points and annex zeros - then every column holds one place value, and this becomes the whole-number addition you already know.",
  },
  {
    n: 9, type: "short",
    question: "A hiking trail is 4.65 km long. After finishing it, Sam walks 2.8 km more on a side trail. How far did Sam walk in total?",
    answer: "7.45 km", accept: ["7.45"],
    hints: [
      "Total distance - which operation? Estimate: about 5 + 3.",
      "Annex: 4.65 + 2.80. Tenths 6 + 8 = 14 - regroup a whole kilometre.",
      "Add the ones with the regrouped 1 and write the distance with its unit.",
    ],
    wrongFeedback:
      "Annex to hundredths: 4.65 + 2.80. Tenths 6 + 8 = 14 regroups a whole kilometre into the ones - the answer is 7.45 km, not 6.45 or 7.35.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "496,875 + 378,496 = ___",
    answer: "875,371", accept: ["875371"],
    hints: [
      "Estimate first: 497,000 + 378,000 is about 875,000. Then scan the columns - how many of them will regroup?",
      "Ones 5 + 6, tens 7 + 9, hundreds 8 + 4, thousands 6 + 8, ten-thousands 9 + 7: five consecutive regroups, each feeding the next column.",
      "Run the chain right to left, adding each regrouped 1 into the next column before summing it, and finish with the hundred-thousands (4 + 3 + 1).",
    ],
    wrongFeedback:
      "Five columns regroup in a row here - that is where sums shrink. Run the chain right to left, adding each regrouped 1 into the next column BEFORE you sum it, and finish with 4 + 3 + 1 in the hundred-thousands: 875,371.",
  },
];

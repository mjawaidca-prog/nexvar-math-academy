// Lesson G5U02 L2 - transcribed from curriculum/content/G5U02-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U02L2_GOAL =
  "I can subtract whole numbers and decimals within 1,000,000 with the standard algorithm - regrouping across zeros when I must - and check every difference by adding it back.";

export const G5U02L2_VOCAB = [
  { term: "Difference", def: "the result of a subtraction." },
  { term: "Regroup (borrowing)", def: "in subtraction, trading 1 of a place for 10 of the place to its right so a column has enough to subtract." },
  { term: "Align", def: "to line up digits of the same place value; with decimals, the decimal points line up first." },
  { term: "Inverse check", def: "using the opposite operation to test an answer: difference + subtracted number must rebuild the starting number." },
];

export const G5U02L2_TEACHING = {
  workedExample:
    "600,000 - 274,836. Step 1 (estimate): 600,000 - 275,000 is about 325,000. Step 2 (start at the ones): ones 0 - 6 won't go. The tens, hundreds, thousands and ten-thousands are all 0 - nobody can lend until the chain reaches the 6. Step 3 (run the chain): 6 hundred-thousands -> 5, lending 10 ten-thousands; one of those becomes 9 after lending 10 thousands onward; the chain continues until the number reads 5 | 9 | 9 | 9 | 9 | 10. Now subtract: ones 10 - 6 = 4; tens 9 - 3 = 6; hundreds 9 - 8 = 1; thousands 9 - 4 = 5; ten-thousands 9 - 7 = 2; hundred-thousands 5 - 2 = 3. Step 4: difference = 325,164. Inverse check: 325,164 + 274,836 = 600,000, and the estimate agrees.",
  selfExplanation: {
    prompt: "Zeros in the middle become 9s during regrouping because...",
    choices: [
      "Each zero place keeps 9 for itself and passes 10 of the next smaller place down the chain",
      "9 is the borrowing digit by rule",
      "A zero in the middle is treated as a 9 from the start",
    ],
    answer: "Each zero place keeps 9 for itself and passes 10 of the next smaller place down the chain",
  },
  paired: "500,000 - 186,742 = ___ -> 313,258",
  faded:
    "\"400,000 - 123,579: after the chain, the columns read 3 | 9 | 9 | 9 | 9 | 10; subtracting gives 2 | 7 | 6 | 4 | 2 | ___\" -> 1 (difference 276,421)",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: {
        op: "sub",
        top: "600000",
        bottom: "274836",
        digitOverrides: { 0: "10", 1: "9", 2: "9", 3: "9", 4: "9", 5: "5" },
        result: "325164",
      },
      caption:
        "600,000 − 274,836 after the regrouping chain: the top number reads 5 | 9 | 9 | 9 | 9 | 10 — each zero kept 9 and passed 10 down the chain. Difference: 325,164, and 325,164 + 274,836 rebuilds 600,000.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "algorithm",
      algorithm: {
        op: "sub",
        top: "500000",
        bottom: "186742",
        digitOverrides: { 0: "10", 1: "9", 2: "9", 3: "9", 4: "9", 5: "4" },
        result: "313258",
      },
      caption:
        "500,000 − 186,742: the chain turns the top into 4 | 9 | 9 | 9 | 9 | 10 before any column is subtracted. Difference: 313,258.",
    } satisfies VisualSpec,
  },
};

export const G5U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "852,407 - 436,218 = ___",
    answer: "416,189", accept: ["416189"],
    hints: [
      "Estimate: 852,000 - 436,000 is about 416,000. Then find the columns where the top digit is smaller than the bottom digit.",
      "Regrouping is needed at the ones (7 - 8 won't go; the tens holds 0, so the chain runs back to the hundreds) and again at the thousands (2 - 6 won't go). Work slowly, one column at a time.",
      "Run each column with its regrouped values, then inverse-check by adding your difference to 436,218.",
    ],
    wrongFeedback:
      "Two chains hide here: the ones column borrows through the empty tens from the hundreds, and the thousands column borrows again. Inverse-check at the end: your difference + 436,218 must rebuild 852,407.",
  },
  {
    n: 2, type: "short",
    question: "30.5 - 12.75 = ___",
    answer: "17.75",
    hints: [
      "Annex so both numbers show hundredths: 30.50 - 12.75. Estimate: about 31 - 13 = 18.",
      "Hundredths 0 - 5 won't go - regroup from the tenths (5 becomes 4, hundredths becomes 10). Tenths then reads 4 - 7 - regroup again from the ones.",
      "After the full chain (the ones place itself must borrow from the tens), the top number reads: tens 2, ones 9, tenths 14, hundredths 10. Subtract each column from those values, then inverse-check with 12.75.",
    ],
    wrongFeedback:
      "Annex to hundredths: 30.50 - 12.75. The chain runs hundredths <- tenths <- ones <- tens, so the top reads tens 2, ones 9, tenths 14, hundredths 10 before you subtract. Any column subtracted from its ORIGINAL digit gives a wrong difference.",
  },
  {
    n: 3, type: "mc",
    question: "9 - 3.485 = ___",
    choices: ["5.515", "6.515", "5.485", "6.485"], answer: "5.515",
    hints: [
      "Write 9 in decimal form with thousandths so the columns exist: 9.000. Estimate: 9 - 3.5 is about 5.5 - which options are already dead?",
      "The regrouping chain runs from the ones through tenths and hundredths to the thousandths.",
      "C steals the 485 without regrouping the ones place correctly (9 - 3 = 6 belongs to option B/D thinking). Subtract 9.000 - 3.485 column by column and match.",
    ],
    wrongFeedback:
      "Write the 9 as 9.000 and run the chain: every decimal column borrows from its left neighbour. Options B and D keep 6 ones - they subtracted 3 from 9 without paying for the thousandths the chain borrowed.",
  },
  {
    n: 4, type: "short",
    question: "700,000 - 245,836 = ___",
    answer: "454,164", accept: ["454164"],
    hints: [
      "Five zeros in a row - where does the regrouping chain have to start? Estimate: about 700,000 - 246,000 = 454,000.",
      "The chain turns 700,000 into 6 | 9 | 9 | 9 | 9 | 10 before a single subtraction happens.",
      "Subtract each column from its regrouped value, then inverse-check: your answer + 245,836 must rebuild 700,000.",
    ],
    wrongFeedback:
      "Five zeros means one long chain: 700,000 becomes 6 | 9 | 9 | 9 | 9 | 10 before any subtracting happens. Subtract from the REGROUPED digits, then inverse-check: 454,164 + 245,836 must rebuild 700,000.",
  },
  {
    n: 5, type: "short",
    question: "You pay for a bike that costs $187.65 with $250.00. How much change do you get?",
    answer: "$62.35", accept: ["62.35"],
    hints: [
      "Change = what you gave - what it cost. Write both amounts with cents aligned.",
      "250.00 - 187.65: hundredths 0 - 5 starts a regrouping chain through the tenths and ones.",
      "Subtract column by column, then inverse-check by adding your change to $187.65 - it must total $250.00.",
    ],
    wrongFeedback:
      "Change = 250.00 - 187.65. The hundredths start the chain (0 - 5 won't go) through the tenths and ones. Inverse-check: your change + $187.65 must total exactly $250.00.",
  },
  {
    n: 6, type: "short",
    question: "A warehouse held 745,000 kg of grain. It shipped out 268,475 kg. How much grain remains?",
    answer: "476,525 kg", accept: ["476,525", "476525", "476525 kg"],
    hints: [
      "\"Remains\" after shipping out - which operation? Estimate: 745,000 - 268,000 is about 477,000.",
      "Regrouping is needed at the ones (0 - 5, chain into the tens and hundreds), the thousands (4 - 8 after settling) and the ten-thousands. Work right to left.",
      "Finish the hundred-thousands column (7 - 2), then inverse-check against 745,000.",
    ],
    wrongFeedback:
      "'Remains' means subtract: 745,000 - 268,475. Regroup at the ones (through the zeros), the thousands and the ten-thousands, then inverse-check against 745,000.",
  },
  {
    n: 7, type: "short",
    question: "42.6 - 18.275 = ___",
    answer: "24.325",
    hints: [
      "Annex 42.6 to thousandths: 42.600. Estimate: 43 - 18 is about 25.",
      "Thousandths 0 - 5 and hundredths 0 - 7 both need the chain from the tenths: tenths 6 -> 5, hundredths 0 -> 9, thousandths 0 -> 10.",
      "Subtract the three decimal columns from those regrouped values, regroup once more at the ones (2 - 8 trades a ten), and inverse-check with 18.275.",
    ],
    wrongFeedback:
      "Annex to thousandths: 42.600 - 18.275. The tenths feed both small columns (6 -> 5, then 9 and 10), and the ones borrow once more. If your thousandths digit is 5, the chain stopped one step early.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar computes 7.3 - 2.75 and gets 5.45. He explains: \"In each column I subtracted the smaller digit from the bigger digit: 7 - 2 = 5, 7 - 3 = 4, 5 - 0 = 5.\" Find Omar's mistake and give the correct difference.",
    answer: "4.55", accept: ["Subtraction is not \"smaller from bigger\" column by column - the top number must stay on top, and columns that won't go must regroup. Annex: 7.30 - 2.75. Hundredths: 0 - 5 won't go, regroup -> 10 - 5 = 5. Tenths: 2 - 7 won't go (the tenths lent 1), regroup from the ones -> 12 - 7 = 5. Ones: 6 - 2 = 4. Correct difference: 4.55. Inverse check: 4.55 + 2.75 = 7.30."],
    hints: [
      "Omar's answer is BIGGER than a sensible estimate (7.3 - 2.75 is about 4.5). What does that tell you before any column work?",
      "His method flips columns whenever the top digit is smaller. Which columns did he flip?",
      "Redo it keeping 7.30 on top, regrouping at the hundredths and then at the tenths, and inverse-check your result.",
    ],
    wrongFeedback:
      "Subtraction has a direction - the top number stays on top. When a column won't go, you don't flip it; you regroup: trade 1 from the place on the left for 10 of this place. Flipping invents value that isn't there, which is why 5.45 was bigger than the estimate allows.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 3.5 L of juice. You pour out 1.275 L. How much juice is left in the jug?",
    answer: "2.225 L", accept: ["2.225"],
    hints: [
      "Left after pouring out - subtract. Annex 3.5 to thousandths first.",
      "3.500 - 1.275: the thousandths and hundredths columns both regroup through the chain from the tenths.",
      "Subtract, then inverse-check: your answer + 1.275 must equal 3.500.",
    ],
    wrongFeedback:
      "Annex: 3.500 - 1.275. Both small columns regroup through the tenths. Subtract, then inverse-check: your answer + 1.275 must give back 3.500.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "1,000,000 - 648,375 = ___",
    answer: "351,625", accept: ["351625"],
    hints: [
      "Estimate: 1,000,000 - 648,000 is about 352,000. Now look at the top number - six zeros must be fed by one regrouping chain from the millions digit.",
      "After the chain, the top reads 0 | 9 | 9 | 9 | 9 | 9 | 10 (millions lent down to nothing, every middle place holding 9).",
      "Subtract 648,375 column by column from the regrouped values, then inverse-check: your difference + 648,375 must rebuild exactly 1,000,000.",
    ],
    wrongFeedback:
      "A million minus a six-digit number stays in the hundred-thousands. Feed the chain from the millions digit until every zero place holds 9 and the ones hold 10, then subtract - and inverse-check: your answer + 648,375 must rebuild exactly 1,000,000. It gives 351,625.",
  },
];

// Lesson G5U06 L4 - transcribed from curriculum/content/G5U06-fraction-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U06L4_GOAL =
  "I can subtract mixed numbers with common denominators, by wholes and parts or by converting to improper fractions. When the fraction part is too small to subtract, I regroup - trading 1 whole for its parts without changing the amount - and I check by adding the answer back.";

export const G5U06L4_VOCAB = [
  { term: "Regroup", def: "trade 1 whole for denominator-many unit parts (3 1/4 becomes 2 5/4) so a subtraction becomes possible. The amount does not change; only its dress does. (Deepening the L3 term.)" },
  { term: "Trade", def: "the concrete move inside regrouping: hand over 1 whole, receive its parts in return." },
  { term: "Difference", def: "the result of a subtraction; check it by adding it back to the number subtracted. (Review from L2.)" },
  { term: "Improper fraction", def: "the conversion strategy's form: every mixed number can be unpacked into unit parts and subtracted as a single count. (Review from G5U05.)" },
];

export const G5U06L4_TEACHING = {
  workedExample:
    "4 5/7 - 2 2/7. Wholes and parts: wholes 4 - 2 = 2. Parts: 5/7 - 2/7 = 3/7. Difference: 2 3/7. Convert strategy: 4 5/7 = 33/7 and 2 2/7 = 16/7. 33/7 - 16/7 = 17/7 = 2 3/7. The strategies agree, as they must - and adding back checks it too: 2 3/7 + 2 2/7 = 4 5/7.\n\nWorked example - when the part is too small: 4 2/7 - 2 5/7. Step 1: Try the parts: 2/7 cannot give away 5/7 - the part we have is too small. Do NOT swap the parts; that would change the question. Step 2: Trade 1 whole for its parts. One whole is 7 sevenths, so 4 2/7 is the same amount as 3 9/7 (3 wholes left, and 2 + 7 = 9 sevenths). The amount did not change - only its dress. Step 3: Now subtract. Wholes: 3 - 2 = 1. Parts: 9/7 - 5/7 = 4/7. Difference: 1 4/7. Step 4: Check by adding back: 1 4/7 + 2 5/7 = 3 9/7 = 4 2/7 ✓ - the check lands on the starting amount. Model both ways: bars in sevenths with one whole bar re-cut into 7 sevenths, AND a number line in sevenths (extended to 5): start at 4 2/7, jump back 2 wholes, then back 5/7, land on 1 4/7. Say it plainly: regrouping is a trade, not a change - you hand over 1 whole and receive exactly its parts in return.",
  selfExplanation: {
    prompt: "Why do both strategies give 2 3/7?",
    choices: [
      "Both count the same starting amount and remove the same amount - only the grouping differs",
      "Converting changes the numbers, so the two strategies agreeing is a coincidence",
    ],
    answer: "Both count the same starting amount and remove the same amount - only the grouping differs",
  },
  paired: "3 1/5 - 1 3/5 -> trade: 3 1/5 = 2 6/5; wholes 1, parts 3/5 -> 1 3/5",
  faded:
    "\"5 2/9 - 2 7/9: the parts are too small, so trade first: 5 2/9 = 4 ___/9. Wholes: 4 - 2 = ___. Parts: ___/9 - 7/9 = ___/9. Difference: ___.\" -> 11; 2; 11; 4; 2 4/9",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "4 5/7 — whole", parts: 7, shaded: 7 }, { label: "whole", parts: 7, shaded: 7 }, { label: "whole", parts: 7, shaded: 7 }, { label: "whole", parts: 7, shaded: 7 }, { label: "4 5/7 — part", parts: 7, shaded: 5 }], line: { max: 5, divisions: 7, points: [{ at: { n: 33, d: 7 }, label: "4 5/7" }, { at: { n: 17, d: 7 }, label: "2 3/7", tone: "result" }], jumps: [{ from: { n: 33, d: 7 }, to: { n: 17, d: 7 }, label: "− 2 2/7" }] }, caption: "Start at 4 5/7 and jump back 2 wholes and 2 sevenths: 2 3/7 is left." } satisfies VisualSpec,
  },
};

export const G5U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5 4/6 - 2 1/6 = ___ (simplest form)",
    answer: "3 1/2",
    hints: [
      "Can the parts be subtracted directly? Compare 4/6 and 1/6.",
      "Wholes 5 - 2 on the bars; parts 4 sixths take away 1 sixth.",
      "Write the wholes and the leftover sixths, then simplify the fraction part by dividing by 3.",
    ],
    wrongFeedback:
      "No regrouping needed here - the parts are big enough. Subtract each column, then simplify 3/6 to 1/2.",
  },
  {
    n: 2, type: "short",
    question: "6 7/9 - 3 4/9 = ___ (simplest form)",
    answer: "3 1/3",
    hints: [
      "Wholes first, then ninths - is any trade needed?",
      "On the line in ninths (extended to 7), jump back 3 wholes, then 4 ninths.",
      "Write the landing amount and simplify its fraction part by dividing by 3.",
    ],
    wrongFeedback:
      "Wholes 3, parts 3/9 - and 3/9 is the unfinished form of 1/3.",
  },
  {
    n: 3, type: "mc",
    question: "4 2/3 - 1 1/3 = ?",
    choices: ["3 1/3", "3 1/6", "5 1/3", "3"], answer: "3 1/3",
    hints: [
      "Subtract the wholes, then the thirds - do the thirds behave?",
      "Wholes: 4 - 1. Parts on the bar: 2 thirds take away 1 third.",
      "Pick the option with the wholes total and exactly 1 third left. (Option C adds instead of subtracting; option D throws the fraction part away.)",
    ],
    wrongFeedback:
      "Wholes and parts are two separate subtractions: 4 - 1 wholes and 2/3 - 1/3.",
  },
  {
    n: 4, type: "short",
    question: "3 2/5 - 1 4/5 = ___",
    answer: "1 3/5",
    visual: { kind: "fraction", bars: [], line: { max: 4, divisions: 5, points: [{ at: { n: 17, d: 5 }, label: "3 2/5" }, { at: { n: 8, d: 5 }, label: "1 3/5", tone: "result" }], jumps: [{ from: { n: 17, d: 5 }, to: { n: 8, d: 5 }, label: "− 1 4/5" }] }, caption: "Back 1 whole, then back 4 more fifths — crossing the whole is what makes this one regroup." },
    hints: [
      "Try the parts: can 4/5 be taken from 2/5? What must happen first?",
      "Trade on the bar: 3 2/5 = 2 7/5. Now the parts are big enough - subtract wholes, then parts.",
      "Write the wholes left, then the fifths left over 5.",
    ],
    wrongFeedback:
      "2/5 cannot give away 4/5. Trade 1 whole for 5 fifths first: 3 2/5 is the same amount as 2 7/5.",
  },
  {
    n: 5, type: "short",
    question: "A rope is 5 1/2 m long. A piece 2 1/2 m long is cut off. How much rope is left? Solve by converting both lengths to improper fractions first.",
    answer: "3 m", accept: ["3"],
    hints: [
      "Unpack each length into halves: wholes x 2, plus the part.",
      "5 1/2 = 11/2 and 2 1/2 = 5/2 - count the halves that remain.",
      "The remaining halves group into whole metres - write the leftover length.",
    ],
    wrongFeedback:
      "In halves: 11/2 - 5/2 = 6/2 = 3 whole metres. (Wholes-and-parts agrees: 5 - 2 wholes, 1/2 - 1/2 = 0 parts.)",
  },
  {
    n: 6, type: "short",
    question: "7 1/8 - 2 5/8 = ___ (simplest form)",
    answer: "4 1/2",
    hints: [
      "Compare the parts: 1/8 against 5/8 - what must happen before subtracting?",
      "Trade: 7 1/8 = 6 9/8 on the bar. Subtract the wholes, then the eighths.",
      "Write the result, then simplify the fraction part by dividing by 4.",
    ],
    wrongFeedback:
      "Trade first: one of the 7 wholes becomes 8 eighths, giving 6 9/8. Then 9 - 5 eighths, and simplify.",
  },
  {
    n: 7, type: "short",
    question: "4 - 1 3/4 = ___",
    answer: "2 1/4",
    hints: [
      "The start is a whole number with no fraction part - rewrite it as a mixed number in quarters first.",
      "4 = 3 4/4 on the bar. Now subtract wholes, then parts.",
      "Write the wholes left and the quarters left over 4.",
    ],
    wrongFeedback:
      "Give the 4 a fraction part to work with: trade one whole, 4 = 3 4/4, then subtract.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leah computes 5 1/6 - 2 5/6 like this: \"Wholes: 5 - 2 = 3. Parts: 5/6 - 1/6 = 4/6. Answer: 3 4/6.\" Find Leah's mistake and write the correct difference in simplest form.",
    answer: "2 1/3", accept: ["Leah subtracted the fraction parts smaller-from-larger (she flipped them) instead of regrouping. 1/6 cannot give away 5/6, so trade: 5 1/6 = 4 7/6; 4 7/6 - 2 5/6 = 2 2/6 = 2 1/3.", "2 2/6 = 2 1/3"],
    hints: [
      "Look at the parts job Leah faced: 1/6 - 5/6. What did she do instead of facing it?",
      "Trade on the bar: move 1 whole from the 5 into the parts - the start becomes 4 wholes and 7 sixths. Now subtract.",
      "Write the wholes left and the sixths left, then simplify the fraction part by dividing by 2.",
    ],
    wrongFeedback:
      "Flipping the parts changes the question. When the part is too small, the fix is a trade - 1 whole for 6 sixths - never a swap.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 3 3/4 L of water. 1 1/4 L is poured out. How much water is left in the jug? Give the answer in simplest form.",
    answer: "2 1/2 L", accept: ["2 1/2"],
    hints: [
      "Left = start minus poured - can the parts be subtracted directly?",
      "Wholes 3 - 1; parts on the bar in quarters: 3 quarters take away 1 quarter.",
      "Write the amount left, then simplify the fraction part by dividing by 2.",
    ],
    wrongFeedback:
      "Subtract wholes, then parts: 2 wholes and 2/4 L. Stop and compare: 2/4 simplifies to 1/2 - finish the form.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Subtract: 6 2/9 - 2 7/9. Give the difference in simplest form.",
    answer: "3 4/9", accept: ["3 4/9. Check: 3 4/9 + 2 7/9 = 5 11/9 = 6 2/9"],
    hints: [
      "Compare the parts: 2/9 against 7/9. What trade is needed before anything is subtracted?",
      "Trade: 6 2/9 = 5 11/9. Subtract wholes, then ninths, on the bars.",
      "For the check, add your difference to 2 7/9: the parts should overflow by exactly the whole you traded, landing back on the start.",
    ],
    wrongFeedback:
      "If the check does not rebuild 6 2/9, recount the trade: 1 whole is 9 ninths, so 6 2/9 trades to 5 11/9 - not 5 9/9 or 6 11/9.",
  },
];

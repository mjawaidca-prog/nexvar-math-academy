// Lesson G4U04 L5 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";

export const G4U04L5_GOAL =
  "I can estimate a product by rounding the 3-digit number to a friendly number, estimate a quotient using a compatible number, and use my estimate to judge whether a calculated answer is reasonable.";

export const G4U04L5_VOCAB = [
  { term: "Estimate", def: "a smart, quick calculation with friendlier numbers that tells you about how big the answer should be. 312 x 4 is about 300 x 4 = 1,200." },
  { term: "Compatible number", def: "a number close to the real one that divides (or multiplies) cleanly: for 642 / 8, use 640 because 640 / 8 = 80 exactly." },
  { term: "Reasonable", def: "an answer is reasonable if it lands close to the estimate. 1,248 is reasonable for 312 x 4; 248 is not." },
];

export const G4U04L5_TEACHING = {
  workedExample:
    "Estimate 312 x 4. Step 1: Round the 3-digit number to the nearest hundred: 312 -> 300. Step 2: Multiply the friendly numbers: 300 x 4 = 1,200. So 312 x 4 is about 1,200. The exact product (L3 algorithm) is 1,248 - close to the estimate, so it is reasonable. An answer of 248 would fail the estimate instantly: it is not even in the right neighbourhood. The estimate is not the answer's replacement - it is the answer's BODYGUARD. It runs ahead and reports back what size of answer to expect.",
  selfExplanation: {
    prompt: "We round 312 to 300 (not up to 400) because...",
    choices: [
      "312 is closer to 300 - rounding to the NEAREST friendly number keeps the estimate honest",
      "Rounding down is always the rule",
    ],
    answer: "312 is closer to 300 - rounding to the NEAREST friendly number keeps the estimate honest",
  },
  paired: "Estimate, then compute: 287 x 3 -> estimate 300 x 3 = 900; exact: 861 - reasonable.",
  faded:
    "\"Estimate 518 x 6: 518 -> 500; 500 x 6 = ___. So the exact answer should be near ___.\" -> 3,000; 3,000 (exact product: 3,108)",
};

export const G4U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 409 x 3 by rounding 409 to the nearest hundred. Show the friendly multiplication.",
    answer: "400 x 3 = 1,200", accept: ["1,200", "About 1,200", "400 x 3 = 1,200 (exact product: 1,227)"],
    hints: [
      "Round 409 to the nearest hundred: is it closer to 400 or 500?",
      "Friendly multiplication: (rounded 409) x 3.",
      "400 x 3 uses the L1 pattern - 4 hundreds x 3 = 12 hundreds.",
    ],
    wrongFeedback:
      "409 rounds DOWN to 400 (it is closer to 400 than 500). Then the multiplication is a pattern fact from L1.",
  },
  {
    n: 2, type: "short",
    question: "Estimate 287 / 4 using a compatible number. Show the friendly division.",
    answer: "About 70 (280 / 4 = 70)", accept: ["About 70", "About 72 (288 / 4 = 72)"],
    hints: [
      "A compatible number for / 4 must be a multiple of 4, close to 287. What is 4 x 70?",
      "4 x 70 = 280 - close to 287 and clean.",
      "280 / 4 = 70, so the estimate is \"about\" that number.",
    ],
    wrongFeedback:
      "287 / 4 is not clean, so hunt near 287 for a multiple of 4: 280 works (4 x 70). 288 / 4 = 72 also earns the mark - it is a compatible number too.",
  },
  {
    n: 3, type: "mc",
    question: "The best estimate for 518 x 6 is:",
    choices: ["about 300", "about 3,000", "about 30,000", "about 500"], answer: "about 3,000",
    hints: [
      "Round 518 to the nearest hundred, then multiply by 6.",
      "500 x 6 - count the size: 5 hundreds x 6 = 30 hundreds.",
      "30 hundreds is 3,000. Match the size, not the digits, to a choice.",
    ],
    wrongFeedback:
      "Round 518 -> 500 and multiply by 6. Size check: a 3-digit number x 6 must be in the thousands. \"about 300\" and \"about 500\" forgot the x 6; \"about 30,000\" is ten times too big.",
  },
  {
    n: 4, type: "short",
    question: "Estimate 642 / 8 using a compatible number. Show the friendly division.",
    answer: "About 80 (640 / 8 = 80)", accept: ["About 80"],
    hints: [
      "Which numbers near 642 does 8 divide exactly? Test 640: 8 x 80 = ?",
      "8 x 80 = 640 exactly - 640 is compatible.",
      "640 / 8 = 80, so the estimate is \"about 80\" (the exact quotient is 80 r 2!).",
    ],
    wrongFeedback:
      "Do not stop at 600 / 8 (not clean). Slide from 642 to the nearest number 8 divides exactly: 640.",
  },
  {
    n: 5, type: "short",
    question: "A theatre has 198 seats in each of 4 sections. ABOUT how many seats does the theatre have? Estimate by rounding.",
    answer: "About 800 seats (200 x 4 = 800)", accept: ["About 800", "About 800 seats"],
    hints: [
      "\"About\" means estimate: round 198 first. Which hundred is it close to?",
      "200 x 4 - an L1 pattern fact.",
      "The estimate is 8 hundreds. (Exact: 792 - nicely close.)",
    ],
    wrongFeedback:
      "Round 198 up to 200 - it is much closer to 200 than to 100. The question asks for \"about,\" so the estimate IS the answer here.",
  },
  {
    n: 6, type: "short",
    question: "Estimate 795 / 9 using a compatible number. Show the friendly division.",
    answer: "About 90 (810 / 9 = 90)", accept: ["About 90", "About 88 (792 / 9 = 88)"],
    hints: [
      "You need a multiple of 9 near 795 that you can divide cleanly. 9 x 90 = ?",
      "9 x 90 = 810 - close to 795.",
      "810 / 9 = 90; the estimate is \"about 90\" (exact: 88 r 3).",
    ],
    wrongFeedback:
      "Multiples of 9 near 795: 720 (too far) and 810 (9 x 90) - 810 is the close, clean one. 792 / 9 = 88 also earns the mark.",
  },
  {
    n: 7, type: "mc",
    question: "The best estimate for 376 / 5 is:",
    choices: ["about 8", "about 75-80", "about 750", "about 40"], answer: "about 75-80",
    hints: [
      "Size sense first: 376 / 5 is less than 100 (5 x 100 = 500 > 376) and more than 50 (5 x 50 = 250). Which choice lives between 50 and 100?",
      "Compatible dividends: 375 (5 x 75) or 400 (5 x 80).",
      "Both estimates land in the same band - the choice that names that band is the answer.",
    ],
    wrongFeedback:
      "Compatible dividend: 375 or 400 - 375 / 5 = 75, 400 / 5 = 80. \"about 8\" is 10 times too small; \"about 750\" is 10 times too big - both are place-value slips the estimate exists to catch.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben computes 312 x 4 = 248 and says, \"That looks fine.\" Use an estimate to show Ben his answer cannot be right, then give the correct product.",
    answer: "1,248", accept: ["Estimate: 300 x 4 = 1,200. 248 is nowhere near 1,200 (it is smaller than 312 itself - impossible when multiplying by 4). Correct product: 1,248"],
    hints: [
      "Before touching Ben's steps: estimate 312 x 4 with rounding.",
      "300 x 4 = 1,200. Compare: is 248 anywhere near? Note 248 is even less than 312.",
      "Recompute exactly with partial products: 1,200 + 40 + 8 - the correct product is just above your estimate.",
    ],
    wrongFeedback:
      "An answer smaller than the starting number, after multiplying by 4, fails before any checking of steps. Estimate first, then recompute with partial products: 1,200 + 40 + 8.",
  },
  {
    n: 9, type: "short",
    question: "A rope 918 cm long is cut into 9 equal pieces. ABOUT how long is each piece? Estimate using a compatible number.",
    answer: "About 100 cm (900 / 9 = 100)", accept: ["About 100 cm", "About 100"],
    hints: [
      "A compatible dividend for / 9, close to 918: round down to the nearest clean hundred.",
      "900 / 9 = 100 exactly.",
      "So each piece is about 100 cm (exact division: 918 / 9 = 102).",
    ],
    wrongFeedback:
      "918 is close to 900, and 9 divides 900 cleanly. The exact division gives 102 - your estimate should sit right beside it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Estimate 587 x 5 by rounding. Then compute the exact product and say whether it is reasonable.",
    answer: "Estimate: 600 x 5 = 3,000. Exact: 2,935 - reasonable", accept: ["Estimate 3,000; exact 2,935; yes, reasonable", "3,000; 2,935; reasonable"],
    hints: [
      "Estimate first: round 587 to the nearest hundred and multiply by 5.",
      "Estimate: 600 x 5 = 3,000. Exact product by parts: 2,500 + 400 + 35.",
      "The exact product is 2,935 - compare it with 3,000 and say the reasonableness verdict out loud.",
    ],
    wrongFeedback:
      "Both halves required. Round 587 -> 600 first. For the exact product: 500 x 5 = 2,500, 80 x 5 = 400, 7 x 5 = 35; add the parts.",
  },
];

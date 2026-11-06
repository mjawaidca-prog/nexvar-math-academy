// Lesson G5U04 L3 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U04L3_GOAL =
  "I can divide a 3-digit number by a 1-digit number using the standard algorithm - sharing hundreds, then tens, then ones - and check my quotient by multiplying.";

export const G5U04L3_VOCAB = [
  { term: "Dividend", def: "the number being shared or grouped. In 672 / 4, the dividend is 672." },
  { term: "Divisor", def: "the number you divide by: the size of each group, or the number of groups. In 672 / 4, the divisor is 4." },
  { term: "Quotient", def: "the answer to a division. The quotient of 672 / 4 is 168." },
  { term: "Remainder", def: "what is left over when the sharing does not come out exact. (This lesson's divisions come out exact; remainders get their own lesson next.)" },
];

export const G5U04L3_TEACHING = {
  workedExample:
    "Compute 672 / 4. Step 1: Share the hundreds: 6 hundreds / 4 = 1 hundred each, with 2 hundreds left over. Write 1 in the hundreds place of the quotient. Unbundle the 2 leftover hundreds into 20 tens: now there are 20 + 7 = 27 tens. Step 2: Share the tens: 27 tens / 4 = 6 tens each, with 3 tens left over. Write 6 in the tens place. Unbundle the 3 leftover tens into 30 ones: now there are 30 + 2 = 32 ones. Step 3: Share the ones: 32 ones / 4 = 8 ones each, nothing left over. Write 8. Quotient: 168. Check by multiplying: 168 x 4 = 672. Say it plainly: the algorithm is fair sharing done in three rounds - big pieces first, leftovers unbundled into the next smaller place each time.",
  selfExplanation: {
    prompt: "After step 1, why do we work with 27 tens instead of just the 7 tens in 672?",
    choices: [
      "The 2 leftover hundreds are unbundled into 20 tens and join the 7 tens",
      "Because the 2 hundreds are carried into the tens column as 2 extra tens",
      "Because each leftover hundred becomes 2 tens, giving 4 tens to join the 7",
    ],
    answer: "The 2 leftover hundreds are unbundled into 20 tens and join the 7 tens",
  },
  paired: "Compute 945 / 5, then check by multiplying. -> Hundreds: 9 / 5 = 1 r 4, giving 45 tens; tens: 45 / 5 = 9 r 0, giving 5 ones; ones: 5 / 5 = 1. Quotient 189; check 189 x 5 = 945.",
  faded:
    "\"736 / 8: hundreds 7 / 8 = 0, so start with tens: 73 / 8 = 9 r 1; ones: 16 / 8 = ___. Quotient = ___\" -> 2; 92",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "672",
      highlightPlace: "hundreds",
      caption:
        "672 on the chart, hundreds ringed — the sharing starts with the biggest pieces. Six hundreds shared by 4 give 1 hundred each, and the 2 leftover hundreds are unbundled into 20 tens before the tens round: the quotient is 168, and 168 × 4 = 672 checks it.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "945",
      highlightPlace: "hundreds",
      caption:
        "945 on the chart: share the hundreds first (9 ÷ 5 = 1 r 4, and the leftovers become 45 tens), then the tens, then the ones. Quotient 189; check 189 × 5 = 945.",
    } satisfies VisualSpec,
  },
};

export const G5U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 936 / 3. Check by multiplying.",
    answer: "312", accept: ["312 (check 312 x 3 = 936)"],
    hints: [
      "Which place do you share first?",
      "Go digit by digit: 9 / 3, 3 / 3, 6 / 3.",
      "The quotient digits are 3, 1, 2 - multiply back to confirm.",
    ],
    wrongFeedback:
      "Each digit of 936 divides by 3 on its own here - share hundreds, tens, ones in order: 9 / 3, 3 / 3, 6 / 3. Then multiply your quotient by 3 to check.",
  },
  {
    n: 2, type: "short",
    question: "Compute 784 / 7. Check by multiplying.",
    answer: "112", accept: ["112 (check 112 x 7 = 784)"],
    hints: [
      "After the hundreds step, how many tens are you sharing?",
      "8 tens / 7 leaves 1 ten, which unbundles into 10 ones and joins the 4.",
      "14 / 7 = 2 completes the quotient: 112; check with x 7.",
    ],
    wrongFeedback:
      "Hundreds: 7 / 7 = 1. Tens: 8 / 7 = 1 r 1 - unbundle to 14 ones. Ones: 14 / 7 = 2. Now multiply 112 x 7 to prove it.",
  },
  {
    n: 3, type: "mc",
    question: "615 / 5 = ?",
    choices: ["103", "113", "123", "133"], answer: "123",
    hints: [
      "Do the division and compare with the options at the end.",
      "The trap is the tens step: it is 11 / 5, not 10 / 5.",
      "Steps give 1, then 2, then 3 - find the matching option.",
    ],
    wrongFeedback:
      "Work the middle step carefully: after the hundreds (6 / 5 = 1 r 1) you share 11 tens, not 10: 11 / 5 = 2 r 1. Then 15 ones / 5 = 3.",
  },
  {
    n: 4, type: "short",
    question: "Compute 954 / 6. Check by multiplying.",
    answer: "159", accept: ["159 (check 159 x 6 = 954)"],
    hints: [
      "What is left over after sharing the hundreds?",
      "3 hundreds unbundle to 30 tens, joining the 5 tens: 35 / 6 = 5 r 5.",
      "54 ones / 6 = 9; quotient 159; verify with x 6.",
    ],
    wrongFeedback:
      "Hundreds: 9 / 6 = 1 r 3, giving 35 tens. Tens: 35 / 6 = 5 r 5, giving 54 ones. Ones: 54 / 6 = 9. Multiply back: your quotient x 6 must give 954.",
  },
  {
    n: 5, type: "short",
    question: "A school splits 828 students equally into 4 houses. How many students are in each house?",
    answer: "207 students", accept: ["207"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "828",
      highlightPlace: "tens",
      caption:
        "828 on the chart with the tens digit ringed. After the hundreds round, only 2 tens face 4 houses — too few to share, so the quotient's tens digit is 0 and the 2 tens are unbundled into the ones round.",
    },
    hints: [
      "Which step of 828 / 4 needs a 0 in the quotient?",
      "The tens step: 2 / 4 cannot be shared, so write 0 and unbundle.",
      "Ones step is 28 / 4 = 7; quotient 207; verify 207 x 4.",
    ],
    wrongFeedback:
      "Watch the tens step: 2 tens cannot be shared among 4, so the quotient's tens digit is 0 - unbundle the 2 tens into 20 ones and share 28 ones.",
  },
  {
    n: 6, type: "short",
    question: "Compute 576 / 8. Check by multiplying.",
    answer: "72", accept: ["72 (check 72 x 8 = 576)"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "576",
      highlightPlace: "tens",
      caption:
        "576 on the chart with the tens ringed: the 5 hundreds cannot be shared among 8, so the sharing starts here, with 57 tens. The quotient will have two digits, not three.",
    },
    hints: [
      "Can the hundreds be shared among 8? What do you do instead?",
      "Start with 57 tens: 57 / 8 = 7 r 1.",
      "16 ones / 8 = 2; quotient 72; verify 72 x 8.",
    ],
    wrongFeedback:
      "5 hundreds cannot be shared among 8 - start at the tens: 57 / 8 = 7 r 1, then 16 ones / 8 = 2. The quotient has two digits this time.",
  },
  {
    n: 7, type: "short",
    question: "Compute 497 / 7. Check by multiplying.",
    answer: "71", accept: ["71 (check 71 x 7 = 497)"],
    hints: [
      "Where does the sharing start for 497 / 7?",
      "49 tens / 7 comes out exact.",
      "Then 7 ones / 7 = 1; quotient 71; verify 71 x 7.",
    ],
    wrongFeedback:
      "Start at the tens: 49 / 7 = 7 exactly, then the 7 ones / 7 = 1. Multiply 71 x 7 to confirm the dividend comes back.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom computes 735 / 5 and gets 107. Check his answer by multiplying, find his mistake, and give the correct quotient.",
    answer: "147", accept: ["Check: 107 x 5 = 535, not 735 - Tom is wrong. He shared 73 tens as \"10\" instead of 14 (73 / 5 = 14 r 3), losing the 4 tens. Correct quotient: 147 (147 x 5 = 735).", "Correct quotient 147"],
    hints: [
      "What is the multiplication check for a quotient? Multiply Tom's 107 by 5.",
      "535 is not 735. Now redo the tens step of the real division: 73 / 5.",
      "73 / 5 = 14 r 3, then 35 / 5 = 7 - the quotient is 147; verify 147 x 5.",
    ],
    wrongFeedback:
      "Start with the check: multiply 107 x 5. It does not give 735, so hunt in the tens step: what is 73 / 5, really?",
  },
  {
    n: 9, type: "short",
    question: "Eight workers share a bonus of $952 equally. How much does each worker get?",
    answer: "$119 each", accept: ["119", "$119"],
    hints: [
      "Write the division the story describes.",
      "Work the steps: 9 / 8, then 15 / 8, then 72 / 8.",
      "Quotient digits 1, 1, 9 - and the unit is dollars; verify with x 8.",
    ],
    wrongFeedback:
      "952 / 8: hundreds 9 / 8 = 1 r 1, giving 15 tens; tens 15 / 8 = 1 r 7, giving 72 ones; ones 72 / 8 = 9. Check by multiplying your answer by 8.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Compute 879 / 3 with the standard algorithm and prove it with a multiplication check.",
    answer: "293", accept: ["293 (check 293 x 3 = 879)"],
    hints: [
      "Plan the three steps before writing: hundreds, tens, ones.",
      "8 / 3 leaves 2; those hundreds unbundle into the tens step: 27 / 3.",
      "Quotient 293; the proof is 293 x 3 = 879.",
    ],
    wrongFeedback:
      "The quotient is the grade; the check is how you protect it. Share by place value: 8 / 3 = 2 r 2, giving 27 tens; 27 / 3 = 9, giving 9 ones; 9 / 3 = 3 - quotient 293. Run 293 x 3 before you trust it: it must rebuild 879.",
  },
];

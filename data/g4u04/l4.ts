// Lesson G4U04 L4 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U04L4_GOAL =
  "I can divide a 3-digit number by a 1-digit number one place at a time, write the quotient with a remainder when the sharing is not exact (like 41 r 4), and check every division by multiplying: quotient x divisor + remainder = the number I started with.";

export const G4U04L4_VOCAB = [
  { term: "Dividend", def: "the number being shared or split up. In 468 / 4, the dividend is 468." },
  { term: "Divisor", def: "the number of groups (or the size of each group). In 468 / 4, the divisor is 4." },
  { term: "Quotient", def: "the result of the division: how many in each group. In 468 / 4 = 117, the quotient is 117." },
  { term: "Remainder", def: "what is left over when the sharing cannot be finished exactly. In 250 / 6 = 41 r 4, the remainder is 4." },
];

export const G4U04L4_TEACHING = {
  workedExample:
    "468 / 4. Step 1 (hundreds): 4 hundreds / 4 = 1 hundred in each group. Write 1 in the hundreds place of the quotient. Step 2 (tens): 6 tens / 4 = 1 ten each, with 2 tens left over. Write 1 in the tens place. Trade the 2 leftover tens for 20 ones: now there are 20 + 8 = 28 ones. Step 3 (ones): 28 / 4 = 7. Write 7. Quotient: 117. Check by multiplying: 117 x 4 = 468 - division checked by its fact family. Say it plainly: long division is sharing by place value. Whatever a place cannot share gets TRADED down to the next place - never thrown away, never ignored.",
  selfExplanation: {
    prompt: "The 2 leftover tens became 28 ones because...",
    choices: [
      "Leftover tens are traded for ones (2 tens = 20 ones) and joined with the 8 ones before sharing",
      "We just write 28 because it works",
    ],
    answer: "Leftover tens are traded for ones (2 tens = 20 ones) and joined with the 8 ones before sharing",
  },
  paired: "525 / 5 -> hundreds: 5 / 5 = 1; tens: 2 / 5 cannot make a whole ten each - write 0, trade 2 tens with the 5 ones -> 25 ones; ones: 25 / 5 = 5 -> 105. (Notice the 0 in the quotient - it holds the tens place!)",
  faded:
    "\"693 / 3: hundreds 6 / 3 = 2; tens 9 / 3 = ___; ones 3 / 3 = 1. Quotient: ___.\" -> 3; 231",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "values",
      number: "468",
      showExpanded: true,
      caption: "Share place by place: 4 hundreds / 4 = 1 hundred each; 6 tens / 4 = 1 ten each with 2 tens traded down to make 28 ones; 28 / 4 = 7. Quotient: 117.",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "values",
      number: "525",
      highlightPlace: "tens",
      showExpanded: true,
      caption: "The tens place is the trap: 2 tens cannot make a whole ten each, so the quotient's tens digit is 0 — and the 2 tens trade down to make 25 ones. Quotient: 105.",
    } satisfies VisualSpec,
  },
};

export const G4U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "848 / 4 = ___",
    answer: "212",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "848",
      showExpanded: true,
      caption: "848 pulled apart: share the hundreds, then the tens, then the ones, each by 4: ?",
    },
    hints: [
      "Share place by place, starting at the hundreds: 8 / 4?",
      "Each place divides cleanly here: 8, then 4, then 8, each by 4.",
      "The quotient has three digits: 2, 1, 2 - check with 212 x 4.",
    ],
    wrongFeedback:
      "Place by place: 8 / 4 = 2; 4 / 4 = 1; 8 / 4 = 2. If you got 22, a place was skipped - 848 has three digits to share.",
  },
  {
    n: 2, type: "short",
    question: "735 / 5 = ___",
    answer: "147",
    hints: [
      "7 hundreds / 5 leaves a remainder - what do you do with leftover hundreds?",
      "Trade: 7 / 5 = 1 r 2 -> 23 tens; 23 / 5 = 4 r 3 -> 35 ones.",
      "35 / 5 = 7 finishes it: quotient 1, 4, 7. Multiply back to check.",
    ],
    wrongFeedback:
      "7 / 5 = 1 r 2 -> trade to 23 tens: 23 / 5 = 4 r 3 -> trade to 35 ones: 35 / 5 = 7. Check: 147 x 5 = 735.",
  },
  {
    n: 3, type: "mc",
    question: "612 / 3 =",
    choices: ["24", "204", "214", "240"], answer: "204",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "612",
      highlightPlace: "tens",
      showExpanded: true,
      caption: "Watch the highlighted tens place: 1 ten cannot be shared among 3, so it trades down — the quotient needs a 0 to hold this place: ?",
    },
    hints: [
      "Estimate: 612 / 3 is about 600 / 3 = 200. Which choices are near 200?",
      "The trap is the tens: 1 ten cannot be shared among 3 - the tens digit of the quotient is 0, and the ten trades down to make 12 ones.",
      "6 / 3 = 2, 0 in the tens, 12 / 3 = 4 - the quotient is 2, 0, 4.",
    ],
    wrongFeedback:
      "The tens place makes the trap: 1 ten / 3 cannot share a whole ten, so the quotient's tens digit is 0 - trade the ten down: 12 / 3 = 4. The choice 24 throws the traded ten away.",
  },
  {
    n: 4, type: "short",
    question: "963 / 3 = ___",
    answer: "321",
    hints: [
      "Each digit divides by 3 cleanly. Work left to right.",
      "9 / 3 = 3; 6 / 3 = 2; 3 / 3 = 1.",
      "Quotient 321 - confirm with 321 x 3 before moving on.",
    ],
    wrongFeedback:
      "9 / 3 = 3; 6 / 3 = 2; 3 / 3 = 1. A clean one - check by multiplying: 321 x 3 = 963.",
  },
  {
    n: 5, type: "short",
    question: "544 students are put into groups of 8. How many groups are there?",
    answer: "68 groups", accept: ["68"],
    hints: [
      "Sharing 544 into groups of 8 is division. Start: 54 / 8?",
      "54 / 8 = 6 r 6; trade the 6 tens to make 64 ones; 64 / 8 = 8.",
      "Quotient 68 - check: 68 x 8 = 544 exactly, no remainder.",
    ],
    wrongFeedback:
      "54 / 8 = 6 r 6 -> trade: 64 / 8 = 8. Quotient 68. Check: 68 x 8 = 544.",
  },
  {
    n: 6, type: "short",
    question: "250 / 6 = ___ Give the quotient and the remainder.",
    answer: "41 r 4", accept: ["41 remainder 4"],
    hints: [
      "25 tens / 6: how many whole groups, and what is left?",
      "25 / 6 = 4 r 1 -> the leftover ten trades to 10 ones; 10 / 6 = 1, remainder 4.",
      "Quotient 41, remainder 4 - verify: 41 x 6 = 246, and 246 + 4 = 250.",
    ],
    wrongFeedback:
      "25 / 6 = 4 r 1 -> trade to 10 ones: 10 / 6 = 1 r 4. Remainder 4 < 6. If your remainder is bigger than 6, another group was hiding.",
  },
  {
    n: 7, type: "short",
    question: "437 / 5 = ___ Give the quotient and the remainder.",
    answer: "87 r 2", accept: ["87 remainder 2"],
    hints: [
      "Start with 43 tens / 5.",
      "43 / 5 = 8 r 3 -> trade to 37 ones; 37 / 5 = 7 with 2 left.",
      "Quotient 87, remainder 2 - check: 87 x 5 = 435, + 2 = 437.",
    ],
    wrongFeedback:
      "43 / 5 = 8 r 3 -> trade to 37 ones: 37 / 5 = 7 r 2. Check: 87 x 5 + 2 = 437.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava computes 378 / 6 and gets 53. Use multiplication to check her answer, find her mistake, and give the correct quotient.",
    answer: "63", accept: ["Check: 53 x 6 = 318, not 378 - her answer fails. Her tens step went wrong: 37 tens / 6 = 6 (not 5), remainder 1 ten -> 18 ones / 6 = 3. Correct quotient: 63 (63 x 6 = 378)"],
    hints: [
      "Before fixing anything: multiply Ava's 53 by 6. What do you get, and what should you get?",
      "53 x 6 = 318 - she is 60 short, and 60 = 10 x 6: her tens digit is one too small. Redo 37 / 6.",
      "37 / 6 = 6 r 1 -> 18 / 6 = 3. The corrected quotient is in the sixties and checks exactly.",
    ],
    wrongFeedback:
      "Always check division by multiplying. Her check gives 318 - the gap (60) is exactly one more 6 in the tens place: 6 tens-groups, not 5.",
  },
  {
    n: 9, type: "short",
    question: "290 candies are shared equally among 7 children. How many candies does each child get, and how many candies are left over?",
    answer: "41 candies each, 3 left over", accept: ["41 each, 3 left over", "41 r 3"],
    hints: [
      "Fair sharing among 7 is division, and leftovers are expected. Start with 29 / 7.",
      "29 / 7 = 4 r 1 -> trade to 10 ones; 10 / 7 = 1 r 3.",
      "Each child gets 41; the 3 left over stay unshared (3 < 7, so no more fair shares). Check: 41 x 7 + 3.",
    ],
    wrongFeedback:
      "29 / 7 = 4 r 1 -> trade to 10 ones: 10 / 7 = 1 r 3. Check: 41 x 7 + 3 = 290. The leftover 3 cannot make another fair share.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "856 / 7 = ___ Give the quotient and the remainder, and check by multiplication.",
    answer: "122 r 2", accept: ["122 remainder 2", "122 r 2 (check: 122 x 7 = 854, + 2 = 856)"],
    hints: [
      "Place by place: 8 / 7 = 1 r 1 - carry the story down: 15 / 7?",
      "15 / 7 = 2 r 1 -> 16 / 7 = 2 r 2. Quotient digits: 1, 2, 2, remainder 2.",
      "Now the check the question demands: 122 x 7 = 854; 854 + 2 must equal 856.",
    ],
    wrongFeedback:
      "Steps: 8 / 7 = 1 r 1 -> 15 / 7 = 2 r 1 -> 16 / 7 = 2 r 2. If your check doesn't land on 856, the error is in a step, not the method - redo the step where quotient x divisor drifts.",
  },
];

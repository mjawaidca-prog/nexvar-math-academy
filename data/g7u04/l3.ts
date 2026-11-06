// Lesson G7U04 L3 - transcribed from curriculum/content/G7U04-L3-combined-integer-problems.md
import type { PracticeItem } from "../u04";
import type { G7U04LessonData } from "./index";

export const G7U04L3_GOAL =
  "I can solve multi-step integer problems in context: I rewrite every subtraction as an addition, keep track of each change in order (or group positives and negatives), and report the final value with its sign and unit.";

export const G7U04L3_VOCAB = [
  { term: "Net change", def: "the single total change after all the gains and losses are combined (rises 11 then falls 6 -> net change +5)." },
  { term: "Balance", def: "the amount in an account at a moment in time; it can be negative when more has been taken out than is there." },
  { term: "Deposit", def: "money put INTO an account: a positive change to the balance." },
  { term: "Withdrawal", def: "money taken OUT of an account: a negative change to the balance. (A fee is also money taken out.)" },
];

export const G7U04L3_TEACHING: G7U04LessonData["teaching"] = {
  workedExample:
    "At 6 a.m. the temperature was -8°C. By noon it had risen 11 degrees. By 10 p.m. it had fallen 6 degrees. What was the temperature at 10 p.m.? Step 1: Write the chain: -8 + 11 - 6. Each change is one move on the line. Step 2: First two steps: -8 + 11 = 3 (the noon temperature). Step 3: Then the fall: 3 - 6 = 3 + (-6) = -3. Temperature at 10 p.m.: -3°C. A counter check on the final step agrees: 3 positives, 6 negatives - 3 zero pairs cancel, 3 negatives remain. Say it plainly: work the chain in the order the events happened, and say each landing point out loud before the next move.\n\nA second legal way to run a chain: GROUPING. First rewrite EVERY subtraction as adding the opposite, so the chain is all additions: -36 + 58 - 47 becomes -36 + 58 + (-47). Additions can be reordered freely - that is the commutativity you learned with whole numbers, and it survives the rewrite because now everything is 'add'. Total the positives (58) and the negatives (-36 + -47 = -83) separately, then combine: 58 + (-83) = -25. Grouping is only safe AFTER the rewrite. If a minus sign is still showing, keep the order the story gave you.",
  selfExplanation: {
    prompt: "The fall of 6 degrees is written as -6 (subtract 6) because...",
    choices: [
      "The temperature decreased - a move down the thermometer, toward more negative values",
      "Every second number in a chain is negative",
      "Because the fall is measured from 0 degrees, like a temperature reading of -6",
    ],
    answer: "The temperature decreased - a move down the thermometer, toward more negative values",
  },
  paired:
    "A diver is at -24 m. She rises 9 m, then descends 5 m. Where is she? -> -24 + 9 = -15; -15 - 5 = -20 m",
  faded:
    "\"A game score: start 0, gain 15, lose 20, gain 8: 0 + 15 - 20 + 8 = ___\" -> 3",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -10, max: 5, start: -8,
      jumps: [{ from: -8, to: 3, label: "+ 11" }, { from: 3, to: -3, label: "− 6" }],
      caption: "Work the chain in order: −8 + 11 = 3 at noon, then 3 − 6 = −3°C at 10 p.m.",
    },
    paired: {
      kind: "numberLine", min: -25, max: -10, start: -24,
      jumps: [{ from: -24, to: -15, label: "+ 9" }, { from: -15, to: -20, label: "− 5" }],
      caption: "−24, up 9 to −15, down 5 to −20 m.",
    },
  },
};

export const G7U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Calculate: -125 + 90 - 15 = ___",
    answer: "-50",
    hints: [
      "Work in order: what is -125 + 90 before the last step?",
      "On the line: start at -125, move right 90 (land on -35), then left 15.",
      "-125 + 90 = -35; -35 - 15 = -50.",
    ],
    wrongFeedback:
      "Work the chain in order and say each landing point out loud. Start at -125, move right 90 to land on -35, then move left 15, so -125 + 90 - 15 = -50.",
  },
  {
    n: 2, type: "short",
    question: "Calculate: 14 - 27 + 6 = ___",
    answer: "-7",
    hints: [
      "The first step is a subtraction - rewrite it, or track the landing point carefully. What is 14 - 27?",
      "Line: start at 14, move left 27 to -13, then right 6.",
      "14 - 27 = -13; -13 + 6 = -7.",
    ],
    wrongFeedback:
      "The last step is + 6, a move right, not another move left. First 14 - 27 = -13, then move right 6 from -13, so 14 - 27 + 6 = -7.",
  },
  {
    n: 3, type: "mc",
    question: "A game score starts at -5. The player gains 12 points, then loses 9 points. What is the final score?",
    choices: ["-2", "2", "-26", "8"], answer: "-2",
    hints: [
      "Write the chain the story describes, in order.",
      "Line: -5, right 12 to 7, left 9.",
      "-5 + 12 - 9 = -2. (Option C adds everything as negatives; option D ignores the starting -5.)",
    ],
    wrongFeedback:
      "The chain starts at -5, not 5. The first number is a position, and its sign is part of the problem. Rewrite the whole chain before calculating: -5 + 12 - 9 = -2.",
  },
  {
    n: 4, type: "short",
    question: "At dawn the temperature was -11°C. It rose 8 degrees by midday, then fell 13 degrees by midnight. What was the temperature at midnight?",
    answer: "-16°C", accept: ["-16"],
    hints: [
      "Write the chain with a sign for each change.",
      "Thermometer: -11, up 8 to -3, down 13.",
      "-11 + 8 - 13 = -16°C.",
    ],
    wrongFeedback:
      "Say each landing point before the next move: -11, up 8 to -3 at midday, then down 13 from -3 - that fall passes zero and keeps going. So -11 + 8 - 13 = -16°C.",
    visual: {
      kind: "numberLine", min: -20, max: 0, start: -11,
      jumps: [{ from: -11, to: -3, label: "+ 8" }, { from: -3, to: -16, label: "− 13" }],
      caption: "−11 + 8 = −3 by midday; −3 − 13 = −16°C at midnight.",
    },
  },
  {
    n: 5, type: "short",
    question: "Calculate: -42 + 67 - 38 = ___",
    answer: "-13",
    hints: [
      "Try grouping: rewrite the subtraction, then total the positives and the negatives separately.",
      "Positives: 67. Negatives: -42 + (-38) = -80. Combine on the line.",
      "67 + (-80) = -13.",
    ],
    wrongFeedback:
      "Grouping is only safe after the rewrite: -42 + 67 - 38 becomes -42 + 67 + (-38). Total the positives (67) and the negatives (-42 + -38 = -80), then combine - 67 + (-80) = -13.",
  },
  {
    n: 6, type: "mc",
    question: "A bank balance is -$24. A deposit of $50 is made, then a withdrawal of $31. What is the final balance?",
    choices: ["$5", "-$5", "-$105", "$57"], answer: "-$5",
    hints: [
      "Deposit is +, withdrawal is -. Write the chain.",
      "Line: -24, right 50 to 26, left 31 - you cross zero going down.",
      "-24 + 50 - 31 = -5, so the balance is -$5. (Option A drops the final sign.)",
    ],
    wrongFeedback:
      "The balance is -$5: the account is still in debt. A naked 5 claims the opposite of the truth - the sign is part of the answer.",
  },
  {
    n: 7, type: "short",
    question: "A lift starts at floor -2 (the parkade). It goes up 9 floors, down 4 floors, then up 3 floors. At which floor does it stop?",
    answer: "Floor 6", accept: ["6"],
    hints: [
      "Up is +, down is -. Write the chain starting from -2.",
      "Line: -2, right 9 to 7, left 4 to 3, right 3.",
      "-2 + 9 - 4 + 3 = 6.",
    ],
    wrongFeedback:
      "Follow the lift one landing at a time: start at -2, up 9 to 7, down 4 to 3, then up 3. So -2 + 9 - 4 + 3 = 6, and it stops at floor 6.",
    visual: {
      kind: "numberLine", min: -5, max: 10, start: -2,
      jumps: [{ from: -2, to: 7, label: "+ 9" }, { from: 7, to: 3, label: "− 4" }, { from: 3, to: 6, label: "+ 3" }],
      caption: "Follow the lift: −2 → 7 → 3 → 6. It stops at floor 6.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam computes -7 + 13 - 4 in order and writes: \"-7 + 13 = -20, then -20 - 4 = -24.\" Find Liam's mistake and write the correct value.",
    answer: "2", accept: ["+2"],
    hints: [
      "Check just the first step with counters: 7 negatives and 13 positives - after cancelling, which side has counters left, and how many?",
      "On the line: start at -7 and move RIGHT 13. Do you land at -20 or somewhere positive?",
      "-7 + 13 = 6; 6 - 4 = 2.",
    ],
    wrongFeedback:
      "You added the magnitudes of -7 and 13, but they have different signs - zero pairs cancel first. Only same-sign additions add magnitudes. -7 + 13 = 6; 6 - 4 = 2.",
  },
  {
    n: 9, type: "short",
    question: "A submarine is at -152 m. It rises 87 m, descends 12 m, then rises 30 m. What is its final position?",
    answer: "-47 m", accept: ["-47"],
    hints: [
      "Write all four numbers as one chain before calculating.",
      "Group: rises total +117; the start and descent total -164. Or step in order on the line: -152 -> -65 -> -77 -> -47.",
      "-152 + 87 - 12 + 30 = -47 m.",
    ],
    wrongFeedback:
      "Group the moves before combining: the rises total 87 + 30 = 117, and the start and descent total -152 + (-12) = -164. Combining them, 117 is not further from zero than 164, so -152 + 87 - 12 + 30 = -47 m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - combined context, four transactions",
    question: "Maya's account starts at $18. During the week she makes a withdrawal of $40, a deposit of $25, pays a fee of $9 (money taken out), and makes another withdrawal of $12. What is her final balance?",
    answer: "-$18", accept: ["-18", "$-18"],
    hints: [
      "Give every event a sign - fee and withdrawals negative, deposit positive - and write the full chain first.",
      "Step in order on the line: 18 -> -22 -> 3 -> -6 -> -18. Or group: positives 18 + 25 = 43; negatives -40 - 9 - 12 = -61.",
      "18 - 40 + 25 - 9 - 12 = -18, so the final balance is -$18.",
    ],
    wrongFeedback:
      "Every money-out event takes a negative sign, including the $9 fee: withdrawals -40 and -12, fee -9, deposit +25. Grouping gives positives 18 + 25 = 43 and negatives -40 - 9 - 12 = -61, so 18 - 40 + 25 - 9 - 12 = -18 and the final balance is -$18.",
  },
];

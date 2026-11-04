// Lesson G7U04 L3 - transcribed from curriculum/content/G7U04-L3-combined-integer-problems.md
import type { PracticeItem } from "../u04";

export const G7U04L3_GOAL =
  "I can solve multi-step integer problems in context: I rewrite every subtraction as an addition, keep track of each change in order (or group positives and negatives), and report the final value with its sign and unit.";

export const G7U04L3_VOCAB = [
  { term: "Net change", def: "the single total change after all the gains and losses are combined (rises 11 then falls 6 -> net change +5)." },
  { term: "Balance", def: "the amount in an account at a moment in time; it can be negative when more has been taken out than is there." },
  { term: "Deposit", def: "money put INTO an account: a positive change to the balance." },
  { term: "Withdrawal", def: "money taken OUT of an account: a negative change to the balance. (A fee is also money taken out.)" },
];

export const G7U04L3_TEACHING = {
  workedExample:
    "At 6 a.m. the temperature was -8°C. By noon it had risen 11 degrees. By 10 p.m. it had fallen 6 degrees. What was the temperature at 10 p.m.? Step 1: Write the chain: -8 + 11 - 6. Each change is one move on the line. Step 2: First two steps: -8 + 11 = 3 (the noon temperature). Step 3: Then the fall: 3 - 6 = 3 + (-6) = -3. Temperature at 10 p.m.: -3°C. A counter check on the final step agrees: 3 positives, 6 negatives - 3 zero pairs cancel, 3 negatives remain. Say it plainly: work the chain in the order the events happened, and say each landing point out loud before the next move.",
  selfExplanation: {
    prompt: "The fall of 6 degrees is written as -6 (subtract 6) because...",
    choices: [
      "The temperature decreased - a move down the thermometer, toward more negative values",
      "Every second number in a chain is negative",
    ],
    answer: "The temperature decreased - a move down the thermometer, toward more negative values",
  },
  paired:
    "A diver is at -24 m. She rises 9 m, then descends 5 m. Where is she? -> -24 + 9 = -15; -15 - 5 = -20 m",
  faded:
    "\"A game score: start 0, gain 15, lose 20, gain 8: 0 + 15 - 20 + 8 = ___\" -> 3",
};

export const G7U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Calculate: -18 + 25 - 9 = ___",
    answer: "-2",
    hints: [
      "Work in order: what is -18 + 25 before the last step?",
      "On the line: start at -18, move right 25 (land on 7), then left 9.",
      "-18 + 25 = 7; 7 - 9 = -2.",
    ],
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
      "The chain starts at -5, not 5. The first number is a position, and its sign is part of the problem. Rewrite the whole chain before calculating.",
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
  },
  {
    n: 5, type: "short",
    question: "Calculate: -36 + 58 - 47 = ___",
    answer: "-25",
    hints: [
      "Try grouping: rewrite the subtraction, then total the positives and the negatives separately.",
      "Positives: 58. Negatives: -36 + (-47) = -83. Combine on the line.",
      "58 + (-83) = -25.",
    ],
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
      "You added the magnitudes of -7 and 13, but they have different signs - zero pairs cancel first. Only same-sign additions add magnitudes.",
  },
  {
    n: 9, type: "short",
    question: "A submarine is at -85 m. It rises 30 m, descends 12 m, then rises 47 m. What is its final position?",
    answer: "-20 m", accept: ["-20"],
    hints: [
      "Write all four numbers as one chain before calculating.",
      "Group: rises total +77; the start and descent total -97. Or step in order on the line: -85 -> -55 -> -67 -> -20.",
      "-85 + 30 - 12 + 47 = -20 m.",
    ],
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
  },
];

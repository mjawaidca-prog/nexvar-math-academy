// Lesson U01 L6 — transcribed from curriculum/content/U01-L6-subtracting-integers.md
import type { PracticeItem } from "../u04";

export const U01L6_GOAL =
  "I can subtract any integer by rewriting the difference as a sum: a - b = a + (-b). Subtracting a negative means adding its opposite, and a difference can also tell me the distance between two numbers.";

export const U01L6_VOCAB = [
  { term: "Difference", def: "the result of a subtraction. The difference in -2 - (-7) is 5." },
  { term: "Rewrite as a sum", def: "changing a subtraction into the matching addition: a - b becomes a + (-b). The value does not change; only the form does." },
  { term: "Distance between two numbers", def: "how far apart their positions are on the number line. Distance is never negative, and it equals the (positive) difference between them." },
];

export const U01L6_TEACHING = {
  workedExample:
    "3 - 5. Step 1: Rewrite the difference as a sum: subtracting 5 is the same journey as adding its inverse. 3 - 5 = 3 + (-5). Step 2: Use L5: different signs - magnitudes 3 and 5, the negative has more. 3 + (-5) = -2. Step 3: Check on the line: start at 3, subtracting a positive moves LEFT 5, landing on -2. Model both ways, side by side: line movement for 3 - 5, AND the counter mat where \"subtract 5\" is done by adding 5 negative counters (adding zero pairs keeps this legal - the rewrite in action). Subtraction is not a new operation. Every difference is a sum wearing a coat: a - b = a + (-b).",
  selfExplanation: {
    prompt: "Why can 3 - 5 be rewritten as 3 + (-5)?",
    choices: [
      "Subtracting a number gives the same result as adding its additive inverse",
      "Minus signs and plus signs are interchangeable anywhere",
    ],
    answer: "Subtracting a number gives the same result as adding its additive inverse",
  },
  paired: "-2 - 3. Rewrite, then solve: -2 + (-3) = -5",
  faded: "\"5 - 8 = 5 + (___) = ___.\" -> -8; -3",
};

export const U01L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "4 - 9 = ___",
    answer: "-5",
    hints: [
      "Rewrite the difference as a sum - what is the inverse of 9?",
      "4 + (-9): on the line, start at 4 and move 9 left.",
      "4 + (-9) = -5.",
    ],
  },
  {
    n: 2, type: "short",
    question: "-3 - 2 = ___",
    answer: "-5",
    hints: [
      "Rewrite: subtracting 2 is adding which number?",
      "-3 + (-2): both moves go left on the line.",
      "Same signs: distances add, sign stays negative: -5.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "-6 - (-6) =",
    choices: ["-12", "12", "0", "-6"], answer: "0",
    hints: [
      "Rewrite as a sum first: subtracting -6 is adding...?",
      "-6 + 6 - what do we call that pair from L4?",
      "Additive inverses sum to 0.",
    ],
  },
  {
    n: 4, type: "short",
    question: "2 - (-5) = ___",
    answer: "7",
    hints: [
      "What is the additive inverse of -5? Rewrite the difference as that sum.",
      "2 + 5 on the line: plain rightward movement.",
      "2 + 5 = 7.",
    ],
  },
  {
    n: 5, type: "short",
    question: "The daytime temperature was 3°C and the nighttime temperature was -4°C. How many degrees did the temperature drop from day to night?",
    answer: "7 degrees", accept: ["7"],
    hints: [
      "A drop from day to night is the difference: day minus night. Write it.",
      "Rewrite 3 - (-4) as a sum and solve on the thermometer line: count the rungs from -4 up to 3.",
      "The gap is 7 rungs, so the temperature dropped 7 degrees.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which expression has the same value as -5 - 3?",
    choices: ["-5 + 3", "-5 + (-3)", "5 + (-3)", "-5 - (-3)"], answer: "-5 + (-3)",
    hints: [
      "The rule: a - b = a + (the inverse of b). What is the inverse of 3?",
      "Only one choice keeps -5 as the start AND adds the inverse of 3.",
      "-5 - 3 = -5 + (-3).",
    ],
    wrongFeedback:
      "Only the SUBTRACTED number changes into its inverse. The first number keeps its sign: -5 - 3 becomes -5 + (-3), never 5 + (-3).",
  },
  {
    n: 7, type: "short",
    question: "-8 - (-3) = ___",
    answer: "-5",
    hints: [
      "Rewrite: adding the inverse of -3 gives which sum?",
      "-8 + 3: cancel 3 zero pairs against 8 negative counters.",
      "Five negatives remain: -5.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia computes: \"-2 - (-7) = -9, because minus a negative means you go even more negative.\" Find Mia's mistake and write the correct answer.",
    answer: "5", accept: ["-2 + 7 = 5", "-2 - (-7) = 5"],
    hints: [
      "Rewrite Mia's problem as a sum before judging it: -2 - (-7) = -2 + (___).",
      "Now use L5 on the line: start at -2, move 7 in the direction the sum says.",
      "-2 + 7 = 5 - the answer is positive, not -9.",
    ],
    wrongFeedback:
      "Subtracting a negative is adding its inverse. Rewrite first, always: -2 - (-7) becomes -2 + 7, and that sum moves RIGHT, landing on 5. The rewrite is the antidote to the guessing.",
  },
  {
    n: 9, type: "short",
    question: "A diver is at -12 m. A bird is flying 3 m above sea level (+3 m). How many metres apart are they, vertically?",
    answer: "15 m", accept: ["15"],
    hints: [
      "Distance between two positions: subtract the lower position from the higher one.",
      "Rewrite 3 - (-12) as a sum; on the line, count the units from -12 up to 3.",
      "The gap is 15 units, so they are 15 m apart.",
    ],
    wrongFeedback:
      "Distance comes from higher minus lower: 3 - (-12). If your distance comes out negative, the order was flipped - distances are never negative.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - rewrite and solve",
    question: "Rewrite -6 - (-11) as a sum, then solve it.",
    answer: "-6 + 11 = 5", accept: ["5", "-6 + 11"],
    hints: [
      "The inverse of -11 is the key - what is it?",
      "Write the sum: -6 + 11. Different signs: compare magnitudes 6 and 11.",
      "The positive side wins by 5: -6 + 11 = 5.",
    ],
  },
];

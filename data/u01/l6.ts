// Lesson U01 L6 — transcribed from curriculum/content/U01-L6-subtracting-integers.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L6_GOAL =
  "I can subtract any integer by rewriting the difference as a sum: a - b = a + (-b). Subtracting a negative means adding its opposite, and a difference can also tell me the distance between two numbers.";

export const U01L6_VOCAB = [
  { term: "Difference", def: "the result of a subtraction. The difference in -2 - (-7) is 5." },
  { term: "Rewrite as a sum", def: "changing a subtraction into the matching addition: a - b becomes a + (-b). The value does not change; only the form does." },
  { term: "Distance between two numbers", def: "how far apart their positions are on the number line. Distance is never negative. It equals the difference when you subtract the smaller number from the larger one — higher minus lower. (A difference by itself CAN be negative: 4 − 9 = −5. The distance between 4 and 9 is still 5.)" },
];

export const U01L6_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "One sign, two jobs. The - sign does two different jobs, and mixing them up causes most mistakes in this unit. JOB 1 - a number's name tag: in -9, the - is part of the number. Read it 'negative nine': the position 9 units left of zero. JOB 2 - an instruction: in 5 - 9, the - between the numbers means 'subtract / move left'. Now read this aloud: -4 - (-9). 'Negative four ... subtract ... negative nine.' The middle - is the instruction; the other two are name tags. When an instruction meets a name tag - subtracting negative nine - the debt story tells you what happens: taking away an owing of 9 makes you 9 better off. That is the whole of this lesson in one sentence.\n\nStep 0: Why should subtracting ever make anything BIGGER? Because of what subtraction means: taking away. If you owe $9 - your balance is -$9 - and your friend says 'forget $4 of that debt,' the bank takes away -4. Taking away owing leaves you better off: -9 - (-4) = -5; you now owe only $5. You removed something negative, so your position moved UP, toward zero and beyond. Keep that story in your pocket. The rewrite rule in Step 1 is just this story written in symbols: taking away a number is the same as adding its opposite, because removing a debt and receiving that much money land you in exactly the same place.\n\n3 - 5. Step 1: Rewrite the difference as a sum: subtracting 5 is the same journey as adding its inverse. 3 - 5 = 3 + (-5). Step 2: Use L5: different signs - magnitudes 3 and 5, the negative has more. 3 + (-5) = -2. Step 3: Check on the line: start at 3, subtracting a positive moves LEFT 5, landing on -2. Start with 3 HAVE chips. 'Take away 5 HAVE chips' is impossible — you only have 3. So first drop in 5 zero pairs (each pair is worth 0, so the mat is still worth 3 — now you hold 8 HAVE and 5 OWE). Take away 5 HAVE chips, as instructed. What remains is 3 HAVE and 5 OWE: cancel 3 pairs, and 2 OWE chips are left standing. 3 − 5 = −2. Notice: adding the OWE chips directly (the rewrite, 3 + (−5)) lands in exactly the same place. The rewrite isn't a trick — it's the removal story with the scaffolding taken away. Subtraction is not a new operation. Every difference is a sum wearing a coat: a - b = a + (-b).",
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
  visuals: {
    workedExample: {
      kind: "numberLine", min: -3, max: 4, start: 3,
      jumps: [{ from: 3, to: -2, label: "subtract 5 = add −5" }],
      caption: "3 − 5 is the journey 3 + (−5): left 5, landing on −2.",
    },
    paired: {
      kind: "numberLine", min: -6, max: 0, start: -2,
      jumps: [{ from: -2, to: -5, label: "add −3" }],
      caption: "−2 − 3 = −2 + (−3) = −5.",
    },
  },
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
    wrongFeedback:
      "Flipping to 9 - 4 to get 5 reverses the journey - subtraction does not swap order. Rewrite first: 4 - 9 = 4 + (-9), start at 4 and move 9 left, landing on -5, so 4 - 9 = -5.",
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
    wrongFeedback:
      "Treating -3 - 2 as -1 undoes one of the leftward moves, but subtracting a positive still moves left. Rewrite as -3 + (-2): start at -3 and move 2 more left, so -3 - 2 = -5.",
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
    wrongFeedback:
      "The -12 choice keeps moving left as if the second -6 stayed negative, but subtracting a negative is adding its opposite. Rewrite: -6 - (-6) = -6 + 6, and those additive inverses sum to 0, so -6 - (-6) = 0.",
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
    wrongFeedback:
      "Reading 2 - (-5) as 2 - 5 to get -3 misses the rewrite - subtracting -5 is not subtracting 5. Rewrite as 2 + 5: start at 2 and move 5 right, so 2 - (-5) = 7.",
    visual: {
      kind: "numberLine", min: -1, max: 8, start: 2,
      jumps: [{ from: 2, to: 7, label: "add 5" }],
      caption: "Rewrite first: 2 − (−5) = 2 + 5. Subtracting a negative adds its opposite, so the jump runs right 5 and lands on 7.",
    },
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
    wrongFeedback:
      "A drop is higher minus lower, not 3 + (-4) added together to get -1. Rewrite 3 - (-4) as 3 + 4 and count the rungs from -4 up to 3: there are 7 rungs, so the temperature dropped 7 degrees.",
    visual: {
      kind: "numberLine", min: -5, max: 4,
      points: [{ value: 3, label: "day: 3°C" }, { value: -4, label: "night: −4°C" }],
      bracket: { from: -4, to: 3, label: "drop of 7 degrees" },
      caption: "From 3 down to −4 is a drop of 7 degrees.",
    },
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
    wrongFeedback:
      "Keeping the move left to get -11 treats subtracting -3 as adding -3, but subtracting a negative adds its opposite. Rewrite: -8 - (-3) = -8 + 3, where 3 zero pairs cancel from 8 OWE chips and 5 OWE chips remain, so -8 - (-3) = -5.",
    visual: {
      kind: "numberLine", min: -9, max: 0, start: -8,
      jumps: [{ from: -8, to: -5, label: "add 3" }],
      caption: "Rewrite first: −8 − (−3) = −8 + 3. The jump runs right 3 — three zero pairs cancel — and lands on −5.",
    },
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
    visual: {
      kind: "numberLine", orientation: "vertical", min: -13, max: 5,
      points: [{ value: -12, label: "diver: −12 m" }, { value: 3, label: "bird: +3 m" }],
      bracket: { from: -12, to: 3, label: "15 m apart" },
      caption: "12 below and 3 above: 15 m apart.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - rewrite and solve",
    question: "Rewrite -6 - (-11) as a sum, then solve it.",
    answer: "-6 + 11 = 5", accept: ["5", "-6 + 11"],
    hints: [
      "The inverse of -11 is the key - what is it?",
      "Write the sum: -6 + 11. Different signs: compare magnitudes 6 and 11.",
      "The positive side is further from zero, by 5: -6 + 11 = 5.",
    ],
    wrongFeedback:
      "Rewriting as -6 + (-11) to get -17 keeps -11 negative, but subtracting -11 adds its opposite, +11. The sum is -6 + 11: cancel 6 zero pairs, 5 positive counters remain, so -6 - (-11) = -6 + 11 = 5.",
    visual: {
      kind: "numberLine", min: -7, max: 6, start: -6,
      jumps: [{ from: -6, to: 5, label: "add 11" }],
      caption: "The rewrite is the whole gate: −6 − (−11) = −6 + 11. Start at −6, jump right 11, and land on 5.",
    },
  },
];

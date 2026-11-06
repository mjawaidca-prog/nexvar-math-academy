// Lesson G7U07 L2 - transcribed from curriculum/content/G7U07-L2-pi-and-circumference-formula.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L2_GOAL =
  "I can find a circumference with C = πd or C = 2πr, using π ≈ 3.14.";

export const G7U07L2_VOCAB = [
  { term: "Pi (π)", def: "the number of diameters that fit around a circle: C / d. It is the same for every circle, about 3.14 (3.14159... - the decimal never ends or repeats)." },
  { term: "Formula", def: "a rule written with letters that works for every case, like C = πd." },
  { term: "Approximate (≈)", def: "close to the true value but not exact. Because π never ends, every circumference we compute with 3.14 is approximate." },
];

export const G7U07L2_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "A circle has diameter 10 cm. Find its circumference. Step 1: L1 said C is \"a little more than 3 diameters.\" That ratio is the same for every circle and has a name: C / d = π ≈ 3.14 - the circumference is π diameters, and π itself is a little more than 3. Step 2: Rearranged, the formula is C = π x d. Use π ≈ 3.14 for hand work. Step 3: C = 3.14 x 10 = 31.4 cm. Compare with the L1 estimate: a little more than 30 - it fits.",
  selfExplanation: {
    prompt: "Why is 31.4 cm an approximate answer, not an exact one?",
    choices: [
      "Because π ≈ 3.14 is itself approximate - π's decimal never ends",
      "Because 3.14 x 10 was rounded to one decimal place",
    ],
    answer: "Because π ≈ 3.14 is itself approximate - π's decimal never ends",
  },
  paired: "Diameter 4 cm -> C = 3.14 x 4 = 12.56 cm",
  faded:
    "\"Diameter 8 cm: C = 3.14 x 8 = ___ cm\" -> 25.12 cm",
  visuals: {
    workedExample: {
      kind: "circle",
      diameter: { label: "d = 10 cm" },
      circumferenceLabel: "C = 31.4 cm",
      caption: "C = π × d = 3.14 × 10 = 31.4 cm — a little more than 3 diameters, as promised.",
    },
  },
};

export const G7U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle has diameter 5 cm. Find its circumference. (Use π ≈ 3.14.)",
    answer: "15.7 cm", accept: ["15.7"],
    hints: [
      "You are given d - which formula fits directly?",
      "C = πd = 3.14 x 5.",
      "C = 15.7 cm.",
    ],
    wrongFeedback:
      "With the diameter given, C = πd applies directly: C = 3.14 x 5 = 15.7 cm. Estimate first - a little more than 3 x 5 = 15 - and 15.7 fits.",
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 3 cm. Find its circumference. (Use π ≈ 3.14.)",
    answer: "18.84 cm", accept: ["18.84"],
    hints: [
      "You are given r - you can double it first, or use C = 2πr.",
      "2 x 3.14 x 3: the 2 doubles the radius into the diameter part.",
      "C = 18.84 cm.",
    ],
    wrongFeedback:
      "With the radius given, the factor of 2 must be there: C = 2πr = 2 x 3.14 x 3 = 18.84 cm. Using 3.14 x 3 alone finds only half the circumference - π multiplies the diameter, or the radius together with its 2.",
  },
  {
    n: 3, type: "mc",
    question: "A circle has diameter 20 m. Its circumference is:",
    choices: ["62.8 m", "628 m", "6.28 m", "31.4 m"], answer: "62.8 m",
    hints: [
      "Estimate first: C should be a little more than 3 x 20 = 60 m. Which option is near 60?",
      "C = 3.14 x 20.",
      "C = 62.8 m - the first choice. (628 is a place-value slip; 31.4 used π on the radius 10 - half the needed value.)",
    ],
    wrongFeedback:
      "Estimate before you compute: C is a little more than 3 x d. If your answer is ten times your estimate, the decimal point moved.",
  },
  {
    n: 4, type: "short",
    question: "How much fencing is needed to go once around a circular garden with diameter 12 m? (Use π ≈ 3.14.)",
    answer: "37.68 m", accept: ["37.68"],
    hints: [
      "Fencing around = circumference, and you are given the diameter.",
      "C = 3.14 x 12.",
      "C = 37.68 m of fencing.",
    ],
    wrongFeedback:
      "Fencing around the garden is its circumference, and the diameter is given: C = 3.14 x 12 = 37.68 m.",
  },
  {
    n: 5, type: "short",
    question: "A circle has radius 10 cm. Find its circumference. (Use π ≈ 3.14.)",
    answer: "62.8 cm", accept: ["62.8"],
    hints: [
      "Given r: C = 2πr, or double to d = 20 first.",
      "2 x 3.14 x 10.",
      "C = 62.8 cm.",
    ],
    wrongFeedback:
      "Double the radius inside the formula: C = 2 x 3.14 x 10 = 62.8 cm. π on the radius alone (3.14 x 10 = 31.4) gives exactly half the circumference.",
  },
  {
    n: 6, type: "short",
    question: "A circle has circumference 31.4 cm. Find its diameter. (Use π ≈ 3.14.)",
    answer: "10 cm", accept: ["10"],
    hints: [
      "This runs the formula backwards - which operation undoes x 3.14?",
      "d = C / π = 31.4 / 3.14.",
      "d = 10 cm. Check: 3.14 x 10 = 31.4.",
    ],
    wrongFeedback:
      "C = πd runs diameter -> circumference by multiplying. To run it backwards, divide: d = C / π. Check your answer by multiplying it by 3.14 - you should land back on the circumference.",
  },
  {
    n: 7, type: "mc",
    question: "Which value is the best approximation of π?",
    choices: ["3", "3.14", "31.4", "0.314"], answer: "3.14",
    hints: [
      "π is \"the number of diameters around\" - a bit more than 3, so which option is a bit more than 3?",
      "3 is the rough estimate; 31.4 and 0.314 misplace the decimal point.",
      "π ≈ 3.14 - the second choice.",
    ],
    wrongFeedback:
      "π is a little more than 3 - that 'little more' is real distance. Use π ≈ 3.14 for hand work and remember every circumference computed this way is approximate.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo's problem: \"Find the circumference of a circle with radius 6 cm.\" Leo writes: C = 3.14 x 6 = 18.84 cm. What is the correct circumference?",
    answer: "37.68 cm",
    accept: ["37.68 cm", "37.68"],
    hints: [
      "Sanity-check with L1: the diameter is 12, so C should be a little more than 3 x 12 = 36. Is 18.84 anywhere near?",
      "In C = πd, the number after π must be the diameter: 2 x 6 = 12.",
      "C = 3.14 x 12 = 37.68 cm.",
    ],
    wrongFeedback:
      "18.84 cm is exactly half of the correct circumference. In C = πd, π multiplies the DIAMETER: the diameter is 2 x 6 = 12 cm, so C = 3.14 x 12 = 37.68 cm (equivalently, C = 2 x 3.14 x 6).",
    visual: {
      kind: "circle",
      radius: { label: "r = 6 cm" },
      diameter: { label: "d = 12 cm" },
      circumferenceLabel: "C = 37.68 cm",
      caption: "π multiplies the DIAMETER. Leo fed it the radius, 6 — his 18.84 is exactly half the true 37.68.",
    },
  },
  {
    n: 9, type: "short",
    question: "A machine wheel turns once and rolls 62.8 cm along the floor (one circumference). What is the wheel's diameter? (Use π ≈ 3.14.)",
    answer: "20 cm", accept: ["20"],
    hints: [
      "One roll = one circumference; you know C and need d - run the formula backwards.",
      "d = 62.8 / 3.14.",
      "d = 20 cm.",
    ],
    wrongFeedback:
      "Run the formula backwards: d = C / π = 62.8 / 3.14 = 20 cm. Check by multiplying back: 3.14 x 20 = 62.8 - the roll distance.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two steps: formula, then scale up",
    question:
      "A circular running track has radius 15 m. Nia runs 2 full laps. How far does she run? (Use π ≈ 3.14.)",
    answer: "188.4 m", accept: ["188.4"],
    hints: [
      "Find one lap first - you are given r, so double it or use C = 2πr.",
      "C = 2 x 3.14 x 15 = 94.2 m per lap.",
      "2 laps: 2 x 94.2 = 188.4 m.",
    ],
    wrongFeedback:
      "This gate has two steps. First find ONE lap: C = 2 x 3.14 x 15 = 94.2 m. Then scale up for 2 laps: 2 x 94.2 = 188.4 m. An answer of 94.2 m has stopped after step one.",
  },
];

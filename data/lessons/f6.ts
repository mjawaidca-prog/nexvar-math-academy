// Lesson F6 — transcribed from curriculum/content/U04-F6-subtracting-fractions.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F6_GOAL =
  "I can subtract two fractions by first rewriting them with a common denominator, then subtracting the numerators — including simple mixed numbers — and I never subtract the denominators.";

export const F6_VOCAB = [
  { term: "Difference", def: "the result of a subtraction; how much is left, or how much bigger one amount is." },
  { term: "Common denominator", def: "the same denominator for both fractions (review from F5)." },
  { term: "Mixed number", def: "a whole number and a fraction written together, like 3 5/6." },
  { term: "Simplify", def: "rewrite a fraction in lowest terms (review from F5)." },
];

export const F6_TEACHING: Teaching = {
  workedExample:
    "7/8 − 1/4. Step 1: The parts are different sizes — quarters must be renamed as eighths first. Step 2: 8 is a multiple of 4. Relating factor: 1/4 = 2/8. Step 3: Now both fractions name eighths. Subtract the numerators, keep the denominator: 7/8 − 2/8 = 5/8. Subtraction counts how many parts are left — the size of the parts never changes, so the denominator never changes.",
  selfExplanation: {
    prompt: "Why must 1/4 become 2/8 before we subtract?",
    choices: [
      "Both fractions must name the same size of part before parts can be taken away",
      "The answer always has denominator 8",
      "Because you always rename the smaller fraction",
    ],
    answer: "Both fractions must name the same size of part before parts can be taken away",
  },
  paired: "5/6 − 1/3 → 1/3 = 2/6, so 5/6 − 2/6 = 3/6 = 1/2",
  faded: "“9/10 − 3/5: 3/5 = 6/10, so 9/10 − 6/10 = ___” → 3/10",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "7/8 − 1/4: cross out 2/8", parts: 8, shaded: 7, crossedOut: 2 }],
      line: {
        divisions: 8,
        points: [{ at: { n: 7, d: 8 }, label: "7/8" }],
        jumps: [{ from: { n: 7, d: 8 }, to: { n: 5, d: 8 }, label: "− 2/8" }],
      },
      caption: "Cross out 2 eighths. 5 eighths are left — the parts never changed size.",
    },
    paired: {
      kind: "fraction",
      bars: [{ label: "5/6 − 1/3: cross out 2/6", parts: 6, shaded: 5, crossedOut: 2 }],
      caption: "3/6 left — that is 1/2.",
    },
  },
};

export const F6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "8/9 − 5/9 = ___",
    answer: "1/3", accept: ["3/9"],
    hints: [
      "Do these fractions already share a denominator?",
      "One bar in ninths: 8 shaded, cross out 5 — how many ninths remain? Then simplify.",
      "8/9 − 5/9 = 3/9 = 1/3.",
    ],
    wrongFeedback:
      "Subtract the numerators — the parts stay ninths: 8/9 − 5/9 = 3/9. That has a simpler name: 3/9 = 1/3.",
  },
  {
    n: 2, type: "short",
    question: "7/10 − 1/2 = ___",
    answer: "1/5", accept: ["2/10"],
    hints: [
      "Are 10 and 2 related? Which is the multiple?",
      "Rewrite 1/2 in tenths on the line: 1/2 = 5/10.",
      "7/10 − 5/10 = 2/10 = 1/5.",
    ],
    wrongFeedback:
      "Rename 1/2 in tenths first: 5/10. Then 7/10 − 5/10 = 2/10 = 1/5. An answer like 6/8 subtracted straight across — denominators are never subtracted.",
  },
  {
    n: 3, type: "mc",
    question: "2/3 − 1/4 =",
    choices: ["5/12", "11/12", "1/12", "1/4"], answer: "5/12",
    hints: [
      "Twelfths work for both 3 and 4 — rewrite both fractions first.",
      "On the bar in twelfths: 2/3 = 8/12, 1/4 = 3/12.",
      "8/12 − 3/12 = 5/12.",
    ],
    wrongFeedback:
      "Check the size first: 2/3 − 1/4 must be smaller than 2/3, and bigger than 2/3 − 1/3 = 1/3. Now rewrite both in twelfths — 2/3 = 8/12 and 1/4 = 3/12 — and subtract the numerators: 8/12 − 3/12 = 5/12. Which step did your answer skip?",
  },
  {
    n: 4, type: "short",
    question: "11/12 − 1/4 = ___",
    answer: "2/3", accept: ["8/12"],
    hints: [
      "Convert 1/4 into twelfths — relating factor?",
      "1/4 = 3/12 on the line; jump back 3 twelfths from 11/12.",
      "11/12 − 3/12 = 8/12 = 2/3.",
    ],
    wrongFeedback:
      "1/4 renamed in twelfths is 3/12: 11/12 − 3/12 = 8/12 = 2/3. If the denominators were subtracted too (10/8), the parts were treated as changing size — they stay twelfths.",
    visual: {
      kind: "fraction",
      bars: [{ label: "11/12 − 1/4: cross out 3/12", parts: 12, shaded: 11, crossedOut: 3 }],
      caption: "8/12 left.",
    },
  },
  {
    n: 5, type: "short",
    question: "A board is 7/8 m long. A piece 1/4 m long is cut off. How long is the board now?",
    answer: "5/8 m", accept: ["5/8"],
    hints: [
      "Taking a piece away — which operation?",
      "Rename 1/4 as 2/8 on the bar, then cross out 2 eighths from 7.",
      "7/8 − 2/8 = 5/8 m.",
    ],
    wrongFeedback:
      "Cutting off means subtract: rename 1/4 as 2/8, then 7/8 − 2/8 = 5/8 m. Stop and compare: the board left must be shorter than 7/8 m — an answer of 9/8 added instead of taking away.",
  },
  {
    n: 6, type: "mc",
    question: "3 4/5 − 1 1/5 =",
    choices: ["2 3/5", "4 3/5", "2 1/5", "2 3/10"], answer: "2 3/5",
    hints: [
      "Subtract the wholes and the parts separately — is regrouping needed?",
      "Wholes: 3 − 1 = 2. Parts: 4/5 − 1/5 on the bar.",
      "2 and 3/5 → 2 3/5.",
    ],
    wrongFeedback:
      "Work in two columns: wholes 3 − 1 = 2, parts 4/5 − 1/5 = 3/5 — answer 2 3/5. 4 3/5 added the wholes instead of subtracting; the parts stay fifths, never tenths.",
  },
  {
    n: 7, type: "short",
    question: "5/6 − 2/5 = ___",
    answer: "13/30",
    hints: [
      "6 and 5 are not related — which method from F4?",
      "Product method: denominator 30. 5/6 = 25/30 and 2/5 = 12/30.",
      "25/30 − 12/30 = 13/30.",
    ],
    wrongFeedback:
      "6 and 5 are unrelated, so use the product denominator, 30: 25/30 − 12/30 = 13/30. Check the size: the answer must be less than 5/6, but more than 5/6 − 1/2 = 1/3.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Nia says: “3/4 − 1/2 = 2/2 = 1, because 3 − 1 = 2 and 4 − 2 = 2.” Find Nia's mistake and write the correct difference.",
    answer: "1/4",
    hints: [
      "Look at Nia's answer: can taking 1/2 away from 3/4 leave a whole 1?",
      "Rename 1/2 in quarters on the bar, then take parts away.",
      "3/4 − 2/4 = 1/4.",
    ],
    wrongFeedback:
      "You subtracted the denominators. The denominator names the size of the parts — it does not shrink when parts are taken away. Only the numerators are subtracted, after both fractions share a denominator.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 5/6 L of water. 1/3 L is poured out. How much water is left?",
    answer: "1/2 L", accept: ["3/6", "1/2", "3/6 L"],
    hints: [
      "Which fraction must be renamed before subtracting?",
      "1/3 = 2/6 on the line in sixths; jump back 2 sixths from 5/6.",
      "5/6 − 2/6 = 3/6 = 1/2 L.",
    ],
    wrongFeedback:
      "Rename 1/3 in sixths: 2/6. Then 5/6 − 2/6 = 3/6 = 1/2 L. Stop and compare: 4/3 is bigger than the jug's 5/6 — taking water out cannot leave more than you started with. That answer subtracted the denominators too.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — mixed numbers",
    question: "6 5/7 − 3 2/7 = ___",
    answer: "3 3/7",
    hints: [
      "Is the part being taken away (2/7) smaller than the part we have (5/7)?",
      "Wholes on the line: 6 − 3. Parts on the bar: 5/7 − 2/7.",
      "3 wholes and 3/7 → 3 3/7.",
    ],
    wrongFeedback:
      "Subtract wholes and parts separately: 6 − 3 = 3 wholes, 5/7 − 2/7 = 3/7, so 3 3/7. No regrouping is needed here — the part being taken (2/7) is smaller than the part there (5/7).",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 7,
        divisions: 7,
        points: [
          { at: { n: 47, d: 7 }, label: "6 5/7" },
          { at: { n: 24, d: 7 }, label: "3 3/7", tone: "result" },
        ],
        jumps: [{ from: { n: 47, d: 7 }, to: { n: 24, d: 7 }, label: "− 3 2/7" }],
      },
      caption: "Jump back 3 2/7 from 6 5/7 and land on 3 3/7.",
    },
  },
];

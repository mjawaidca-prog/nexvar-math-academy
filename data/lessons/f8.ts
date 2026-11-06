// Lesson F8 — transcribed from curriculum/content/U04-F8-problem-solving-clinic.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F8_GOAL =
  "I can solve multi-step problems that mix adding and subtracting fractions. I estimate first, I rename with a common denominator before I calculate, and I check whether my answer is reasonable.";

export const F8_VOCAB = [
  { term: "Estimate first", def: "round the numbers and predict about how big the answer should be, before calculating." },
  { term: "Multi-step problem", def: "a problem that needs more than one calculation, done in the right order." },
  { term: "Common denominator", def: "the shared denominator both fractions are renamed with before adding or subtracting (review from F5)." },
  { term: "Reasonableness check", def: "comparing the exact answer with the estimate and the story, and asking “could this be true?”" },
];

export const F8_TEACHING: Teaching = {
  workedExample:
    "Mia is baking two batches. Batch 1 uses 3/4 cup of sugar. Batch 2 uses 2/3 cup. She started with 2 cups of sugar. How much is left? Estimate first: batch 1 (3/4) is close to 1 cup, batch 2 (2/3) is close to 1/2 cup — total used ≈ 1 1/2 cups, so about 1/2 cup should be left. Example 1 — total used: 3/4 + 2/3. Product method, denominator 12: 9/12 + 8/12 = 17/12 = 1 5/12 cups. Example 2 — what is left: 2 − 1 5/12 = 7/12 cup. Reasonableness check: 7/12 is a bit more than 1/2 — close to the estimate of about 1/2 ✓.",
  selfExplanation: {
    prompt: "Why do we estimate before calculating?",
    choices: [
      "So we have a check — if the exact answer lands far from the estimate, something went wrong",
      "Because an estimate can replace the exact answer",
      "Because rounding always gives the same answer as calculating",
    ],
    answer: "So we have a check — if the exact answer lands far from the estimate, something went wrong",
  },
  paired:
    "Tom walks 5/6 km to the park, then 1/2 km more to the store. How far does he walk in total? → in sixths: 5/6 + 3/6 = 8/6 = 1 1/3 km",
  faded:
    "“A jug holds 7/8 L of juice. First 1/4 L is poured out, then another 1/8 L. Left = 7/8 − 2/8 − 1/8 = 4/8 = ___ in lowest terms” → 1/2 L",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "Batch 1: 3/4 = 9/12", parts: 12, shaded: 9 },
        { label: "Batch 2: 2/3 = 8/12", parts: 12, shaded: 8, tone: "b" },
        { label: "Left over: 7/12", parts: 12, shaded: 7, tone: "result" },
      ],
      line: {
        divisions: 12,
        points: [{ at: { n: 17, d: 12 }, label: "17/12 used" }],
        gap: { from: { n: 17, d: 12 }, to: { n: 2, d: 1 }, label: "7/12 left" },
      },
      caption: "Used 17/12 of the 2 cups. The gap up to 2 is what is left: 7/12.",
    },
    paired: {
      kind: "fraction",
      bars: [
        { label: "5/6 km", parts: 6, shaded: 5 },
        { label: "1/2 km = 3/6", parts: 6, shaded: 3, tone: "b" },
      ],
      caption: "In sixths: 5/6 + 3/6 = 8/6 = 1 1/3 km.",
    },
  },
};

export const F8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/2 + 1/3 − 1/6 = ___",
    answer: "2/3", accept: ["4/6"],
    hints: [
      "One common denominator works for all three — which one? (6.)",
      "In sixths on the line: 3/6 + 2/6 − 1/6 — walk the jumps.",
      "3/6 + 2/6 = 5/6, then 5/6 − 1/6 = 4/6 = 2/3.",
    ],
    wrongFeedback:
      "Use one denominator for all three — sixths: 3/6 + 2/6 − 1/6 = 4/6 = 2/3. Stop and compare: the answer is bigger than 1/2, because more was added than taken away.",
  },
  {
    n: 2, type: "short",
    question: "A recipe uses 2/3 cup of milk in the batter and 1/4 cup of milk in the sauce. How much milk is used in total?",
    answer: "11/12 cup", accept: ["11/12"],
    hints: [
      "Estimate: 2/3 + 1/4 is a bit less than 1 cup — keep that in mind.",
      "Product method, twelfths, on the bar: 2/3 = 8/12 and 1/4 = 3/12.",
      "8/12 + 3/12 = 11/12 cup ✓ (close to the estimate).",
    ],
    wrongFeedback:
      "Stop and compare first: 2/3 + 1/4 is a bit less than 1 cup. In twelfths: 8/12 + 3/12 = 11/12 cup. An answer over 1 cup, or one like 3/7 (added straight across), fails that check.",
  },
  {
    n: 3, type: "mc",
    question: "A bottle holds 5/6 L of water. Sam drinks 1/2 L. How much is left?",
    choices: ["1 (4/4)", "1/3 L", "4/6 L", "1/6 L"], answer: "1/3 L",
    hints: [
      "Rename 1/2 in sixths before subtracting.",
      "On the line in sixths: start at 5/6, jump back 3/6.",
      "5/6 − 3/6 = 2/6 = 1/3 L.",
    ],
    wrongFeedback:
      "Rename 1/2 in sixths first: 3/6. Then 5/6 − 3/6 = 2/6 = 1/3 L. Stop and compare: what is left must be less than the 5/6 L you started with.",
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 7/8 m long. First a piece 1/4 m long is cut off. Then another piece 3/8 m long is cut off. How much ribbon remains?",
    answer: "1/4 m", accept: ["2/8", "1/4"],
    hints: [
      "Estimate: 7/8 minus about 1/4 minus about 1/3 — a small piece should remain.",
      "Rename 1/4 = 2/8 on the bar, then cross out 2 eighths and 3 eighths from 7.",
      "7/8 − 2/8 − 3/8 = 2/8 = 1/4 m.",
    ],
    wrongFeedback:
      "Work in eighths the whole way: rename 1/4 as 2/8, then 7/8 − 2/8 − 3/8 = 2/8 = 1/4 m. Only a small piece should remain — an answer over 1/2 m means a step added instead of cutting away.",
  },
  {
    n: 5, type: "mc",
    question: "Homework takes 1/2 hour of math and 1/3 hour of reading. Total time?",
    choices: ["2/5 hour", "5/6 hour", "1/6 hour", "2/6 hour"], answer: "5/6 hour",
    hints: [
      "Before choosing — option A came from adding straight across. Why is that banned?",
      "In sixths: 1/2 = 3/6 and 1/3 = 2/6.",
      "3/6 + 2/6 = 5/6 hour.",
    ],
    wrongFeedback:
      "Stop and compare: your answer is smaller than one of the amounts you added, and adding can never do that. Rename both fractions with a common denominator, then add only the numerators.",
  },
  {
    n: 6, type: "short",
    question: "9/10 − 3/5 + 1/10 = ___",
    answer: "2/5", accept: ["4/10"],
    hints: [
      "Work left to right. Which fraction needs renaming first?",
      "3/5 = 6/10 on the line in tenths; jump back 6/10 from 9/10, then forward 1/10.",
      "9/10 − 6/10 = 3/10; 3/10 + 1/10 = 4/10 = 2/5.",
    ],
    wrongFeedback:
      "Rename 3/5 as 6/10 and work left to right: 9/10 − 6/10 = 3/10, then + 1/10 = 4/10 = 2/5. Doing the addition first changes the running total the subtraction starts from.",
  },
  {
    n: 7, type: "short",
    question: "Sam practises piano 3/4 hour on Saturday and 1/2 hour on Sunday. His goal is 2 hours for the weekend. How much more practice does he need to reach his goal?",
    answer: "3/4 hour", accept: ["3/4"],
    hints: [
      "Two steps: first find the total practised, then find the gap to 2. Estimate the gap first (he practised about 1 1/4 hours, so the gap is under 1 hour).",
      "Total on the bar in quarters: 3/4 + 2/4 = 5/4.",
      "2 − 5/4 = 8/4 − 5/4 = 3/4 hour more.",
    ],
    wrongFeedback:
      "Two steps: total practised first — 3/4 + 2/4 = 5/4 hours — then the gap to the goal: 2 − 5/4 = 3/4 hour. If your answer is the total itself (5/4) or more than 1 hour, the second step was skipped.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "Saturday: 3/4 h", parts: 4, shaded: 3 },
        { label: "Sunday: 1/2 h = 2/4", parts: 4, shaded: 2, tone: "b" },
        { label: "Goal: 2 h", parts: 8, shaded: 5, tone: "result" },
      ],
      caption: "5/4 h done. On the goal bar, 3 more eighths of 2 h are unshaded — that is 3/4 h still to practise.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis, straight across",
    question:
      "Jae adds 3/5 + 1/4 and gets 4/9. Jae's answer must be wrong — a sum cannot be smaller than 3/5 alone. Write the correct sum.",
    answer: "17/20", accept: ["12/20 + 5/20 = 17/20"],
    hints: [
      "Compare 4/9 with 3/5 — which is bigger? What does that tell you?",
      "Rename both fractions in twentieths on the bar.",
      "12/20 + 5/20 = 17/20.",
    ],
    wrongFeedback:
      "Stop and compare: your answer is smaller than one of the amounts you added, and adding can never do that. Rename both fractions with a common denominator, then add only the numerators.",
  },
  {
    n: 9, type: "short",
    question: "Compute: 5/8 + 1/4 − 1/8 = ___",
    answer: "3/4", accept: ["6/8"],
    hints: [
      "Rename 1/4 in eighths, then work left to right.",
      "On the line in eighths: 5/8 + 2/8 = 7/8, then jump back 1/8.",
      "7/8 − 1/8 = 6/8 = 3/4.",
    ],
    wrongFeedback:
      "Rename 1/4 as 2/8 and walk left to right: 5/8 + 2/8 = 7/8, then back 1/8 to 6/8 = 3/4. The final answer should be bigger than 5/8, since more was added than taken away.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — clinic correction, flipped fraction",
    question:
      "Correct this work: “6 pizzas shared equally among 8 friends. Each friend gets 8/6 of a pizza.” Explain the mistake and write the correct share.",
    answer: "3/4", accept: ["6/8", "3/4 of a pizza", "6/8 of a pizza"],
    hints: [
      "In a sharing story, what does the numerator name — the amount shared, or the number sharing?",
      "Place 8/6 on the line: it is past 1. Can each of 8 friends get more than 1 pizza from 6 pizzas?",
      "6 ÷ 8 = 6/8 = 3/4 each.",
    ],
    wrongFeedback:
      "Ask the F1 question: what is being shared? That amount is the numerator. Then check the size — could each person really get more than one whole here?",
  },
];

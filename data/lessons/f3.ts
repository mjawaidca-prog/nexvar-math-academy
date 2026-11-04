// Lesson F3 — transcribed from curriculum/content/U04-F3-equivalent-fractions.md
import type { PracticeItem } from "../u04";

export const F3_GOAL =
  "I can rename a fraction by scaling its numerator and denominator by the same factor, and I can scale a fraction down to lowest terms — without changing its value or its place on the number line.";

export const F3_VOCAB = [
  { term: "Equivalent fractions", def: "fractions that name the same value, like 1/2 and 2/4." },
  { term: "Factor", def: "a number you multiply by. Here it is the number both parts are scaled by." },
  { term: "Scale", def: "to multiply (or divide) the numerator and the denominator by the same factor." },
  { term: "Lowest terms", def: "a fraction whose numerator and denominator share no factor except 1." },
];

export const F3_TEACHING = {
  workedExample:
    "Rename 2/3 with denominator 6. Step 1: 3 × 2 = 6, so the scaling factor is 2. Step 2: Scale both numbers by 2 — numerator 2 × 2 = 4, denominator 3 × 2 = 6. Step 3: 2/3 = 4/6. Nothing about the value changed — only the name. Model: a bar in thirds with 2 shaded, redrawn in sixths with 4 shaded (the shaded amount is identical), beside a 0–2 number line where 2/3 and 4/6 are the same point. Why it works: the whole is cut into twice as many parts, each part is half as big, so you need twice as many parts to make the same amount.",
  selfExplanation: {
    prompt: "Why must the numerator be scaled too?",
    choices: [
      "It does not need to be",
      "The parts got smaller, so more of them are needed to make the same amount",
      "To make the fraction bigger",
    ],
    answer: "The parts got smaller, so more of them are needed to make the same amount",
  },
  paired: "Rename 3/4 with denominator 8. → 3/4 = 6/8",
  faded: "“2/5 renamed with denominator 20: the factor is 20 ÷ 5 = 4, so the numerator is 2 × 4 = ___.” → 8, so 2/5 = 8/20",
};

export const F3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rename 3/5 with denominator 10: 3/5 = ___/10.",
    answer: "6/10", accept: ["6"],
    hints: [
      "What factor turns 5 into 10?",
      "On the bar, fifths redrawn as tenths: each fifth becomes 2 tenths, so 3 fifths become how many tenths?",
      "Factor 2: 3 × 2 = 6, so 3/5 = 6/10.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write 8/12 in lowest terms.",
    answer: "2/3",
    hints: [
      "What factor do 8 and 12 share?",
      "Scale down step by step on the bar: 8/12 = 4/6 = 2/3.",
      "Divide both by 4: 8 ÷ 4 = 2, 12 ÷ 4 = 3, giving 2/3.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Write a fraction equivalent to 5/4 with denominator 20.",
    answer: "25/20",
    hints: [
      "What factor turns 4 into 20?",
      "The line point stays past 1 — only the name changes. Scale the numerator by the same factor.",
      "Factor 5: 5 × 5 = 25, so 5/4 = 25/20.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "Which fraction is equivalent to 4/6?",
    choices: ["5/7", "2/3", "4/12", "8/6"], answer: "2/3",
    hints: [
      "Which choice comes from scaling both numbers, not adding or scaling one?",
      "Check A: adding 1 to both numbers never keeps the value. Check the bar: 4/6 shaded is the same amount as 2/3.",
      "Scale down by 2: 4/6 = 2/3.",
    ],
    wrongFeedback:
      "You added. Adding changes the value — check the line: the two fractions are different points. Renaming only works when you multiply or divide both numbers by the same factor.",
  },
  {
    n: 5, type: "mc",
    question: "7/8 = ?/32. The missing numerator is:",
    choices: ["28", "11", "21", "35"], answer: "28",
    hints: [
      "What factor turns 8 into 32?",
      "Each eighth is cut into 4 parts on the bar, so each part counted becomes 4 parts.",
      "Factor 4: 7 × 4 = 28.",
    ],
  },
  {
    n: 6, type: "short",
    question: "In a set of 18 counters, 12 are red. Write the fraction of red counters in lowest terms.",
    answer: "2/3",
    hints: [
      "Write the fraction first: how many red out of how many in the set?",
      "12/18. Group the counters into groups of 6: 2 of the 3 groups are red.",
      "Scale down by 6: 12/18 = 2/3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A jug holds 6/8 of a litre of juice. Write this amount in lowest terms.",
    answer: "3/4 of a litre", accept: ["3/4", "3/4 L", "0.75 of a litre"],
    hints: [
      "What factor do 6 and 8 share?",
      "On the line, 6/8 and the answer sit at the same point: three quarters.",
      "Scale down by 2: 6/8 = 3/4.",
    ],
  },
  {
    n: 8, type: "short",
    question: "On a 0–2 line, 4/10 sits at exactly the same point as a simpler fraction. Which fraction?",
    answer: "2/5",
    hints: [
      "What factor do 4 and 10 share?",
      "Tenths redrawn as fifths on the line: every 2 tenth-steps make 1 fifth-step.",
      "Scale down by 2: 4/10 = 2/5.",
    ],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Jay says: “3/4 = 4/5, because I added 1 to the numerator and 1 to the denominator.” Find Jay's mistake and give a correct equivalent fraction for 3/4.",
    answer: "3/4 = 6/8",
    accept: ["6/8", "Adding changes the value; 3/4 = 6/8", "3/4 = 9/12", "3/4 = 12/16"],
    hints: [
      "Did Jay scale, or did he add?",
      "Check both fractions on the line: do 3/4 and 4/5 land on the same point?",
      "They land on different points, so they are not equivalent. Scale 3/4 by 2 instead: 6/8.",
    ],
    wrongFeedback:
      "You added. Adding changes the value — check the line: 3/4 and 4/5 are different points. Renaming only works when you multiply or divide both numbers by the same factor.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — lowest terms, bigger than 1",
    question: "Write 18/12 in lowest terms, and then as a mixed number.",
    answer: "3/2 = 1 1/2", accept: ["1 1/2", "3/2", "1.5"],
    hints: [
      "What is the biggest factor 18 and 12 share?",
      "On the line, the answer sits halfway between 1 and 2. Scale down by 6.",
      "18 ÷ 6 = 3, 12 ÷ 6 = 2, so 18/12 = 3/2 = 1 1/2.",
    ],
  },
];

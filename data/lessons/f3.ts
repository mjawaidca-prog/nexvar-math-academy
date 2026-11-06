// Lesson F3 — transcribed from curriculum/content/U04-F3-equivalent-fractions.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F3_GOAL =
  "I can rename a fraction by scaling its numerator and denominator by the same factor, and I can scale a fraction down to lowest terms — without changing its value or its place on the number line.";

export const F3_VOCAB = [
  { term: "Equivalent fractions", def: "fractions that name the same value, like 1/2 and 2/4." },
  { term: "Factor", def: "a number you multiply by. Here it is the number both parts are scaled by." },
  { term: "Scale", def: "to multiply (or divide) the numerator and the denominator by the same factor." },
  { term: "Lowest terms", def: "a fraction whose numerator and denominator share no factor except 1." },
];

export const F3_TEACHING: Teaching = {
  workedExample:
    "Rename 2/3 with denominator 6. Step 1: 3 × 2 = 6, so the scaling factor is 2. Step 2: Scale both numbers by 2 — numerator 2 × 2 = 4, denominator 3 × 2 = 6. Step 3: 2/3 = 4/6. Nothing about the value changed — only the name. Why it works: the whole is cut into twice as many parts, each part is half as big, so you need twice as many parts to make the same amount.",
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
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "2/3", parts: 3, shaded: 2 },
        { label: "4/6", parts: 6, shaded: 4 },
      ],
      line: { divisions: 6, points: [{ at: { n: 2, d: 3 }, label: "2/3", sublabel: "= 4/6" }] },
      caption: "Same shaded length, same point — only the name changed.",
    },
    paired: {
      kind: "fraction",
      bars: [
        { label: "3/4", parts: 4, shaded: 3 },
        { label: "6/8", parts: 8, shaded: 6 },
      ],
      caption: "Cut each quarter in 2: 3/4 = 6/8.",
    },
  },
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
    wrongFeedback:
      "The factor is 2 (5 × 2 = 10), and BOTH numbers scale by it: 3 × 2 = 6. If only the denominator changed (3/10), the value moved — renaming never moves the point on the line.",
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
    wrongFeedback:
      "Scale down by the shared factor, 4: 8 ÷ 4 = 2 and 12 ÷ 4 = 3. Stopping at 4/6 is a true rename but not lowest terms — 4 and 6 still share a factor.",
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
    wrongFeedback:
      "4 → 20 is a factor of 5, so the numerator scales by 5 too: 5 × 5 = 25. The renamed fraction must stay past 1 on the line — 5/20 or 9/20 would name a smaller amount.",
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
    wrongFeedback:
      "8 → 32 is a factor of 4, so scale the numerator by 4: 7 × 4 = 28. Adding the factor instead (7 + 4 = 11) changes the value — a rename must keep the same point.",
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
    wrongFeedback:
      "Start with 12 out of 18: 12/18. Scale down by 6 to get 2/3. Check what each number counts: red counters on top, all the counters in the set below.",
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
    wrongFeedback:
      "6 and 8 share the factor 2: divide both by 2 to get 3/4. The amount in the jug cannot change when it is renamed — subtracting 1 from both numbers (5/7) names a different amount.",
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
    wrongFeedback:
      "4 and 10 share the factor 2: 4/10 scales down to 2/5 — the same point on the line. A simpler name uses fewer, bigger parts; it never moves the point.",
    visual: {
      kind: "fraction",
      bars: [],
      line: { divisions: 10, points: [{ at: { n: 4, d: 10 }, label: "4/10", sublabel: "= 2/5" }] },
      caption: "4/10 and 2/5 are the same point.",
    },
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
    wrongFeedback:
      "The biggest shared factor is 6: 18/12 = 3/2, which is 1 1/2. Stopping at 9/6 or 6/4 is a true rename, but not lowest terms — both numbers still share a factor.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "1 whole", parts: 12, shaded: 12 },
        { label: "18/12", parts: 12, shaded: 6 },
      ],
      line: { divisions: 12, points: [{ at: { n: 18, d: 12 }, label: "18/12", sublabel: "1 1/2" }] },
      caption: "18/12 in lowest terms is 3/2 — one and a half wholes.",
    },
  },
];

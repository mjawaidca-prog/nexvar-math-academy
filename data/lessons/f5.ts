// Lesson F5 — transcribed from curriculum/content/U04-F5-adding-fractions.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F5_GOAL =
  "I can add two fractions by first rewriting them with a common denominator, then adding the numerators — and I can say why adding straight across is wrong.";

export const F5_VOCAB = [
  { term: "Common denominator", def: "the same denominator for both fractions, so both name the same size of part." },
  { term: "Relating factor", def: "the number one denominator is multiplied by to reach the common denominator (from F4)." },
  { term: "Sum", def: "the result of an addition." },
  { term: "Simplify", def: "rewrite a fraction in lowest terms by dividing numerator and denominator by the same number." },
];

export const F5_TEACHING: Teaching = {
  workedExample:
    "1/2 + 1/4. Step 1: The parts are different sizes — halves and quarters cannot be counted together yet. Step 2: 4 is a multiple of 2, so the denominators are related. The relating factor is 2 — multiply the smaller denominator by 2 to reach 4 (2 × 2 = 4). Scale 1/2 by that same factor of 2: 1/2 = 2/4. The amount did not change — only the size of the parts. Step 3: Now both fractions name quarters. Add the numerators, keep the denominator: 2/4 + 1/4 = 3/4. The denominator names the size of the parts — we never add denominators, because we are counting parts, not changing their size.",
  selfExplanation: {
    prompt: "Why do we change 1/2 into 2/4 before adding?",
    choices: [
      "Fractions can only be added when they name the same size of part",
      "A bigger denominator always gives a bigger answer",
      "Because the answer must have the bigger denominator",
    ],
    answer: "Fractions can only be added when they name the same size of part",
  },
  paired: "1/6 + 1/3 → 1/3 = 2/6, so 1/6 + 2/6 = 3/6 = 1/2",
  faded: "“3/8 + 1/4: 1/4 = 2/8, so 3/8 + 2/8 = ___” → 5/8",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "1/2 + 1/4 = 2/4 + 1/4", parts: 4, shaded: 2, shadedB: 1 }],
      line: {
        divisions: 4,
        jumps: [
          { from: { n: 0, d: 1 }, to: { n: 2, d: 4 }, label: "+ 2/4" },
          { from: { n: 2, d: 4 }, to: { n: 3, d: 4 }, label: "+ 1/4" },
        ],
        points: [{ at: { n: 3, d: 4 }, label: "3/4", tone: "result" }],
      },
      caption: "Count the quarters: 2 + 1 = 3. The denominator never gets added.",
    },
    paired: {
      kind: "fraction",
      bars: [{ label: "1/6 + 1/3 = 1/6 + 2/6", parts: 6, shaded: 1, shadedB: 2 }],
      caption: "3/6 — which is 1/2 of the bar.",
    },
  },
};

export const F5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/5 + 3/5 = ___",
    answer: "4/5",
    hints: [
      "Do these fractions already share a denominator?",
      "One bar in fifths: shade 1 fifth, then 3 more fifths — how many fifths in total?",
      "Same denominator, so just add numerators: 1/5 + 3/5 = 4/5.",
    ],
    wrongFeedback:
      "The parts already match — fifths — so only the counts add: 1 + 3 = 4 fifths. An answer with a different denominator (like 4/10) changed the size of the parts, which adding never does.",
  },
  {
    n: 2, type: "short",
    question: "2/9 + 1/3 = ___",
    answer: "5/9",
    hints: [
      "Are 9 and 3 related? Which is the multiple?",
      "Rewrite 1/3 in ninths on the bar: 1/3 = 3/9.",
      "2/9 + 3/9 = 5/9.",
    ],
    wrongFeedback:
      "1/3 has to be renamed first: in ninths it is 3/9. Then 2/9 + 3/9 = 5/9. Adding straight across (3/12) treats the parts as if they changed size.",
  },
  {
    n: 3, type: "mc",
    question: "1/2 + 1/3 =",
    choices: ["2/5", "5/6", "2/6", "1/5"], answer: "5/6",
    hints: [
      "Are 2 and 3 related, or do you need the product method?",
      "In sixths on the line: 1/2 = 3/6 and 1/3 = 2/6.",
      "3/6 + 2/6 = 5/6.",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts — adding 2 and 3 would change the parts themselves. Rewrite both fractions with a common denominator, then add only the numerators.",
  },
  {
    n: 4, type: "short",
    question: "5/6 + 5/6 = ___. (You may answer as a fraction or a mixed number.)",
    answer: "1 2/3", accept: ["10/6", "5/3", "1 4/6"],
    hints: [
      "The denominators already match — what do you add?",
      "5 sixths + 5 sixths = 10 sixths; 6 sixths make 1 whole, leaving 4 sixths. Simplify 4/6.",
      "10/6 = 1 4/6 = 1 2/3.",
    ],
    wrongFeedback:
      "Add the numerators only — the parts stay sixths: 5/6 + 5/6 = 10/6, which is more than one whole.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "5/6", parts: 6, shaded: 5 },
        { label: "5/6 more", parts: 6, shaded: 5, tone: "b" },
      ],
      caption: "5/6 + 5/6 = 10/6 — more than one bar: 1 2/3.",
    },
  },
  {
    n: 5, type: "short",
    question: "Aisha sews two pieces of ribbon: 3/4 m and 1/2 m. How much ribbon does she use in total?",
    answer: "1 1/4 m", accept: ["5/4", "1 1/4", "5/4 m"],
    hints: [
      "What operation joins two lengths?",
      "Rewrite 1/2 in quarters on the bar: 1/2 = 2/4.",
      "3/4 + 2/4 = 5/4 = 1 1/4 m.",
    ],
    wrongFeedback:
      "Rename 1/2 in quarters: 2/4. Then 3/4 + 2/4 = 5/4 = 1 1/4 m. Stop and compare: the total must be longer than either piece alone — an answer under 3/4 m cannot be a total.",
  },
  {
    n: 6, type: "mc",
    question: "3/10 + 2/5 =",
    choices: ["5/15", "7/10", "1/2", "5/10"], answer: "7/10",
    hints: [
      "Is 10 a multiple of 5? What is the relating factor?",
      "2/5 = 4/10 on the bar in tenths.",
      "3/10 + 4/10 = 7/10.",
    ],
    wrongFeedback:
      "2/5 renamed in tenths is 4/10, so the sum is 3/10 + 4/10 = 7/10. 5/15 adds the denominators; 5/10 adds the numerators but forgets to rename 2/5 first.",
  },
  {
    n: 7, type: "short",
    question: "5/8 + 1/4 = ___",
    answer: "7/8",
    hints: [
      "Which denominator is the multiple?",
      "1/4 = 2/8 on the line in eighths.",
      "5/8 + 2/8 = 7/8.",
    ],
    wrongFeedback:
      "1/4 becomes 2/8, so count eighths: 5 + 2 = 7 eighths. If your denominator changed, the parts were treated as changing size — they never do.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Leo says: “1/2 + 1/3 = 2/5, because 1 + 1 = 2 and 2 + 3 = 5.” Find Leo's mistake and write the correct sum.",
    answer: "5/6",
    hints: [
      "Check Leo's answer against the bar: is 2/5 bigger or smaller than 1/2 alone?",
      "Halves and thirds are different sizes of part — rewrite both in sixths first.",
      "1/2 = 3/6, 1/3 = 2/6, sum = 5/6.",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts — adding 2 and 3 would change the parts themselves. Rewrite both fractions with a common denominator, then add only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "1/2 = 3/6", parts: 6, shaded: 3 },
        { label: "1/3 = 2/6", parts: 6, shaded: 2, tone: "b" },
      ],
      line: {
        divisions: 6,
        points: [
          { at: { n: 5, d: 6 }, label: "5/6", tone: "result" },
          { at: { n: 2, d: 5 }, label: "Leo's 2/5", tone: "attention", labelSide: "below" },
        ],
      },
      caption: "The real sum lands on 5/6. Leo's 2/5 lands somewhere else entirely.",
    },
  },
  {
    n: 9, type: "short",
    question: "A smoothie has 2/3 L of milk and 1/2 L of juice. How much liquid is that in total?",
    answer: "1 1/6 L", accept: ["7/6", "1 1/6", "7/6 L"],
    hints: [
      "Are 3 and 2 related, or is this the product method?",
      "In sixths: 2/3 = 4/6 and 1/2 = 3/6.",
      "4/6 + 3/6 = 7/6 = 1 1/6 L.",
    ],
    wrongFeedback:
      "In sixths: 2/3 = 4/6 and 1/2 = 3/6, so the total is 7/6 = 1 1/6 L. A straight-across answer like 3/5 is smaller than the milk alone — and a total can never be smaller than one of its parts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — sum > 1",
    question: "7/8 + 3/4 = ___. Give a mixed number.",
    answer: "1 5/8", accept: ["13/8"],
    hints: [
      "Convert 3/4 into eighths first — what is the relating factor?",
      "3/4 = 6/8; count eighths on the line: 7 + 6 = 13 eighths, which passes 8/8 = 1.",
      "7/8 + 6/8 = 13/8 = 1 5/8.",
    ],
    wrongFeedback:
      "3/4 renamed in eighths is 6/8: 7 + 6 = 13 eighths = 1 5/8. 13/8 is the right amount but this question asks for a mixed number; a sum like 10/12 added the denominators.",
  },
];

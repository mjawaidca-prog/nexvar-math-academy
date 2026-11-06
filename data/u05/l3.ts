// Lesson U05 L3 - transcribed from curriculum/content/U05-L3-proportions-stating-equivalence.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U05L3_GOAL =
  "I can state a proportion - two equal ratios written as fractions, a/b = c/d - and find a missing term by spotting the scale factor between the two ratios.";

export const U05L3_VOCAB = [
  { term: "Proportion", def: "a statement that two ratios are equal, written like 2/3 = 4/6." },
  { term: "Term (of a proportion)", def: "each of the four numbers in a proportion." },
  { term: "Missing term", def: "the unknown value in a proportion, often written as n, to be found by scaling." },
];

export const U05L3_TEACHING = {
  workedExample:
    "3 pens cost $6. A pack of 6 of the same pens costs $12. Step 1: Write each deal as a ratio in fraction form, keeping the same order (pens over dollars): 3/6 and 6/12. Step 2: The deals are the same value - 6/12 scales down to 3/6 - so state the equivalence: 3/6 = 6/12. That statement is a proportion. Step 3: Read it in words: '3 pens for $6 is the same rate as 6 pens for $12.' A proportion is a sentence that says 'this ratio equals that ratio,' and the order of quantities must match on both sides.",
  selfExplanation: {
    prompt: "A proportion is a statement that...",
    choices: [
      "Two ratios are equal",
      "One ratio is bigger than another",
      "Two ratios that use the same numbers",
    ],
    answer: "Two ratios are equal",
  },
  paired: "5 apples cost $10; 10 of the same apples cost $20. Write the proportion (apples over dollars) -> 5/10 = 10/20",
  faded:
    "\"4/5 = ___/15\" -> 12",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: {
        label: "pens", max: 6,
        marks: [
          { value: 0, text: "0" },
          { value: 3, text: "3" },
          { value: 6, text: "6" },
        ],
      },
      bottom: {
        label: "dollars", max: 12,
        marks: [
          { value: 0, text: "0" },
          { value: 6, text: "6" },
          { value: 12, text: "12" },
        ],
      },
      caption: "3 pens align with $6, and 6 pens align with $12: the pairs line up because 3/6 = 6/12. That statement is a proportion.",
    } satisfies VisualSpec,
    paired: {
      kind: "doubleLine",
      top: {
        label: "apples", max: 10,
        marks: [
          { value: 0, text: "0" },
          { value: 5, text: "5" },
          { value: 10, text: "10" },
        ],
      },
      bottom: {
        label: "dollars", max: 20,
        marks: [
          { value: 0, text: "0" },
          { value: 10, text: "10" },
          { value: 20, text: "20" },
        ],
      },
      caption: "5/10 = 10/20 — same rate, aligned marks.",
    } satisfies VisualSpec,
  },
};

export const U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write a proportion for this situation, using fractions: a printer prints 4 pages in 8 seconds, and 6 pages in 12 seconds.",
    answer: "4/8 = 6/12", accept: ["4/8=6/12"],
    hints: [
      "Which two quantities go in each ratio, and in which order?",
      "First ratio: 4 pages over 8 seconds; second: 6 pages over 12 seconds - set them equal if they describe the same rate.",
      "4/8 = 6/12 - both scale to 1/2, so the statement is true.",
    ],
    wrongFeedback:
      "Check the order on both sides: each fraction must be pages over seconds, the order named in the lesson. First deal: 4 pages over 8 seconds. Second deal: 6 pages over 12 seconds. Set them equal: 4/8 = 6/12.",
  },
  {
    n: 2, type: "short",
    question: "Solve: 2/3 = n/9.",
    answer: "n = 6", accept: ["n=6", "6"],
    hints: [
      "Compare the denominators: 3 -> 9 is what scale factor?",
      "Use that factor on the numerator - see it on the double number line: 3, 6, 9 aligned with 2, 4, 6.",
      "3 x 3 = 9, so 2 x 3 = 6: n = 6.",
    ],
    wrongFeedback:
      "The denominators set the factor: 3 -> 9 is x 3, so the numerator takes x 3 too: 2 x 3 = 6. n = 6. A numerator scaled by a different factor breaks the equality.",
  },
  {
    n: 3, type: "mc",
    question: "Which statement is a true proportion?",
    choices: ["1/2 = 3/4", "3/5 = 6/10", "2/7 = 4/21", "5/6 = 10/18"], answer: "3/5 = 6/10",
    hints: [
      "A true proportion has both sides scaling to the same ratio - test each by scaling down.",
      "6/10 scales down to 3/5. Check the others: 3/4, 4/21, and 10/18 do not match their partners.",
      "Only one choice has equal ratios on both sides: 3/5 = 6/10.",
    ],
    wrongFeedback:
      "A proportion is a claim that two ratios are EQUAL. Test it: scale one side down and see if it lands on the other.",
  },
  {
    n: 4, type: "short",
    question: "Solve: 5/8 = 15/n.",
    answer: "n = 24", accept: ["n=24", "24"],
    hints: [
      "This time compare the numerators: 5 -> 15 is what factor?",
      "Apply x 3 to the denominator - the ratio table for 5 : 8 reads 5:8, 10:16, 15:24.",
      "8 x 3 = 24, so n = 24.",
    ],
    wrongFeedback:
      "Compare the numerators this time: 5 -> 15 is x 3, so the denominator takes x 3 as well: 8 x 3 = 24. n = 24.",
  },
  {
    n: 5, type: "short",
    question: "3 kg of apples cost $9. At the same rate, 6 kg of apples cost $18. Write the proportion that states this equivalence (kilograms over dollars).",
    answer: "3/9 = 6/18", accept: ["3/9=6/18"],
    hints: [
      "Keep the order the same on both sides: kilograms first, dollars second.",
      "First deal: 3 over 9. Second deal: 6 over 18. Are the ratios equal?",
      "6/18 scales down to 3/9, so 3/9 = 6/18 states the equivalence.",
    ],
    wrongFeedback:
      "Keep the named order on both sides - kilograms over dollars: 3/9 = 6/18. Flipping the order on one side only states a different comparison, even with the same numbers.",
  },
  {
    n: 6, type: "short",
    question: "Solve: n/12 = 3/4.",
    answer: "n = 9", accept: ["n=9", "9"],
    hints: [
      "Compare the denominators: 4 -> 12 is x 3.",
      "The numerator must scale by the same factor - follow it on the double number line.",
      "3 x 3 = 9, so n = 9.",
    ],
    wrongFeedback:
      "The denominators give the factor: 4 -> 12 is x 3, so the numerator scales by 3 as well: 3 x 3 = 9. n = 9.",
  },
  {
    n: 7, type: "mc",
    question: "Solve: 4/9 = 12/n. n =",
    choices: ["18", "27", "13", "24"], answer: "27",
    hints: [
      "4 -> 12 is what scale factor?",
      "Apply x 3 to the denominator 9.",
      "9 x 3 = 27, so n = 27. (18 comes from scaling the denominator by only x 2 while the numerator was scaled by x 3 - the two-different-factors error.)",
    ],
    wrongFeedback:
      "One factor must serve both terms: 4 -> 12 is x 3, so the denominator takes x 3 too: 9 x 3 = 27. n = 27. Scaling the denominator by a smaller factor breaks the proportion.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam writes the proportion 2/5 = 6/10 and says: \"I multiplied the numerator by 3 and the denominator by 2.\" Find Liam's mistake and write the correct proportion.",
    answer: "2/5 = 6/15", accept: ["The two terms must be scaled by the same factor: 2/5 = 6/15"],
    hints: [
      "Check Liam's claim: does 6/10 scale down to 2/5?",
      "6/10 = 3/5, so one of his factors is wrong. Which position must match the numerator's x 3?",
      "Scale the denominator by 3 as well: 5 x 3 = 15, giving 2/5 = 6/15.",
    ],
    wrongFeedback:
      "A proportion scales both terms by the SAME factor. Check the answer 6/10: it scales down to 3/5, not 2/5, so the two sides are not equal. Scale the denominator by 3 as well: 2/5 = 6/15.",
  },
  {
    n: 9, type: "short",
    question: "A drink mix uses 2 cups of cocoa for every 5 cups of flour. Write a proportion and use it to find how many cups of cocoa go with 15 cups of flour.",
    answer: "6 cups of cocoa", accept: ["6", "n = 6", "2/5 = n/15, so n = 6"],
    hints: [
      "Set cocoa over flour on both sides; which term is unknown?",
      "Flour: 5 -> 15 is x 3 on the ratio table - use the same factor on cocoa.",
      "2 x 3 = 6 cups of cocoa.",
    ],
    wrongFeedback:
      "Flour sets the factor: 5 -> 15 is x 3, so cocoa scales by 3 as well: 2 x 3 = 6 cups of cocoa. Both sides of the proportion use the same factor.",
    visual: {
      kind: "doubleLine",
      top: {
        label: "cocoa (cups)", max: 6,
        marks: [
          { value: 0, text: "0" },
          { value: 2, text: "2" },
          { value: 6, text: "?" },
        ],
      },
      bottom: {
        label: "flour (cups)", max: 15,
        marks: [
          { value: 0, text: "0" },
          { value: 5, text: "5" },
          { value: 15, text: "15" },
        ],
      },
      caption: "Flour 5 → 15 is a scale of 3. The cocoa mark that aligns with 15 takes the same scale.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - missing term, larger scale",
    question: "Solve: 6/8 = n/32.",
    answer: "n = 24", accept: ["n=24", "24"],
    hints: [
      "Compare the denominators: 8 -> 32 is what factor?",
      "8 x 4 = 32, so use x 4 on the numerator - or simplify 6/8 to 3/4 first, then scale 4 -> 32 by x 8: 3 x 8 = 24 either way.",
      "6 x 4 = 24, so n = 24.",
    ],
    wrongFeedback:
      "Compare the denominators first: 8 -> 32 is x 4, so the numerator scales by 4 as well: 6 x 4 = 24. (Simplify first and it agrees: 6/8 = 3/4, and 3 x 8 = 24.) A numerator scaled by a different factor than its denominator breaks the proportion.",
  },
];

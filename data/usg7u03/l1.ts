// Lesson USG7U03 L1 - CCSS 7.EE.A.2 (rewriting expressions in different forms)
import type { PracticeItem } from "../u04";
import type { USG7U03LessonData } from "./index";

export const USG7U03L1_GOAL =
  "I can rewrite a percent-change expression in different forms - a + 0.05a = 1.05a - and explain what each form shows about the problem.";

export const USG7U03L1_VOCAB = [
  { term: "Equivalent expressions", def: "expressions that name the same value for every value of the variable: a + 0.05a and 1.05a are equivalent." },
  { term: "Multiplier", def: "the single number you multiply the original amount by after a percent change: a 5% increase has multiplier 1.05; a 20% discount has multiplier 0.80." },
  { term: "Percent increase", def: "an amount added on, measured as a percent of the original: a 5% tax on a means paying a + 0.05a." },
  { term: "Original amount", def: "the starting value a percent change acts on - the price before tax, the population before growth." },
];

export const USG7U03L1_TEACHING: USG7U03LessonData["teaching"] = {
  workedExample:
    "A jacket costs $40, and sales tax is 5%. Form 1 (add the tax on): total = a + 0.05a with a = 40: 40 + 0.05 x 40 = 40 + 2 = $42. Form 2 (one multiplication): a + 0.05a = 1.05a, so total = 1.05 x 40 = $42. Same answer, different light: the form 1.05a shows in one glance that the total is 105% of the original price. Discounts work the same way downward: 20% off means a - 0.20a = 0.80a - the multiplier 0.80 says 'you pay 80% of the original.' The multiplier is always 1 + (percent as a decimal) for an increase, and 1 - (percent as a decimal) for a decrease.",
  selfExplanation: {
    prompt: "A price rises by 8%. Which expression gives the new price in ONE multiplication?",
    choices: ["a + 8", "1.08a", "0.08a"],
    answer: "1.08a",
  },
  paired:
    "Rewrite as a single multiplier: a cost c with 12% tax added. -> c + 0.12c = 1.12c.",
  faded:
    "\"A 30% discount: a - 0.30a = ___a. The multiplier means you pay ___% of the original price.\" -> 0.70; 70",
};

export const USG7U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite x + 0.09x as a single term.",
    answer: "1.09x", accept: ["1.09 x"],
    hints: [
      "x is the same as 1x. Add the coefficients.",
      "1 + 0.09 = ?",
      "Combine into one multiplier times x.",
    ],
    wrongFeedback: "x + 0.09x = 1x + 0.09x = 1.09x. The multiplier for a 9% increase is 1.09.",
  },
  {
    n: 2, type: "short",
    question: "A $60 item has 10% tax. Use the multiplier form (1.10 x 60) to find the total cost.",
    answer: "$66", accept: ["66", "66 dollars", "$66.00"],
    hints: [
      "Multiply the price by the multiplier 1.10.",
      "1.10 x 60 = 60 + 6.",
      "60 + (10% of 60) = ?",
    ],
    wrongFeedback: "1.10 x 60 = $66. (The tax alone is $6; the question asks for the total.)",
  },
  {
    n: 3, type: "mc",
    question: "The expression y - 0.25y equals:",
    choices: ["0.25y", "0.75y", "1.25y", "y"], answer: "0.75y",
    hints: [
      "y is 1y. Subtract the coefficients.",
      "1 - 0.25 = ?",
      "The result is the multiplier for a 25% decrease, times y.",
    ],
    wrongFeedback: "y - 0.25y = 1y - 0.25y = 0.75y. A 25% decrease leaves 75% of the original.",
  },
  {
    n: 4, type: "short",
    question: "A town's population grows by 4% in one year. Write the multiplier that gives next year's population from this year's.",
    answer: "1.04", accept: ["x 1.04", "multiply by 1.04"],
    hints: [
      "An increase of 4% means new = original + 0.04 x original.",
      "Multiplier = 1 + 0.04.",
      "1 + 0.04 = ?",
    ],
    wrongFeedback: "Growth of 4% gives the multiplier 1 + 0.04 = 1.04. (0.04 alone would give only the increase, not the new total.)",
  },
  {
    n: 5, type: "mc",
    question: "The expression 0.85b represents:",
    choices: [
      "b increased by 15%",
      "b decreased by 15%",
      "b decreased by 85%",
      "85% more than b",
    ],
    answer: "b decreased by 15%",
    hints: [
      "0.85b means 85% of b remains.",
      "If 85% remains, what percent was taken away?",
      "100% - 85% = ?",
    ],
    wrongFeedback: "0.85b is 85% of b, so 15% was removed: b decreased by 15%. (Decreased by 85% would leave only 0.15b.)",
  },
  {
    n: 6, type: "short",
    question: "A $250 bike is discounted 20%. Use the multiplier form to find the sale price.",
    answer: "$200", accept: ["200", "200 dollars", "$200.00"],
    hints: [
      "A 20% discount has multiplier 1 - 0.20 = 0.80.",
      "Multiply 250 by 0.80.",
      "0.80 x 250 = ?",
    ],
    wrongFeedback: "The multiplier for 20% off is 0.80, and 0.80 x 250 = $200. (The discount itself is $50 - the question asks for the price you pay.)",
  },
  {
    n: 7, type: "short",
    question: "The multiplier 1.35m came from m plus a percent increase. What was the percent increase?",
    answer: "35%", accept: ["35", "35 percent"],
    hints: [
      "The multiplier is 1 + (percent as a decimal).",
      "1.35 - 1 = 0.35.",
      "Write 0.35 as a percent.",
    ],
    wrongFeedback: "1.35 = 1 + 0.35, so the increase was 0.35 = 35%.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For a 6% increase, Noah writes the multiplier as 0.06 and computes the new total as 0.06 times the original. Find Noah's mistake: what is the correct multiplier for the new total?",
    answer: "1.06", accept: ["the multiplier is 1.06", "x 1.06"],
    hints: [
      "Noah's 0.06 computes only the increase, not the total.",
      "The total is the original (100%) PLUS the increase (6%).",
      "Multiplier = 1 + 0.06.",
    ],
    wrongFeedback:
      "0.06 gives only the 6% increase. The new total is the original plus the increase: multiplier 1 + 0.06 = 1.06.",
  },
  {
    n: 9, type: "short",
    question: "A restaurant bill is $80, and you add a 25% tip. Use a multiplier to find the total you pay.",
    answer: "$100", accept: ["100", "100 dollars"],
    hints: [
      "The multiplier for adding 25% is 1.25.",
      "Multiply 80 by 1.25.",
      "1.25 x 80 = 80 + 20 = ?",
    ],
    wrongFeedback: "Multiplier 1.25: 1.25 x 80 = $100 total. (The tip alone is $20.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rewrite p - 0.40p as a single term. (b) A $90 coat is discounted 40%. Use your multiplier to find the sale price.",
    answer: "(a) 0.60p (b) $54", accept: ["0.6p; 54", "0.60p; $54", "(a) 0.6p. (b) $54."],
    hints: [
      "For (a): 1 - 0.40 = ?",
      "For (b): multiply 90 by the multiplier from (a).",
      "0.60 x 90 = ?",
    ],
    wrongFeedback:
      "(a) p - 0.40p = 0.60p - after a 40% discount you pay 60% of the original. (b) 0.60 x 90 = $54.",
  },
];

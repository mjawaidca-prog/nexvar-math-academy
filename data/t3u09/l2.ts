// Lesson T3U09 L2 - transcribed from curriculum/content/T3U09-pricing-currency.md
import type { PracticeItem } from "../u04";

export const T3U09L2_GOAL =
  "I can find the percent increase or decrease between an original price and a new price, apply a percent markup or discount to get a new price, and compare two promotions fairly.";

export const T3U09L2_VOCAB = [
  { term: "Percent increase", def: "how much a price grew, expressed as a percent OF THE ORIGINAL price." },
  { term: "Percent decrease", def: "how much a price fell, expressed as a percent OF THE ORIGINAL price." },
  { term: "Markup", def: "the percent a store adds to its cost to set the selling price." },
  { term: "Discount", def: "a percent taken off the price; a 25% discount means you pay 75%." },
];

export const T3U09L2_TEACHING = {
  workedExample:
    "A jacket's price rises from $40 to $50. What is the percent increase? Step 1: Find the change: 50 - 40 = $10. Step 2: Compare the change to the ORIGINAL price: 10/40 = 0.25. Step 3: As a percent: 0.25 x 100 = 25%. The percent increase is 25%. On the percent bar: the original $40 is the whole bar (100%). The extra $10 is one quarter of that bar - 25%. Say it plainly: percent change is always \"change / ORIGINAL\". The original is the whole; the new price is never the whole for this calculation.",
  selfExplanation: {
    prompt: "The $10 increase is divided by $40 and not by $50 because...",
    choices: [
      "Percent change measures the change against where the price STARTED",
      "$40 is the smaller number, and smaller is easier",
    ],
    answer: "Percent change measures the change against where the price STARTED",
  },
  paired: "A skateboard drops from $80 to $60. Find the percent decrease. -> Change 20; 20/80 = 0.25 -> 25% decrease",
  faded:
    "\"A price rises from $200 to $230: change = $30; percent increase = 30 / ___ x 100 = ___%\" -> 200; 15",
};

export const T3U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A jacket's price rises from $40 to $50. What is the percent increase?",
    answer: "25%", accept: ["25 percent", "25% increase"],
    hints: [
      "What is the change in dollars, and which price is the original?",
      "On the percent bar, the original $40 is the whole bar. What fraction of the bar is the change?",
      "Set up change / original = 10 / 40, then x 100 for the percent.",
    ],
    wrongFeedback:
      "You divided the change by the NEW price. Percent change is measured against the ORIGINAL price - the price you started from.",
  },
  {
    n: 2, type: "short",
    question: "A skateboard drops from $80 to $60. What is the percent decrease?",
    answer: "25%", accept: ["25 percent", "25% decrease"],
    hints: [
      "Did the price go up or down, and by how many dollars?",
      "The whole bar is the original $80. Place the $20 change on it.",
      "Set up 20 / 80, then x 100.",
    ],
    wrongFeedback:
      "The change is $20, but $20 is not 20%. Express the change as a fraction of the original $80 first, then as a percent.",
  },
  {
    n: 3, type: "mc",
    question: "A $25 video game is increased by 20%. What is the new price?",
    choices: ["$5", "$20", "$30", "$45"], answer: "$30",
    hints: [
      "Is the new price bigger or smaller than $25 - which options can you eliminate?",
      "Find 20% of 25 first (10% is 2.50; double it).",
      "Set up new price = 25 + (0.20 x 25) and compute it.",
    ],
    wrongFeedback:
      "A is the amount of the increase, not the new price. An increase ADDS to the original: new price = original + increase.",
  },
  {
    n: 4, type: "short",
    question: "Shoes priced at $64 are on sale for 25% off. What is the sale price?",
    answer: "$48", accept: ["$48.00"],
    hints: [
      "\"25% off\" - do you pay 25%, or pay 100% - 25%?",
      "Find the discount amount on the percent bar, then subtract.",
      "Set up 64 - (0.25 x 64) and compute it.",
    ],
    wrongFeedback:
      "You found the discount ($16) but stopped. The sale price is what you PAY: original minus the discount.",
  },
  {
    n: 5, type: "short",
    question: "A bike shop buys a helmet for $30 and marks it up by 40% to set the selling price. What is the selling price?",
    answer: "$42", accept: ["$42.00"],
    hints: [
      "The shop's cost is $30 - is the selling price above or below that?",
      "Markup amount = 40% of the cost. Add it on.",
      "Set up 30 + (0.40 x 30) and compute it.",
    ],
    wrongFeedback:
      "A markup ADDS to the store's cost. $12 is the markup amount, not the selling price - add it to the $30 cost.",
  },
  {
    n: 6, type: "short",
    question: "A phone case costs $20. Its price drops to $17. What is the percent decrease?",
    answer: "15%", accept: ["15 percent", "15% decrease"],
    hints: [
      "What is the change, in dollars? What is the original price?",
      "Change as a fraction of the original bar: 3 out of 20.",
      "Set up 3 / 20, then x 100.",
    ],
    wrongFeedback:
      "The drop is $3. To make it a percent, divide the change by the original $20 - 3 out of 20, not 3 out of 17.",
  },
  {
    n: 7, type: "short",
    question: "A used bike is listed at $200, then relisted at $230. What is the percent increase?",
    answer: "15%", accept: ["15 percent", "15% increase"],
    hints: [
      "Which price came first? The percent is measured from there.",
      "Change = 230 - 200. Put it over the original on the bar.",
      "Set up 30 / 200, then x 100.",
    ],
    wrongFeedback:
      "Check your base: the change $30 is compared to $200, the first price. 30/230 uses the new price as the whole - that is a different question.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"The price fell from $50 to $40, so that's a 10% decrease - it went down by $10.\" Find Sara's mistake and give the correct percent decrease.",
    answer: "20% decrease", accept: ["Sara confused dollars with percent. The decrease is $10, but as a percent of the ORIGINAL price it is 10 / 50 = 0.20 = 20% decrease.", "20%"],
    hints: [
      "Sanity check: is $10 out of $50 really only a tenth of the price?",
      "Write the decrease as a fraction of the original $50.",
      "Set up 10 / 50, then x 100; name the dollars-vs-percent confusion.",
    ],
    wrongFeedback:
      "The gate requires the corrected percent AND the reason: $10 off is an amount; a percent must be measured against the original $50.",
  },
  {
    n: 9, type: "short",
    question: "The same $40 shirt is sold two ways: Store A gives 25% off; Store B gives $12 off. Which promotion saves you more money, and what do you pay at each store?",
    answer: "Store B saves more - pay $30 at Store A, $28 at Store B", accept: ["Store B saves more. Store A: save 25% of 40 = $10, pay $30. Store B: save $12, pay $28.", "Store B"],
    hints: [
      "What does each store actually charge you at the till?",
      "Store A: take 25% of 40 off. Store B: take $12 off.",
      "Compute both final prices - 40 - (0.25 x 40) and 40 - 12 - and compare.",
    ],
    wrongFeedback:
      "Convert both promotions to final prices before judging. '25% off' sounds large, but 25% of THIS price is only $10 - percents shrink with the price.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A jacket originally costs $90. It is discounted 30%. Later, the sale price is increased by 30%. Is the final price back to $90? Show the calculation and explain.",
    answer: "No - the final price is $81.90", accept: ["No. Sale price: 90 x 0.70 = $63. Increase: 30% of 63 = $18.90, so final price = 63 + 18.90 = $81.90. The 30% increase is taken on the smaller sale price, so it adds back less than the discount removed.", "No, $81.90"],
    hints: [
      "After the discount, what price does the second 30% act on?",
      "Do it in two passes on the bar: first 70% of 90, then add 30% of THAT result.",
      "Set up 90 x 0.70, then take 30% of the result and add it on; compare with $90.",
    ],
    wrongFeedback:
      "The trap is assuming the two 30%s cancel. They are percents of DIFFERENT amounts - the second 30% acts on $63, not on $90.",
  },
];

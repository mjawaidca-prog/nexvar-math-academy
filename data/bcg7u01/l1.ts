// Lesson BCG7U01 L1 - BC Grade 7 "financial literacy" (financial percentage calculations)
import type { PracticeItem } from "../u04";
import type { BCG7U01LessonData } from "./index";

export const BCG7U01L1_GOAL =
  "I can calculate sales tax (GST and PST in BC), tips, discounts, and sale prices using percents.";

export const BCG7U01L1_VOCAB = [
  { term: "GST", def: "the federal Goods and Services Tax: 5% added to most prices in Canada." },
  { term: "PST", def: "the BC Provincial Sales Tax: 7% added to most prices in British Columbia. Together GST + PST = 12%." },
  { term: "Discount", def: "an amount taken off a price, usually a percent. Sale price = regular price - discount." },
  { term: "Tip", def: "an extra percent of a bill given for service, calculated on the price of the meal or service." },
];

export const BCG7U01L1_TEACHING: BCG7U01LessonData["teaching"] = {
  workedExample:
    "A jacket costs $80. It is on sale for 25% off, and then tax is added. What do you pay? Step 1 (discount first): 25% of $80 = 0.25 x 80 = $20 off. Sale price = 80 - 20 = $60. Step 2 (tax on the SALE price): in BC, GST 5% + PST 7% = 12% tax. 12% of $60 = 0.12 x 60 = $7.20. Step 3 (total): 60 + 7.20 = $67.20. Say it plainly: discount comes off first, and tax is charged on the price you actually pay — never on the old price.",
  selfExplanation: {
    prompt: "Why is the tax calculated on $60 and not on the original $80?",
    choices: [
      "Because $60 is a rounder number",
      "Because tax is charged on the sale price — the price actually paid after the discount",
      "Because taxes are always calculated last in the day",
    ],
    answer: "Because tax is charged on the sale price — the price actually paid after the discount",
  },
  paired: "A $50 game is 10% off, then 12% tax is added. -> Discount: 0.10 x 50 = $5, sale price $45. Tax: 0.12 x 45 = $5.40. Total: $50.40",
  faded: "\"A $200 bike is 20% off: discount = 0.20 x 200 = $___; sale price = $___; tax at 12% = $___; total = $___\" -> 40; 160; 19.20; 179.20",
};

export const BCG7U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the GST (5%) on a $60 purchase?",
    answer: "$3", accept: ["3", "$3.00"],
    hints: [
      "GST is 5% of the price. Write 5% as 0.05.",
      "Multiply: 0.05 x 60.",
      "0.05 x 60 = $3.",
    ],
    wrongFeedback: "GST = 5% of the price: 0.05 x $60 = $3.",
  },
  {
    n: 2, type: "short",
    question: "What is the PST (7%) on a $60 purchase in BC?",
    answer: "$4.20", accept: ["4.20", "4.2", "$4.2"],
    hints: [
      "PST is 7% of the price. Write 7% as 0.07.",
      "Multiply: 0.07 x 60.",
      "0.07 x 60 = $4.20.",
    ],
    wrongFeedback: "PST = 7% of the price: 0.07 x $60 = $4.20.",
  },
  {
    n: 3, type: "short",
    question: "An item costs $50 before tax. With BC's total tax of 12%, what is the total cost?",
    answer: "$56", accept: ["56", "$56.00"],
    hints: [
      "Find the tax first: 12% of $50.",
      "0.12 x 50 = $6 tax. Add it to the price.",
      "50 + 6 = $56.",
    ],
    wrongFeedback: "Tax is 0.12 x $50 = $6, so the total cost is 50 + 6 = $56.",
  },
  {
    n: 4, type: "short",
    question: "A meal costs $40. You leave a 15% tip (calculated on the $40). How much is the tip?",
    answer: "$6", accept: ["6", "$6.00"],
    hints: [
      "Write 15% as 0.15 and multiply by the bill.",
      "0.15 x 40.",
      "0.15 x 40 = $6.",
    ],
    wrongFeedback: "Tip = 15% of the bill: 0.15 x $40 = $6.",
  },
  {
    n: 5, type: "short",
    question: "A $75 backpack is on sale for 20% off. What is the sale price (before tax)?",
    answer: "$60", accept: ["60", "$60.00"],
    hints: [
      "Find the discount first: 20% of $75.",
      "0.20 x 75 = $15 off. Subtract from the regular price.",
      "75 - 15 = $60.",
    ],
    wrongFeedback: "The discount is 0.20 x $75 = $15, so the sale price is 75 - 15 = $60.",
  },
  {
    n: 6, type: "mc",
    question: "An item costs $100 before tax. With 12% tax in BC, the total cost is:",
    choices: ["$100", "$120", "$112", "$88"], answer: "$112",
    hints: [
      "Tax adds 12% of $100 to the price.",
      "0.12 x 100 = $12 tax.",
      "100 + 12 = $112.",
    ],
    wrongFeedback: "Tax is added, not subtracted: 12% of $100 is $12, and 100 + 12 = $112.",
  },
  {
    n: 7, type: "mc",
    question: "Which of these is NOT a discount?",
    choices: ["A price drops from $50 to $40", "20% off a $30 shirt", "A price rises from $30 to $36", "A $10 coupon taken off a $60 bill"], answer: "A price rises from $30 to $36",
    hints: [
      "A discount always makes the price go DOWN.",
      "Three choices lower the price. One raises it.",
      "A rise from $30 to $36 is a price increase, not a discount.",
    ],
    wrongFeedback: "A discount lowers the price you pay. A rise from $30 to $36 makes the price higher, so it is not a discount.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Chen says: \"GST is 5% and PST is 7%, so the total tax rate in BC is 57%.\" Find Chen's mistake and give the correct total tax rate.",
    answer: "12%", accept: ["12 percent", "The rates add: 5% + 7% = 12%"],
    hints: [
      "Do the two percents multiply, or add?",
      "Both taxes apply to the same price, so their rates combine by adding.",
      "5% + 7% = 12%.",
    ],
    wrongFeedback: "Percent rates for taxes on the same price are ADDED, not joined as digits: 5% + 7% = 12% total tax in BC.",
  },
  {
    n: 9, type: "short",
    question: "A family's restaurant bill is $64. They leave a 15% tip on the $64. How much is the tip?",
    answer: "$9.60", accept: ["9.60", "9.6", "$9.6"],
    hints: [
      "Write 15% as 0.15 and multiply by 64.",
      "0.15 x 64: 0.15 x 60 = 9 and 0.15 x 4 = 0.60.",
      "9 + 0.60 = $9.60.",
    ],
    wrongFeedback: "Tip = 0.15 x $64 = $9.60.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Shoes cost $120. They are 30% off, and then 12% tax is added to the sale price. (a) What is the sale price? (b) What is the total cost after tax?",
    answer: "(a) $84 (b) $94.08", accept: ["84; 94.08", "(a) 84 (b) 94.08"],
    hints: [
      "Discount first: 30% of $120, subtract. Then tax on the sale price only.",
      "(a) 0.30 x 120 = $36 off. (b) 0.12 x (sale price).",
      "(a) 120 - 36 = $84. (b) Tax = $10.08, total = $94.08.",
    ],
    wrongFeedback: "Part (a): discount = 0.30 x $120 = $36, so the sale price is $84. Part (b): tax is on the sale price: 0.12 x $84 = $10.08, total $94.08 — not tax on $120.",
  },
];

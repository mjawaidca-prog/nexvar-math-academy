// Lesson ONG8U03 L1 - ON G8 F1.6/F1.5
import type { PracticeItem } from "../u04";
import type { ONG8U03LessonData } from "./index";

export const ONG8U03L1_GOAL =
  "I can compare credit cards by interest rate, annual fee and rewards, and compare ways to get more value when spending, including sales and loyalty programs, to choose the best option for a scenario.";

export const ONG8U03L1_VOCAB = [
  { term: "Annual fee", def: "a yearly charge for having a credit card or membership, paid whether or not you use it." },
  { term: "Rewards / loyalty program", def: "a program that gives points, cash back or discounts for spending or shopping at a store, which can be exchanged for value later." },
  { term: "Discount", def: "a reduction in price, often given as a percent off during a sale." },
];

export const ONG8U03L1_TEACHING: ONG8U03LessonData["teaching"] = {
  workedExample:
    "Compare two credit cards for someone in Markham who spends $1,000 a year on the card and always repays in full. Card A: no annual fee, no rewards. Yearly cost: $0. Card B: $39 annual fee, rewards worth about $20 a year at her spending level. Yearly net: $39 fee - $20 rewards = $19 cost. Card A is better FOR HER, because she repays in full (so interest rates do not affect her) and her rewards do not cover Card B's fee. The best card depends on the person's habits: spending level, and whether they carry a balance and pay interest.",
  selfExplanation: {
    prompt: "Why does the interest rate not matter in this comparison?",
    choices: [
      "Because interest rates are the same on all cards, so there is never any difference to compare",
      "Because annual fees replace interest on all cards, so card companies never charge both",
      "Because she repays in full every month, so no interest is ever charged",
    ],
    answer: "Because she repays in full every month, so no interest is ever charged",
  },
  paired:
    "Sale comparison: a $80 jacket at 25% off costs $80 - 0.25 x $80 = $80 - $20 = $60. The same jacket at another store is regularly $65 with no sale. -> The sale price ($60) beats the regular price ($65): always compare the final price you pay, not just the size of the discount.",
  faded:
    "A $50 game is on sale for 10% off. The discount is 0.10 x $50 = $5, so the sale price is $50 - $5 = ___. -> $45",
};

export const ONG8U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A $120 bike helmet is on sale for 25% off. What is the sale price?",
    answer: "$90",
    accept: ["90", "90 dollars", "$90.00"],
    hints: ["Discount = 0.25 x $120 = $30.", "Sale price = $120 - $30.", "Sale price is $90."],
    wrongFeedback: "Discount is 0.25 x $120 = $30, so the sale price is $120 - $30 = $90.",
  },
  {
    n: 2, type: "mc",
    question: "Card C has a $0 annual fee. Card D has a $75 annual fee and gives rewards worth about $30 a year to a light spender. For that spender, which card costs less overall?",
    choices: ["Card D, because rewards always beat fees", "Card C, because $0 fee beats a $75 fee with only $30 of rewards", "They cost the same"],
    answer: "Card C, because $0 fee beats a $75 fee with only $30 of rewards",
    hints: ["Net cost of D = fee - rewards.", "$75 - $30 = $45 net cost, versus $0.", "Card C costs less overall."],
    wrongFeedback: "Card D's net cost is $75 - $30 = $45 per year, while Card C costs $0. For this spender, Card C is cheaper.",
  },
  {
    n: 3, type: "mc",
    question: "Who should care MOST about a credit card's interest rate?",
    choices: ["Someone who repays the full balance every month", "Someone who often carries a balance from month to month", "Someone who never uses the card"],
    answer: "Someone who often carries a balance from month to month",
    hints: ["Interest is charged only on balances still owing.", "Carrying a balance means interest is charged.", "The balance-carrier cares most about the rate."],
    wrongFeedback: "Interest is charged on balances carried over, so a person who often carries a balance is affected most by the interest rate. Full repayers are charged no interest.",
  },
  {
    n: 4, type: "short",
    question: "A loyalty program gives 2 points for every $1 spent. How many points do you earn on a $150 purchase?",
    answer: "300 points",
    accept: ["300", "300 pts"],
    hints: ["Multiply spending by points per dollar.", "2 x $150 = ?", "You earn 300 points."],
    wrongFeedback: "Points earned = 2 points per dollar x $150 = 300 points.",
  },
  {
    n: 5, type: "short",
    question: "Shoes regularly cost $70. They are on sale for 20% off. What is the sale price?",
    answer: "$56",
    accept: ["56", "56 dollars", "$56.00"],
    hints: ["Discount = 0.20 x $70 = $14.", "Sale price = $70 - $14.", "Sale price is $56."],
    wrongFeedback: "Discount is 0.20 x $70 = $14, so the sale price is $70 - $14 = $56.",
  },
  {
    n: 6, type: "mc",
    question: "A store offers 500 bonus loyalty points worth $5, but only if you spend $100 today on things you did not plan to buy. What is the smartest judgement?",
    choices: ["It is a great deal, because points are free money", "Spending $100 unplanned to gain $5 of points is not good value", "You should always chase every points offer"],
    answer: "Spending $100 unplanned to gain $5 of points is not good value",
    hints: ["Compare what you give with what you get.", "$100 of unplanned spending for $5 back.", "The offer is not good value."],
    wrongFeedback: "Rewards only add value on spending you would do anyway. Spending $100 you did not plan to spend in order to gain $5 of points leaves you $95 worse off.",
  },
  {
    n: 7, type: "mc",
    question: "Card E: 19.99% interest, no annual fee. Card F: 12.99% interest, $29 annual fee. Priya carries a balance of about $1,000 all year. Roughly how much interest does each card charge in a year?",
    choices: ["E: about $200; F: about $130", "E: about $20; F: about $13", "Both charge about $29"],
    answer: "E: about $200; F: about $130",
    hints: ["Interest for a year is roughly rate x balance.", "0.20 x $1,000 = $200; 0.13 x $1,000 = $130.", "E charges about $200, F about $130."],
    wrongFeedback: "Rough yearly interest: Card E, 0.1999 x $1,000 is about $200. Card F, 0.1299 x $1,000 is about $130. (The annual fee is separate from interest.)",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A $250 phone is on sale for 30% off. What is the sale price?",
    answer: "$175",
    accept: ["175", "175 dollars", "$175.00"],
    hints: ["Discount = 0.30 x $250 = $75.", "Sale price = $250 - $75.", "Sale price is $175."],
    wrongFeedback: "Discount is 0.30 x $250 = $75, so the sale price is $250 - $75 = $175.",
  },
  {
    n: 9, type: "mc",
    question: "Which gives the customer more value?",
    choices: ["Paying $48 for an item, regular price", "Paying $48 for the same item and earning loyalty points worth $4 toward a future purchase", "Paying $52 for the same item with no points"],
    answer: "Paying $48 for the same item and earning loyalty points worth $4 toward a future purchase",
    hints: ["Same item - compare price and extras.", "Same $48 price plus $4 of points beats $48 alone.", "Same price plus points is more value."],
    wrongFeedback: "At the same $48 price, earning $4 of usable points adds value. Paying $52 with no points is the worst of the three.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a bigger percent discount always means a lower final price than a smaller discount at another store.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Discounts apply to different starting prices.", "Compare final prices, not just percents.", "A big discount on a high price can still cost more: false."],
    wrongFeedback: "False. What matters is the final price: 50% off a $100 item is $50, which is more than 10% off a $50 item ($45). Compare final prices.",
  },
];

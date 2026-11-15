// Lesson BCG6U01 L1 - BC G6 "financial literacy"
import type { PracticeItem } from "../u04";
import type { BCG6U01LessonData } from "./index";

export const BCG6U01L1_GOAL =
  "I can make informed decisions about saving and purchasing: set a saving goal, work out how long it will take, plan a simple budget, and compare prices before I buy.";

export const BCG6U01L1_VOCAB = [
  { term: "Budget", def: "a plan for money that shows what comes in and where it will go - spending and saving - before the money is used." },
  { term: "Saving goal", def: "a specific amount you plan to save, for a specific purpose, like $120 for a bicycle." },
  { term: "Need", def: "something you must have to live, learn or stay safe and warm, like winter boots or food." },
  { term: "Want", def: "something you would like to have but can live without, like a second skateboard or a new game." },
];

export const BCG6U01L1_TEACHING: BCG6U01LessonData["teaching"] = {
  workedExample:
    "Mina gets $10 a week in allowance and wants a bicycle that costs $120. She has already saved $30. Step 1 (how much more?): $120 - $30 = $90 still needed. Step 2 (how long?): $90 / $10 per week = 9 weeks. That is a SAVING GOAL with a plan, not just a wish. Now an informed purchase decision. Two stores sell the same helmet: Store A charges $48. Store B charges $52 but Mina has a $6-off coupon, so she would actually pay $52 - $6 = $46. Store B with the coupon is the better buy, by $2. An informed decision compares the FULL price you will actually pay - not the sticker price alone.",
  selfExplanation: {
    prompt: "Mina needs 9 more weeks of saving because...",
    choices: [
      "Bicycles always take 9 weeks to save for",
      "She still needs $90, and $90 / $10 a week = 9 weeks",
      "Her allowance will grow bigger every week until it reaches the price of the bicycle all by itself",
    ],
    answer: "She still needs $90, and $90 / $10 a week = 9 weeks",
  },
  paired:
    "Leo gets $8 a week and wants a $56 scooter. He has saved $24. How many more weeks until he can buy it? -> He still needs $56 - $24 = $32, and $32 / $8 = 4 more weeks.",
  faded:
    "\"A jacket costs $75. You have saved $45 and you save $6 a week. You still need $75 - $45 = $30, and that takes 30 / 6 = ___ weeks\" -> 5",
  visuals: {
    workedExample: {
      kind: "moneySet",
      groups: [
        { kind: "bill20", count: 1 },
        { kind: "bill10", count: 1 },
      ],
      showCountUp: true,
      caption: "Mina's savings so far: one $20 bill and one $10 bill make $30 toward the $120 bicycle.",
    },
  },
};

export const BCG6U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Ari gets $8 a week in allowance. A book he wants costs $40, and he has already saved $16. How many more weeks until he can buy the book?",
    answer: "3 weeks", accept: ["3", "three weeks"],
    hints: [
      "First find how much more Ari needs: price minus savings so far.",
      "He needs $40 - $16 = $24 more. Now divide by his weekly allowance.",
      "Compute: $24 / $8 per week.",
    ],
    wrongFeedback:
      "Work in two steps: he still needs $40 - $16 = $24, and at $8 a week that is $24 / $8 = 3 more weeks - not 5 (that would be saving the full $40 from zero).",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is a NEED?",
    choices: ["A new video game", "A second skateboard", "Winter boots", "A bag of candy"], answer: "Winter boots",
    hints: [
      "A need is something you must have to stay safe, warm, fed or able to learn.",
      "Games, extra boards and candy are wants - enjoyable, but not required.",
      "Pick the item that protects you from a Canadian winter.",
    ],
    wrongFeedback:
      "Winter boots are a need: they keep feet warm and dry, which is about safety and health. The game, the second skateboard and the candy are wants - nice to have, but nobody needs them.",
  },
  {
    n: 3, type: "short",
    question: "Leo is planning his $50. He sets aside $20 for a gift and $15 for snacks, and saves the rest. How much does he save?",
    answer: "$15", accept: ["15", "15 dollars", "$15.00"],
    hints: [
      "Add the two planned spends first.",
      "Gift plus snacks is $20 + $15 = $35. The budget total is $50.",
      "Compute: $50 - $35.",
    ],
    wrongFeedback:
      "The planned spends total $20 + $15 = $35, so the amount left for saving is $50 - $35 = $15.",
  },
  {
    n: 4, type: "short",
    question: "A pack of 6 pens costs $3.60. A pack of 10 pens costs $5.50. Which pack costs less per pen?",
    answer: "The pack of 10 pens", accept: ["pack of 10", "the 10-pack", "10-pack", "the pack of 10"],
    hints: [
      "Find the price of one pen in each pack: total price divided by number of pens.",
      "Pack of 6: $3.60 / 6 = $0.60 per pen. Now do the pack of 10.",
      "Pack of 10: $5.50 / 10 = $0.55 per pen. Compare $0.60 and $0.55.",
    ],
    wrongFeedback:
      "Compare per-pen prices, not pack prices. The 6-pack costs $3.60 / 6 = $0.60 per pen; the 10-pack costs $5.50 / 10 = $0.55 per pen. The 10-pack is cheaper per pen even though the pack costs more overall.",
  },
  {
    n: 5, type: "mc",
    question: "Before buying a $90 backpack, which is the most informed decision?",
    choices: ["Buy the first one you see", "Choose the one with the brightest colour", "Compare the full price at two stores first", "Ask a friend to pick for you"], answer: "Compare the full price at two stores first",
    hints: [
      "An informed decision uses information about the real cost.",
      "Colour and speed do not tell you anything about price or value.",
      "Pick the choice where you gather price information before paying.",
    ],
    wrongFeedback:
      "An informed decision is based on information - here, the full price at more than one store. Buying the first one you see, choosing by colour, or letting a friend pick gives you no price information at all.",
  },
  {
    n: 6, type: "short",
    question: "Aisha saves $12 a week toward a $96 helmet. How many weeks will it take her to save the full amount?",
    answer: "8 weeks", accept: ["8", "eight weeks"],
    hints: [
      "Divide the goal by the amount saved each week.",
      "Set it up: $96 / $12.",
      "Check: 12 x 8 = 96.",
    ],
    wrongFeedback:
      "Divide the goal by the weekly saving: $96 / $12 = 8 weeks. Multiplying or adding the two numbers does not answer \"how many weeks.\"",
  },
  {
    n: 7, type: "mc",
    question: "Which is NOT a saving strategy?",
    choices: ["Put part of your allowance away each week", "Wait for a sale before you buy", "Spend all your money the day you get it", "Compare prices at two stores"], answer: "Spend all your money the day you get it",
    hints: [
      "Three of these help money grow or stretch further. One empties your hands immediately.",
      "A saving strategy must leave some money unspent.",
      "Pick the choice where nothing is left to save.",
    ],
    wrongFeedback:
      "Spending everything the day you get it leaves exactly $0 to save, so it cannot be a saving strategy. Setting money aside weekly, waiting for sales, and comparing prices all help you reach a goal.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev says: \"The jacket costs $60 and I get $15 a week, so I need 3 weeks of allowance.\" Find Dev's mistake: how many weeks does he really need?",
    answer: "4 weeks", accept: ["4", "four weeks", "Dev divided wrong. $60 / $15 = 4 weeks, not 3. Three weeks would give him only $45."],
    hints: [
      "Check Dev's claim by multiplying: what is 3 x $15?",
      "Three weeks gives $45, which is less than $60. He needs more weeks.",
      "Compute the real answer: $60 / $15.",
    ],
    wrongFeedback:
      "Check by multiplying: 3 weeks x $15 = $45, which cannot pay for a $60 jacket. The correct division is $60 / $15 = 4 weeks.",
  },
  {
    n: 9, type: "short",
    question: "Sara has $45. She wants a game that costs $28 and a book that costs $22. Can she buy both? If not, how much more money does she need?",
    answer: "No, she needs $5 more", accept: ["no, $5 more", "$5 more", "5 more dollars", "No - she needs 5 more dollars", "no"],
    hints: [
      "Add the two prices first, then compare with $45.",
      "The total is $28 + $22 = $50.",
      "Compute the shortfall: $50 - $45.",
    ],
    wrongFeedback:
      "The two items cost $28 + $22 = $50 altogether. Sara has $45, so she cannot buy both - she needs $50 - $45 = $5 more.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Tom saves $9 a week toward a $72 bike light. How many weeks will it take? (b) Which is the better buy: 4 muffins for $6.00, or 6 muffins for $8.40?",
    answer: "(a) 8 weeks (b) 6 muffins for $8.40", accept: ["8 weeks; 6 muffins for $8.40", "(a) 8 weeks. (b) The 6 muffins - $8.40 / 6 = $1.40 each, which beats $6.00 / 4 = $1.50 each."],
    hints: [
      "For (a): divide the goal by the weekly saving. For (b): find the price per muffin in each pack.",
      "(a) $72 / $9. (b) $6.00 / 4 = $1.50 per muffin; $8.40 / 6 = $1.40 per muffin.",
      "Write both answers: (a) the number of weeks; (b) the pack with the lower per-muffin price.",
    ],
    wrongFeedback:
      "Part (a): $72 / $9 = 8 weeks. Part (b): per muffin, the 4-pack costs $1.50 and the 6-pack costs $1.40, so the 6 muffins for $8.40 are the better buy.",
  },
];

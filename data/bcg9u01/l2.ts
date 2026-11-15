// Lesson BCG9U01 L2 - BC G9 "financial literacy" (budgets, planned purchases)
import type { PracticeItem } from "../u04";
import type { BCG9U01LessonData } from "./index";

export const BCG9U01L2_GOAL =
  "I can create a budget that fits income and expenses together, and I can plan a purchase by saving a set amount over time.";

export const BCG9U01L2_VOCAB = [
  { term: "Budget", def: "a written plan that fits expenses to income for a period of time, so spending is decided before it happens." },
  { term: "Income", def: "money coming in: wages, allowance, or money raised for an event." },
  { term: "Expense", def: "money going out: rent, food, transit, supplies - anything you pay for." },
  { term: "Planned purchase", def: "a bigger buy you prepare for in advance: you set the price, save a fixed amount regularly, and buy when the savings reach the price." },
];

export const BCG9U01L2_TEACHING: BCG9U01LessonData["teaching"] = {
  workedExample:
    "A class has raised $300 to host a community celebration and builds a budget before spending anything. Planned expenses: food $140, decorations $45, supplies $60. Step 1 (total the expenses): 140 + 45 + 60 = $245. Step 2 (compare with income): the money available is $300, and $245 is less than $300, so the plan fits. Step 3 (the buffer): $300 - $245 = $55 left over for surprises - a working budget always keeps a buffer instead of planning to spend every cent. If expenses had totalled more than $300, the class would have to cut an expense or raise more money BEFORE the event, not discover the problem at the till.",
  selfExplanation: {
    prompt: "The celebration budget has $55 left over because...",
    choices: [
      "Budgets always leave $55 left over",
      "The expenses add to $245, and $300 - $245 = $55",
      "The food costs the most, so the leftover is whatever is left under the food bar on the expense chart",
    ],
    answer: "The expenses add to $245, and $300 - $245 = $55",
  },
  paired:
    "A family budgets $500 for a trip: travel $210, food $160, activities $90. How much is left as a buffer? -> Expenses: 210 + 160 + 90 = $460. Left over: $500 - $460 = $40.",
  faded:
    "\"Income is $250. Expenses are $90 + $75 + $40 = $205. The amount left for savings is 250 - 205 = $___\" -> 45",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 3],
      yRange: [0, 160],
      yStep: 20,
      bars: [
        { label: "Food", value: 140, tone: "a" },
        { label: "Decorations", value: 45 },
        { label: "Supplies", value: 60 },
      ],
      caption: "The celebration's planned expenses: food $140, decorations $45, supplies $60 - $245 in total, against $300 raised.",
    },
  },
};

export const BCG9U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sam's monthly budget: income $1,200; expenses are rent $700, food $300 and transit $100. How much money is left over?",
    answer: "$100", accept: ["100", "100 dollars"],
    hints: [
      "Total the expenses first.",
      "Expenses: 700 + 300 + 100 = $1,100.",
      "Compute: income minus expenses, 1,200 - 1,100.",
    ],
    wrongFeedback:
      "The expenses total $700 + $300 + $100 = $1,100, so the leftover is $1,200 - $1,100 = $100. Subtracting only one expense from the income overstates what is left.",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is an EXPENSE in a monthly budget?",
    choices: ["Money earned from a part-time job", "A cash birthday gift from an aunt", "The monthly bus pass payment", "Interest earned on savings"], answer: "The monthly bus pass payment",
    hints: [
      "An expense is money going OUT.",
      "Wages, gifts and interest are all money coming in.",
      "Pick the choice where money leaves your hands.",
    ],
    wrongFeedback:
      "The bus pass payment is money going out - an expense. The part-time job pay, the cash gift and the interest are all money coming in, which is income.",
  },
  {
    n: 3, type: "short",
    question: "A laptop costs $850. You save $85 a month toward it. How many months until you can buy it?",
    answer: "10 months", accept: ["10", "ten months"],
    hints: [
      "Divide the price by the monthly saving.",
      "Set it up: 850 / 85.",
      "Check: 85 x 10 = 850.",
    ],
    wrongFeedback:
      "Months needed = price / monthly saving = $850 / $85 = 10 months. Saving for fewer months would not reach the price.",
  },
  {
    n: 4, type: "short",
    question: "Nia earns $150 babysitting. Her planned expenses are a $45 gift, a $30 bus pass and $25 of snacks. How much can she put into savings?",
    answer: "$50", accept: ["50", "50 dollars"],
    hints: [
      "Total her expenses, then subtract from what she earned.",
      "Expenses: 45 + 30 + 25 = $100.",
      "Compute: 150 - 100.",
    ],
    wrongFeedback:
      "Her expenses total $45 + $30 + $25 = $100, so savings get $150 - $100 = $50. Subtracting only the biggest expense would leave her plan short on the other two.",
  },
  {
    n: 5, type: "mc",
    question: "A budget is balanced when...",
    choices: ["Expenses are much larger than income", "You spend everything you earn", "Expenses are planned to be no more than income", "You never save anything"], answer: "Expenses are planned to be no more than income",
    hints: [
      "Balanced means the plan fits: what goes out must fit inside what comes in.",
      "Spending more than you earn - or spending every cent - leaves nothing and risks debt.",
      "Pick the choice where outflows fit within inflows.",
    ],
    wrongFeedback:
      "A balanced budget keeps planned expenses at or below income, ideally with something left for savings. Expenses larger than income mean the plan cannot work, no matter how carefully it is written down.",
  },
  {
    n: 6, type: "short",
    question: "An event budget lists: hall rental $120, food $230, music $50, decorations $40. What is the total cost of the event?",
    answer: "$440", accept: ["440", "440 dollars"],
    hints: [
      "Add all four expenses; group them to make the addition easier.",
      "120 + 230 = 350, and 50 + 40 = 90.",
      "Add the two subtotals.",
    ],
    wrongFeedback:
      "Add every line: $120 + $230 + $50 + $40 = $440. Leaving out a line - or mis-adding the hundreds - is how event budgets go wrong.",
  },
  {
    n: 7, type: "short",
    question: "You plan to buy a $96 bike helmet in exactly 6 months. How much must you save each month?",
    answer: "$16", accept: ["16", "16 dollars", "$16 per month"],
    hints: [
      "Monthly saving = price divided by number of months.",
      "Set it up: 96 / 6.",
      "Check: 16 x 6 = 96.",
    ],
    wrongFeedback:
      "Divide the price by the months available: $96 / 6 = $16 per month. Saving less each month would leave you short of the price at the deadline.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A budget lists income of $500 and expenses of $210, $180 and $130. The planner writes: \"$20 left over.\" Find the planner's mistake: what is the budget's real position?",
    answer: "Over budget by $20", accept: ["$20 over budget", "20 dollars over budget", "Nothing is left - expenses total $520, so the budget is $20 over", "-20"],
    hints: [
      "Total the three expenses carefully before believing the planner.",
      "210 + 180 + 130 = 520. Compare that with the $500 income.",
      "The expenses are MORE than the income. By how much?",
    ],
    wrongFeedback:
      "The expenses total $210 + $180 + $130 = $520, which is $20 MORE than the $500 income. Nothing is left over - the budget is over by $20, and the planner's addition hid the problem.",
  },
  {
    n: 9, type: "mc",
    question: "Which is NOT part of making a planned purchase?",
    choices: ["Saving a set amount each month", "Comparing prices before you buy", "Setting a target date", "Buying the first one you see without checking its price"], answer: "Buying the first one you see without checking its price",
    hints: [
      "A planned purchase is prepared in advance: save, compare, schedule.",
      "Three choices describe preparation. One describes skipping the preparation entirely.",
      "Pick the impulsive choice.",
    ],
    wrongFeedback:
      "Buying the first item you see, without checking its price, is the opposite of a planned purchase. Saving monthly, comparing prices and setting a target date are exactly the steps that make a purchase planned.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A monthly budget has income $900 and expenses $610. How much can be saved each month? (b) A planned purchase costs $580. Saving the amount from part (a) every month, how many months will it take?",
    answer: "(a) $290 (b) 2 months", accept: ["290; 2 months", "$290 and 2 months", "(a) $290. (b) 2 months - 2 x $290 = $580 exactly."],
    hints: [
      "For (a): income minus expenses. For (b): divide the price by the monthly saving from (a).",
      "(a) 900 - 610 = 290. (b) 580 / 290.",
      "Write both answers: (a) the monthly saving; (b) the number of months.",
    ],
    wrongFeedback:
      "Part (a): $900 - $610 = $290 can be saved monthly. Part (b): $580 / $290 = 2 months - the savings reach the price exactly at the end of month 2.",
  },
];

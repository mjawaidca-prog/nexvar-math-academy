// Lesson BCG5U01 L1 - BC Grade 5 "financial literacy" (financial plans and budgets)
import type { PracticeItem } from "../u04";
import type { BCG5U01LessonData } from "./index";

export const BCG5U01L1_GOAL =
  "I can make a simple financial plan and a budget: list income and expenses, find what is left for saving, and work out how long a savings goal will take.";

export const BCG5U01L1_VOCAB = [
  { term: "Income", def: "money that comes in — from a job, a paper route, or chores you are paid for." },
  { term: "Expense", def: "money that goes out — bus fare, snacks, books." },
  { term: "Budget", def: "a plan that compares income with expenses so spending does not pass income." },
  { term: "Savings goal", def: "a set amount you plan to save, and the plan for reaching it: amount still needed / amount saved each week." },
];

export const BCG5U01L1_TEACHING: BCG5U01LessonData["teaching"] = {
  workedExample:
    "Maya earns $150 a month from her paper route. Her expenses are: bus pass $40, snacks $25, books $30. She wants to save for a $72 bike light. Step 1 (total the expenses): 40 + 25 + 30 = $95. Step 2 (what is left): income - expenses = 150 - 95 = $55 a month for saving. Step 3 (time to the goal): $72 / $55 is more than 1 month but less than 2 — after 1 month she has $55 (not enough), after 2 months $110 (enough). So the plan takes 2 months. Say it plainly: a budget always starts with income minus expenses — what is left is the most you can save.",
  selfExplanation: {
    prompt: "Why must expenses be totalled BEFORE working out how much Maya can save?",
    choices: [
      "Because saving is whatever income is left after expenses, so you need the expense total first",
      "Because expenses are always bigger than income",
      "Because budgets are written in columns",
    ],
    answer: "Because saving is whatever income is left after expenses, so you need the expense total first",
  },
  paired: "Income $90, expenses $58. How much is left for saving? -> 90 - 58 = $32",
  faded: "\"Income $120, expenses $75, so saving = 120 - ___ = $___\" -> 75; 45",
};

export const BCG5U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sam's income is $120. His expenses are $85. How much is left for saving?",
    answer: "$35", accept: ["35", "$35.00"],
    hints: [
      "Saving is what income leaves behind after expenses.",
      "Subtract: income - expenses.",
      "120 - 85 = $35.",
    ],
    wrongFeedback: "Saving = income - expenses: 120 - 85 = $35 left for saving.",
  },
  {
    n: 2, type: "short",
    question: "A savings goal is $96. You save $12 each week. How many weeks will the goal take?",
    answer: "8 weeks", accept: ["8"],
    hints: [
      "Divide the goal by the weekly saving.",
      "How many 12s are in 96?",
      "96 / 12 = 8 weeks.",
    ],
    wrongFeedback: "Weeks = goal / weekly saving: 96 / 12 = 8 weeks.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an expense?",
    choices: ["Money from a paper route", "A birthday gift of money", "Paying bus fare", "Interest earned in a bank account"], answer: "Paying bus fare",
    hints: [
      "An expense is money going OUT. The other three are money coming in.",
      "Paper route, gifts, and interest all add money to you.",
      "Bus fare is money you pay out — an expense.",
    ],
    wrongFeedback: "Expenses are money out. Paper-route pay, gift money, and interest are all income (money in); only bus fare is money out.",
  },
  {
    n: 4, type: "short",
    question: "A budget lists income of $150 and expenses: snacks $24, bus $36, books $40. How much is left for saving?",
    answer: "$50", accept: ["50"],
    hints: [
      "Total the expenses first.",
      "24 + 36 + 40 = $100. Then subtract from income.",
      "150 - 100 = $50.",
    ],
    wrongFeedback: "Expenses total 24 + 36 + 40 = $100, and 150 - 100 = $50 is left for saving.",
  },
  {
    n: 5, type: "short",
    question: "You save $15 every week. How much will you have saved after 6 weeks?",
    answer: "$90", accept: ["90"],
    hints: [
      "Multiply the weekly saving by the number of weeks.",
      "15 x 6.",
      "15 x 6 = $90.",
    ],
    wrongFeedback: "Saving grows by multiplication: $15 x 6 weeks = $90.",
  },
  {
    n: 6, type: "mc",
    question: "Which should NOT be counted as income in a financial plan?",
    choices: ["Pay from walking a neighbour's dog", "A regular weekly allowance", "Money you hope to win in a draw", "Pay from a weekend job"], answer: "Money you hope to win in a draw",
    hints: [
      "A plan can only count money you are sure of receiving.",
      "Three choices are certain, regular money. One is only a hope.",
      "Hoped-for prize money is not certain income.",
    ],
    wrongFeedback: "A plan must be built on certain money. Dog-walking pay, an allowance, and job pay are sure; prize money you only hope to win is not income you can plan on.",
  },
  {
    n: 7, type: "short",
    question: "Your savings goal is $132 for a bike. You have already saved $84. How much more do you need?",
    answer: "$48", accept: ["48"],
    hints: [
      "Subtract what you have from the goal.",
      "132 - 84.",
      "132 - 84 = $48.",
    ],
    wrongFeedback: "Still needed = goal - saved: 132 - 84 = $48.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ravi's budget shows income of $90 and expenses of $95, and Ravi writes: \"So I can save $5.\" Find Ravi's mistake and state how much he can actually save.",
    answer: "$0 - his expenses are $5 more than his income", accept: ["0", "$0", "Nothing - expenses pass income by $5, so he must cut $5 of expenses before he can save anything"],
    hints: [
      "Compare the two totals first: which is bigger, income or expenses?",
      "95 is bigger than 90 — there is nothing left over.",
      "He can save $0 until he cuts at least $5 of expenses.",
    ],
    wrongFeedback: "Saving is only what is LEFT after expenses. Ravi's expenses ($95) are $5 MORE than his income ($90), so nothing is left — he can save $0 and must trim expenses first.",
  },
  {
    n: 9, type: "short",
    question: "Each week Ana earns $28 and spends $19. Her goal is $72. How many weeks until she reaches it?",
    answer: "8 weeks", accept: ["8"],
    hints: [
      "First find her weekly saving: 28 - 19.",
      "She saves $9 a week. Divide the goal by 9.",
      "72 / 9 = 8 weeks.",
    ],
    wrongFeedback: "Weekly saving is 28 - 19 = $9, and 72 / 9 = 8 weeks to reach the goal.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Income is $175 and expenses are $139. How much is left for saving each month? (b) A goal costs $108. How many months of saving that amount will reach it?",
    answer: "(a) $36 (b) 3 months", accept: ["36; 3", "(a) 36 (b) 3"],
    hints: [
      "For (a): income - expenses. For (b): divide the goal by the monthly saving.",
      "(a) 175 - 139. (b) 108 / (answer to a).",
      "(a) $36. (b) 108 / 36 = 3 months.",
    ],
    wrongFeedback: "Part (a): 175 - 139 = $36 left each month. Part (b): 108 / 36 = 3 months to reach the goal.",
  },
];

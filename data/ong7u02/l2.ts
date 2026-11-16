// Lesson ONG7U02 L2 - ON G7 F1.6
import type { PracticeItem } from "../u04";
import type { ONG7U02LessonData } from "./index";

export const ONG7U02L2_GOAL =
  "I can compare interest rates and fees for accounts and loans from different financial institutions and choose the best option for a scenario.";

export const ONG7U02L2_VOCAB = [
  { term: "Financial institution", def: "a bank, credit union or similar organization that offers accounts and loans." },
  { term: "Annual fee cost", def: "what a monthly fee adds up to in a year: monthly fee x 12." },
  { term: "Total cost of a loan", def: "the amount borrowed plus all interest paid: the true amount the borrower hands over." },
];

export const ONG7U02L2_TEACHING: ONG7U02LessonData["teaching"] = {
  workedExample:
    "Compare two savings accounts in Kingston for $1,000 saved for one year. Bank A: 2.5% interest, no monthly fee. Interest earned: 0.025 x $1,000 = $25. Credit Union B: 3% interest, but a $3 monthly fee. Interest earned: 0.03 x $1,000 = $30, but fees cost $3 x 12 = $36, so B leaves you $30 - $36 = -$6 - worse than A despite the higher rate. The best option is found by comparing BOTH the rate and the fees, in dollars, over the same time period.",
  selfExplanation: {
    prompt: "Why did Credit Union B end up worse even though its interest rate was higher?",
    choices: [
      "Because its fees ($36) were bigger than the extra interest it paid",
      "Because credit unions are always worse than banks in every way, no matter what rates or fees they offer",
      "Because 3% is actually less than 2.5% once you work out what the percentages really mean",
    ],
    answer: "Because its fees ($36) were bigger than the extra interest it paid",
  },
  paired:
    "Loan comparison: borrow $2,000 for one year. Bank C charges 5% interest: 0.05 x $2,000 = $100. Bank D charges 9%: 0.09 x $2,000 = $180. -> Same amount and time, so the lower rate wins: Bank C's loan costs $80 less in interest.",
  faded:
    "An account charges a $5 monthly fee. Over one year the fees total $5 x 12 = ___. -> $60",
};

export const ONG7U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You save $500 for one year at 4% interest. How much interest do you earn?",
    answer: "$20",
    accept: ["20", "20 dollars", "$20.00"],
    hints: ["Multiply savings by the rate.", "0.04 x $500 = ?", "Interest earned is $20."],
    wrongFeedback: "Interest = 0.04 x $500 = $20.",
  },
  {
    n: 2, type: "mc",
    question: "Two loans for $1,000 over one year: Loan P at 6% and Loan Q at 11%. Which loan costs less in interest?",
    choices: ["Loan P at 6%", "Loan Q at 11%", "They cost exactly the same"],
    answer: "Loan P at 6%",
    hints: ["For the same amount and time, compare the rates.", "Lower rate means less interest paid.", "Loan P at 6% costs less."],
    wrongFeedback: "Same principal and time, so the lower rate is cheaper: 6% of $1,000 is $60, while 11% is $110. Loan P costs less.",
  },
  {
    n: 3, type: "short",
    question: "Bank R charges a $7 monthly account fee. What is the total fee cost over one year?",
    answer: "$84",
    accept: ["84", "84 dollars", "$84.00"],
    hints: ["Multiply the monthly fee by 12.", "$7 x 12 = ?", "Yearly fees total $84."],
    wrongFeedback: "Annual fee cost = $7 x 12 = $84.",
  },
  {
    n: 4, type: "short",
    question: "You borrow $800 for one year at 10% interest. How much interest do you pay?",
    answer: "$80",
    accept: ["80", "80 dollars", "$80.00"],
    hints: ["Interest = rate x amount borrowed.", "0.10 x $800 = ?", "Interest paid is $80."],
    wrongFeedback: "Interest = 0.10 x $800 = $80.",
  },
  {
    n: 5, type: "mc",
    question: "Amara will save $2,000 for one year. Account S: 2% interest, no fee. Account T: 2% interest, $5 monthly fee. Which is the better option?",
    choices: ["Account T, because fees make an account safer", "Account S, because the same interest with no fee leaves her more money", "They are equal, because the rates match"],
    answer: "Account S, because the same interest with no fee leaves her more money",
    hints: ["Both pay the same interest - then compare fees.", "T subtracts $5 x 12 = $60.", "Same rate, no fee: Account S wins."],
    wrongFeedback: "Both accounts pay 2% interest, but T takes $60 a year in fees while S takes nothing. Account S leaves Amara more money.",
  },
  {
    n: 6, type: "short",
    question: "A loan of $1,500 at 8% interest for one year: how much interest is charged?",
    answer: "$120",
    accept: ["120", "120 dollars", "$120.00"],
    hints: ["Multiply the loan by the rate.", "0.08 x $1,500 = ?", "Interest charged is $120."],
    wrongFeedback: "Interest = 0.08 x $1,500 = $120.",
  },
  {
    n: 7, type: "mc",
    question: "What must you compare to choose the best savings account?",
    choices: ["Only the interest rate", "Only the colour of the bank card", "Both the interest rate and the fees, in dollars over the same period"],
    answer: "Both the interest rate and the fees, in dollars over the same period",
    hints: ["The worked example showed a higher rate losing.", "Fees can outweigh a rate advantage.", "Compare rate AND fees in dollars."],
    wrongFeedback: "Rates alone can mislead: fees are subtracted from what you earn. Comparing rate and fees together, in dollars over the same period, shows the true best option.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You save $1,200 for one year. Bank U pays 3% interest with no fee. Bank V pays 4% interest but charges a $4 monthly fee. How much MORE do you end up with at Bank U than at Bank V?",
    answer: "$36",
    accept: ["36", "36 dollars", "$36.00"],
    hints: ["Bank U: interest = 0.03 x $1,200 = $36, no fees. Bank V: interest = 0.04 x $1,200 = $48, fees = $4 x 12 = $48, net $0.", "Compare $36 with $0.", "Bank U leaves you $36 more."],
    wrongFeedback: "Bank U: $36 interest, no fees, net gain $36. Bank V: $48 interest minus $48 fees = $0 net gain. Bank U leaves you $36 - $0 = $36 more.",
  },
  {
    n: 9, type: "mc",
    question: "Jae needs a loan for one year and will borrow $3,000. Institution W charges 7%, Institution X charges 7% plus a $50 loan setup fee. Which is cheaper overall?",
    choices: ["Institution W", "Institution X", "They cost the same overall"],
    answer: "Institution W",
    hints: ["Rates are equal, so look at extra charges.", "X adds a $50 fee on top of the same interest.", "Same rate, no extra fee: W is cheaper."],
    wrongFeedback: "With equal rates, the interest is the same, so X's extra $50 setup fee makes X more expensive. Institution W is cheaper overall.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: for a borrower, the loan with the lowest interest rate and no extra fees has the lowest total cost.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Total cost of a loan = amount borrowed + interest + fees.", "Lowest rate and no fees minimize the extras.", "Lowest rate, no fees, lowest cost: true."],
    wrongFeedback: "True. A borrower repays the principal plus interest and fees, so the lowest rate with no extra fees gives the lowest total cost.",
  },
];

// Lesson BCG9U01 L1 - BC G9 "financial literacy" (banking, simple interest)
import type { PracticeItem } from "../u04";
import type { BCG9U01LessonData } from "./index";

export const BCG9U01L1_GOAL =
  "I can explain how a bank account works and calculate simple interest and total value using I = P x r x t.";

export const BCG9U01L1_VOCAB = [
  { term: "Principal", def: "the starting amount of money deposited or borrowed, before any interest is added." },
  { term: "Interest", def: "money paid for the use of money: a bank pays you interest on savings, and you pay interest on a loan." },
  { term: "Interest rate", def: "the percent of the principal paid as interest each year, like 3% per year." },
  { term: "Simple interest", def: "interest calculated only on the principal, so the same amount is earned or paid every year: I = P x r x t." },
];

export const BCG9U01L1_TEACHING: BCG9U01LessonData["teaching"] = {
  workedExample:
    "You deposit $800 in a savings account paying 3% simple interest per year. Step 1 (one year of interest): I = P x r x t with t = 1: 800 x 0.03 x 1 = $24. Step 2 (the simple-interest rule): the interest is always calculated on the ORIGINAL principal, $800 - never on the growing balance - so Year 2 also earns exactly $24, and Year 3 as well. Step 3 (three years): I = 800 x 0.03 x 3 = $72. Step 4 (total value): $800 + $72 = $872. The same formula works in reverse for borrowing: interest is the extra amount you repay on top of the principal.",
  selfExplanation: {
    prompt: "With simple interest, the interest earned in Year 2 is the same as in Year 1 because...",
    choices: [
      "Banks round every year to the same number",
      "It is always calculated on the original principal, not on the growing total",
      "The interest rate doubles each year while the principal is cut in half at exactly the same moment",
    ],
    answer: "It is always calculated on the original principal, not on the growing total",
  },
  paired:
    "You deposit $500 at 4% simple interest per year. How much interest do you earn in 2 years, and what is the total value? -> Interest per year: 500 x 0.04 = $20. Over 2 years: $40. Total value: $500 + $40 = $540.",
  faded:
    "\"Interest on $1,000 at 2% per year for 3 years: I = 1,000 x 0.02 x 3 = $___\" -> 60",
};

export const BCG9U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You deposit $500 at 2% simple interest per year. How much interest do you earn in 1 year?",
    answer: "$10", accept: ["10", "10 dollars", "$10.00"],
    hints: [
      "Use I = P x r x t with P = 500, r = 0.02, t = 1.",
      "Change the percent to a decimal first: 2% = 0.02.",
      "Compute: 500 x 0.02.",
    ],
    wrongFeedback:
      "Interest is a percent of the principal: 500 x 0.02 x 1 = $10. Answers like $100 come from using 20% instead of 2% - always convert the percent to a decimal (2% = 0.02) before multiplying.",
  },
  {
    n: 2, type: "short",
    question: "How much simple interest is earned on $1,000 at 3% per year over 2 years?",
    answer: "$60", accept: ["60", "60 dollars"],
    hints: [
      "Find one year of interest first, then multiply by the number of years.",
      "One year: 1,000 x 0.03 = $30.",
      "Compute: $30 x 2 years.",
    ],
    wrongFeedback:
      "One year earns 1,000 x 0.03 = $30, and simple interest pays that same $30 in the second year too: $30 x 2 = $60 in total. Stopping at $30 answers only the first year.",
  },
  {
    n: 3, type: "mc",
    question: "You deposit $200 at 5% simple interest for 1 year. What is the total value of the account after that year?",
    choices: ["$205", "$210", "$250", "$200"], answer: "$210",
    hints: [
      "Total value = principal + interest.",
      "Interest for the year: 200 x 0.05 = $10.",
      "Add the interest to the $200 principal.",
    ],
    wrongFeedback:
      "The interest is 200 x 0.05 = $10, so the total value is $200 + $10 = $210. The answer $250 would come from a 25% rate, and $200 forgets the interest entirely.",
  },
  {
    n: 4, type: "short",
    question: "A savings account pays 1.5% simple interest per year. How much interest is earned on $800 in 1 year?",
    answer: "$12", accept: ["12", "12 dollars"],
    hints: [
      "Convert 1.5% to a decimal: 0.015.",
      "Use I = P x r x t with t = 1.",
      "Compute: 800 x 0.015.",
    ],
    wrongFeedback:
      "800 x 0.015 x 1 = $12. Using 0.15 (15%) instead of 0.015 (1.5%) inflates the answer tenfold to $120 - the decimal point in the rate matters.",
  },
  {
    n: 5, type: "mc",
    question: "Which choice earns you interest?",
    choices: ["Keeping cash in a drawer", "Money spent on a game", "Money in a savings account", "Money lent to a friend for free"], answer: "Money in a savings account",
    hints: [
      "Interest is paid by a bank for keeping your money with them.",
      "Cash in a drawer and money already spent earn nothing.",
      "Pick the choice where a bank holds the money.",
    ],
    wrongFeedback:
      "A bank pays interest on money held in its accounts - that is how saving earns. Cash in a drawer earns nothing, spent money is gone, and a free loan to a friend earns nothing by definition.",
  },
  {
    n: 6, type: "short",
    question: "You borrow $400 at 6% simple interest for 1 year. How much do you repay in total?",
    answer: "$424", accept: ["424", "424 dollars"],
    hints: [
      "Repayment = principal + interest on the loan.",
      "Interest: 400 x 0.06 = $24.",
      "Add the interest to the $400 you borrowed.",
    ],
    wrongFeedback:
      "The interest on the loan is 400 x 0.06 x 1 = $24, so the total repayment is $400 + $24 = $424. Repaying only $400 would mean the loan was free.",
  },
  {
    n: 7, type: "short",
    question: "An account earned $45 of interest on a principal of $900 in 1 year. What was the interest rate?",
    answer: "5%", accept: ["5", "5 percent", "0.05"],
    hints: [
      "Rate = interest divided by principal (for 1 year).",
      "Compute 45 / 900 as a decimal first.",
      "45 / 900 = 0.05 - now write it as a percent.",
    ],
    wrongFeedback:
      "Divide the interest by the principal: 45 / 900 = 0.05, which is 5%. Working backwards from I = P x r x t is how you recover a rate from known interest.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena says: \"The interest on $600 at 4% for 2 years is $24, because 600 x 0.04 = 24.\" Find Lena's mistake: what is the correct interest?",
    answer: "$48", accept: ["48", "48 dollars", "Lena forgot to multiply by the time. One year earns $24, so 2 years earn 24 x 2 = $48."],
    hints: [
      "Lena's $24 is a real number in this problem - but what does it represent?",
      "600 x 0.04 is ONE year of interest. The problem runs for 2 years.",
      "Multiply the one-year interest by t = 2.",
    ],
    wrongFeedback:
      "Lena computed one year of interest ($24) and stopped. Simple interest repeats that amount every year, so over 2 years the interest is $24 x 2 = $48. The t in I = P x r x t cannot be skipped.",
  },
  {
    n: 9, type: "mc",
    question: "Which is NOT something a bank account does?",
    choices: ["Keep money safe in an account", "Pay interest on savings", "Send money to another account", "Guarantee your team wins its game"], answer: "Guarantee your team wins its game",
    hints: [
      "Three of these are real banking services. One has nothing to do with money.",
      "Banks store, grow and move money.",
      "Pick the choice no bank could ever promise.",
    ],
    wrongFeedback:
      "Bank accounts keep money safe, pay interest on savings, and transfer money between accounts. No bank can guarantee a sports result - that is not a banking service at all.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How much interest is earned on $2,000 at 2.5% per year in 1 year? (b) What is the total value of the account after that year?",
    answer: "(a) $50 (b) $2,050", accept: ["50; 2050", "$50 and $2,050", "(a) $50. (b) $2,050 - the principal plus the $50 interest."],
    hints: [
      "For (a): I = 2,000 x 0.025 x 1. For (b): add the interest to the principal.",
      "(a) 2,000 x 0.025 = 50. (b) 2,000 + 50.",
      "Write both answers: (a) the interest alone; (b) principal + interest.",
    ],
    wrongFeedback:
      "Part (a): 2,000 x 0.025 = $50 of interest. Part (b): total value is principal + interest = $2,000 + $50 = $2,050.",
  },
];

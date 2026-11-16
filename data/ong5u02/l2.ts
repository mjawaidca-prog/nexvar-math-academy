// Lesson ONG5U02 L2 - ON G5 F1.4
import type { PracticeItem } from "../u04";
import type { ONG5U02LessonData } from "./index";

export const ONG5U02L2_GOAL =
  "I can explain credit and debt, and describe how each can affect financial decisions.";

export const ONG5U02L2_VOCAB = [
  { term: "Credit", def: "buying something now and paying for it later, because a lender trusts you to repay." },
  { term: "Debt", def: "money that you owe to someone else or to a company and must repay." },
  { term: "Interest (borrowing)", def: "the extra money you pay on top of what you borrowed, as the cost of borrowing." },
  { term: "Balance owing", def: "the amount of a debt that has not been repaid yet." },
];

export const ONG5U02L2_TEACHING: ONG5U02LessonData["teaching"] = {
  workedExample:
    "Sara in Mississauga wants a $60 game but has only $45 saved. She buys it with a credit card - she uses credit: the card company pays the store now, and Sara owes a $60 debt. She does not repay for a while, so interest of $6 is added. Total repaid: $60 + $6 = $66. Credit let her buy the game sooner, but the debt made it cost $6 more than the price tag. Deciding to use credit means deciding the item is worth paying extra for.",
  selfExplanation: {
    prompt: "Why did Sara end up paying $66 for a $60 game?",
    choices: [
      "The store raised the price of the game after she bought it, so she owed the difference",
      "Games always cost $6 extra when they are bought in Mississauga instead of somewhere else",
      "Interest was added to her debt because she repaid slowly",
    ],
    answer: "Interest was added to her debt because she repaid slowly",
  },
  paired:
    "Tom borrows $30 from his sister to buy a book and repays the full $30 the next week, with no interest. -> Tom used credit (he got the book now, paid later) and his debt was $30; repaying quickly and in full kept the cost at exactly $30.",
  faded:
    "Aisha borrows $80 to buy skates. Interest of $8 is added before she repays. Her total repayment is $80 + $8 = ___. -> $88",
};

export const ONG5U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to buy something on credit?",
    choices: ["To pay cash and take it home free", "To get it now and pay for it later", "To rent it for one day only"],
    answer: "To get it now and pay for it later",
    hints: ["Credit is about WHEN you pay.", "The seller or card company is paid first by a lender.", "Credit = now the item, later the payment."],
    wrongFeedback: "Credit means receiving the item now and paying for it later. Cash payment is paying now, and renting is temporary use, not buying on credit.",
  },
  {
    n: 2, type: "mc",
    question: "What is a debt?",
    choices: ["Money you owe that must be repaid", "Money a store owes you", "Money you found"],
    answer: "Money you owe that must be repaid",
    hints: ["A debt belongs to the borrower as an obligation.", "If you borrowed it, you owe it.", "Debt = money owed by you."],
    wrongFeedback: "A debt is money that you owe and must repay. Money owed TO you is not your debt.",
  },
  {
    n: 3, type: "short",
    question: "Leo borrows $50 and repays $50 plus $5 interest. How much does he repay in total?",
    answer: "$55",
    accept: ["55", "55 dollars", "$55.00"],
    hints: ["Total repayment = amount borrowed + interest.", "$50 + $5 = ?", "Total is $55."],
    wrongFeedback: "Total repayment is the amount borrowed plus interest: $50 + $5 = $55.",
  },
  {
    n: 4, type: "mc",
    question: "How can debt affect a financial decision?",
    choices: ["It never affects anything", "Money owed must be repaid, so there is less left for other spending and saving", "It makes everything cheaper"],
    answer: "Money owed must be repaid, so there is less left for other spending and saving",
    hints: ["Repayments come out of your money.", "Owing money limits your choices.", "Debt reduces what is left for other things."],
    wrongFeedback: "Debt must be repaid, so repayments leave less money for other spending and saving - that is how debt shapes later decisions. Debt does not make things cheaper.",
  },
  {
    n: 5, type: "mc",
    question: "Which is an example of using credit?",
    choices: ["Saving for a month, then paying cash", "Buying shoes with a credit card and paying the card bill next month", "Trading a book for a game"],
    answer: "Buying shoes with a credit card and paying the card bill next month",
    hints: ["Credit means pay later.", "Cash after saving is paying in full at purchase.", "The credit card purchase is paid later - that is credit."],
    wrongFeedback: "Paying a credit card bill next month means the shoes were bought on credit. Saving then paying cash is not credit, and trading is barter.",
  },
  {
    n: 6, type: "short",
    question: "Mia's credit card balance owing is $120. She repays $70. How much debt does she still owe?",
    answer: "$50",
    accept: ["50", "50 dollars", "$50.00"],
    hints: ["Balance owing goes down by the repayment.", "$120 - $70 = ?", "She still owes $50."],
    wrongFeedback: "Remaining debt is $120 - $70 = $50.",
  },
  {
    n: 7, type: "mc",
    question: "Why do lenders charge interest on credit?",
    choices: ["As a gift to the borrower", "It is the cost of borrowing - payment for lending money and waiting for repayment", "To make prices harder to read"],
    answer: "It is the cost of borrowing - payment for lending money and waiting for repayment",
    hints: ["Interest is what borrowing COSTS.", "The lender is paid for the loan.", "Interest is the price of borrowing."],
    wrongFeedback: "Interest is the cost of borrowing: the borrower pays extra for using someone else's money and repaying over time.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "Omar borrows $200 for a bike repair. Interest of $20 is added. How much must he repay in total?",
    answer: "$220",
    accept: ["220", "220 dollars", "$220.00"],
    hints: ["Add the interest to the amount borrowed.", "$200 + $20 = ?", "Total repayment is $220."],
    wrongFeedback: "Total repayment = $200 borrowed + $20 interest = $220.",
  },
  {
    n: 9, type: "mc",
    question: "Which decision shows credit being used carefully?",
    choices: ["Borrowing for many wants at once with no repayment plan", "Borrowing a small amount for a needed item and repaying it quickly in full", "Ignoring the card bill when it arrives"],
    answer: "Borrowing a small amount for a needed item and repaying it quickly in full",
    hints: ["Careful credit use limits interest and risk.", "Quick full repayment keeps cost low.", "Small, needed, repaid quickly - that is careful."],
    wrongFeedback: "Careful credit use means borrowing only what is needed and repaying quickly in full, which keeps interest low. Borrowing with no plan, or ignoring bills, lets debt and interest grow.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: if you repay a credit card debt quickly and in full, you can avoid paying interest on it.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Interest grows when a balance is carried over time.", "Paying in full right away leaves no balance to charge interest on.", "Quick full repayment avoids interest: true."],
    wrongFeedback: "True. Interest is charged on balances that remain owing; repaying quickly and in full can avoid interest charges.",
  },
];

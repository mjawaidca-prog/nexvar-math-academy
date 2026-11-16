// Lesson ONG4U02 L2 - ON G4 F1.1
import type { PracticeItem } from "../u04";
import type { ONG4U02LessonData } from "./index";

export const ONG4U02L2_GOAL =
  "I can use payment methods in everyday transactions: find a total cost, choose a suitable method, and work out change.";

export const ONG4U02L2_VOCAB = [
  { term: "Total cost", def: "the full amount you must pay, found by adding the prices of everything you buy." },
  { term: "Change", def: "the money returned when you pay with more than the total cost: money given minus total cost." },
  { term: "Transaction", def: "one act of buying or paying for something." },
];

export const ONG4U02L2_TEACHING: ONG4U02LessonData["teaching"] = {
  workedExample:
    "In Thunder Bay, Priya buys a notebook for $4 and a pencil for $2. Total cost: $4 + $2 = $6. She pays with a $10 bill. Change: $10 - $6 = $4. Adding first and then subtracting works for any cash transaction: the change plus the total must equal the money you handed over ($4 + $6 = $10).",
  selfExplanation: {
    prompt: "Why do we add the two prices BEFORE working out Priya's change?",
    choices: [
      "Adding is always the first step in every math question, no matter what the question is asking about",
      "Change is worked out from the total amount owed, not from one item at a time",
      "Because $4 + $2 is an easier sum than $10 - $6",
    ],
    answer: "Change is worked out from the total amount owed, not from one item at a time",
  },
  paired:
    "Omar buys a $5 sandwich and a $3 drink and pays by debit card. -> Total: $5 + $3 = $8, taken right away from Omar's bank account. No change is given with a card payment.",
  faded:
    "A ball costs $9. You pay with a $20 bill. Your change is $20 - $9 = ___. -> 11 ($11)",
};

export const ONG4U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In Kingston, Zoe buys a $3 apple pie and a $2 milk. What is the total cost?",
    answer: "$5",
    accept: ["5", "5 dollars", "$5.00"],
    hints: ["Add the two prices.", "$3 + $2 = ?", "Total cost is $3 + $2 = $5."],
    wrongFeedback: "Total cost means adding what you buy: $3 + $2 = $5.",
  },
  {
    n: 2, type: "mc",
    question: "Sam is buying a $30 jacket online from another city. Which payment method works for an online purchase?",
    choices: ["Cash handed to the cashier", "A credit card or debit card used online", "Coins put in an envelope"],
    answer: "A credit card or debit card used online",
    hints: ["Cash must change hands in person.", "Online stores take electronic payments.", "Cards can be used online; cash cannot be handed over online."],
    wrongFeedback: "Online purchases are paid electronically, usually by credit or debit card. Cash and coins can only be handed over in person.",
  },
  {
    n: 3, type: "short",
    question: "A game costs $17. You pay with a $20 bill. How much change do you get?",
    answer: "$3",
    accept: ["3", "3 dollars", "$3.00"],
    hints: ["Change = money given - price.", "$20 - $17 = ?", "$20 - $17 = $3."],
    wrongFeedback: "Change is $20 - $17 = $3.",
  },
  {
    n: 4, type: "mc",
    question: "Mia has no cash, but she has a bank account with money in it. She is at a store in Barrie. Which method can she use?",
    choices: ["A debit card", "A $10 bill", "Coins from her piggy bank at home"],
    answer: "A debit card",
    hints: ["She needs a method that uses her bank account.", "She has no cash with her.", "A debit card spends money from her bank account."],
    wrongFeedback: "A debit card pays directly from her bank account, so Mia does not need cash. Bills and coins are cash, which she does not have with her.",
  },
  {
    n: 5, type: "short",
    question: "Liam buys a book for $8 and a bookmark for $4. He pays with a $20 bill. How much change does he get?",
    answer: "$8",
    accept: ["8", "8 dollars", "$8.00"],
    hints: ["First find the total: $8 + $4.", "Total is $12. Then change = $20 - $12.", "Change is $20 - $12 = $8."],
    wrongFeedback: "Total cost is $8 + $4 = $12, so change is $20 - $12 = $8.",
  },
  {
    n: 6, type: "mc",
    question: "Which transaction uses borrowed money?",
    choices: ["Paying $15 cash for a hat", "Paying $15 with a debit card", "Paying $15 with a credit card"],
    answer: "Paying $15 with a credit card",
    hints: ["Borrowed money means someone else pays first and you repay.", "Only one of these borrows.", "A credit card borrows from the card company."],
    wrongFeedback: "A credit card purchase is borrowed money - the card company pays and you repay it. Cash and debit both use your own money.",
  },
  {
    n: 7, type: "short",
    question: "A bus pass costs $45. Dad pays the transit office by cheque. How much money will the bank take from Dad's account for the cheque?",
    answer: "$45",
    accept: ["45", "45 dollars", "$45.00"],
    hints: ["A cheque pays exactly the amount written on it.", "The cheque is written for the price of the pass.", "The bank pays out $45."],
    wrongFeedback: "A cheque pays the exact amount written on it, so the bank takes $45 from the account.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "Nia buys a plant for $11 and soil for $6 in Guelph. She pays with a $20 bill. How much change does she get?",
    answer: "$3",
    accept: ["3", "3 dollars", "$3.00"],
    hints: ["Add first: $11 + $6 = $17 total.", "Then subtract from $20.", "Change = $20 - $17 = $3."],
    wrongFeedback: "Total is $11 + $6 = $17, so change is $20 - $17 = $3.",
  },
  {
    n: 9, type: "mc",
    question: "Kai pays for a $9 snack with a debit card. How much money leaves his bank account?",
    choices: ["$0 - debit cards are free money", "$9", "$9 plus $9 change"],
    answer: "$9",
    hints: ["A debit payment takes the exact price from the account.", "No change is involved with cards.", "Exactly the price: $9."],
    wrongFeedback: "A debit card takes exactly the price from the account: $9. There is no change with a card payment, and debit money is your own money, not free money.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: if you pay the exact total with cash, the cashier should give you change.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Change only happens when you pay MORE than the total.", "Exact payment means nothing extra was given.", "No extra money given, so no change: false."],
    wrongFeedback: "False. Change is only returned when you hand over more than the total cost. Paying the exact amount means no change.",
  },
];

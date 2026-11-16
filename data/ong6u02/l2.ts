// Lesson ONG6U02 L2 - ON G6 F1.4/F1.5
import type { PracticeItem } from "../u04";
import type { ONG6U02LessonData } from "./index";

export const ONG6U02L2_GOAL =
  "I can explain interest rates, name fees and rate types for accounts and loans, and describe trading, lending, borrowing and donating as ways to distribute resources.";

export const ONG6U02L2_VOCAB = [
  { term: "Interest rate", def: "a percentage charged or paid on money over time: lenders charge it on loans, and banks pay it on savings." },
  { term: "Fee", def: "a set charge for a service, such as a monthly account fee or an ATM fee." },
  { term: "Lending / borrowing", def: "lending is giving something to be returned later; borrowing is receiving it. Donating is giving with nothing expected back, and trading is exchanging one thing for another." },
];

export const ONG6U02L2_TEACHING: ONG6U02LessonData["teaching"] = {
  workedExample:
    "Two numbers to compare at a bank in Brampton. Savings account: the bank PAYS you an interest rate of 2% per year on savings - on $1,000 saved for one year, that is 0.02 x $1,000 = $20 earned. Loan: the bank CHARGES an interest rate of 8% per year on borrowing - on $1,000 borrowed for one year, that is 0.08 x $1,000 = $80 paid. Accounts also carry fees: a $5 monthly account fee costs $5 x 12 = $60 per year. Interest rates move money both ways - you earn it as a saver and pay it as a borrower - while fees are flat charges for services.",
  selfExplanation: {
    prompt: "Why is the loan's 8% rate a cost to you while the savings account's 2% rate is a gain?",
    choices: [
      "Because 8 is a bigger number than 2, and bigger percentages are always costs while smaller ones are always gains",
      "Because savings accounts never involve percentages at all, so the 2% must be something else entirely",
      "Because interest on a loan is paid BY the borrower, while interest on savings is paid TO the saver",
    ],
    answer: "Because interest on a loan is paid BY the borrower, while interest on savings is paid TO the saver",
  },
  paired:
    "A credit union charges a $3 monthly account fee. In one year that fee costs $3 x 12 = $36. -> Fees are flat charges: multiply the monthly fee by 12 to compare accounts by their yearly cost.",
  faded:
    "You save $500 at an interest rate of 4% for one year. Interest earned = 0.04 x $500 = ___. -> $20",
};

export const ONG6U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is an interest rate?",
    choices: ["A flat monthly charge for having an account", "A percentage of money charged or paid over time on loans or savings", "The price of a bank card"],
    answer: "A percentage of money charged or paid over time on loans or savings",
    hints: ["It is expressed as a percent per year.", "Flat charges are fees, not rates.", "A rate is a percentage over time."],
    wrongFeedback: "An interest rate is a percentage charged on borrowing or paid on savings over time. A flat charge for a service is a fee, not a rate.",
  },
  {
    n: 2, type: "short",
    question: "You save $800 at 3% interest for one year. How much interest do you earn?",
    answer: "$24",
    accept: ["24", "24 dollars", "$24.00"],
    hints: ["Multiply the savings by the rate as a decimal.", "0.03 x $800 = ?", "Interest earned is $24."],
    wrongFeedback: "Interest earned = 0.03 x $800 = $24.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a FEE, not an interest rate?",
    choices: ["5% per year on a loan", "2% per year on a savings account", "A $2 charge each time you use another bank's ATM"],
    answer: "A $2 charge each time you use another bank's ATM",
    hints: ["Fees are set dollar charges for a service.", "Percentages per year are rates.", "The $2 ATM charge is a fee."],
    wrongFeedback: "A $2 ATM charge is a flat fee for a service. The 5% and 2% figures are interest rates - percentages per year.",
  },
  {
    n: 4, type: "short",
    question: "An account charges a $4 monthly fee. How much does the fee cost over one full year?",
    answer: "$48",
    accept: ["48", "48 dollars", "$48.00"],
    hints: ["A year has 12 months.", "Multiply: $4 x 12.", "Yearly fee cost is $48."],
    wrongFeedback: "Monthly fees add up: $4 x 12 months = $48 per year.",
  },
  {
    n: 5, type: "mc",
    question: "Nadia gives her old bicycle to a younger neighbour and expects nothing in return. This is...",
    choices: ["Trading", "Donating", "Borrowing"],
    answer: "Donating",
    hints: ["Nothing is expected back and nothing is exchanged.", "Giving freely is one of the four ways.", "Giving with nothing back is donating."],
    wrongFeedback: "Giving something away with nothing expected in return is donating. Trading exchanges one thing for another, and borrowing expects the item back.",
  },
  {
    n: 6, type: "mc",
    question: "Two students swap: Jonah gives his extra goalie gloves and receives Priya's extra shin pads. This is...",
    choices: ["Donating", "Lending", "Trading"],
    answer: "Trading",
    hints: ["Each student gives AND receives something.", "An exchange of goods is one of the four ways.", "Swapping goods is trading."],
    wrongFeedback: "Exchanging one thing for another is trading. Donating expects nothing back, and lending expects the same item returned.",
  },
  {
    n: 7, type: "mc",
    question: "A library lets you take a book home for two weeks and bring it back. For the reader, this is...",
    choices: ["Borrowing", "Donating", "Trading"],
    answer: "Borrowing",
    hints: ["The book must be returned.", "Temporary use with return expected is...", "Taking something to return later is borrowing."],
    wrongFeedback: "Using something that must be returned is borrowing (the library is lending it). Donating and trading do not involve returning the item.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You borrow $600 at 10% interest for one year. How much interest do you pay?",
    answer: "$60",
    accept: ["60", "60 dollars", "$60.00"],
    hints: ["Interest = rate x amount borrowed for one year.", "0.10 x $600 = ?", "Interest paid is $60."],
    wrongFeedback: "Interest for one year = 0.10 x $600 = $60.",
  },
  {
    n: 9, type: "mc",
    question: "A community tool library lends drills to members, who return them after a week. Which statement is correct?",
    choices: ["Members are donating the drills", "The library is lending and members are borrowing, since the drills come back", "Members are trading drills for money"],
    answer: "The library is lending and members are borrowing, since the drills come back",
    hints: ["The key fact: the drills are returned.", "Returned items mean lending/borrowing.", "Return expected = lending and borrowing."],
    wrongFeedback: "Because the drills must be returned, the library is lending and members are borrowing. Donating and trading do not involve giving the item back.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a higher interest rate on a LOAN is better for the borrower.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["On a loan, the borrower PAYS the interest.", "Higher rate means paying more.", "Higher loan rates cost borrowers more: false."],
    wrongFeedback: "False. On a loan the borrower pays the interest, so a higher rate means a higher cost. A higher rate is better on SAVINGS, where the bank pays you.",
  },
];

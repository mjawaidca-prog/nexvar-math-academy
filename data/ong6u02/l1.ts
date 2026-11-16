// Lesson ONG6U02 L1 - ON G6 F1.1
import type { PracticeItem } from "../u04";
import type { ONG6U02LessonData } from "./index";

export const ONG6U02L1_GOAL =
  "I can describe advantages and disadvantages of cash, debit, credit, e-transfer and cheques, and choose a method that fits a situation.";

export const ONG6U02L1_VOCAB = [
  { term: "Advantage", def: "a benefit or good feature of a payment method for a particular situation." },
  { term: "Disadvantage", def: "a drawback or risk of a payment method, such as fees, interest or being lost." },
  { term: "Contactless payment", def: "paying by tapping a card or phone, usually debit or credit, without cash." },
];

export const ONG6U02L1_TEACHING: ONG6U02LessonData["teaching"] = {
  workedExample:
    "Compare two ways Rosa in Waterloo could pay $35 for shoes. Cash: no fees and no debt, but if the bills are lost or stolen the money is gone, and she must have $35 with her. Debit card: the $35 leaves her bank account right away, she does not need to carry cash, and the payment is recorded - but she must have at least $35 in her account, and the card does not work if the store's system is down. Every method has trade-offs: the best choice depends on the situation, not on one method being best at everything.",
  selfExplanation: {
    prompt: "Rosa says, 'Debit is always the best way to pay for everything.' Why is that claim too strong?",
    choices: [
      "Because debit cards are never accepted in Waterloo or in any other city in Ontario",
      "Because each method has disadvantages in some situations - for example, debit needs money in the account and a working store system",
      "Because cash is always the best way to pay for everything, in every situation, for every purchase, and for every person, with no exceptions at all",
    ],
    answer: "Because each method has disadvantages in some situations - for example, debit needs money in the account and a working store system",
  },
  paired:
    "Paying a friend back $10: an e-transfer is fast and needs no meeting in person, but it needs internet access and the right email or phone number. -> Advantage: speed and distance. Disadvantage: it depends on technology and correct contact details.",
  faded:
    "A credit card lets you pay later, but if you do not repay in full, you are charged ___ on what you owe, so the item costs more. -> interest",
};

export const ONG6U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is an advantage of paying with cash?",
    choices: ["It can be used for online shopping from home", "It involves no fees and no debt, and is accepted in person almost everywhere", "Lost cash is always replaced by the bank"],
    answer: "It involves no fees and no debt, and is accepted in person almost everywhere",
    hints: ["Think about what cash does NOT involve.", "No borrowing and no card fees with cash.", "Cash: no fees, no debt, widely accepted in person."],
    wrongFeedback: "Cash has no card fees and creates no debt, and it is accepted in person almost everywhere. Its disadvantages are different: it cannot be used online and lost cash is usually gone.",
  },
  {
    n: 2, type: "mc",
    question: "Which is a disadvantage of paying with a credit card?",
    choices: ["Stores never accept it", "If you do not repay in full, interest makes the purchase cost more", "It takes money from your account too quickly"],
    answer: "If you do not repay in full, interest makes the purchase cost more",
    hints: ["Credit means borrowing - what does borrowing add?", "Unpaid balances grow a charge.", "Interest on unpaid balances is the credit card disadvantage."],
    wrongFeedback: "The main disadvantage of credit is interest: an unpaid balance costs extra. Taking money from your account right away describes debit, not credit.",
  },
  {
    n: 3, type: "mc",
    question: "Which is a disadvantage of cash?",
    choices: ["If cash is lost or stolen, it is usually gone for good", "Cash charges interest every month", "Cash only works with internet access"],
    answer: "If cash is lost or stolen, it is usually gone for good",
    hints: ["Cash is physical - what risk does that create?", "There is no record or replacement for lost bills.", "Lost or stolen cash is usually gone."],
    wrongFeedback: "Cash is physical money: if it is lost or stolen it is usually gone, unlike a card that can be cancelled. Cash charges no interest and needs no internet.",
  },
  {
    n: 4, type: "mc",
    question: "Why might a debit card be a good choice for a $20 purchase in Sudbury?",
    choices: ["It lets you pay later next year", "It pays with your own money right away, so you carry less cash and create no debt", "It earns you a loan from the store"],
    answer: "It pays with your own money right away, so you carry less cash and create no debt",
    hints: ["Debit uses your own account money.", "No borrowing, less cash to carry.", "Debit: own money, right away, no debt."],
    wrongFeedback: "Debit pays with your own money right away: less cash to carry and no debt. Paying later describes credit, and stores do not lend money for debit purchases.",
  },
  {
    n: 5, type: "short",
    question: "A debit card charges no monthly fee, but a store charges a $0.50 fee each time you pay by debit there. You pay by debit 10 times in a month. How much do the fees cost you in total?",
    answer: "$5.00",
    accept: ["$5", "5", "5 dollars"],
    hints: ["Multiply the per-use fee by the number of uses.", "10 x $0.50 = ?", "10 x $0.50 = $5.00."],
    wrongFeedback: "Fees add up per use: 10 x $0.50 = $5.00 for the month.",
  },
  {
    n: 6, type: "mc",
    question: "Which is an advantage of an e-transfer over cash?",
    choices: ["It works with no technology at all", "It can send money to someone far away quickly, without meeting in person", "It never needs a bank account"],
    answer: "It can send money to someone far away quickly, without meeting in person",
    hints: ["E-transfers move money electronically over distance.", "Cash must be handed over in person.", "Distance and speed are the e-transfer advantage."],
    wrongFeedback: "An e-transfer sends money electronically, so it reaches someone far away quickly. Cash must be handed over in person, and e-transfers do need bank accounts and technology.",
  },
  {
    n: 7, type: "mc",
    question: "A disadvantage of cheques is that...",
    choices: ["They are instant, like tapping a card", "They can take days to clear, and the receiver may wait for the money", "They can only be used online"],
    answer: "They can take days to clear, and the receiver may wait for the money",
    hints: ["Cheques are paper processed by banks.", "Processing takes time.", "Slow clearing is the cheque disadvantage."],
    wrongFeedback: "Cheques are slow: banks take time to process (clear) them, so the receiver waits for the money. They are paper payments, not instant or online-only.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "Two ways to pay a $60 bill: Option A is cash, with no fee. Option B is a credit card: you repay late and are charged $9 interest. How much more does Option B cost than Option A?",
    answer: "$9",
    accept: ["9", "9 dollars", "$9.00"],
    hints: ["Option A costs $60 in total. Option B costs $60 + $9.", "Difference = ($60 + $9) - $60.", "Option B costs $9 more."],
    wrongFeedback: "Option A costs $60. Option B costs $60 + $9 interest = $69. The difference is $69 - $60 = $9.",
  },
  {
    n: 9, type: "mc",
    question: "Which situation best suits paying by cheque?",
    choices: ["Buying a $2 candy at a corner store", "Mailing a payment for rent when the landlord accepts cheques and a paper record is useful", "Paying instantly inside a video game"],
    answer: "Mailing a payment for rent when the landlord accepts cheques and a paper record is useful",
    hints: ["Cheques suit larger, planned payments with a record.", "Small instant purchases do not suit slow paper payments.", "Rent by mail with a record fits a cheque."],
    wrongFeedback: "Cheques suit planned payments like rent, where a paper record helps and speed is not critical. They are impractical for tiny or instant purchases.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a payment method that is best for one purchase is automatically best for every purchase.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Each method has advantages AND disadvantages.", "The situation decides which trade-offs matter.", "No single method wins everywhere: false."],
    wrongFeedback: "False. Every method has trade-offs, so the best choice depends on the situation - the amount, where you are paying, and what risks and fees matter.",
  },
];

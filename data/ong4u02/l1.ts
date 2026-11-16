// Lesson ONG4U02 L1 - ON G4 F1.1
import type { PracticeItem } from "../u04";
import type { ONG4U02LessonData } from "./index";

export const ONG4U02L1_GOAL =
  "I can identify different methods of payment - cash, debit card, credit card, cheque, gift card and e-transfer - and say how each one pays for goods and services.";

export const ONG4U02L1_VOCAB = [
  { term: "Debit card", def: "a card that pays with money taken right away from your own bank account." },
  { term: "Credit card", def: "a card that lets you buy now and pay the card company back later." },
  { term: "E-transfer", def: "sending money electronically from one bank account to another, for example with Interac e-Transfer." },
  { term: "Cheque", def: "a written order to your bank to pay money from your account to the person named on it." },
];

export const ONG4U02L1_TEACHING: ONG4U02LessonData["teaching"] = {
  workedExample:
    "Maya buys a book in Hamilton for $7. She pays with cash: a $10 bill. The cashier gives change: $10 - $7 = $3. Cash is one method of payment - coins and bills handed over at the store. Paying works because the money changes hands right away, and the change makes the payment exactly $7.",
  selfExplanation: {
    prompt: "Maya paid $7 with a $10 bill and got $3 back. Why does the cashier give change?",
    choices: [
      "Because cashiers must always give some money back whenever anyone pays with a bill",
      "Because the book really costs $3, not $7, so the rest of the money comes back",
      "So Maya's payment equals exactly the $7 price: $10 - $3 = $7",
    ],
    answer: "So Maya's payment equals exactly the $7 price: $10 - $3 = $7",
  },
  paired:
    "Liam buys a snack for $4 and pays with a debit card. -> The $4 is taken right away from Liam's own bank account - no cash changes hands, and he is not borrowing money.",
  faded:
    "Sofia buys a $12 game and pays with a credit card. She has not paid her own money yet: she will owe the ___ company $12. -> card (credit card)",
  visuals: {
    workedExample: { kind: "moneySet", groups: [{ kind: "bill10", count: 1 }], caption: "Maya pays for the $7 book with one $10 bill. Her change is $10 - $7 = $3." },
  },
};

export const ONG4U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which payment method uses coins and bills handed over at the store?",
    choices: ["Cash", "Credit card", "E-transfer"],
    answer: "Cash",
    hints: ["Think of the worked example with Maya and the book.", "Coins and bills are physical money.", "Physical money handed over is cash."],
    wrongFeedback: "Coins and bills handed over at the store are cash. Cards and e-transfers move money electronically, with no physical money changing hands.",
  },
  {
    n: 2, type: "mc",
    question: "Noor taps her debit card to pay for lunch. What happens to the money?",
    choices: ["It is borrowed from the card company and repaid next month", "It is taken right away from her own bank account", "The store keeps the card until she pays cash"],
    answer: "It is taken right away from her own bank account",
    hints: ["Remember the vocab: what does a debit card use?", "A debit card spends your OWN money.", "Debit takes the money from your bank account right away."],
    wrongFeedback: "A debit card pays with your own money, taken right away from your bank account. Borrowing and repaying later describes a credit card, not a debit card.",
  },
  {
    n: 3, type: "short",
    question: "The picture shows 2 toonies and 1 loonie. How much money is shown in total?",
    answer: "$5",
    accept: ["5", "5 dollars", "$5.00"],
    hints: ["A toonie is worth $2 and a loonie is worth $1.", "Add: $2 + $2 + $1.", "2 toonies make $4, plus 1 loonie makes $5."],
    wrongFeedback: "A toonie is $2 and a loonie is $1, so $2 + $2 + $1 = $5 in total.",
    visual: { kind: "moneySet", groups: [{ kind: "toonie", count: 2 }, { kind: "loonie", count: 1 }], caption: "2 toonies and 1 loonie." },
  },
  {
    n: 4, type: "mc",
    question: "Ethan's grandmother writes a paper order telling her bank to pay $50 to a plumber. Which payment method is this?",
    choices: ["A gift card", "A cheque", "Cash"],
    answer: "A cheque",
    hints: ["Which method is a WRITTEN order to a bank?", "It is made of paper and names who gets paid.", "A written bank order is a cheque."],
    wrongFeedback: "A cheque is a written order to your bank to pay the person named on it. A gift card is prepaid store credit, and cash is coins and bills.",
  },
  {
    n: 5, type: "mc",
    question: "Which payment method lets you buy something now and pay the company back later?",
    choices: ["Debit card", "Cash", "Credit card"],
    answer: "Credit card",
    hints: ["One card borrows, the other spends your own money.", "Paying back later means you borrowed.", "Buying now and paying later is a credit card."],
    wrongFeedback: "A credit card lets you buy now and pay the card company back later - you are borrowing. Debit and cash both use your own money right away.",
  },
  {
    n: 6, type: "short",
    question: "Aisha sends $15 from her bank account to her cousin's bank account using Interac. Name this payment method.",
    answer: "E-transfer",
    accept: ["e-transfer", "Interac e-Transfer", "electronic transfer"],
    hints: ["The money moved electronically between bank accounts.", "Interac is the Canadian network for this.", "Sending account-to-account online is an e-transfer."],
    wrongFeedback: "Money sent electronically from one bank account to another is an e-transfer (in Canada, usually Interac e-Transfer).",
  },
  {
    n: 7, type: "mc",
    question: "Ben received a $25 card for a toy store. It can only be spent at that store and the money was paid in advance. What is it?",
    choices: ["A gift card", "A debit card", "A cheque"],
    answer: "A gift card",
    hints: ["It works at one store only, and someone prepaid it.", "It is not connected to a bank account.", "A prepaid store card is a gift card."],
    wrongFeedback: "A gift card is prepaid and spent at a particular store. A debit card is linked to a bank account, and a cheque is a written bank order.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A toy costs $12 in Ottawa. You pay with a $20 bill. How much change should you get?",
    answer: "$8",
    accept: ["8", "8 dollars", "$8.00"],
    hints: ["Change = money given minus the price.", "Subtract: $20 - $12.", "$20 - $12 = $8."],
    wrongFeedback: "Change is what you gave minus the price: $20 - $12 = $8.",
  },
  {
    n: 9, type: "mc",
    question: "Which of these can be used to pay for groceries at a store in Canada?",
    choices: ["Only cash - no store accepts anything else", "Cash, debit card, or credit card", "Only cheques"],
    answer: "Cash, debit card, or credit card",
    hints: ["Stores usually accept several methods.", "Think of three methods from this lesson.", "Cash, debit and credit are all accepted at most stores."],
    wrongFeedback: "Most Canadian stores accept several payment methods, including cash, debit cards and credit cards - not just one method.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: when you pay with a credit card, the money is taken right away from your own bank account.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Which card takes money from your account right away?", "That describes the DEBIT card.", "Credit means pay later, so the statement is false."],
    wrongFeedback: "False. A credit card borrows from the card company and you pay later. It is a debit card that takes money right away from your own bank account.",
  },
];

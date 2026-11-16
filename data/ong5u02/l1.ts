// Lesson ONG5U02 L1 - ON G5 F1.1/F1.6
import type { PracticeItem } from "../u04";
import type { ONG5U02LessonData } from "./index";

export const ONG5U02L1_GOAL =
  "I can describe ways money is transferred between people, organizations and businesses, and describe taxes collected by governments in Canada and what tax money pays for.";

export const ONG5U02L1_VOCAB = [
  { term: "Transfer", def: "moving money from one person, organization or business to another, for example by e-transfer, cheque or direct deposit." },
  { term: "Direct deposit", def: "money paid straight into a bank account electronically, the way many employers pay wages." },
  { term: "Tax", def: "money collected by a government from people and businesses to pay for public services." },
  { term: "HST", def: "Harmonized Sales Tax: in Ontario it adds 13% to the price of most goods and services." },
];

export const ONG5U02L1_TEACHING: ONG5U02LessonData["teaching"] = {
  workedExample:
    "A Toronto bakery pays its worker, Jin, $400 in wages by direct deposit - the money goes straight into Jin's bank account, no cash or cheque needed. That is a transfer from a business to an individual. The same week, Jin buys a $100 bike helmet. Ontario HST is 13%, so the tax is 13% of $100 = $13, and Jin pays $100 + $13 = $113 in total. Transfers move money between people and businesses; taxes move part of some payments to governments, which use it for services like roads, schools and hospitals.",
  selfExplanation: {
    prompt: "The helmet's price was $100 but Jin paid $113. Where did the extra $13 go?",
    choices: [
      "To the government as HST, to help pay for public services",
      "To the store as a bonus for selling the helmet, which the store keeps as extra profit",
      "Nowhere - the cashier made an arithmetic error and charged Jin too much by mistake",
    ],
    answer: "To the government as HST, to help pay for public services",
  },
  paired:
    "A school in London, Ontario pays a bus company by e-transfer for a field trip. -> Money moved electronically from the school's account (an organization) to the bus company's account (a business) - a transfer with no cash changing hands.",
  faded:
    "A jacket costs $50 in Ontario. HST is 13% of $50 = $6.50, so the total to pay is $50 + $6.50 = ___. -> $56.50",
};

export const ONG5U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "An employer pays wages straight into a worker's bank account electronically. This is called...",
    choices: ["Direct deposit", "A money order", "Bartering"],
    answer: "Direct deposit",
    hints: ["The vocab names this exact method.", "No paper and no cash are involved.", "Straight into the account = direct deposit."],
    wrongFeedback: "Wages paid electronically straight into a bank account are a direct deposit. A money order is a prepaid paper payment, and bartering trades goods without money.",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is a transfer of money from an individual to a business?",
    choices: ["A customer e-transferring $40 to a hair salon for a haircut", "A store giving a customer a receipt", "A bank printing new bills"],
    answer: "A customer e-transferring $40 to a hair salon for a haircut",
    hints: ["Look for money actually moving from a person to a business.", "A receipt is paper, not money moving.", "The e-transfer moves $40 from the customer to the salon."],
    wrongFeedback: "An e-transfer of $40 from a customer to a salon moves money from an individual to a business. A receipt is not money, and printing bills is not a payment between a customer and a business.",
  },
  {
    n: 3, type: "short",
    question: "In Ontario, HST is 13%. How much HST is charged on a $200 purchase? Give your answer to the nearest cent.",
    answer: "$26.00",
    accept: ["$26", "26", "26 dollars", "$26.0"],
    hints: ["Find 13% of $200.", "13% means 13 cents per dollar: 200 x 0.13.", "200 x 0.13 = 26, so $26.00."],
    wrongFeedback: "HST = 13% of $200 = 0.13 x 200 = $26.00.",
  },
  {
    n: 4, type: "mc",
    question: "Which level of government collects property tax on houses in Ontario towns and cities?",
    choices: ["The federal government", "The municipal (city or town) government", "The provincial government only"],
    answer: "The municipal (city or town) government",
    hints: ["Property tax is a local tax.", "Think of the government that runs your town's roads and library.", "Municipal governments collect property tax."],
    wrongFeedback: "Property tax is collected by municipal governments - cities and towns - and pays for local services like roads, libraries and fire departments.",
  },
  {
    n: 5, type: "mc",
    question: "Tax revenue in Canada is used to provide which of these?",
    choices: ["Free video games for every child", "Public services such as schools, hospitals and roads", "Prizes for lottery winners only"],
    answer: "Public services such as schools, hospitals and roads",
    hints: ["Taxes pay for things the whole community uses.", "Schools and hospitals are public services.", "Tax revenue funds public services."],
    wrongFeedback: "Governments use tax revenue to provide public services - schools, hospitals, roads, police and more - that benefit the whole community.",
  },
  {
    n: 6, type: "mc",
    question: "A charity in Windsor receives a $100 donation by e-transfer from a family. This transfer is...",
    choices: ["From an individual to an organization", "From a business to the federal government", "Not a transfer, because no goods were bought"],
    answer: "From an individual to an organization",
    hints: ["Who sent it, and who received it?", "A family is an individual side; a charity is an organization.", "Donations are transfers too - money still moved."],
    wrongFeedback: "The family's e-transfer moved money from individuals to an organization (the charity). A transfer does not need goods to be bought.",
  },
  {
    n: 7, type: "short",
    question: "A book costs $80 in Ontario. Including 13% HST, what is the total price, to the nearest cent?",
    answer: "$90.40",
    accept: ["90.40", "90.4", "$90.4"],
    hints: ["First find the tax: 13% of $80.", "0.13 x 80 = $10.40 tax.", "Total = $80 + $10.40 = $90.40."],
    wrongFeedback: "HST is 0.13 x $80 = $10.40, so the total is $80 + $10.40 = $90.40.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A bike costs $300 in Ontario. How much HST is added, to the nearest cent?",
    answer: "$39.00",
    accept: ["$39", "39", "39 dollars"],
    hints: ["HST is 13% of the price.", "Multiply: 300 x 0.13.", "300 x 0.13 = 39, so $39.00."],
    wrongFeedback: "HST = 13% of $300 = 0.13 x 300 = $39.00.",
  },
  {
    n: 9, type: "mc",
    question: "Income tax is collected mainly by which governments in Canada?",
    choices: ["Only city governments", "Federal and provincial governments", "Only businesses, not governments"],
    answer: "Federal and provincial governments",
    hints: ["Income tax is a big national and provincial tax.", "Cities collect property tax instead.", "Income tax: federal and provincial."],
    wrongFeedback: "Income tax is collected by the federal government and by provincial governments. Municipal governments are known for property tax.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: an Interac e-Transfer moves money between bank accounts without any cash changing hands.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["E-transfers are electronic.", "No coins or bills are used.", "Electronic account-to-account movement: true."],
    wrongFeedback: "True. An e-transfer moves money electronically from one bank account to another - no cash changes hands.",
  },
];

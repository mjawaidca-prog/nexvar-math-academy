// Lesson ON9U03 L1 - ON G9 F1.1
import type { PracticeItem } from "../u04";
import type { ON9U03LessonData } from "./index";

export const ON9U03L1_GOAL =
  "I can identify a past or current financial situation, explain its context, and use it - with the related mathematics - to inform a financial decision.";

export const ON9U03L1_VOCAB = [
  { term: "Financial situation", def: "a set of money circumstances at a time, such as prices rising, interest rates changing, or a family's income changing." },
  { term: "Inflation", def: "a general rise in prices over time, so the same money buys less than it used to." },
  { term: "Emergency fund", def: "savings set aside for unexpected costs, such as a car repair or a lost job." },
];

export const ON9U03L1_TEACHING: ON9U03LessonData["teaching"] = {
  workedExample:
    "Past situation: in 2021 a family in Richmond Hill could borrow at about 2% interest; by 2023, rates had risen to about 6%. Context: the central bank raised rates to fight inflation. The mathematics: on a $10,000 one-year loan, interest at 2% is 0.02 x $10,000 = $200, but at 6% it is 0.06 x $10,000 = $600 - three times as much. How it informs a decision today: when rates are high, borrowing is expensive, so the family delays a large loan, saves a bigger deposit first, and keeps an emergency fund instead of taking on debt. A past situation teaches through its numbers, not just its story.",
  selfExplanation: {
    prompt: "Why does the jump from 2% to 6% matter so much for the family's decision?",
    choices: [
      "Because 6 is an unlucky number for loans, and borrowers always avoid it whenever they possibly can",
      "Because banks stop lending completely once rates reach 6%, so the family would not be able to borrow any money at all, at any bank, for any reason",
      "Because the interest cost triples - from $200 to $600 on the same $10,000 loan - so borrowing becomes much more expensive",
    ],
    answer: "Because the interest cost triples - from $200 to $600 on the same $10,000 loan - so borrowing becomes much more expensive",
  },
  paired:
    "Past situation: a student's laptop broke in 2022 with no savings set aside, and a $700 replacement went on a credit card at 20% interest, costing about $140 extra in interest over a year. -> Decision informed: she now keeps a $500 emergency fund, so an unexpected cost does not become expensive debt.",
  faded:
    "In 2019 a used bike cost $150. The same kind of bike costs $180 in 2026 - prices rose (inflation). The increase is $180 - $150 = $30, which is $30 / $150 = ___% . -> 20%",
};

export const ON9U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is inflation?",
    choices: ["A general rise in prices over time, so money buys less", "A fall in all prices to zero", "A fee charged by one store"],
    answer: "A general rise in prices over time, so money buys less",
    hints: ["Inflation is about prices in general over time.", "The same money buys less than before.", "Rising general prices = inflation."],
    wrongFeedback: "Inflation is a general rise in prices over time: the same amount of money buys less than it used to. It is not one store's fee or prices falling to zero.",
  },
  {
    n: 2, type: "short",
    question: "A loan of $5,000 for one year at 4% interest costs how much in interest?",
    answer: "$200",
    accept: ["200", "200 dollars", "$200.00"],
    hints: ["Interest for one year = rate x amount.", "0.04 x $5,000 = ?", "Interest cost is $200."],
    wrongFeedback: "Interest = 0.04 x $5,000 = $200.",
  },
  {
    n: 3, type: "mc",
    question: "In the past, a family had no emergency savings and a $900 car repair went onto a high-interest credit card. Which decision does this situation best inform?",
    choices: ["Never repair a car again", "Build an emergency fund so unexpected costs do not become expensive debt", "Always use the highest-interest card available"],
    answer: "Build an emergency fund so unexpected costs do not become expensive debt",
    hints: ["The lesson of the situation is about being prepared.", "Savings prevent expensive borrowing.", "An emergency fund is the informed decision."],
    wrongFeedback: "The past situation shows the cost of being unprepared: the repair became expensive debt. Building an emergency fund is the decision it informs.",
  },
  {
    n: 4, type: "short",
    question: "Concert tickets cost $80 five years ago and $100 now. By what percent have prices risen?",
    answer: "25%",
    accept: ["25", "25 percent", "0.25"],
    hints: ["Increase = $100 - $80 = $20.", "Percent increase = increase / original = $20 / $80.", "$20 / $80 = 0.25 = 25%."],
    wrongFeedback: "The increase is $20 on an original $80, so $20 / $80 = 25%.",
  },
  {
    n: 5, type: "mc",
    question: "Interest rates were low (about 2%) several years ago and are higher (about 6%) now. For someone planning a large loan today, the informed decision is to...",
    choices: ["Borrow the maximum possible, because rates do not affect cost", "Expect interest to cost much more than it would have at 2%, and consider saving a larger deposit or delaying", "Assume today's rate will apply to loans taken in the past"],
    answer: "Expect interest to cost much more than it would have at 2%, and consider saving a larger deposit or delaying",
    hints: ["Compare the cost at the two rates.", "At 6%, interest is about triple the 2% cost.", "Plan for the higher cost: save more or delay."],
    wrongFeedback: "At 6%, interest on the same loan is about three times the cost at 2%. The past low-rate situation informs today's decision: budget for the higher cost, save a larger deposit, or delay borrowing.",
  },
  {
    n: 6, type: "short",
    question: "A family saves $50 per month into an emergency fund. How much will the fund hold after 8 months, with no interest?",
    answer: "$400",
    accept: ["400", "400 dollars", "$400.00"],
    hints: ["Multiply the monthly saving by the months.", "$50 x 8 = ?", "The fund holds $400."],
    wrongFeedback: "Fund after 8 months = $50 x 8 = $400.",
  },
  {
    n: 7, type: "mc",
    question: "Which piece of information is the CONTEXT of a financial situation?",
    choices: ["Only the final answer to a calculation", "The circumstances around it - when it happened, what rates and prices were, and why they changed", "The colour of the bank's logo"],
    answer: "The circumstances around it - when it happened, what rates and prices were, and why they changed",
    hints: ["Context means the surrounding circumstances.", "Rates, prices, timing and causes are context.", "Circumstances and causes are the context."],
    wrongFeedback: "Context is the circumstances: the time period, the interest rates and prices then, and why things changed. Without context, past numbers can mislead today's decisions.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "Years ago a $20,000 loan for one year at 3% cost $600 in interest. Today the same loan at 7% costs how much in interest for one year?",
    answer: "$1,400",
    accept: ["1400", "1400 dollars", "$1400"],
    hints: ["Interest today = 7% of $20,000.", "0.07 x $20,000 = ?", "Interest today is $1,400."],
    wrongFeedback: "Interest at today's rate = 0.07 x $20,000 = $1,400 (compared with $600 at the old 3% rate).",
  },
  {
    n: 9, type: "mc",
    question: "A grandparent says: 'When I was young, a house cost $60,000, so saving is easy.' Why is using this past situation on its own misleading for a decision today?",
    choices: ["Because grandparents never understand money", "Because it ignores context: prices, wages and interest rates have all changed since then", "Because houses are free today"],
    answer: "Because it ignores context: prices, wages and interest rates have all changed since then",
    hints: ["Past numbers need their context to be useful.", "Compare the whole situation, not one number.", "Changed prices, wages and rates make the bare comparison misleading."],
    wrongFeedback: "A single past price ignores context: wages, prices and interest rates have all changed. A past situation only informs decisions when its full context is considered.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a past financial situation can inform a current decision only if you also understand its context and do the related calculations.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["The expectation asks for context AND mathematical knowledge.", "Both are needed to draw a sound lesson.", "Context plus calculations: true."],
    wrongFeedback: "True. The Ontario expectation is exactly this: explain how a past or current situation informs decisions by applying an understanding of its context and the related mathematics.",
  },
];

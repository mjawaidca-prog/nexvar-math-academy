// Lesson U09 L1 - transcribed from curriculum/content/U09-L1-changing-quantities.md
import type { PracticeItem } from "../u04";

export const U09L1_GOAL =
  "I can look at a situation where two quantities change together, say which quantity is the independent variable and which is the dependent variable, and explain why - using the words 'depends on'. I also know that each independent value gives exactly one dependent value.";

export const U09L1_VOCAB = [
  { term: "Changing quantities", def: "two quantities in a situation that change together, like hours worked and pay earned." },
  { term: "Independent variable", def: "the quantity you choose, set, or that happens first. Its value does not depend on the other quantity." },
  { term: "Dependent variable", def: "the quantity whose value depends on the independent variable. It is the result." },
  { term: "Input / output", def: "the independent value is the input; the dependent value it produces is the output." },
];

export const U09L1_TEACHING = {
  workedExample:
    "Sam earns $12 for each hour he works at the pool. Step 1: Name the two changing quantities: hours worked and pay earned. Step 2: Ask the depends-on question. Sam first chooses how many hours to work; the pay is then figured out from the hours. Pay depends on hours. Step 3: So hours worked is the independent variable (the input), and pay earned is the dependent variable (the output). Step 4: Use it. If Sam works 5 hours, his pay is 5 x $12 = $60. The table begins: 1 hour -> $12, 2 hours -> $24, 5 hours -> $60.",
  selfExplanation: {
    prompt: "Hours worked is the independent variable because...",
    choices: [
      "It is listed first in the sentence",
      "Sam chooses it first, and the pay is calculated from it",
    ],
    answer: "Sam chooses it first, and the pay is calculated from it",
  },
  paired: "A babysitter earns $10 per hour. Which quantity is independent, and what does she earn for 6 hours? -> Hours babysitting is independent; pay depends on it. 6 x $10 = $60.",
  faded:
    "\"A sunflower's height depends on the number of weeks since it was planted. The dependent variable is ___.\" -> the height of the sunflower",
};

export const U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A gardener plants a sunflower. The two changing quantities are the number of weeks since planting and the height of the sunflower. Which one is the independent variable?",
    answer: "The number of weeks since planting", accept: ["the number of weeks since planting", "Weeks since planting", "the weeks since planting"],
    hints: [
      "Which quantity happens on its own, and which one grows because time passes?",
      "Ask the depends-on question: the height depends on the weeks.",
      "The quantity before the depends-on arrow (weeks) is independent; the height is dependent.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Lena earns $9 for each lawn she mows. Finish the sentence: \"The amount Lena earns depends on ___.\"",
    answer: "the number of lawns she mows", accept: ["The number of lawns she mows", "the number of lawns"],
    hints: [
      "What does Lena choose to do more or fewer of?",
      "The earnings are calculated from something she does first.",
      "Earnings depend on the number of lawns, so the missing words are \"the number of lawns she mows\".",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Outside temperature and ice-cream sales change together on summer days. Which statement is correct?",
    choices: [
      "Temperature is the dependent variable, because sales depend on it",
      "Ice-cream sales are the dependent variable, because the number sold depends on the temperature",
      "Both are independent variables",
      "Neither quantity depends on the other",
    ],
    answer: "Ice-cream sales are the dependent variable, because the number sold depends on the temperature",
    hints: [
      "Which quantity is figured out from the other?",
      "Shops do not set the temperature by selling ice cream; the sales respond to the temperature.",
      "The dependent variable is the one after \"depends on\": the sales.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A candle burns down over an evening. The quantities are hours the candle has burned and the height of the candle. Which quantity is the dependent variable?",
    answer: "The height of the candle", accept: ["the height of the candle", "The candle's height", "the height"],
    hints: [
      "The candle's height changes because of what?",
      "Time passes first; the height shrinks as a result.",
      "The result quantity - the height - is dependent.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Tickets for a school play cost $8 each. a) Which quantity is independent: the number of tickets or the total cost? b) What is the total cost of 7 tickets?",
    answer: "The number of tickets; $56", accept: ["Number of tickets; 56", "the number of tickets; $56", "Number of tickets, $56"],
    hints: [
      "What do you decide first at the ticket table?",
      "You choose the number of tickets; the cashier calculates the cost from it.",
      "Number of tickets is independent; cost = 7 x 8 = $56.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "In these changing-quantities situations, each value of the independent variable gives exactly ___ value(s) of the dependent variable.",
    choices: ["two", "one", "as many as you like", "zero"],
    answer: "one",
    hints: [
      "Think of the filling tank: after exactly 4 minutes, how many different amounts of water can it hold at that moment?",
      "The table for the tank has one litres value beside each minutes value.",
      "Exactly one output for each input.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A faucet leaks 2 litres of water every hour. The quantities are hours and litres leaked. Which is independent, and how many litres leak in 9 hours?",
    answer: "Hours; 18 L", accept: ["Hours is independent; 18 L", "Hours; 18", "Hours; 18 litres"],
    hints: [
      "Which quantity would you put in the first column of the table - the one that ticks by on its own?",
      "Hours pass first; the leaked water builds up because of the hours.",
      "Hours is independent; litres = 9 x 2 = 18.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ravi says: \"In the situation 'hours of sunlight and the temperature outside', the hours of sunlight is the dependent variable, because the temperature depends on it.\" Find Ravi's mistake and correct it.",
    answer: "The temperature is dependent; the hours of sunlight is independent", accept: ["Temperature = dependent; sunlight = independent", "Ravi named the wrong variable: the temperature depends on the sunlight, so temperature is dependent"],
    hints: [
      "In Ravi's own sentence, which quantity is doing the depending?",
      "\"X depends on Y\": X is dependent, Y is independent.",
      "Temperature depends on sunlight -> temperature = dependent; sunlight = independent.",
    ],
    wrongFeedback:
      "You named the quantity that does the causing. The dependent variable is the one that does the depending - the result.",
  },
  {
    n: 9, type: "short",
    question: "A bean plant grows 3 cm each week. The quantities are weeks of growth and centimetres grown. Which variable do you choose first, and how many centimetres has the plant grown after 6 weeks?",
    answer: "Weeks; 18 cm", accept: ["Weeks is chosen first (independent); 18 cm", "Weeks; 18", "Weeks; 18 centimetres"],
    hints: [
      "What passes whether or not anyone measures the plant?",
      "The growth is the result of the passing weeks.",
      "Weeks is independent; growth = 6 weeks x 3 cm per week = 18 cm.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - exactly one output",
    question: "A practice log shows these pairs (practice time -> pages finished): 2 h -> 6 pages, 3 h -> 9 pages, 2 h -> 10 pages. If pages finished is supposed to depend only on practice time, what is wrong with this log?",
    answer: "The input 2 h has two different outputs (6 pages and 10 pages)", accept: ["The same input, 2 h, gives two different outputs", "2 h is paired with both 6 and 10 pages", "2 h gives both 6 and 10 pages - each input must give exactly one output"],
    hints: [
      "Look for an input that appears more than once. What outputs does it have?",
      "Compare with the tank table: one minutes value, one litres value, every time.",
      "2 h appears with both 6 and 10 pages - that breaks the exactly-one-output rule.",
    ],
    wrongFeedback:
      "In these situations each input gives exactly one output - after 4 minutes the tank holds one amount of water, not two. If a table shows two outputs for one input, something was recorded wrong.",
  },
];

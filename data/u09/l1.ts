// Lesson U09 L1 - transcribed from curriculum/content/U09-L1-changing-quantities.md
import type { PracticeItem } from "../u04";
import type { U09LessonData } from "./index";

export const U09L1_GOAL =
  "I can look at a situation where two quantities change together, say which quantity is the independent variable and which is the dependent variable, and explain why - using the words 'depends on'. I also know that each independent value gives exactly one dependent value.";

export const U09L1_VOCAB = [
  { term: "Changing quantities", def: "two quantities in a situation that change together, like hours worked and pay earned." },
  { term: "Independent variable", def: "the quantity you choose, set, or that happens first. Its value does not depend on the other quantity." },
  { term: "Dependent variable", def: "the quantity whose value depends on the independent variable. It is the result." },
  { term: "Input / output", def: "the independent value is the input; the dependent value it produces is the output." },
];

export const U09L1_TEACHING: U09LessonData["teaching"] = {
  workedExample:
    "Sam earns $12 for each hour he works at the pool. Step 1: Name the two changing quantities: hours worked and pay earned. Step 2: Ask the depends-on question. Sam first chooses how many hours to work; the pay is then figured out from the hours. Pay depends on hours. Step 3: So hours worked is the independent variable (the input), and pay earned is the dependent variable (the output). Step 4: Use it. If Sam works 5 hours, his pay is 5 x $12 = $60. The table begins: 1 hour -> $12, 2 hours -> $24, 5 hours -> $60.",
  selfExplanation: {
    prompt: "Hours worked is the independent variable because...",
    choices: [
      "It is listed first in the sentence",
      "Sam chooses it first, and the pay is calculated from it",
      "It is measured in hours, and time is always independent",
    ],
    answer: "Sam chooses it first, and the pay is calculated from it",
  },
  paired: "A babysitter earns $10 per hour. Which quantity is independent, and what does she earn for 6 hours? -> Hours babysitting is independent; pay depends on it. 6 x $10 = $60.",
  faded:
    "\"A sunflower's height depends on the number of weeks since it was planted. The dependent variable is ___.\" -> the height of the sunflower",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Hours worked", "Pay ($)"],
      columns: [
        { top: "1", bottom: "12" },
        { top: "2", bottom: "24" },
        { top: "5", bottom: "60" },
      ],
      highlightCol: 2,
      caption: "The table the worked example begins: hours worked across the top — the independent variable, the input — and pay down the bottom — the dependent variable, the output. The highlighted column is the one Step 4 uses: 5 hours gives $60.",
    },
    paired: {
      kind: "ratioTable",
      rowLabels: ["Hours babysitting", "Pay ($)"],
      columns: [
        { top: "1", bottom: "10" },
        { top: "6", bottom: "60" },
      ],
      caption: "Hours babysitting is the input — she chooses it first — and pay is the output figured out from it: at $10 per hour, 6 hours gives $60.",
    },
  },
};

export const U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An ice sculpture melts during a garden party. The two changing quantities are the number of hours since the party started and the height of the sculpture. Which one is the independent variable?",
    answer: "The number of hours since the party started", accept: ["the number of hours since the party started", "Hours since the party started", "the hours since the party started"],
    hints: [
      "Which quantity happens on its own, and which one shrinks because time passes?",
      "Ask the depends-on question: the height depends on the hours.",
      "The quantity before the depends-on arrow (hours) is independent; the height is dependent.",
    ],
    wrongFeedback:
      "Ask the depends-on question: the sculpture's height depends on the hours passing - hours is independent; the height is the dependent result.",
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
    wrongFeedback:
      "Earnings are calculated from something Lena does first: they depend on the number of lawns she mows.",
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
    wrongFeedback:
      "The sales respond to the temperature - shops cannot set the weather by selling ice cream. The dependent variable is the one after 'depends on': the sales.",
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
    wrongFeedback:
      "Time passes first and the height shrinks as a result - the height of the candle is the dependent variable.",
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
    wrongFeedback:
      "You choose the number of tickets first; the cost is calculated from it: number of tickets is independent, and 7 x $8 = $56.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Number of tickets", "Total cost ($)"],
      columns: [
        { top: "1", bottom: "8" },
        { top: "7", bottom: "?" },
      ],
      highlightCol: 1,
      caption: "One ticket costs $8. The number of tickets is chosen first; the total cost is figured out from it. The cost of 7 tickets is marked ?.",
    },
  },
  {
    n: 6, type: "mc",
    question: "In these changing-quantities situations, each value of the independent variable gives exactly ___ value(s) of the dependent variable.",
    choices: ["two", "one", "as many as you like", "zero"],
    answer: "one",
    hints: [
      "Think of Sam's pay table in the worked example: after exactly 5 hours of work, how many different amounts of pay can Sam have earned at that moment?",
      "Sam's table has one pay value beside each hours value.",
      "Exactly one output for each input.",
    ],
    wrongFeedback:
      "One input, one output: after exactly 5 hours, Sam's pay is a single amount ($60) - exactly one.",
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
    wrongFeedback:
      "Hours tick by on their own - independent; the leak builds from them: 9 x 2 = 18 L.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours", "Litres leaked"],
      columns: [
        { top: "1", bottom: "2" },
        { top: "9", bottom: "?" },
      ],
      highlightCol: 1,
      caption: "The faucet leaks 2 litres every hour. Hours pass first, on their own; the leaked water builds up because of the hours. The litres leaked in 9 hours are marked ?.",
    },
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
    wrongFeedback:
      "The weeks pass first - weeks is independent (chosen first); growth = 6 x 3 = 18 cm.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Weeks of growth", "Centimetres grown"],
      columns: [
        { top: "1", bottom: "3" },
        { top: "6", bottom: "?" },
      ],
      highlightCol: 1,
      caption: "The plant grows 3 cm each week. The weeks pass whether or not anyone measures the plant; the growth is the result. The growth after 6 weeks is marked ?.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - exactly one output",
    question: "A practice log shows these pairs (practice time -> pages finished): 2 h -> 6 pages, 3 h -> 9 pages, 2 h -> 10 pages. If pages finished is supposed to depend only on practice time, what is wrong with this log?",
    answer: "The input 2 h has two different outputs (6 pages and 10 pages)", accept: ["The same input, 2 h, gives two different outputs", "2 h is paired with both 6 and 10 pages", "2 h gives both 6 and 10 pages - each input must give exactly one output"],
    hints: [
      "Look for an input that appears more than once. What outputs does it have?",
      "Compare with Sam's pay table: one hours value, one pay value, every time.",
      "2 h appears with both 6 and 10 pages - that breaks the exactly-one-output rule.",
    ],
    wrongFeedback:
      "In these situations each input gives exactly one output - after 5 hours Sam's pay is one amount, $60, not two. If a table shows two outputs for one input, something was recorded wrong.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Practice time (h)", "Pages finished"],
      columns: [
        { top: "2", bottom: "6" },
        { top: "3", bottom: "9" },
        { top: "2", bottom: "10" },
      ],
      caption: "The practice log as a table — read it column by column, as pairs. One practice time appears in two different columns: compare the page counts written under it.",
    },
  },
];

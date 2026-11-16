// Lesson ON9U03 L2 - ON G9 F1.2
import type { PracticeItem } from "../u04";
import type { ON9U03LessonData } from "./index";

export const ON9U03L2_GOAL =
  "I can identify situations involving appreciation and depreciation, calculate percent changes in value, and use values read from graphs described in data to answer questions.";

export const ON9U03L2_VOCAB = [
  { term: "Appreciation", def: "an increase in the value of something over time, such as a house or a collectible becoming worth more." },
  { term: "Depreciation", def: "a decrease in the value of something over time, such as a car becoming worth less as it ages." },
  { term: "Percent change", def: "the change in value divided by the original value, written as a percent: positive for appreciation, negative for depreciation." },
];

export const ON9U03L2_TEACHING: ON9U03LessonData["teaching"] = {
  workedExample:
    "A collectible card in Vaughan was worth $50 in 2022. Its value each year: 2022: $50, 2023: $65, 2024: $80, 2025: $75. The value APPRECIATED from 2022 to 2024 (it rose) and DEPRECIATED slightly from 2024 to 2025 (it fell). Percent change 2022 to 2024: change = $80 - $50 = $30; $30 / $50 = 0.60 = 60% appreciation. On a graph, appreciation is a rising line and depreciation is a falling line. Reading the values first - from the graph's points - is what makes the percent-change calculation possible.",
  selfExplanation: {
    prompt: "From 2024 to 2025 the card's value went from $80 to $75. Why is this depreciation and not appreciation?",
    choices: [
      "Because 2025 comes after 2024",
      "Because $75 is a smaller value than $80 - the value decreased",
      "Because collectible cards always depreciate every year, no matter what happens to their value",
    ],
    answer: "Because $75 is a smaller value than $80 - the value decreased",
  },
  paired:
    "A phone bought for $800 is worth $600 one year later. Change = $600 - $800 = -$200; percent change = -$200 / $800 = -25%. -> The phone depreciated by 25% in one year.",
  faded:
    "A bike was worth $400 and is now worth $300. Change = -$100; percent change = -$100 / $400 = ___%. -> -25% (25% depreciation)",
};

export const ON9U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A house bought for $400,000 is now worth $460,000. This is an example of...",
    choices: ["Depreciation", "Appreciation", "Neither - value never changes"],
    answer: "Appreciation",
    hints: ["Did the value go up or down?", "Worth more now than at purchase.", "Rising value is appreciation."],
    wrongFeedback: "The house is worth more than it cost, so its value appreciated.",
  },
  {
    n: 2, type: "short",
    question: "A car worth $20,000 depreciates by 20% in a year. What is it worth after that year?",
    answer: "$16,000",
    accept: ["16000", "16000 dollars", "$16000"],
    hints: ["Depreciation amount = 20% of $20,000 = $4,000.", "New value = $20,000 - $4,000.", "It is worth $16,000."],
    wrongFeedback: "It loses 0.20 x $20,000 = $4,000, so it is worth $20,000 - $4,000 = $16,000.",
  },
  {
    n: 3, type: "short",
    question: "A graph shows a painting's value: Year 0: $200, Year 1: $240, Year 2: $300, Year 3: $300. In which year did the value first reach $300?",
    answer: "Year 2",
    accept: ["2", "year two"],
    hints: ["Read the values in order.", "Find the first year listed with value $300.", "The value first reaches $300 in Year 2."],
    wrongFeedback: "Reading the graph's values: $200, $240, then $300 in Year 2 (Year 3 is also $300, but Year 2 is first).",
  },
  {
    n: 4, type: "short",
    question: "Using the same graph (Year 0: $200, Year 1: $240, Year 2: $300, Year 3: $300): by how much did the value change from Year 1 to Year 2?",
    answer: "$60",
    accept: ["60", "60 dollars", "+$60"],
    hints: ["Change = later value - earlier value.", "$300 - $240 = ?", "The value rose by $60."],
    wrongFeedback: "Change from Year 1 to Year 2 = $300 - $240 = $60 (an increase).",
  },
  {
    n: 5, type: "mc",
    question: "A laptop bought for $1,000 is worth $700 a year later. What is the percent change in value?",
    choices: ["30% appreciation", "30% depreciation", "70% depreciation"],
    answer: "30% depreciation",
    hints: ["Change = $700 - $1,000 = -$300.", "Percent change = -$300 / $1,000.", "-30% means 30% depreciation."],
    wrongFeedback: "Change is -$300 on an original $1,000: -$300 / $1,000 = -30%, a 30% depreciation.",
  },
  {
    n: 6, type: "short",
    question: "A rare coin appreciates from $80 to $100. What is the percent appreciation?",
    answer: "25%",
    accept: ["25", "25 percent", "0.25"],
    hints: ["Change = $100 - $80 = $20.", "Percent = change / original = $20 / $80.", "$20 / $80 = 25%."],
    wrongFeedback: "Appreciation is $20 on an original $80: $20 / $80 = 25%.",
  },
  {
    n: 7, type: "mc",
    question: "A graph of a car's value over 5 years slopes steadily DOWNWARD. The graph shows...",
    choices: ["Appreciation, because time is increasing", "Depreciation, because the value is decreasing over time", "No change in value"],
    answer: "Depreciation, because the value is decreasing over time",
    hints: ["Follow the value, not the time axis.", "A falling value line means the item is worth less.", "Falling value = depreciation."],
    wrongFeedback: "A downward-sloping value graph means the value decreases over time - depreciation. Time always increases on the axis; it is the value's direction that matters.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "A house appreciates from $500,000 to $550,000. What is the percent appreciation?",
    answer: "10%",
    accept: ["10", "10 percent", "0.10"],
    hints: ["Change = $550,000 - $500,000 = $50,000.", "Percent = $50,000 / $500,000.", "$50,000 / $500,000 = 10%."],
    wrongFeedback: "Appreciation is $50,000 on an original $500,000: $50,000 / $500,000 = 10%.",
  },
  {
    n: 9, type: "mc",
    question: "A graph shows a savings bond's value: Year 0: $1,000, Year 1: $1,040, Year 2: $1,080, Year 3: $1,120. Which statement about the graph is correct?",
    choices: ["The value depreciates by $40 each year", "The value appreciates by $40 each year", "The value does not change"],
    answer: "The value appreciates by $40 each year",
    hints: ["Compare consecutive values.", "Each year adds $40.", "Rising by $40 a year is appreciation."],
    wrongFeedback: "Each year the value rises by $40 ($1,000, $1,040, $1,080, $1,120), so the bond appreciates by $40 per year.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: a new car typically appreciates in its first years because it becomes rarer.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["What usually happens to a car's value as it ages and is used?", "Cars generally lose value with age and use.", "Cars typically depreciate: false."],
    wrongFeedback: "False. New cars typically depreciate - they lose value as they age and are driven. Appreciation is more typical of assets like houses or rare collectibles.",
  },
];

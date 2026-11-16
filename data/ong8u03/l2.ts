// Lesson ONG8U03 L2 - ON G8 F1.4
import type { PracticeItem } from "../u04";
import type { ONG8U03LessonData } from "./index";

export const ONG8U03L2_GOAL =
  "I can calculate compound interest year by year, compare it with simple interest, and explain why compound growth matters for long-term financial planning.";

export const ONG8U03L2_VOCAB = [
  { term: "Principal", def: "the original amount of money saved or borrowed, before any interest." },
  { term: "Simple interest", def: "interest calculated only on the original principal every year: the same amount of interest each year." },
  { term: "Compound interest", def: "interest calculated on the principal PLUS interest already earned, so the interest itself grows each year." },
];

export const ONG8U03L2_TEACHING: ONG8U03LessonData["teaching"] = {
  workedExample:
    "Save $100 at 10% per year, compounded yearly. Simple interest would add 0.10 x $100 = $10 every year: after 3 years, $100 + $30 = $130. Compound interest works year by year: Year 1: $100 + 10% of $100 = $100 + $10 = $110. Year 2: interest is 10% of $110 = $11, so balance = $121. Year 3: interest is 10% of $121 = $12.10, so balance = $133.10. Compound beats simple by $133.10 - $130 = $3.10 in just 3 years, because each year you earn interest on last year's interest too. Over long periods - saving for years - that growth-on-growth gap becomes very large, which is why starting to save early matters.",
  selfExplanation: {
    prompt: "In Year 2, why was the compound interest $11 instead of $10?",
    choices: [
      "Because the rate went up in Year 2",
      "Because the interest was calculated on $110 - the principal plus Year 1 interest",
      "Because banks always round every interest amount up to the next whole dollar before adding it",
    ],
    answer: "Because the interest was calculated on $110 - the principal plus Year 1 interest",
  },
  paired:
    "Save $200 at 10% compounded yearly. Year 1: $200 + $20 = $220. Year 2: interest is 10% of $220 = $22, so balance = $242. -> With simple interest the balance after 2 years would be $200 + $20 + $20 = $240; compounding gives $2 more.",
  faded:
    "Save $100 at 5% compounded yearly. Year 1: $100 + $5 = $105. Year 2: interest is 5% of $105 = $5.25, so the balance is ___. -> $110.25",
};

export const ONG8U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You save $300 at 10% compounded yearly. What is the balance after Year 1?",
    answer: "$330",
    accept: ["330", "330 dollars", "$330.00"],
    hints: ["Year 1 interest = 10% of $300.", "0.10 x $300 = $30. Add it to $300.", "Balance after Year 1 is $330."],
    wrongFeedback: "Year 1: interest is 0.10 x $300 = $30, so the balance is $300 + $30 = $330.",
  },
  {
    n: 2, type: "short",
    question: "Continuing: $300 at 10% compounded yearly is $330 after Year 1. What is the balance after Year 2?",
    answer: "$363",
    accept: ["363", "363 dollars", "$363.00"],
    hints: ["Year 2 interest is 10% of the NEW balance, $330.", "0.10 x $330 = $33. Add to $330.", "Balance after Year 2 is $363."],
    wrongFeedback: "Year 2: interest is 0.10 x $330 = $33, so the balance is $330 + $33 = $363.",
  },
  {
    n: 3, type: "short",
    question: "You save $1,000 at 5% compounded yearly. What is the balance after Year 1?",
    answer: "$1,050",
    accept: ["1050", "1050 dollars", "$1050", "$1,050.00"],
    hints: ["Year 1 interest = 5% of $1,000.", "0.05 x $1,000 = $50.", "Balance is $1,000 + $50 = $1,050."],
    wrongFeedback: "Year 1: interest is 0.05 x $1,000 = $50, so the balance is $1,050.",
  },
  {
    n: 4, type: "short",
    question: "Continuing: $1,000 at 5% compounded yearly is $1,050 after Year 1. What is the balance after Year 2, to the nearest cent?",
    answer: "$1,102.50",
    accept: ["1102.50", "1102.5", "$1102.50"],
    hints: ["Year 2 interest is 5% of $1,050.", "0.05 x $1,050 = $52.50.", "Balance is $1,050 + $52.50 = $1,102.50."],
    wrongFeedback: "Year 2: interest is 0.05 x $1,050 = $52.50, so the balance is $1,102.50.",
  },
  {
    n: 5, type: "mc",
    question: "What is the key difference between simple and compound interest?",
    choices: ["Simple interest uses percentages; compound interest does not", "Compound interest is calculated on the principal plus interest already earned; simple interest only on the original principal", "Compound interest is only for loans, never for savings"],
    answer: "Compound interest is calculated on the principal plus interest already earned; simple interest only on the original principal",
    hints: ["Think about what the percentage is applied TO each year.", "One base grows; the other stays the original.", "Compound uses the growing balance as its base."],
    wrongFeedback: "Simple interest is always calculated on the original principal. Compound interest is calculated on the growing balance - principal plus interest already earned - so interest grows each year.",
  },
  {
    n: 6, type: "short",
    question: "You save $500 at 10% SIMPLE interest. How much interest do you earn over 2 years?",
    answer: "$100",
    accept: ["100", "100 dollars", "$100.00"],
    hints: ["Simple interest per year = 10% of the ORIGINAL $500.", "Per year: $50. Over 2 years: 2 x $50.", "Simple interest over 2 years is $100."],
    wrongFeedback: "Simple interest is $50 per year (10% of the original $500), so over 2 years it is 2 x $50 = $100.",
  },
  {
    n: 7, type: "mc",
    question: "Two savers each save $100 at 10% for 2 years. Ana earns simple interest; Ben earns compound interest. Their balances after 2 years are...",
    choices: ["Ana $120; Ben $121", "Ana $121; Ben $120", "Both $120"],
    answer: "Ana $120; Ben $121",
    hints: ["Simple: $100 + $10 + $10. Compound: Year 1 $110, Year 2 interest on $110.", "Compound Year 2 interest is $11, not $10.", "Ana $120, Ben $121."],
    wrongFeedback: "Simple: $100 + $10 + $10 = $120. Compound: $110 after Year 1, then 10% of $110 = $11, giving $121. Compound is ahead by $1 after 2 years.",
  },
  {
    n: 8, type: "short",
    gate: true, gateLabel: "Gate - must-pass",
    question: "You save $400 at 10% compounded yearly. What is the balance after 2 years?",
    answer: "$484",
    accept: ["484", "484 dollars", "$484.00"],
    hints: ["Year 1: $400 + 10% of $400 = $440.", "Year 2: interest is 10% of $440 = $44.", "Balance is $440 + $44 = $484."],
    wrongFeedback: "Year 1: $400 + $40 = $440. Year 2: interest is 0.10 x $440 = $44, so the balance is $484.",
  },
  {
    n: 9, type: "mc",
    question: "Why does starting to save early help so much with compound interest?",
    choices: ["Banks pay higher rates to young savers", "More years of compounding means more rounds of earning interest on interest", "Early savers never pay fees"],
    answer: "More years of compounding means more rounds of earning interest on interest",
    hints: ["Compounding builds on itself over time.", "Each extra year adds another growth round.", "More years means more growth-on-growth."],
    wrongFeedback: "Compound growth accelerates with time: every extra year is another round of interest earned on a larger balance. Starting early gives compounding more years to work.",
  },
  {
    n: 10, type: "mc",
    gate: true, gateLabel: "Gate - verdict",
    question: "True or false: with compound interest, the amount of interest earned in Year 2 is larger than in Year 1 (at the same positive rate).",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Year 2's interest is calculated on a bigger balance.", "The base grew by Year 1's interest.", "Bigger base, same rate, more interest: true."],
    wrongFeedback: "True. In Year 2 the interest is calculated on the principal plus Year 1 interest - a larger base - so at the same rate the interest earned is larger.",
  },
];

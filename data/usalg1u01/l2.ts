// Lesson USALG1U01 L2 - Algebra I HSA-SSE.B.3c, HSF-LE.A.2 (exponential functions, percent change)
import type { PracticeItem } from "../u04";
import type { USALG1U01LessonData } from "./index";

export const USALG1U01L2_GOAL =
  "I can write an exponential function f(x) = a(1 + r)^x for percent growth and f(x) = a(1 - r)^x for percent decay, and I can identify the initial value a and the percent rate r.";

export const USALG1U01L2_VOCAB = [
  { term: "Initial value", def: "the starting amount a in f(x) = a(1 + r)^x: the value of the function when x = 0." },
  { term: "Percent rate", def: "the percent r by which the amount grows or decays in each period, written as a decimal inside the function, like 4% = 0.04." },
  { term: "Growth factor", def: "the multiplier 1 + r for growth: a quantity growing at rate r is multiplied by 1 + r each period." },
  { term: "Decay factor", def: "the multiplier 1 - r for decay: a quantity decaying at rate r is multiplied by 1 - r each period, so the factor is less than 1." },
];

export const USALG1U01L2_TEACHING: USALG1U01LessonData["teaching"] = {
  workedExample:
    "You invest $500 and it grows by 4% per year. Step 1 (growth factor): growing by 4% means each year keeps 100% and adds 4%, so the multiplier is 1 + 0.04 = 1.04. Step 2 (the function): the initial value is a = 500 and the rate is r = 0.04, so f(x) = 500(1.04)^x gives the value after x years. Step 3 (use it): after 3 years, f(3) = 500(1.04)^3 = 500 x 1.124864 = $562.43 (rounded to cents). Decay works the same way with subtraction: a $20,000 car losing 15% of its value per year keeps 85% each year, so its value is V(x) = 20,000(1 - 0.15)^x = 20,000(0.85)^x.",
  selfExplanation: {
    prompt: "In f(x) = 500(1.04)^x, the number 1.04 is used because...",
    choices: [
      "The account earns $1.04 of interest each year",
      "Each year the value is multiplied by 1 + 0.04, keeping 100% and adding 4%",
      "The interest rate is 104 percent per year, which is why the money grows so extremely fast over time",
    ],
    answer: "Each year the value is multiplied by 1 + 0.04, keeping 100% and adding 4%",
  },
  paired:
    "A town has 8,000 people and grows by 2% per year. Write the function for the population after x years, and find the population after 1 year. -> Growth factor: 1 + 0.02 = 1.02, so P(x) = 8,000(1.02)^x. After 1 year: 8,000 x 1.02 = 8,160 people.",
  faded:
    "\"A $1,200 laptop loses 10% of its value per year. Decay factor: 1 - 0.10 = 0.90, so V(x) = 1,200(___)^x.\" -> 0.90",
};

export const USALG1U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the initial value in the function f(x) = 300(1.05)^x?",
    answer: "300", accept: ["300", "$300"],
    hints: [
      "The initial value is a in f(x) = a(1 + r)^x - the number in front.",
      "It is also the value when x = 0, since (1.05)^0 = 1.",
      "Read the number that multiplies the power.",
    ],
    wrongFeedback:
      "The initial value is a = 300, the amount at x = 0. The 1.05 is the growth factor and 0.05 is the rate - neither of those is the starting amount.",
  },
  {
    n: 2, type: "mc",
    question: "What percent rate does the function f(x) = 1,200(1.08)^x represent?",
    choices: ["108%", "0.08%", "8%", "80%"], answer: "8%",
    hints: [
      "The factor is 1 + r. Set 1 + r = 1.08 and solve for r.",
      "r = 1.08 - 1 = 0.08.",
      "Write 0.08 as a percent.",
    ],
    wrongFeedback:
      "The growth factor 1.08 means 1 + r = 1.08, so r = 0.08 = 8%. The 1 in the factor is the original 100% being kept - it is not part of the rate.",
  },
  {
    n: 3, type: "short",
    question: "Use f(x) = 200(1.10)^x. What is f(2)?",
    answer: "242", accept: ["242", "$242"],
    hints: [
      "Substitute x = 2 and work out the power first.",
      "(1.10)^2 = 1.21.",
      "Multiply: 200 x 1.21.",
    ],
    wrongFeedback:
      "f(2) = 200(1.10)^2 = 200 x 1.21 = 242. The exponent applies to the whole factor 1.10 for both years - multiplying 200 by 1.10 only once (220) covers just one year.",
  },
  {
    n: 4, type: "short",
    question: "A quantity grows by 6% per period. What is its growth factor?",
    answer: "1.06", accept: ["1.06"],
    hints: [
      "Growth factor = 1 + r, with r written as a decimal.",
      "6% as a decimal is 0.06.",
      "Add: 1 + 0.06.",
    ],
    wrongFeedback:
      "The growth factor is 1 + 0.06 = 1.06: the quantity keeps 100% of itself and adds 6%. Using 0.06 alone as the factor would shrink the quantity to 6% of itself each period.",
  },
  {
    n: 5, type: "mc",
    question: "A quantity decays by 20% per period. What is its decay factor?",
    choices: ["1.20", "0.20", "-0.20", "0.80"], answer: "0.80",
    hints: [
      "Decay factor = 1 - r, with r as a decimal.",
      "Losing 20% means keeping 80% each period.",
      "Compute 1 - 0.20.",
    ],
    wrongFeedback:
      "The decay factor is 1 - 0.20 = 0.80: each period the quantity keeps 80% of what it was. The factor 0.20 is the part LOST, not the part kept, and 1.20 would be growth.",
  },
  {
    n: 6, type: "short",
    question: "A car worth $10,000 loses 10% of its value in one year. What is it worth after that year?",
    answer: "$9,000", accept: ["9000", "9000 dollars", "$9000"],
    hints: [
      "Losing 10% means keeping 90% - the decay factor is 0.90.",
      "Multiply the value by the decay factor.",
      "Compute: 10,000 x 0.90.",
    ],
    wrongFeedback:
      "After losing 10%, the car keeps 90% of its value: 10,000 x 0.90 = $9,000. Subtracting only $10 (reading 10% as $10) mixes up percents and dollars.",
  },
  {
    n: 7, type: "short",
    question: "Use f(x) = 1,000(1.03)^x. What is f(2), rounded to the nearest cent?",
    answer: "$1,060.90", accept: ["1060.90", "1060.9", "$1060.90"],
    hints: [
      "Work out the power first: (1.03)^2.",
      "(1.03)^2 = 1.0609.",
      "Multiply: 1,000 x 1.0609.",
    ],
    wrongFeedback:
      "f(2) = 1,000 x (1.03)^2 = 1,000 x 1.0609 = $1,060.90. Adding 3% twice as simple addition ($1,060) misses the extra growth on the first year's growth - the exponent is what makes it exponential.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jordan writes the value of $800 growing at 4% per year as 800(1.4)^x. Find Jordan's mistake: what is the correct value after 1 year?",
    answer: "$832", accept: ["832", "832 dollars", "Jordan used 1.4 instead of 1.04. The correct value is 800 x 1.04 = $832."],
    hints: [
      "Check Jordan's growth factor: 4% as a decimal is 0.04, not 0.4.",
      "The correct factor is 1 + 0.04 = 1.04.",
      "Compute the 1-year value: 800 x 1.04.",
    ],
    wrongFeedback:
      "Jordan turned 4% into 0.4 (which is 40%) instead of 0.04. The growth factor is 1.04, so after 1 year the value is 800 x 1.04 = $832. Percent-to-decimal conversion is where this error lives.",
  },
  {
    n: 9, type: "mc",
    question: "Which function models exponential decay?",
    choices: ["f(x) = 500(1.08)^x", "f(x) = 500(0.92)^x", "f(x) = 500 + 8x", "f(x) = 500(1.00)^x"], answer: "f(x) = 500(0.92)^x",
    hints: [
      "Decay means the multiplier is less than 1 (but still positive).",
      "A factor above 1 is growth; adding 8x is linear.",
      "Find the factor between 0 and 1.",
    ],
    wrongFeedback:
      "f(x) = 500(0.92)^x has factor 0.92, which is less than 1, so the values shrink by 8% each period - decay. The factor 1.08 gives growth, 500 + 8x is linear, and a factor of 1.00 never changes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the function f(x) = 750(1.12)^x: (a) What are the initial value and the percent rate? (b) What is f(2)?",
    answer: "(a) $750 and 12% (b) $940.80", accept: ["750; 12%; 940.80", "(a) 750 and 12 percent (b) 940.80", "$750, 12%, $940.80"],
    hints: [
      "For (a): a is the number in front; r comes from 1 + r = 1.12. For (b): square the factor first.",
      "(1.12)^2 = 1.2544.",
      "For (b): multiply 750 x 1.2544.",
    ],
    wrongFeedback:
      "Part (a): the initial value is a = 750 and 1 + r = 1.12 gives r = 0.12 = 12%. Part (b): f(2) = 750 x (1.12)^2 = 750 x 1.2544 = $940.80.",
  },
];

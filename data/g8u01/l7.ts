// Lesson G8U01 L7 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L7)
import type { PracticeItem } from "../u04";

export const G8U01L7_GOAL =
  "I can solve multi-step real-world problems with rational numbers - balances, temperatures, measurements, averages, scaling - and use percent inside money problems (discounts, tips, tax) as an application of rational multiplication.";

export const G8U01L7_VOCAB = [
  { term: "Balance", def: "the signed amount in an account: negative means overdrawn (owing the bank), positive means money available." },
  { term: "Discount", def: "an amount taken OFF a price; a 25% discount means paying the other 75% - a rational multiplication of the price." },
  { term: "Tax (on a purchase)", def: "an amount ADDED to the (already discounted) price, computed as a percent of the price actually being paid." },
  { term: "Average (mean)", def: "the sum of values divided by the count of values - addition and division of rationals working together." },
];

export const G8U01L7_TEACHING = {
  workedExample:
    "Maya's account balance is -$36.00. She deposits $60.00, then spends 3/4 of her new balance on climbing gear. What is her balance now? Step 1: Deposit: -36 + 60 = 24. Balance: $24.00. (L2 addition of rationals.) Step 2: She spends 3/4 OF the new balance - \"of\" is multiplication: 3/4 x 24 = 18. She spends $18.00. (L3/L5 multiplication.) Step 3: Remainder: 24 - 18 = 6. Final balance: $6.00. Say it plainly: nothing new was invented - the problem was unpacked into the operations already mastered, in the order the story tells them. Order of the STORY, checked by the order of operations (L6).",
  selfExplanation: {
    prompt: "Why is Step 2 a multiplication and not a division?",
    choices: [
      "She spends a FRACTION OF the balance - taking a part of a quantity is multiplication by that fraction",
      "Spending is always multiplication",
    ],
    answer: "She spends a FRACTION OF the balance - taking a part of a quantity is multiplication by that fraction",
  },
  paired: "A balance of -$15.25 receives a $40.00 deposit, then a $12.50 payment leaves the account. Final balance? -> -15.25 + 40 = 24.75; 24.75 - 12.50 = $12.25",
  faded:
    "\"Balance -$8.40; add a $20 deposit: -8.40 + 20 = $11.60. Then pay out half the balance: 1/2 x 11.60 = 5.80, leaving ___.\" -> $5.80",
};

export const G8U01L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An account is overdrawn at -$28.50. A deposit of $45.75 is made. What is the new balance?",
    answer: "$17.25", accept: ["17.25"],
    hints: [
      "Deposit = positive move; predict: does the balance end above or below zero?",
      "On the line from -28.50, jump right 45.75 - you pass zero by some amount.",
      "Subtract the magnitudes (45.75 - 28.50) and take the sign of the bigger magnitude.",
    ],
  },
  {
    n: 2, type: "short",
    question: "At 7 a.m. the temperature is -6.4°C. By 1 p.m. it has risen 9.8 degrees. What is the temperature at 1 p.m.?",
    answer: "3.4°C", accept: ["3.4", "3.4 degrees"],
    hints: [
      "A rise is a positive change added to a negative start - write the sum.",
      "Thermometer line: from -6.4, up 9.8 - you cross zero; by how much?",
      "Magnitudes differ by 9.8 - 6.4, sign of the bigger.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A $60 video game is discounted 30%. What is the sale price (before tax)?",
    choices: ["$18", "$42", "$48", "$90"], answer: "$42",
    hints: [
      "A 30% discount means PAYING what percent of the price?",
      "Bar model: 30% shaded OFF leaves 70% - 10% of 60 is 6, so count seven 10% blocks.",
      "Multiply 60 by the decimal for the percent PAID.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A 200 L tank is 3/4 full. Then 25 L are used. How much water remains?",
    answer: "125 L", accept: ["125"],
    hints: [
      "Two steps: first find how much \"3/4 full\" is in litres, then subtract the use.",
      "Bar: 200 split in quarters - one quarter is 50 L; three quarters?",
      "Take your Step-1 amount and subtract 25.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A ribbon 5 1/2 m long has a piece 2/3 m cut off. How much ribbon remains?",
    answer: "29/6 = 4 5/6 m", accept: ["4 5/6 m", "29/6 m"],
    hints: [
      "Cutting off is subtraction - but the forms differ; convert 5 1/2 to an improper fraction first.",
      "In sixths on the line: 33/6 minus 4/6.",
      "Subtract the numerators in sixths, then write the result as a mixed number.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A meal costs $48. You leave a 15% tip. How much is the tip, and what is the total paid?",
    answer: "Tip $7.20; total $55.20", accept: ["$7.20 tip; $55.20 total", "7.20; 55.20"],
    hints: [
      "15% of 48: break it as 10% + 5%. 10% of 48 is 4.80 - so 5% is half of that.",
      "Bar model in tenths: 48 is the whole; each 10% block is 4.80.",
      "Add your 10% and 5% pieces for the tip, then add the tip to 48 for the total.",
    ],
  },
  {
    n: 7, type: "short",
    question: "The noon temperatures on four days were -4°C, -1°C, 3°C, and -2°C. What was the average noon temperature?",
    answer: "-1°C", accept: ["-1"],
    hints: [
      "An average is a sum divided by a count - what are the sum and the count here?",
      "Add the signed temperatures on the line in any order; the positives and negatives partly cancel.",
      "Divide your sum by 4, keeping its sign.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sana buys a $40 item with 25% off and 5% tax. She computes: \"$40 - $10 discount + $2 tax = $32,\" taking the 5% tax on the original $40. Find Sana's mistake and write the correct total.",
    answer: "$31.50", accept: ["The discount is right ($10 off -> $30), but tax is charged on the price PAID - 5% of $30 = $1.50, not 5% of $40. Correct total: 30 + 1.50 = $31.50.", "31.50"],
    hints: [
      "Which parts of Sana's arithmetic are individually correct? (The $10 discount is.) So the error is in WHAT the tax was computed on.",
      "At the till, what amount is actually handed over before tax - $40 or the discounted price?",
      "Compute 5% of the discounted price, then add it to that price.",
    ],
    wrongFeedback:
      "Tax is charged on the amount you actually pay. After a discount, the price paid is the sale price - so the tax is a percent of the SALE price, never of the price nobody paid.",
  },
  {
    n: 9, type: "short",
    question: "A recipe for 4 people uses 3/4 cup of flour. How much flour is needed to scale the recipe to 6 people?",
    answer: "9/8 = 1 1/8 cups", accept: ["1 1/8 cups", "9/8 cups"],
    hints: [
      "Scaling from 4 to 6 people multiplies every ingredient by the same factor - what is 6/4 in simplest form?",
      "Area model: 3/4 scaled by 3/2 - multiply the fractions.",
      "(3 x 3)/(4 x 2), then write it as a mixed number.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A submarine sits at -84.5 m. It rises by 2/5 of its depth below the surface (that is, by 2/5 of 84.5 m). What is its new position?",
    answer: "-50.7 m", accept: ["-50.7"],
    hints: [
      "Two steps: first find the size of the rise (a fraction OF a quantity), then add it to the starting position.",
      "2/5 of 84.5: divide 84.5 into fifths (16.9 each) and take two of them.",
      "Add your rise to -84.5 - different signs, so subtract magnitudes and keep the sign of the bigger (the submarine is still below the surface).",
    ],
  },
];

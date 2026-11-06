// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U09-pricing-currency.md (outcome AB-MAT10-3-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A 5 kg bag of flour costs $8.00. What is the unit price per kilogram?",
    answer: "$1.60 per kg", accept: ["$1.60 per kilogram", "1.60 per kg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A 600 g block of cheese costs $5.40. What is the unit price per 100 g?",
    answer: "$0.90 per 100 g", accept: ["$0.90 per 100g", "0.90 per 100 g"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which snack has the LOWEST unit price per 100 g?",
    choices: ["250 g for $2.75", "400 g for $4.00", "1 kg for $9.50", "500 g for $5.25"], answer: "1 kg for $9.50",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A price falls from $75 to $60. What is the percent decrease?",
    answer: "20%", accept: ["20 percent", "20% decrease"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You need 200 g of sliced turkey for sandwiches. Pack A holds 500 g and costs $6.00; Pack B holds exactly 200 g and costs $2.90. Your fridge is small and the extra turkey from Pack A would spoil before you could use it. Which pack is the smarter buy, and why?",
    answer: "Pack B - the turkey you actually eat costs $2.90, versus $6.00 from Pack A with 300 g spoiled", accept: ["Pack B. Pack A has the lower unit price ($6.00 / 5 = $1.20 per 100 g vs $2.90 / 2 = $1.45 per 100 g), but the unused 300 g spoils, so the turkey you actually eat costs $6.00 from Pack A versus $2.90 from Pack B.", "Pack B - the turkey you actually eat costs $2.90, versus $6.00 from Pack A with 300 g spoiled"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "The selling rate is 1 EUR = 1.45 CAD. How much Canadian money do you pay for 300 EUR?",
    answer: "$435 CAD", accept: ["$435", "435 CAD"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You return with 140 USD. The purchasing rate is 1 USD = 1.30 CAD. How much Canadian money do you receive?",
    answer: "$182 CAD", accept: ["$182", "182 CAD"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar compares two jars of honey: \"The 750 g jar costs $9.00 and the 375 g jar costs $5.25, so the small jar is the better buy because the big jar costs more.\" Find Omar's mistake and state which jar is really the better buy.",
    answer: "The 750 g jar is the better buy", accept: ["Omar compared sticker prices for different masses. Unit prices: 750 g jar: 9.00 / 7.5 = $1.20 per 100 g. 375 g jar: 5.25 / 3.75 = $1.40 per 100 g. The 750 g jar is the better buy.", "The 750 g jar ($1.20 per 100 g vs $1.40 per 100 g)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A used bike is bought for $180 and resold for $225. What is the percent increase?",
    answer: "25%", accept: ["25 percent", "25% increase"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "You buy 500 EUR at the selling rate 1 EUR = 1.45 CAD. You spend 380 EUR on your trip and change the rest back at the purchasing rate 1 EUR = 1.38 CAD. How much Canadian money do you receive for the leftover euros?",
    answer: "$165.60 CAD", accept: ["Leftover 500 - 380 = 120 EUR; 120 x 1.38 = $165.60 CAD.", "$165.60"],
    hints: ["", "", ""],
  },
];

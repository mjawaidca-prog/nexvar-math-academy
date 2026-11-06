// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U09-pricing-currency.md (outcome AB-MAT10-3-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A 3 kg bag of apples costs $7.50. What is the unit price per kilogram?",
    answer: "$2.50 per kg", accept: ["$2.50 per kilogram", "2.50 per kg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A 400 g bag of trail mix costs $3.20. What is the unit price per 100 g?",
    answer: "$0.80 per 100 g", accept: ["$0.80 per 100g", "0.80 per 100 g"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which drink has the LOWEST unit price per 100 mL?",
    choices: ["300 mL for $1.80", "500 mL for $2.75", "200 mL for $1.30", "750 mL for $4.80"], answer: "500 mL for $2.75",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A price rises from $64 to $80. What is the percent increase?",
    answer: "25%", accept: ["25 percent", "25% increase"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Sam needs 500 mL of whipping cream for a recipe this weekend. A 1 L carton costs $4.40; a 500 mL carton costs $2.60. The 1 L carton has the lower unit price, but Sam will use only 500 mL and the rest will spoil. Which carton is the smarter buy, and why?",
    answer: "The 500 mL carton - the cream Sam actually uses costs $2.60, versus $4.40 from the big carton with 500 mL spoiled", accept: ["The 500 mL carton. Unit prices favour the 1 L carton ($4.40 / 10 = $0.44 per 100 mL vs $2.60 / 5 = $0.52 per 100 mL), but the unused 500 mL spoils, so the cream Sam actually uses costs $4.40 from the big carton versus $2.60 from the small one.", "The 500 mL carton - the cream Sam actually uses costs $2.60, versus $4.40 from the big carton with 500 mL spoiled"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "The selling rate is 1 USD = 1.36 CAD. How much Canadian money do you pay for 250 USD?",
    answer: "$340 CAD", accept: ["$340", "340 CAD"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "You return with £75. The purchasing rate is 1 GBP = 1.68 CAD. How much Canadian money do you receive?",
    answer: "$126 CAD", accept: ["$126", "126 CAD"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leah compares two bags of rice: \"The 600 g bag costs $3.30 and the 1 kg bag costs $5.00, so the 600 g bag is the better buy because it costs less.\" Find Leah's mistake and state which bag is really the better buy.",
    answer: "The 1 kg bag is the better buy", accept: ["Leah compared sticker prices for different masses. Unit prices: 600 g bag: 3.30 / 6 = $0.55 per 100 g. 1 kg bag: 5.00 / 10 = $0.50 per 100 g. The 1 kg bag is the better buy.", "The 1 kg bag ($0.50 per 100 g vs $0.55 per 100 g)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A jacket priced at $96 is reduced to $72. What is the percent decrease?",
    answer: "25%", accept: ["25 percent", "25% decrease"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "You buy 400 USD at the selling rate 1 USD = 1.36 CAD. You spend 310 USD on your trip and change the rest back at the purchasing rate 1 USD = 1.29 CAD. How much Canadian money do you receive for the leftover US dollars?",
    answer: "$116.10 CAD", accept: ["Leftover 400 - 310 = 90 USD; 90 x 1.29 = $116.10 CAD.", "$116.10"],
    hints: ["", "", ""],
  },
];

// Lesson T3U09 L3 - transcribed from curriculum/content/T3U09-pricing-currency.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U09L3_GOAL =
  "I can convert between Canadian dollars and a foreign currency using the rate board - choosing the exchange office's SELLING rate when I buy foreign money and its PURCHASING (buy) rate when I change money back - using unit rates and rate tables only.";

export const T3U09L3_VOCAB = [
  { term: "Exchange rate", def: "the price of one currency in terms of another: 1 USD = 1.38 CAD means one US dollar costs 1.38 Canadian dollars." },
  { term: "Selling rate", def: "the rate at which the bank or exchange office SELLS foreign currency to you. This is the rate you pay when you buy foreign money before a trip." },
  { term: "Purchasing (buy) rate", def: "the rate at which the office BUYS foreign currency from you. This is the rate you receive when you change leftover money back." },
  { term: "Unit rate (exchange)", def: "the rate stated per 1 unit of foreign currency, the form every conversion in this lesson scales from." },
];

export const T3U09L3_TEACHING = {
  workedExample:
    "The board at an exchange office reads: \"We SELL US dollars: 1 USD = 1.38 CAD. We BUY US dollars: 1 USD = 1.31 CAD.\" You are leaving for a trip and want to buy 200 USD. Which rate? Step 1: YOU are buying; the OFFICE is selling. Use the selling rate: 1 USD costs 1.38 CAD. Step 2: Scale the unit rate: 200 USD x 1.38 CAD per USD = 276. You pay $276 CAD. On the rate table: 1 USD -> 1.38 CAD; 10 USD -> 13.80; 100 USD -> 138; 200 USD -> 276 CAD. Say it plainly: the office sells high and buys low - that gap is how it gets paid. The rate in the news (say, 1 USD = 1.34 CAD) sits between the two board rates and is charged by nobody.",
  selfExplanation: {
    prompt: "Before a trip you use the selling rate because...",
    choices: [
      "\"Selling\" describes what the OFFICE does - it sells the foreign currency to you",
      "The selling rate is always the bigger number",
      "Because the selling rate is the rate for selling Canadian dollars abroad",
    ],
    answer: "\"Selling\" describes what the OFFICE does - it sells the foreign currency to you",
  },
  paired: "At a selling rate of 1 EUR = 1.47 CAD, how much do 50 euros cost? -> 50 x 1.47 = $73.50 CAD",
  faded:
    "\"Buying 25 GBP at 1 GBP = 1.74 CAD: cost = 25 x ___ = $___\" -> 1.74; 43.50",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["US dollars (USD)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.38" }, { top: "10", bottom: "13.80" }, { top: "100", bottom: "138" }, { top: "200", bottom: "276" }],
      caption: "The rate table at the selling rate: 1 US dollar costs 1.38 Canadian dollars, 10 cost 13.80, 100 cost 138, and 200 cost 276 Canadian dollars.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Euros (EUR)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.47" }, { top: "50", bottom: "73.50" }],
      caption: "At the selling rate, 1 euro costs 1.47 Canadian dollars. Scaled up fiftyfold, 50 euros cost $73.50 Canadian.",
    } satisfies VisualSpec,
  },
};

export const T3U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The board reads: \"We sell US dollars: 1 USD = 1.38 CAD.\" You buy 120 USD for a trip. How much Canadian money do you pay?",
    answer: "$165.60 CAD", accept: ["$165.60", "165.60 CAD"],
    hints: [
      "Who is selling here - you, or the office? Find that rate on the board.",
      "Rate table: 1 USD -> 1.38 CAD. Scale the row up to 120 USD.",
      "Set up 120 x 1.38 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["US dollars (USD)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.38" }, { top: "120", bottom: "?" }],
      highlightCol: 1,
      caption: "The board's selling rate: 1 US dollar costs 1.38 Canadian dollars. The highlighted column asks what 120 US dollars cost in Canadian dollars.",
    },
    wrongFeedback:
      "You are buying, so the office's selling rate applies - and buying MORE dollars costs more Canadian money, so the operation is multiply, not divide.",
  },
  {
    n: 2, type: "short",
    question: "Euros are sold at 1 EUR = 1.47 CAD. How much do 80 euros cost in Canadian dollars?",
    answer: "$117.60 CAD", accept: ["$117.60", "117.60 CAD"],
    hints: [
      "Is the cost of 80 euros more or less than 80 Canadian dollars, given the rate?",
      "Scale the unit rate 1 EUR = 1.47 CAD up eightyfold.",
      "Set up 80 x 1.47 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Euros (EUR)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.47" }, { top: "80", bottom: "?" }],
      highlightCol: 1,
      caption: "The selling rate: 1 euro costs 1.47 Canadian dollars. The highlighted column asks what 80 euros cost in Canadian dollars.",
    },
    wrongFeedback:
      "Scale the unit rate UP to 80 units. Dividing 80 by 1.47 would answer 'how many euros does $80 buy' - a different question.",
  },
  {
    n: 3, type: "mc",
    question: "You return home with 80 USD. The board reads: sell 1 USD = 1.38 CAD; buy 1 USD = 1.31 CAD. How much Canadian money do you receive?",
    choices: ["$110.40", "$104.80", "$80.00", "$61.07"], answer: "$104.80",
    hints: [
      "The money is moving back INTO Canadian dollars. Which of the two board rates names the office buying?",
      "Eliminate: any answer using 1.38 used the wrong direction.",
      "Compute 80 x 1.31 and match it to an option.",
    ],
    wrongFeedback:
      "When you change money BACK, the office is buying from you - use the purchasing rate. Option A is what the office would charge you to buy those same dollars.",
  },
  {
    n: 4, type: "short",
    question: "The rate table at the office shows: 1 GBP = 1.74 CAD, 10 GBP = 17.40 CAD, 100 GBP = 174.00 CAD. Using the table's pattern, what do 50 GBP cost in Canadian dollars?",
    answer: "$87.00 CAD", accept: ["$87.00", "87.00 CAD"],
    hints: [
      "Which row of the table is closest to 50 GBP - and how does 50 relate to 100?",
      "Half of the 100 GBP row, or 50 copies of the unit rate - both work.",
      "Set up 174.00 / 2 (or 50 x 1.74) and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["British pounds (GBP)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.74" }, { top: "10", bottom: "17.40" }, { top: "50", bottom: "?" }, { top: "100", bottom: "174.00" }],
      highlightCol: 2,
      caption: "The office's own rate table, as printed in the question: 1 pound costs 1.74 Canadian dollars, 10 pounds cost 17.40, and 100 pounds cost 174.00. The highlighted column asks what 50 pounds cost — follow the table's pattern.",
    },
    wrongFeedback:
      "50 is half of 100 - scale the 100 GBP row down by 2, or multiply the unit rate by 50. Reading the 10 GBP row alone prices only 10 pounds.",
  },
  {
    n: 5, type: "short",
    question: "You have $345 CAD to change into US dollars. The selling rate is 1 USD = 1.38 CAD. How many US dollars can you buy?",
    answer: "250 USD", accept: ["250", "$250 USD"],
    hints: [
      "You hold Canadian dollars and want to count US dollars - will the count be bigger or smaller than 345?",
      "Each US dollar \"costs\" 1.38 Canadian. How many 1.38s fit in 345?",
      "Set up 345 / 1.38 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Canadian dollars (CAD)", "US dollars (USD)"],
      columns: [{ top: "1.38", bottom: "1" }, { top: "345", bottom: "?" }],
      highlightCol: 1,
      caption: "The selling rate read backwards: every 1.38 Canadian dollars buys 1 US dollar. The highlighted column asks how many US dollars $345 Canadian buys — count how many lots of 1.38 fit into 345.",
    },
    wrongFeedback:
      "Here the Canadian amount is what you HAVE, so the unit rate divides: how many groups of 1.38 fit into 345? Multiplying would claim your money grows by changing it.",
  },
  {
    n: 6, type: "short",
    question: "You are travelling in Britain. A jacket costs £45 and the rate is 1 GBP = 1.74 CAD. Estimate the cost in Canadian dollars, and explain why estimating before you buy matters.",
    answer: "About $78 CAD", accept: ["About $78 CAD (45 x 1.74 = $78.30; a quick estimate of about $78-80 is the point). Estimating matters because menu and tag prices are in pounds - without a CAD estimate you cannot judge the price against your budget."],
    hints: [
      "What is one pound worth in Canadian dollars, approximately?",
      "Round the rate to a friendly number (1.75) and scale it to 45 pounds.",
      "Estimate 45 x 1.75; then state why a traveller estimates BEFORE buying.",
    ],
    wrongFeedback:
      "An estimate uses the unit rate with rounded numbers - it does not need the exact product. Skipping the estimate entirely leaves you spending in a currency you are not thinking in.",
  },
  {
    n: 7, type: "short",
    question: "You bring back 120 EUR from a trip. The office's purchasing rate is 1 EUR = 1.42 CAD. How much Canadian money do you receive?",
    answer: "$170.40 CAD", accept: ["$170.40", "170.40 CAD"],
    hints: [
      "Money coming home changes at which rate - and which rate does the item give you?",
      "Scale the unit rate 1 EUR = 1.42 CAD up to 120 units.",
      "Set up 120 x 1.42 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Euros (EUR)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.42" }, { top: "120", bottom: "?" }],
      highlightCol: 1,
      caption: "The purchasing rate given in the question: each euro handed back pays 1.42 Canadian dollars. The highlighted column asks what 120 euros pay in Canadian dollars.",
    },
    wrongFeedback:
      "Leftover money changes back at the PURCHASING rate - the rate given in the item. Check you did not reach for a selling rate from an earlier question.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom hears on the news that \"the exchange rate is 1 USD = 1.34 CAD\". He changes back 300 leftover US dollars and expects exactly 300 x 1.34 = $402 CAD. The office's purchasing rate is 1 USD = 1.31 CAD. Find Tom's mistake and state what he actually receives.",
    answer: "$393 CAD", accept: ["Tom used the media rate, which no office charges. The office pays its purchasing rate: 300 x 1.31 = $393 CAD - $9 less than he expected.", "$393"],
    hints: [
      "Whose rate does a traveller actually get - the news rate, or the office's posted rate for that direction?",
      "The office BUYS Tom's dollars. Find its purchasing rate and use it.",
      "Compute 300 x 1.31, then subtract from 402 to size the error.",
    ],
    wrongFeedback:
      "Travellers never get the media (middle) rate. Changing money BACK is paid at the office's purchasing rate: 300 x 1.31 = $393 CAD.",
  },
  {
    n: 9, type: "short",
    question: "Mia changes $690 CAD into US dollars at the selling rate 1 USD = 1.38 CAD. She spends 380 USD on her trip and changes the rest back at the purchasing rate 1 USD = 1.31 CAD. How much Canadian money does she receive for the unspent US dollars?",
    answer: "$157.20 CAD", accept: ["She bought 690 / 1.38 = 500 USD; unspent 500 - 380 = 120 USD; she receives 120 x 1.31 = $157.20 CAD.", "$157.20"],
    hints: ["Break it into three steps: change, spend, change back. What is step 1?", "Step 1 divides by the selling rate; step 3 multiplies the leftover by the purchasing rate.", "Set up 690 / 1.38, subtract 380, then multiply the remainder by 1.31."],
    wrongFeedback:
      "Three steps, in order: convert CAD to USD (divide by the sell rate), subtract what she spent, convert the remainder back (multiply by the buy rate). Skipping the middle step converts money she no longer has.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An office posts: \"We sell Mexican pesos: 1 MXN = 0.078 CAD. We buy Mexican pesos: 1 MXN = 0.071 CAD.\" A traveller buys 1,000 MXN, then immediately changes all 1,000 MXN back without spending any. How much Canadian money does she lose on the round trip, and why?",
    answer: "She loses $7 - the gap between the office's selling and purchasing rates", accept: ["She pays 1,000 x 0.078 = $78 CAD and receives back 1,000 x 0.071 = $71 CAD, losing $7. The loss is the gap between the office's selling and purchasing rates - the office's charge for the service."],
    hints: [
      "Two conversions happen. Which rate applies to each?",
      "Cost out: unit sell rate x 1,000. Money back: unit buy rate x 1,000.",
      "Compute both products and subtract; the difference is the loss.",
    ],
    wrongFeedback:
      "Both conversions must use the rate matching the direction: 0.078 when the office sells to her, 0.071 when it buys from her. A $0 'loss' answer means the same rate was used twice - that is the misconception this gate checks.",
  },
];

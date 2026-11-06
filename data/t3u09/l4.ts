// Lesson T3U09 L4 - transcribed from curriculum/content/T3U09-pricing-currency.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U09L4_GOAL =
  "I can walk into any pricing situation in this unit - unit price, best buy, percent change, promotions, currency - pick the right tool without being told which one it is, and defend my answer.";

export const T3U09L4_VOCAB = [
  { term: "Unit price", def: "cost for one standard amount (from L1)." },
  { term: "Percent change", def: "change / original x 100 (from L2)." },
  { term: "Selling / purchasing rate", def: "the office sells foreign money at the selling rate; it buys it back at the purchasing rate (from L3)." },
];

export const T3U09L4_TEACHING = {
  workedExample:
    "Worked example 1. A 750 g box of cereal costs $4.50. A flyer for another store says \"cereal - only $0.70 per 100 g!\" Which store is cheaper? Step 1: Name the tool: the amounts differ, so compare unit prices. Step 2: Box: 4.50 / 7.5 = $0.60 per 100 g. Flyer: $0.70 per 100 g. Step 3: The boxed cereal is cheaper - the flyer's \"only\" is doing persuasion, not math. Worked example 2. A US website lists headphones at 45 USD. The selling rate is 1 USD = 1.38 CAD. Estimate the Canadian cost. Step 1: Name the tool: currency conversion, estimate first. Step 2: 45 x 1.38 = $62.10, so about $62 CAD (plus any shipping - the estimate tells you the neighbourhood, not the final bill).",
  selfExplanation: {
    prompt: "The first move in a mixed problem is...",
    choices: [
      "Name which tool the situation needs - unit rate, percent change, or conversion - before touching numbers",
      "Multiply the two biggest numbers",
      "Start with the conversion, because currency problems always come first",
    ],
    answer: "Name which tool the situation needs - unit rate, percent change, or conversion - before touching numbers",
  },
  paired: "A 2 L bottle of pop costs $2.50; a 500 mL can costs $0.85. Which is the better buy per litre? -> 2 L: $1.25 per L. Can: 0.85 x 2 = $1.70 per L -> the 2 L bottle",
  faded:
    "\"$56 drops to $42: change = $14; percent decrease = 14 / ___ x 100 = ___%\" -> 56; 25",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "0.60", bottom: "100" }, { top: "4.50", bottom: "750" }],
      caption: "Worked example 1 on the table: the 750-gram box at $4.50 shrinks to $0.60 per 100 grams. The flyer's price, given in the text, is $0.70 per 100 grams — the box is cheaper, and the flyer's 'only' is doing the persuading.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 2],
      axisLabels: { y: "Unit price ($ per L)" },
      bars: [{ label: "2 L bottle — per litre", value: 1.25, tone: "a" }, { label: "500 mL can — per litre", value: 1.7 }],
      caption: "Both drinks priced per litre: the 2-litre bottle costs $1.25 for each litre, and the 500-millilitre can costs $1.70 for each litre. The shorter bar is the better buy — the bottle.",
    } satisfies VisualSpec,
  },
};

export const T3U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A 600 g box of cereal costs $3.90. What is the unit price per 100 g?",
    answer: "$0.65 per 100 g", accept: ["$0.65 per 100g", "0.65 per 100 g"],
    hints: [
      "Which tool does this need - and what amount should the price be scaled to?",
      "Count the 100 g units in 600 g: 6.",
      "Set up 3.90 / 6 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "?", bottom: "100" }, { top: "3.90", bottom: "600" }],
      highlightCol: 0,
      caption: "The box's rate: $3.90 for 600 grams. The highlighted column asks the cost of one 100-gram unit — 600 grams holds six of them.",
    },
    wrongFeedback:
      "600 g is six 100 g units - the divisor is 6, not 600 (that prices one gram) and not 5 (that drops a whole unit).",
  },
  {
    n: 2, type: "mc",
    question: "Which juice has the LOWEST unit price per 100 mL?",
    choices: ["400 mL for $1.60", "1 L for $3.50", "250 mL for $1.25", "500 mL for $2.25"], answer: "1 L for $3.50",
    hints: [
      "Convert each option to the same unit - which unit?",
      "Price per 100 mL: divide by 4, by 10, by 2.5, by 5.",
      "Compute all four divisions; the smallest result is the answer.",
    ],
    wrongFeedback:
      "1 L is ten 100 mL units - option B's divisor is 10. Convert every option to price per 100 mL before comparing.",
  },
  {
    n: 3, type: "short",
    question: "A winter coat is reduced from $64 to $40. What is the percent decrease?",
    answer: "37.5%", accept: ["37.5 percent", "37.5% decrease"],
    hints: [
      "Change first: how many dollars did the price fall? Which price is the original?",
      "Percent bar: change over the original bar.",
      "Set up 24 / 64, then x 100.",
    ],
    wrongFeedback:
      "Divide the change by the ORIGINAL $64. Dividing by $40 answers 'the drop is what percent of the sale price' - not the question asked.",
  },
  {
    n: 4, type: "short",
    question: "A furniture store buys chairs for $45 each and sells them for $54 each. What is the percent increase from the store's cost to the selling price?",
    answer: "20%", accept: ["20 percent", "20% increase"],
    hints: [
      "Who is the \"original\" in a markup - the buyer at the till or the store?",
      "Change = 54 - 45, measured against the store's cost.",
      "Set up 9 / 45, then x 100.",
    ],
    wrongFeedback:
      "The store's cost is the original here - the increase is measured from $45, the price the change started from.",
  },
  {
    n: 5, type: "short",
    question: "Work gloves: Brand X costs $12 and lasts about 2 months of daily work. Brand Y costs $8 and lasts about 3 weeks of daily work. Which brand is the better buy for a worker who wears gloves daily? Justify with cost per month.",
    answer: "Brand X - $6 per month vs about $10.67 per month for Brand Y", accept: ["Brand X. X: 12 / 2 = $6 per month. Y: 3 weeks is about 0.75 month, so 8 / 0.75 is about $10.67 per month. The cheaper sticker price is the worse value - durability (quality) decides it."],
    hints: [
      "The prices repeat over time - what unit makes them comparable?",
      "Cost per month: X divides by 2 months; Y divides by 0.75 month (3 weeks).",
      "Compute 12 / 2 and 8 / 0.75; the lower monthly cost wins.",
    ],
    wrongFeedback:
      "Sticker price alone misleads here. Spread each price over how long the gloves LAST - cost per month is the unit that matters for a repeated purchase.",
  },
  {
    n: 6, type: "short",
    question: "The selling rate is 1 USD = 1.38 CAD. How much Canadian money do you pay for 150 USD?",
    answer: "$207 CAD", accept: ["$207", "207 CAD"],
    hints: [
      "Direction check: you are buying US dollars. Multiply or divide?",
      "Scale the unit rate up 150 times.",
      "Set up 150 x 1.38 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["US dollars (USD)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.38" }, { top: "150", bottom: "?" }],
      highlightCol: 1,
      caption: "The selling rate: 1 US dollar costs 1.38 Canadian dollars. The highlighted column asks what 150 US dollars cost in Canadian dollars.",
    },
    wrongFeedback:
      "Buying foreign money multiplies by the selling rate. Dividing would tell you how many dollars $150 CAD buys - read the question's direction again.",
  },
  {
    n: 7, type: "short",
    question: "You return with 90 EUR. The purchasing rate is 1 EUR = 1.42 CAD. How much Canadian money do you receive?",
    answer: "$127.80 CAD", accept: ["$127.80", "127.80 CAD"],
    hints: ["Direction check: money coming home. Which rate does the item give?", "Scale 1 EUR = 1.42 CAD up to 90 euros.", "Set up 90 x 1.42 and compute it."],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Euros (EUR)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.42" }, { top: "90", bottom: "?" }],
      highlightCol: 1,
      caption: "The purchasing rate given in the question: each euro handed back pays 1.42 Canadian dollars. The highlighted column asks what 90 euros pay in Canadian dollars.",
    },
    wrongFeedback:
      "Money coming home is paid at the purchasing rate stated in the item. Scale the unit rate up to 90 euros: 90 x 1.42 = $127.80.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A flyer advertises flour: \"$1.50 per 500 g - that's only $1.50 per kilogram!\" Find the flyer's error and give the correct price per kilogram.",
    answer: "$3.00 per kg", accept: ["500 g is half a kilogram, so 1 kg costs 2 x $1.50 = $3.00 per kg. The flyer priced a half-kilogram and labelled it a kilogram.", "$3.00 per kilogram"],
    hints: [
      "How many 500 g units make a kilogram?",
      "Scale the rate up: $1.50 per 500 g -> double both amounts.",
      "Compute 2 x 1.50 for the true per-kg price, and name the unit swap.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "1.50", bottom: "500" }, { top: "?", bottom: "1000" }],
      highlightCol: 1,
      caption: "The flyer's own rate: $1.50 for 500 grams. One kilogram is 1000 grams — two 500-gram units — so the highlighted column asks the true cost of a full kilogram at this rate.",
    },
    wrongFeedback:
      "Check WHICH unit the price is per: $1.50 buys 500 g - half a kilogram - so a full kilogram costs 2 x $1.50 = $3.00 per kg.",
  },
  {
    n: 9, type: "short",
    question: "A jacket in the United States costs 60 USD. The selling rate is 1 USD = 1.38 CAD. Give the exact cost in Canadian dollars and a quick estimate a traveller could do in their head.",
    answer: "$82.80 CAD; estimate about $84 CAD", accept: ["Exact: 60 x 1.38 = $82.80 CAD. Estimate: round the rate to 1.4 -> 60 x 1.4 = $84, so \"about $83-84 CAD\".", "$82.80 CAD"],
    hints: [
      "What is one US dollar worth in Canadian dollars - and what rounded rate is close?",
      "Exact: multiply by 1.38. Estimate: multiply by 1.4.",
      "Compute 60 x 1.38 exactly, then 60 x 1.4 as the head-math estimate.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["US dollars (USD)", "Canadian dollars (CAD)"],
      columns: [{ top: "1", bottom: "1.38" }, { top: "60", bottom: "?" }],
      highlightCol: 1,
      caption: "The selling rate: 1 US dollar costs 1.38 Canadian dollars. The highlighted column asks the exact cost of 60 US dollars — work this column exactly first, then round the rate for the head estimate the question also asks for.",
    },
    wrongFeedback:
      "An estimate rounds the RATE, then multiplies - it is not a guess at the answer. The exact product confirms the estimate, not the reverse.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A 2 kg bag of sugar was priced at $4.00 and is now on sale for $3.40. (a) What is the percent decrease? (b) What is the sale unit price per kilogram?",
    answer: "(a) 15% decrease (b) $1.70 per kg", accept: ["(a) Change $0.60; 0.60 / 4.00 = 0.15 -> 15% decrease. (b) 3.40 / 2 = $1.70 per kg.", "15%; $1.70 per kg"],
    hints: [
      "Two tools: which part uses the ORIGINAL price, and which uses the SALE price?",
      "Part (a): change / original. Part (b): sale price / 2 kg.",
      "Set up 0.60 / 4.00 (x 100) and 3.40 / 2; compute both.",
    ],
    wrongFeedback:
      "Both tools are required: percent change is measured on the ORIGINAL price ($4.00), and the unit price uses the SALE price ($3.40) divided by the mass. Mixing the two prices between parts is the error this gate checks.",
  },
];

// Lesson T3U09 L1 - transcribed from curriculum/content/T3U09-pricing-currency.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U09L1_GOAL =
  "I can find the unit price of an item two ways - with a unit rate and with equivalent fractions - and I can judge a best buy using cost AND quality, quantity and waste.";

export const T3U09L1_VOCAB = [
  { term: "Unit price", def: "the cost for ONE standard amount of an item: $1.30 per litre, $0.36 per 100 g." },
  { term: "Unit rate", def: "a rate whose second amount is 1: $5.20 for 4 L scaled down to $1.30 for 1 L." },
  { term: "Equivalent fractions", def: "two fractions naming the same rate: $6.00/300 g = $2.00/100 g." },
  { term: "Best buy", def: "the choice with the best value for your situation - lowest unit price, but also quality, how much you need, and what will be wasted." },
];

export const T3U09L1_TEACHING = {
  workedExample:
    "A 4 L jug of milk costs $5.20. Find the unit price per litre. Step 1: Unit price means the cost for 1 L. On the rate table, scale $5.20 : 4 L down by dividing both amounts by 4. Step 2: 5.20 / 4 = 1.30. The unit price is $1.30 per litre. Second method, same numbers - equivalent fractions: $5.20/4 L = $2.60/2 L = $1.30/1 L. Each step divides the price and the amount by the same number, so the rate never changes. On the double number line: litres 0, 1, 2, 4 align with dollars 0, 1.30, 2.60, 5.20 - the mark above 1 L IS the unit price. Say it plainly: two tools, one idea - shrink the rate until the second amount is 1.",
  selfExplanation: {
    prompt: "Dividing both amounts by 4 keeps the rate the same because...",
    choices: [
      "The price and the amount shrink in the same proportion, so the cost per litre is unchanged",
      "Division always makes prices smaller",
      "Because dividing by 4 makes both amounts cheaper per litre",
    ],
    answer: "The price and the amount shrink in the same proportion, so the cost per litre is unchanged",
  },
  paired: "500 g of pasta costs $1.80. Find the unit price per 100 g. -> 500 g holds five 100 g units; 1.80 / 5 = $0.36 per 100 g",
  faded:
    "\"6 juice boxes cost $3.00, so 1 juice box costs 3.00 / ___ = $___\" -> 6; 0.50",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: { label: "Amount (L)", max: 4, marks: [{ value: 0, text: "0" }, { value: 1, text: "1" }, { value: 2, text: "2" }, { value: 4, text: "4" }] },
      bottom: { label: "Cost ($)", max: 5.2, marks: [{ value: 0, text: "0" }, { value: 1.3, text: "1.30" }, { value: 2.6, text: "2.60" }, { value: 5.2, text: "5.20" }] },
      caption: "Litres on the top line, dollars on the bottom line: 0 lines up with 0, 2 litres with $2.60, and 4 litres with $5.20. The mark above 1 litre is $1.30 — that aligned pair is the unit price.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "0.36", bottom: "100" }, { top: "1.80", bottom: "500" }],
      caption: "The rate table for the pasta: $1.80 buys 500 grams. Shrunk to one 100-gram unit, the same rate is $0.36 — the unit price per 100 grams.",
    } satisfies VisualSpec,
  },
};

export const T3U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A 5 L jug of juice costs $7.50. What is the unit price per litre?",
    answer: "$1.50 per L", accept: ["$1.50 per litre", "1.50 per L", "$1.50/L"],
    hints: [
      "Unit price is the cost for how many litres?",
      "On the rate table, scale $7.50 : 5 L down by 5.",
      "Set up 7.50 / 5 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (L)"],
      columns: [{ top: "?", bottom: "1" }, { top: "7.50", bottom: "5" }],
      highlightCol: 0,
      caption: "The jug's rate: $7.50 for 5 litres. The highlighted column asks for the cost of 1 litre — shrink the given column until the amount is 1.",
    },
    wrongFeedback:
      "You may have divided by the price instead. Unit price = total cost / amount: the amount (5 L) is what becomes 1.",
  },
  {
    n: 2, type: "short",
    question: "A 400 g bag of pasta costs $2.00. What is the unit price per 100 g?",
    answer: "$0.50 per 100 g", accept: ["$0.50 per 100g", "0.50 per 100 g"],
    hints: [
      "How many 100 g units are inside 400 g?",
      "The rate table: $2.00 for 4 units of 100 g - shrink both amounts by 4.",
      "Set up 2.00 / 4 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "?", bottom: "100" }, { top: "2.00", bottom: "400" }],
      highlightCol: 0,
      caption: "The bag's rate: $2.00 for 400 grams. The highlighted column asks for the cost of one 100-gram unit — 400 grams holds four of them.",
    },
    wrongFeedback:
      "400 g is four 100 g units, not one. Divide the price by 4, the number of 100 g units - dividing by 400 prices a single gram.",
  },
  {
    n: 3, type: "mc",
    question: "Which cheese has the LOWEST unit price per 100 g?",
    choices: ["300 g for $4.50", "400 g for $5.20", "200 g for $3.40", "250 g for $3.75"], answer: "400 g for $5.20",
    hints: [
      "What must you calculate for all four cheeses before you can choose?",
      "Try A first: 4.50 / 3 hundreds of grams. Do the same pattern for B, C, D.",
      "Compute each of 4.50 / 3, 5.20 / 4, 3.40 / 2, 3.75 / 2.5; the smallest result wins.",
    ],
    wrongFeedback:
      "Compute all four unit prices before choosing. The biggest bag (B) wins here, but the smallest price tag (C) hides the highest unit price.",
  },
  {
    n: 4, type: "short",
    question: "Store 1 sells 8 juice boxes for $3.60. Store 2 sells the same juice boxes at $0.60 each. Using equivalent fractions, how much do 8 juice boxes cost at Store 2, and which store is the better buy?",
    answer: "$4.80 at Store 2; Store 1 is the better buy", accept: ["$4.80; Store 1", "Store 1 is the better buy ($4.80 at Store 2)"],
    hints: ["To compare fairly, both stores must be priced for the same number of boxes - how many?", "Equivalent fractions: $0.60/1 box = ?/8 boxes - what do you multiply the top and bottom by?", "Set up 0.60 x 8 for Store 2, then compare with $3.60."],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Juice boxes"],
      columns: [{ top: "0.60", bottom: "1" }, { top: "?", bottom: "8" }],
      highlightCol: 1,
      caption: "Store 2's rate scaled up: one juice box costs $0.60. The highlighted column asks what 8 boxes cost at Store 2 — compare that with Store 1's $3.60 for 8 boxes, given in the question.",
    },
    wrongFeedback:
      "Scale Store 2's rate up to the same quantity: $0.60/1 box = $4.80/8 boxes. Compare equal quantities, or equal unit prices - never a pack price against a single price.",
  },
  {
    n: 5, type: "short",
    question: "A 2 kg bag of rice costs $4.60. A 5 kg bag costs $10.50. Which bag is the better buy on cost? Show both unit prices.",
    answer: "The 5 kg bag ($2.10 per kg vs $2.30 per kg for the 2 kg bag)",
    hints: [
      "The bags hold different masses - what do you compare instead of the two price tags?",
      "Rate table for each: divide price by kilograms.",
      "Compute 4.60 / 2 and 10.50 / 5, then compare.",
    ],
    wrongFeedback:
      "The 5 kg bag costs more in total AND less per kilogram - both facts can be true. Judge per kilogram, not at the till.",
  },
  {
    n: 6, type: "short",
    question: "You need 500 g of flour for one recipe. A 1 kg bag costs $1.60 ($0.16 per 100 g); a 500 g bag costs $1.00 ($0.20 per 100 g). You have no storage space and the leftover flour would go stale and be thrown away. Which bag is the smarter buy, and why?",
    answer: "The 500 g bag - the flour you actually use costs $1.00, versus $1.60 for the big bag with 500 g wasted", accept: ["The 500 g bag. The 1 kg bag has the lower unit price, but the unused 500 g is wasted, so the flour you actually use costs $1.60 from the big bag versus $1.00 from the small bag.", "The 500 g bag - the flour you actually use costs $1.00, versus $1.60 for the big bag with 500 g wasted"],
    hints: [
      "Forget unit price for a moment: from the big bag, how much flour will you actually use, and what happens to the rest?",
      "Compare the cost of 500 g USED: big bag charges its full price for the bag; small bag charges its price.",
      "Set up the comparison: $1.60 (big bag, 500 g wasted) vs $1.00 (small bag, nothing wasted) - decide and justify.",
    ],
    wrongFeedback:
      "A lower unit price is not the whole judgement. Money spent on food that is thrown away buys you nothing - count the cost of what you will actually use.",
  },
  {
    n: 7, type: "short",
    question: "Deli ham is priced at $2.40 per 100 g. What will 500 g cost?",
    answer: "$12.00", accept: ["$12", "12.00"],
    hints: [
      "Is 500 g more or less than 100 g - should the answer be more or less than $2.40?",
      "Scale $2.40/100 g up by the number of 100 g units in 500 g.",
      "Set up 2.40 x 5 and compute it.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "2.40", bottom: "100" }, { top: "?", bottom: "500" }],
      highlightCol: 1,
      caption: "The deli rate: $2.40 for each 100 grams of ham. The highlighted column asks the cost of 500 grams — five 100-gram units at the same rate.",
    },
    wrongFeedback:
      "Scale the rate UP this time: 500 g is five 100 g units, so multiply $2.40 by 5. Dividing gives the price of a crumb.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay compares two bags of nuts: \"300 g cost $6.00 and 500 g cost $9.50, so the 300 g bag is the better buy because it costs less.\" Find Jay's mistake and state which bag is really the better buy.",
    answer: "The 500 g bag is the better buy", accept: ["Jay compared sticker prices for different amounts. Unit prices: 300 g bag: 6.00 / 3 = $2.00 per 100 g. 500 g bag: 9.50 / 5 = $1.90 per 100 g. The 500 g bag is the better buy.", "The 500 g bag ($1.90 per 100 g vs $2.00 per 100 g)"],
    hints: [
      "Sanity check: can a bag that costs less automatically be better value if it also holds less?",
      "Price both bags per 100 g on the rate table: divide each price by its hundreds of grams.",
      "Compute 6.00 / 3 and 9.50 / 5; state which unit price is lower, then name Jay's error.",
    ],
    wrongFeedback:
      "Jay's error is comparing totals when the masses differ. Compare unit prices instead: $6.00 / 3 = $2.00 per 100 g for the small bag, $9.50 / 5 = $1.90 per 100 g for the large bag - the 500 g bag is the better buy.",
  },
  {
    n: 9, type: "short",
    question: "Store A advertises grapes at \"$2 per 100 g\". Store B advertises the same grapes at \"$18 per kilogram\". Which store is actually cheaper, and what is Store A's price per kilogram?",
    answer: "Store B - Store A is $20 per kg", accept: ["Store B. Store A: $2 x 10 = $20 per kg; Store B: $18 per kg."],
    hints: [
      "The two ads use different units - what common unit settles it?",
      "1 kg = ten 100 g units. Scale Store A's rate up by 10.",
      "Set up 2 x 10 for Store A's per-kg price, then compare with $18.",
    ],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cost ($)", "Amount (g)"],
      columns: [{ top: "2.00", bottom: "100" }, { top: "?", bottom: "1000" }],
      highlightCol: 1,
      caption: "Store A's rate: $2.00 for 100 grams. One kilogram is 1000 grams, so the highlighted column asks Store A's price for a full kilogram — compare it with Store B's $18 per kilogram, given in the question.",
    },
    wrongFeedback:
      "The small unit makes Store A's price SOUND small. Convert both offers to the same unit before judging - per kilogram, A is $20, not less than $18.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A 1.5 L bottle of detergent costs $6.30. A 2.5 L bottle costs $10.00. Find the unit price per litre of each bottle and state the better buy.",
    answer: "The 2.5 L bottle is the better buy ($4.00 per L vs $4.20 per L)", accept: ["1.5 L bottle: 6.30 / 1.5 = $4.20 per L. 2.5 L bottle: 10.00 / 2.5 = $4.00 per L. The 2.5 L bottle is the better buy."],
    hints: [
      "What amount must both bottles be priced for - 1 L. How do you get a 1.5 L rate down to 1 L?",
      "Rate table: for 1.5 L, double to $12.60 per 3 L, then divide by 3. For 2.5 L, divide price by 2.5 directly.",
      "Compute 6.30 / 1.5 and 10.00 / 2.5; the lower number is the better buy.",
    ],
    wrongFeedback:
      "Both unit prices must be shown. Dividing by 1.5: scale the rate table by 2 first if it helps - $12.60 per 3 L, then / 3.",
  },
];

// Lesson U05 L5 - transcribed from curriculum/content/U05-L5-unit-price-and-speed.md
import type { PracticeItem } from "../u04";

export const U05L5_GOAL =
  "I can find a unit price to decide which of two deals is the better buy, and find a speed in kilometres per hour to compare how fast two journeys are.";

export const U05L5_VOCAB = [
  { term: "Unit price", def: "the cost for one unit of an item: $0.80 per juice box, $3 per kilogram." },
  { term: "Speed", def: "a unit rate of distance per unit of time, here kilometres per hour (km/h)." },
  { term: "Better buy", def: "the deal with the LOWER unit price (not always the lower sticker price, and not always the bigger pack)." },
];

export const U05L5_TEACHING = {
  workedExample:
    "3 kg of potatoes cost $6.75. Find the unit price. Step 1: Unit price means the cost for 1 kg. Scale $6.75 : 3 kg down by 3. Step 2: 6.75 / 3 = 2.25. The unit price is $2.25 per kg. Better-buy example: Pack A is 6 pens for $4.50; Pack B is 4 pens for $3.60. Unit price A: 4.50 / 6 = $0.75 per pen. Unit price B: 3.60 / 4 = $0.90 per pen. Pack A is the better buy - each pen costs less - even though Pack A costs more in total. Never judge a deal by its sticker price or its size; judge it per 1 unit.",
  selfExplanation: {
    prompt: "A unit price tells you...",
    choices: [
      "The cost for one unit of the item",
      "The total cost of the pack",
    ],
    answer: "The cost for one unit of the item",
  },
  paired: "8 juice boxes cost $6.40. Find the unit price -> $0.80 per juice box",
  faded:
    "\"$9 for 6 muffins is $___ per muffin\" -> $1.50",
};

export const U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the unit price: 5 kg of rice costs $15.",
    answer: "$3 per kg", accept: ["$3", "3"],
    hints: [
      "Unit price = cost for how many kg?",
      "Scale $15 : 5 kg down by 5 on the ratio table.",
      "15 / 5 = 3, so $3 per kg.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the unit price: 10 pencils cost $2.50.",
    answer: "$0.25 per pencil", accept: ["0.25", "$0.25"],
    hints: [
      "The second quantity, 10 pencils, must become what?",
      "Divide both terms by 10: 2.50 / 10 moves the decimal one place.",
      "2.50 / 10 = 0.25, so $0.25 per pencil.",
    ],
    wrongFeedback:
      "Dividing by 10 moves every digit one place smaller: $2.50 / 10 = $0.25. Check: 10 pencils at $0.25 really do cost $2.50.",
  },
  {
    n: 3, type: "mc",
    question: "Four packs of apples are priced by count. Which pack has the LOWEST unit price?",
    choices: ["4 apples for $3.20", "6 apples for $4.20", "2 apples for $2.00", "5 apples for $5.00"], answer: "6 apples for $4.20",
    hints: [
      "Compute each pack's price per apple before choosing.",
      "A: 3.20 / 4 = $0.80. B: 4.20 / 6 = $0.70. C: 2.00 / 2 = $1.00. D: 5.00 / 5 = $1.00.",
      "The lowest unit price is the 6-apple pack at $0.70 per apple.",
    ],
    wrongFeedback:
      "You compared the totals, but the packs hold different amounts. A better buy is decided PER UNIT - divide each price by its count first.",
  },
  {
    n: 4, type: "short",
    question: "A car travels 240 km in 4 hours at a steady speed. Find its speed.",
    answer: "60 km/h", accept: ["60 km per hour", "60"],
    hints: [
      "Speed is distance for how many hours?",
      "On the double number line, divide both terms by 4.",
      "240 / 4 = 60 km/h.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A 250 mL bottle of shampoo costs $3.75. A 500 mL bottle costs $6.50. Which bottle is the better buy? Use the price per 100 mL to decide.",
    answer: "The 500 mL bottle", accept: ["500 mL bottle", "The 500 mL bottle ($1.30 per 100 mL vs $1.50 per 100 mL)"],
    hints: [
      "The bottles hold different amounts, so compare the price for the SAME amount - 100 mL.",
      "250 mL holds 2.5 hundreds of mL; 500 mL holds 5 hundreds. Divide each price by its count of 100 mL.",
      "$1.50 per 100 mL vs $1.30 per 100 mL - the 500 mL bottle is cheaper per 100 mL.",
    ],
    wrongFeedback:
      "You compared the totals, but the packs hold different amounts. A better buy is decided PER UNIT - divide each price by its count first.",
  },
  {
    n: 6, type: "short",
    question: "A train travels 330 km in 3 hours. Find its speed.",
    answer: "110 km/h", accept: ["110 km per hour", "110"],
    hints: [
      "What does the answer's unit tell you the second quantity must be?",
      "Scale 330 : 3 down by 3.",
      "330 / 3 = 110 km/h.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which journey is the fastest?",
    choices: ["150 km in 3 hours", "200 km in 4 hours", "90 km in 1 hour", "260 km in 5 hours"], answer: "90 km in 1 hour",
    hints: [
      "Find each speed first: divide each distance by its time.",
      "A: 50 km/h. B: 50 km/h. C: 90 km/h. D: 52 km/h.",
      "90 km in 1 hour, at 90 km/h, is the fastest - the shortest trip, but the greatest speed.",
    ],
    wrongFeedback:
      "The longer trip is not the faster trip. Speed is distance for ONE hour - divide, then compare.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nina compares two packs of granola bars by sticker price: \"The 12-pack costs $9 and the 8-pack costs $8, so the 8-pack is the better buy because it costs less.\" Find Nina's mistake and state which pack really is the better buy.",
    answer: "The 12-pack", accept: ["12-pack", "The 12-pack ($0.75 per bar vs $1.00 per bar)"],
    hints: [
      "The packs hold different numbers of bars - what must be compared instead of the totals?",
      "Divide each price by its count to get the price per bar.",
      "$0.75 per bar (12-pack) beats $1.00 per bar (8-pack), so the 12-pack is the better buy despite costing more in total.",
    ],
    wrongFeedback:
      "You compared the totals, but the packs hold different amounts. A better buy is decided PER UNIT - divide each price by its count first.",
  },
  {
    n: 9, type: "short",
    question: "A bus travels 156 km in 2 hours. A car travels 200 km in 4 hours. Which vehicle is faster, and by how many kilometres per hour?",
    answer: "The bus, by 28 km/h", accept: ["Bus, by 28 km/h", "The bus (78 km/h vs 50 km/h)", "Bus"],
    hints: [
      "The car travelled farther - does that settle it? What must you compute for each vehicle?",
      "Bus: scale 156 : 2 down by 2. Car: scale 200 : 4 down by 4.",
      "78 km/h vs 50 km/h: the bus is faster, by 28 km/h.",
    ],
    wrongFeedback:
      "The car travelled farther AND took longer. Speed is distance for ONE hour - divide, then compare: bus 78 km/h, car 50 km/h.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - better buy per 100 g",
    question: "Store A sells 750 g of cereal for $6.00. Store B sells 500 g of the same cereal for $4.50. Which store has the lower unit price per 100 g?",
    answer: "Store A", accept: ["A", "Store A ($0.80 per 100 g vs $0.90 per 100 g)"],
    hints: [
      "The masses differ (750 g vs 500 g), so compare the price for the same mass: 100 g. How many 100 g units are in each bag?",
      "A has 7.5 hundreds; B has 5 hundreds. Divide each price by its count.",
      "A: $0.80 per 100 g; B: $0.90 per 100 g - Store A is lower.",
    ],
    wrongFeedback:
      "Bigger is often cheaper per unit, but not always. The unit price is the only fair judge - compute it for both before you decide.",
  },
];

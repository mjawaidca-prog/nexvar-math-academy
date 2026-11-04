// Lesson G8U03 L1 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";

export const G8U03L1_GOAL =
  "I can describe a ratio as a multiplicative comparison - saying how many TIMES one quantity is of the other, in both directions - and I can use that multiple to predict new values, where an additive description ('4 more') would fail.";

export const G8U03L1_VOCAB = [
  { term: "Ratio", def: "a comparison of two quantities, written a : b (8 adults : 24 children) or as the fraction a/b." },
  { term: "Multiplicative comparison", def: "describing one quantity as a multiple of another: \"24 is 3 × 8.\" The comparison is a multiplication, not a difference." },
  { term: "Multiple (of a quantity)", def: "the result of multiplying it by a number: 24 is the 3rd multiple-step of 8 (8, 16, 24); a quantity can also be a fractional multiple, like 1/3 × 24 = 8." },
  { term: "Rate", def: "a ratio comparing quantities in different units (150 km in 2 h). It still carries a multiple: distance is 75 × the time in hours." },
];

export const G8U03L1_TEACHING = {
  workedExample:
    "A juice mix uses 2 cups of concentrate and 6 cups of water. Step 1 (the additive description): water is \"4 more cups than concentrate.\" True - and useless for scaling. Step 2 (the multiplicative description): 6 = 3 × 2, so water is 3 × the concentrate. Turn it around: 2 = (1/3) × 6, so concentrate is 1/3 × the water. Either quantity can be described as a multiple of the other - that is the curriculum's definition of a multiplicative comparison. Step 3 (why it wins): scale the batch up to 5 cups of concentrate. The multiple predicts water = 3 × 5 = 15 cups. The additive description predicts 5 + 4 = 9 cups - a much weaker drink. Doubling \"4 more\" fails the same way (4 and 10): the DIFFERENCE survives adding, but only the MULTIPLE survives scaling. Say it plainly: a ratio is a multiplication fact wearing a colon. When someone hands you two quantities, your first question is \"how many times?\" - not \"how much more?\"",
  selfExplanation: {
    prompt: "Why is '3 times as much water' more useful than '4 more cups of water' when the recipe is scaled?",
    choices: [
      "Because the multiple stays true at every batch size (4 cups concentrate → 12 cups water), while the gap of 4 changes its meaning as the batch grows - 10 cups of water with 4 of concentrate is a different taste",
      "Because multiplication is faster than addition",
    ],
    answer: "Because the multiple stays true at every batch size (4 cups concentrate → 12 cups water), while the gap of 4 changes its meaning as the batch grows - 10 cups of water with 4 of concentrate is a different taste",
  },
  paired: "A ribbon display uses 5 m of red ribbon and 15 m of blue ribbon. Describe each quantity as a multiple of the other. -> Blue is 3 × the red (15 = 3 × 5); red is 1/3 × the blue (5 = (1/3) × 15).",
  faded:
    "\"A class photo has 24 girls and 8 boys: girls = ___ × boys; boys = ___ × girls.\" -> 3; 1/3",
};

export const G8U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a photo there are 8 adults and 24 children. Describe the number of children as a multiple of the number of adults, AND the number of adults as a multiple of the number of children.",
    answer: "Children = 3 × adults; adults = 1/3 × children", accept: ["Children = 3 × adults (24 = 3 × 8); adults = 1/3 × children (8 = (1/3) × 24)", "Children are 3 times the adults; adults are 1/3 times the children"],
    hints: [
      "\"How many times?\" in each direction - set up 24 = ? × 8 first.",
      "On the double number line, 8 → 24 is a jump of three 8s; the return jump shrinks by the same factor.",
      "24 ÷ 8 = 3 gives the forward multiple; the reverse multiple is its reciprocal, 1/3.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Mina's plant is 36 cm tall; Jay's is 9 cm. How many times as tall is Mina's plant as Jay's?",
    answer: "4 times", accept: ["4", "4 times as tall"],
    hints: [
      "Translate \"how many times\" into an equation: 36 = ? × 9.",
      "Count 9s on the number line: 9, 18, 27, 36 - how many jumps?",
      "Four jumps of 9 land on 36, so the multiple is 4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is a multiplicative comparison of 14 and 2?",
    choices: ["14 is 12 more than 2", "14 is 7 times 2", "14 - 2 = 12", "14 + 2 = 16"], answer: "14 is 7 times 2",
    hints: [
      "Multiplicative means a × statement. Eliminate every option built from + or -.",
      "Three options describe sums or differences; one describes 14 as a product involving 2.",
      "14 = 7 × 2 is the only \"times\" statement - the others are additive comparisons.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A recipe uses 3 eggs for every 12 muffins. (a) Describe the number of muffins as a multiple of the number of eggs. (b) How many muffins does the recipe make with 7 eggs?",
    answer: "(a) Muffins = 4 × eggs (b) 28 muffins", accept: ["(a) Muffins = 4 × eggs (12 = 4 × 3). (b) 4 × 7 = 28 muffins.", "Muffins = 4 × eggs; 28"],
    hints: [
      "Part (a) is a \"how many times\" question: 12 = ? × 3.",
      "In the ratio table, the eggs row 3, 6, 9... sits under the muffins row 12, 24, 36... - the column multiplier is constant.",
      "The multiplier is 12 ÷ 3 = 4; apply it to 7 eggs to get 28.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A gym membership costs $45 for 3 months at a steady monthly rate. (a) The total cost is how many times the number of months? (b) What do 8 months cost?",
    answer: "(a) 15 times ($15 per month) (b) $120", accept: ["(a) 15 times (b) 15 × 8 = $120", "15; $120"],
    hints: [
      "Same shape as the car problem: total = ? × months. Solve 45 = ? × 3.",
      "Double number line: (3 months, $45) and (1 month, $15) are paired ticks - find the per-month tick first.",
      "45 ÷ 3 = 15 is the monthly multiple; scale it to 8 months: $120.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A snail moves 24 cm in 6 min at a steady pace. (a) Distance = ___ × time (fill in the multiple). (b) How far does it move in 11 min?",
    answer: "(a) 4 (b) 44 cm", accept: ["(a) 4 cm per minute (b) 4 × 11 = 44 cm", "4; 44 cm"],
    hints: [
      "24 = ? × 6 - the multiple is the per-minute distance.",
      "On the double number line the pair (6 min, 24 cm) reduces to the unit pair (1 min, 4 cm).",
      "The unit pair says 4 cm each minute; eleven minutes accumulate 44 cm.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "In which situation is the first quantity exactly 30 times the second?",
    choices: ["30 L in 5 min", "150 L in 5 min", "5 L in 150 min", "25 L in 5 min"], answer: "150 L in 5 min",
    hints: [
      "Test each option with \"first = ? × second\" - you are looking for the multiplier 30.",
      "Compute the four multipliers: 30 ÷ 5 = 6; 150 ÷ 5 = 30; 5 ÷ 150 = 1/30; 25 ÷ 5 = 5.",
      "Only one option's multiplier is 30: the 150 L in 5 min.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A drink mix is 2 scoops of powder to 10 cups of water. Ben makes a bigger batch with 4 scoops and 12 cups of water, saying: \"I added 2 to both, so it tastes the same.\" Find his error and state the correct amount of water for 4 scoops.",
    answer: "Ben preserved the difference (+2), not the multiple. Water = 5 × scoops, so 4 scoops need 20 cups", accept: ["Ben preserved the DIFFERENCE (+2), not the MULTIPLE. In the original mix, water = 5 × scoops (10 = 5 × 2). For 4 scoops the water must be 5 × 4 = 20 cups. Ben's 12 cups make the drink far too strong.", "20 cups"],
    hints: [
      "What does \"tastes the same\" demand stays constant - the gap or the times?",
      "Ratio table: scoops 2 → water 10. Doubling the scoops row to 4 scales the water row by the same factor, not by the same addition.",
      "The constant here is ×5 (10 ÷ 2); adding 2 to both breaks it, and 4 × 5 = 20 is the water the multiple requires.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Describe 7 as a multiple of 28, and 28 as a multiple of 7.",
    answer: "7 = (1/4) × 28; 28 = 4 × 7", accept: ["7 = 1/4 × 28; 28 = 4 × 7"],
    hints: [
      "The small-as-multiple-of-big direction needs a fraction: 7 = ? × 28 with ? < 1.",
      "On the double number line, 28 splits into four equal parts of 7 - 7 is one of those parts.",
      "One part of four equal parts is 1/4, so 7 = (1/4) × 28; the reverse direction is the whole count, 4.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "On a map, 3 cm represents an actual distance of 12 km. (a) The actual distance is how many times the map distance? (b) A bridge measures 6.5 cm on the map. How long is the actual bridge?",
    answer: "(a) 4 times (b) 26 km", accept: ["(a) 4 times (12 = 4 × 3). (b) 6.5 × 4 = 26 km.", "4; 26 km"],
    hints: [
      "Set up the multiple with the map pair: 12 = ? × 3.",
      "Double number line for the map: (3 cm, 12 km) reduces to the unit pair (1 cm, 4 km) - every map centimetre carries the same multiple.",
      "The multiple is 4 km per cm; the bridge's 6.5 cm carries 6.5 × 4 = 26 km.",
    ],
  },
];

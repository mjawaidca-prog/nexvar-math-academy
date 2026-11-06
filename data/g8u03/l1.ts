// Lesson G8U03 L1 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Because the multiple stays true at every size, while the gap of 4 changes its meaning as the batch grows",
      "Because multiplication is faster than addition",
      "Because the water always grows by 4 cups whenever the concentrate grows",
    ],
    answer: "Because the multiple stays true at every size, while the gap of 4 changes its meaning as the batch grows",
  },
  paired: "A ribbon display uses 5 m of red ribbon and 15 m of blue ribbon. Describe each quantity as a multiple of the other. -> Blue is 3 × the red (15 = 3 × 5); red is 1/3 × the blue (5 = (1/3) × 15).",
  faded:
    "\"A class photo has 24 girls and 8 boys: girls = ___ × boys; boys = ___ × girls.\" -> 3; 1/3",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Concentrate (cups)", "Water (cups)"],
      columns: [{ top: "2", bottom: "6" }, { top: "5", bottom: "15" }],
      highlightCol: 1,
      caption:
        "The mix as a table: water is 3 × the concentrate in the given column — and the multiple still holds in the scaled column, 15 = 3 × 5. The additive description (+4) would have predicted 9.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Red ribbon (m)", "Blue ribbon (m)"],
      columns: [{ top: "1", bottom: "3" }, { top: "5", bottom: "15" }],
      caption:
        "Each quantity as a multiple of the other: blue is 3 × the red in every column — and turned around, red is 1/3 × the blue.",
    } satisfies VisualSpec,
  },
};

export const G8U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a photo there are 6 adults and 30 children. Describe the number of children as a multiple of the number of adults, AND the number of adults as a multiple of the number of children.",
    answer: "Children = 5 × adults; adults = 1/5 × children", accept: ["Children = 5 × adults (30 = 5 × 6); adults = 1/5 × children (6 = (1/5) × 30)", "Children are 5 times the adults; adults are 1/5 times the children"],
    visual: {
      kind: "doubleLine",
      top: { label: "Adults", max: 6, marks: [{ value: 6, text: "6" }] },
      bottom: { label: "Children", max: 30, marks: [{ value: 30, text: "30" }] },
      caption:
        "The pair aligned: 6 adults stand over 30 children. Ask 'how many times?' in each direction — forward by division, back by its reciprocal.",
    },
    hints: [
      "\"How many times?\" in each direction - set up 30 = ? × 6 first.",
      "On the double number line, 6 → 30 is a jump of five 6s; the return jump shrinks by the same factor.",
      "30 ÷ 6 = 5 gives the forward multiple; the reverse multiple is its reciprocal, 1/5.",
    ],
    wrongFeedback: "Count how many 6s fit in 30 before reaching for a difference: 30 / 6 = 5, so children = 5 x adults. The reverse direction flips the multiple: adults are the reciprocal share, 1/5 x children.",
  },
  {
    n: 2, type: "short",
    question: "Mina's plant is 36 cm tall; Jay's is 9 cm. How many times as tall is Mina's plant as Jay's?",
    answer: "4 times", accept: ["4", "4 times as tall"],
    visual: {
      kind: "numberLine",
      min: 0, max: 36, step: 9,
      points: [{ value: 36, label: "36 cm" }],
      jumps: [{ from: 0, to: 36, hops: 4 }],
      caption:
        "Mina's 36 cm measured in jumps of Jay's 9 cm: count the hops — the hop count is the 'how many times'.",
    },
    hints: [
      "Translate \"how many times\" into an equation: 36 = ? × 9.",
      "Count 9s on the number line: 9, 18, 27, 36 - how many jumps?",
      "Four jumps of 9 land on 36, so the multiple is 4.",
    ],
    wrongFeedback: "How many times is a division, not a subtraction: 36 - 9 = 27 answers 'how much taller', not 'how many times'. Set up 36 = ? x 9 - four 9s land on 36, so Mina's plant is 4 times as tall.",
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
    wrongFeedback: "Look for the multiplication hiding in the words: '7 times' is the only multiplication claim. The other options all describe adding or subtracting (12 more, minus 2, plus 2), which are additive comparisons - 14 = 7 x 2 is the multiplicative one.",
  },
  {
    n: 4, type: "short",
    question: "A recipe uses 3 eggs for every 12 muffins. (a) Describe the number of muffins as a multiple of the number of eggs. (b) How many muffins does the recipe make with 7 eggs?",
    answer: "(a) Muffins = 4 × eggs (b) 28 muffins", accept: ["(a) Muffins = 4 × eggs (12 = 4 × 3). (b) 4 × 7 = 28 muffins.", "Muffins = 4 × eggs; 28"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Eggs", "Muffins"],
      columns: [{ top: "3", bottom: "12" }, { top: "7", bottom: "?" }],
      highlightCol: 1,
      caption:
        "The recipe table: the first column fixes the constant multiplier from eggs to muffins. Apply that same multiplier in the ? column.",
    },
    hints: [
      "Part (a) is a \"how many times\" question: 12 = ? × 3.",
      "In the ratio table, the eggs row 3, 6, 9... sits under the muffins row 12, 24, 36... - the column multiplier is constant.",
      "The multiplier is 12 ÷ 3 = 4; apply it to 7 eggs to get 28.",
    ],
    wrongFeedback: "Part (a) asks how many times: 12 = ? x 3 gives muffins = 4 x eggs - the multiple is 4, not 3 or 12. Part (b) spends that multiple: 4 x 7 eggs = 28 muffins.",
  },
  {
    n: 5, type: "short",
    question: "A gym membership costs $45 for 3 months at a steady monthly rate. (a) The total cost is how many times the number of months? (b) What do 8 months cost?",
    answer: "(a) 15 times ($15 per month) (b) $120", accept: ["(a) 15 times (b) 15 × 8 = $120", "15; $120"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Months", "Cost ($)"],
      columns: [{ top: "1", bottom: "15" }, { top: "3", bottom: "45" }, { top: "8", bottom: "?" }],
      highlightCol: 2,
      caption:
        "Reduce the given column to the unit pair first — 1 month, $15 — then scale that pair up into the ? column at 8 months.",
    },
    hints: [
      "Same shape as the earlier problems: total = ? × months. Solve 45 = ? × 3.",
      "Double number line: (3 months, $45) and (1 month, $15) are paired ticks - find the per-month tick first.",
      "45 ÷ 3 = 15 is the monthly multiple; scale it to 8 months: $120.",
    ],
    wrongFeedback: "The monthly multiple comes first: 45 / 3 = 15, so the cost is 15 times the number of months ($15 per month). Only then scale up: 15 x 8 = $120 for 8 months - charging $45 eight times overshoots.",
  },
  {
    n: 6, type: "short",
    question: "A snail moves 24 cm in 6 min at a steady pace. (a) Distance = ___ × time (fill in the multiple). (b) How far does it move in 11 min?",
    answer: "(a) 4 (b) 44 cm", accept: ["(a) 4 cm per minute (b) 4 × 11 = 44 cm", "4; 44 cm"],
    visual: {
      kind: "doubleLine",
      top: { label: "Time (min)", max: 11, marks: [{ value: 1, text: "1", emphasis: true }, { value: 6, text: "6" }] },
      bottom: { label: "Distance (cm)", max: 44, marks: [{ value: 4, text: "4", emphasis: true }, { value: 24, text: "24" }] },
      caption:
        "The pair (6 min, 24 cm) aligned — and its unit pair (1 min, 4 cm) aligned at the same proportional position. The emphasized unit pair is the multiple; eleven minutes accumulate eleven copies of it.",
    },
    hints: [
      "24 = ? × 6 - the multiple is the per-minute distance.",
      "On the double number line the pair (6 min, 24 cm) reduces to the unit pair (1 min, 4 cm).",
      "The unit pair says 4 cm each minute; eleven minutes accumulate 44 cm.",
    ],
    wrongFeedback: "The multiple is the per-minute distance: 24 / 6 = 4, so distance = 4 x time. Eleven minutes at that pace is 4 x 11 = 44 cm - watch that part (b) asks for a distance, not a time.",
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
    wrongFeedback: "Test each option as first = ? x second. The trap options pair the right numbers with the wrong quotient: 30 / 5 = 6 and 5 / 150 = 1/30. Only 150 / 5 = 30 hits the target multiple.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A drink mix is 2 scoops of powder to 10 cups of water. Ben makes a bigger batch with 4 scoops and 12 cups of water, saying: \"I added 2 to both, so it tastes the same.\" Find his error and state the correct amount of water for 4 scoops.",
    answer: "Ben preserved the difference (+2), not the multiple. Water = 5 × scoops, so 4 scoops need 20 cups", accept: ["Ben preserved the DIFFERENCE (+2), not the MULTIPLE. In the original mix, water = 5 × scoops (10 = 5 × 2). For 4 scoops the water must be 5 × 4 = 20 cups. Ben's 12 cups make the drink far too strong."],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Scoops", "Water (cups)"],
      columns: [{ top: "2", bottom: "10" }, { top: "4", bottom: "?" }],
      highlightCol: 1,
      caption:
        "'Tastes the same' means the MULTIPLE survives: the first column's stretch from scoops to water must repeat in the ? column. Adding 2 to both rows preserves a difference, not a taste.",
    },
    hints: [
      "What does \"tastes the same\" demand stays constant - the gap or the times?",
      "Ratio table: scoops 2 → water 10. Doubling the scoops row to 4 scales the water row by the same factor, not by the same addition.",
      "The constant here is ×5 (10 ÷ 2); adding 2 to both breaks it, and 4 × 5 = 20 is the water the multiple requires.",
    ],
    wrongFeedback: "Adding the same amount to both quantities preserves the DIFFERENCE, not the taste. Taste is the multiple: water = 5 x scoops (10 = 5 x 2), so 4 scoops need 5 x 4 = 20 cups - Ben's 12 cups are far too strong.",
  },
  {
    n: 9, type: "short",
    question: "Describe 7 as a multiple of 28, and 28 as a multiple of 7.",
    answer: "7 = (1/4) × 28; 28 = 4 × 7", accept: ["7 = 1/4 × 28; 28 = 4 × 7"],
    visual: {
      kind: "numberLine",
      min: 0, max: 28, step: 7,
      points: [{ value: 7, label: "7" }, { value: 28, label: "28" }],
      jumps: [{ from: 0, to: 28, hops: 4 }],
      caption:
        "28 measured in jumps of 7: the hop count is the whole-number multiple — and 7 is that same count's one part of 28, the fractional multiple.",
    },
    hints: [
      "The small-as-multiple-of-big direction needs a fraction: 7 = ? × 28 with ? < 1.",
      "On the double number line, 28 splits into four equal parts of 7 - 7 is one of those parts.",
      "One part of four equal parts is 1/4, so 7 = (1/4) × 28; the reverse direction is the whole count, 4.",
    ],
    wrongFeedback: "The small-to-big direction needs a fraction less than 1: 28 splits into four 7s, so 7 is one of four equal parts - 7 = (1/4) x 28. The reverse is the whole count: 28 = 4 x 7.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "On a map, 3 cm represents an actual distance of 12 km. (a) The actual distance is how many times the map distance? (b) A bridge measures 6.5 cm on the map. How long is the actual bridge?",
    answer: "(a) 4 times (b) 26 km", accept: ["(a) 4 times (12 = 4 × 3). (b) 6.5 × 4 = 26 km.", "4; 26 km"],
    visual: {
      kind: "doubleLine",
      top: { label: "Map (cm)", max: 6.5, marks: [{ value: 1, text: "1", emphasis: true }, { value: 3, text: "3" }, { value: 6.5, text: "6.5" }] },
      bottom: { label: "Actual (km)", max: 26, marks: [{ value: 4, text: "4", emphasis: true }, { value: 12, text: "12" }] },
      caption:
        "The map pair (3 cm, 12 km) aligned, and its unit pair (1 cm, 4 km) emphasized: every map centimetre carries the same multiple. The bridge's 6.5 cm mark stands on the top line — carry the multiple across.",
    },
    hints: [
      "Set up the multiple with the map pair: 12 = ? × 3.",
      "Double number line for the map: (3 cm, 12 km) reduces to the unit pair (1 cm, 4 km) - every map centimetre carries the same multiple.",
      "The multiple is 4 km per cm; the bridge's 6.5 cm carries 6.5 × 4 = 26 km.",
    ],
    wrongFeedback: "Work from the known pair: 12 = 4 x 3, so the multiple is 4 - every map centimetre stands for 4 km. The bridge: 6.5 x 4 = 26 km.",
  },
];

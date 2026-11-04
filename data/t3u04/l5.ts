// Lesson T3U04 L5 - transcribed from curriculum/content/T3U04-area-surface-area.md
import type { PracticeItem } from "../u04";

export const T3U04L5_GOAL =
  "I can predict and explain what happens to a rectangle's area and perimeter when its dimensions change (4.10), judge whether an area answer is reasonable (4.11), and rearrange area formulas to find a missing dimension (A1) - verifying by substitution every time.";

export const T3U04L5_VOCAB = [
  { term: "Dimension change", def: "altering one or both side lengths of a rectangle and tracking the effect: doubling ONE dimension doubles the area; doubling BOTH multiplies the area by four, while the perimeter only doubles." },
  { term: "Isolate the unknown", def: "rearranging a formula, using the same operation on both sides (preservation of equality), until the unknown stands alone: A = l x w becomes w = A / l." },
  { term: "Verify by substitution", def: "putting the found value back into the ORIGINAL formula and checking that the stated area/perimeter comes out. An unverified isolation is a guess with good handwriting." },
];

export const T3U04L5_TEACHING = {
  workedExample:
    "Rectangle 4 m x 3 m: A = 12 m², P = 14 m. Change 1 - double the LENGTH only: 8 x 3 = 24 m² (area x 2); P = 2(8 + 3) = 22 m. Change 2 - double BOTH: 8 x 6 = 48 m² (area x 4); P = 2(8 + 6) = 28 m (perimeter x 2). The pattern, in words: area is a PRODUCT of two dimensions, so each doubled dimension contributes its own factor of 2 (2 x 2 = 4). Perimeter is a SUM, so doubling everything doubles the sum - once.",
  selfExplanation: {
    prompt: "Doubling both sides multiplies the area by 4 because:",
    choices: [
      "Each of the two factors of 2 lands in the product l x w",
      "Areas always quadruple when anything changes",
    ],
    answer: "Each of the two factors of 2 lands in the product l x w",
  },
  paired: "Square, side 5 cm: A = 25 cm², P = 20 cm. Side doubles to 10 cm: new area and perimeter? -> A = 100 cm² (x 4); P = 40 cm (x 2)",
  faded:
    "\"Rectangle 6 m x 2 m: A = 12 m². Halve the WIDTH: 6 x 1 = ___ m² - the area is ___ (doubled/halved/quartered).\" -> 6 m²; halved",
};

export const T3U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 5 m x 4 m (area 20 m²). The WIDTH is doubled; the length stays 5 m. What is the new area?",
    answer: "40 m2", accept: ["40 m²", "40"],
    hints: [
      "Which dimensions changed, and which stayed?",
      "Area = length x (doubled width): only one factor of 2 enters.",
      "Set it up: 5 x (4 x 2) = ? m².",
    ],
    wrongFeedback:
      "Only ONE dimension changed. The x 4 effect needs BOTH dimensions doubled. Here: 5 x (4 x 2) = 5 x 8.",
  },
  {
    n: 2, type: "short",
    question: "A square's side grows from 3 cm to 6 cm. By what factor does its area grow? Give both areas.",
    answer: "x 4 (9 cm2 -> 36 cm2)", accept: ["x4", "36 cm²", "9 cm2 to 36 cm2"],
    hints: [
      "Compute both areas first - the factor is their ratio.",
      "Old: 3 x 3. New: 6 x 6. Divide new by old.",
      "Set it up: (6 x 6) / (3 x 3) = ? - and say why it is not 2.",
    ],
    wrongFeedback:
      "The PERIMETER doubles (12 -> 24). The area is side x side: both factors doubled, so 2 x 2 = 4. State which quantity you are tracking.",
  },
  {
    n: 3, type: "short",
    question: "(A1) A rectangular sign has area 96 cm² and width 8 cm. Find its length. Show the isolation and verify by substitution.",
    answer: "12 cm", accept: ["12 cm - 96 = l x 8 so l = 96 / 8 = 12; verify: 12 x 8 = 96", "12"],
    hints: [
      "Write A = l x w with the numbers in. What operation attaches l to the 8?",
      "Undo multiplication with division - same operation both sides.",
      "Set it up: l = 96 / 8 = ? cm; verify: ? x 8 must rebuild 96.",
    ],
    wrongFeedback:
      "Area is a PRODUCT: the unknown is multiplied by 8, so undo it by DIVIDING. Subtraction undoes addition, not multiplication.",
  },
  {
    n: 4, type: "mc",
    question: "A student finds the area of a door (2 m tall, 0.9 m wide) to be 18 m². The best judgement is:",
    choices: [
      "Unreasonable - a door's area should be about 2 m²; she likely multiplied 2 x 9 instead of 2 x 0.9",
      "Reasonable - doors are big",
    ], answer: "Unreasonable - a door's area should be about 2 m²; she likely multiplied 2 x 9 instead of 2 x 0.9",
    hints: [
      "Estimate the door's area from a referent before judging: about how many m² should a door be?",
      "A door ≈ 2 m² (about two card tables). Compare 18 with 2.",
      "Find the slip: 2 x 0.9 = ? - which multiplication gives exactly 18?",
    ],
    wrongFeedback:
      "Use a referent (L1): a door is about two card-table tops ≈ 2 m². 18 m² is a small ROOM. Estimates exist to veto exactly this.",
  },
  {
    n: 5, type: "short",
    question: "A rectangle is 10 m x 2 m (P = 24 m, A = 20 m²). BOTH dimensions double. Give the new perimeter and area, and the factor for each.",
    answer: "P = 48 m (x 2); A = 80 m2 (x 4)", accept: ["48 m; 80 m²", "P = 48 m, A = 80 m2", "48; 80"],
    hints: [
      "Track the two quantities separately: perimeter is a sum, area is a product.",
      "New sides: 20 and 4. P = 2(20 + 4); A = 20 x 4. Compare each with the original.",
      "Set it up: P = ? (factor ?); A = ? (factor ?).",
    ],
    wrongFeedback:
      "Perimeter is a SUM: 2(20 + 4) = 48 = double the 24. Only the product (area) collects both factors of 2.",
  },
  {
    n: 6, type: "short",
    question: "A photo 15 cm x 10 cm is enlarged so that BOTH dimensions double. Find the area of the enlarged print, and the factor by which the area grew.",
    answer: "600 cm2 (factor x 4)", accept: ["600 cm²", "600 cm2", "600"],
    hints: [
      "'Both dimensions double' - what are the new side lengths?",
      "New area = new length x new width. The factor is new area / old area.",
      "Set it up: (15 x 2) x (10 x 2) = ? cm²; factor = ? / 150.",
    ],
    wrongFeedback:
      "You doubled the AREA directly. Enlarging doubles the SIDES: 30 x 20 = 600. Area growth is the square of the side growth.",
  },
  {
    n: 7, type: "short",
    question: "(A1) A triangular sail has area 42 m² and height 7 m. Find its base. Show the isolation and verify by substitution.",
    answer: "12 m", accept: ["12 m - 42 = 1/2 x b x 7 so b = 2 x 42 / 7 = 12; verify: 1/2 x 12 x 7 = 42", "12"],
    hints: [
      "Write A = 1/2bh with A and h in. Which two operations hide the b?",
      "Undo in order: multiply both sides by 2, then divide by 7.",
      "Set it up: 2 x 42 = ? = 7 x b; b = ? / 7 = ? m. Verify inside 1/2 x b x 7.",
    ],
    wrongFeedback:
      "You undid the height but forgot the 1/2. Isolate in steps: double both sides first (84 = 7b), then divide by 7.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "\"A square garden has side 6 m, area 36 m². If we double the side, the area doubles to 72 m².\" Find the error and give the correct area, with the reason.",
    answer: "Doubling the side multiplies the area by 4, not 2: new area = 12 x 12 = 144 m2. The perimeter doubles; the area collects a factor of 2 from EACH dimension.",
    accept: ["144 m2", "144 m²"],
    hints: [
      "The claim says 'doubles'. Test it with the actual square: what is 12 x 12?",
      "Tile the 12 x 12 square with 6 x 6 squares - how many fit?",
      "Count the tiles: that count IS the area factor. State it, with the new area.",
    ],
    wrongFeedback:
      "Test it concretely: a 12 x 12 square tiles into FOUR 6 x 6 squares. Four gardens, not two. Sums double; products of doubled factors quadruple.",
  },
  {
    n: 9, type: "short",
    question: "(A1) A circle has circumference 62.8 cm. Find its AREA. (Two steps: isolate the radius from the circumference first, then use the area formula.)",
    answer: "314 cm2", accept: ["314 cm²", "314"],
    hints: [
      "The area formula needs r, which is not given - but the circumference is. Which formula hands you r?",
      "From C = 2πr, isolate r (divide by 6.28). Then A = πr².",
      "Set it up: r = 62.8 / 6.28 = ? cm; then A = 3.14 x ?² = ? cm².",
    ],
    wrongFeedback:
      "You used the diameter (20) as the radius in πr². The circumference gives d = 20 only after / π; the radius for the area formula is 10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) The lateral (side-only) surface area of a cylindrical tank is 376.8 cm², and its height is 12 cm. Find the radius. Show the isolation and verify by substitution.",
    answer: "5 cm", accept: ["5 cm - 376.8 = 2 x 3.14 x r x 12 = 75.36 x r, so r = 376.8 / 75.36 = 5; verify: 2 x 3.14 x 5 x 12 = 376.8", "5"],
    hints: [
      "In 2πrh, once h = 12 and π = 3.14 are in, what is the FULL number multiplying r?",
      "Coefficient = 2 x 3.14 x 12. Isolation divides both sides by that whole coefficient.",
      "Set it up: r = 376.8 / 75.36 = ? cm; verify: 2 x 3.14 x ? x 12 must rebuild 376.8.",
    ],
    wrongFeedback:
      "You divided by 37.68 - only ONE of the coefficient's factors. The full coefficient of r is 2 x 3.14 x 12 = 75.36. Divide by ALL of what multiplies r.",
  },
];

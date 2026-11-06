// Lesson G8U03 L5 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U03L5_GOAL =
  "I can sort any relationship into three bins - directly proportional (constant quotient), inversely proportional (constant product), or neither - and state the evidence for my verdict, while handling every direct-proportion skill in the unit without notes.";

export const G8U03L5_VOCAB = [
  { term: "Inversely proportional", def: "two quantities are inversely proportional when their PRODUCT stays constant: a × b = k. As one grows, the other shrinks by the same factor (double one, halve the other)." },
  { term: "Constant product", def: "the fixed value of a × b in an inverse relationship: workers × hours = 24 worker-hours. It plays the role for inverse relationships that the constant quotient plays for direct ones." },
];

export const G8U03L5_TEACHING = {
  workedExample:
    "Painters painting one fence: 2 workers take 12 h; 3 workers take 8 h; 4 workers take 6 h; 6 workers take 4 h. Step 1: Try the direct test - quotients time/workers: 12/2 = 6, 8/3 ≈ 2.67, 6/4 = 1.5, 4/6 ≈ 0.67. Not constant: NOT directly proportional. Step 2: Try the product test - workers × hours: 2 × 12 = 24, 3 × 8 = 24, 4 × 6 = 24, 6 × 4 = 24. Constant! The total work, 24 worker-hours, never changes. Step 3: Name it: workers and time are inversely proportional, with k = ab = 24. The verbal test matches: double the workers (2 → 4) and the time halves (12 → 6). Say it plainly - and note the boundary: this unit asks you to RECOGNIZE this pattern and name its constant product. Solving for missing values in inverse relationships is not a Grade 8 skill, and you will not be asked to do it here.",
  selfExplanation: {
    prompt: "Why isn't workers-vs-time directly proportional, even though the numbers are perfectly orderly?",
    choices: [
      "Direct proportionality needs a constant quotient; here the quotients collapse because the quantities trade off - the product stays constant",
      "Because the numbers involve fractions",
      "Because the time decreases, and a decreasing quantity can never be part of any proportional relationship",
    ],
    answer: "Direct proportionality needs a constant quotient; here the quotients collapse because the quantities trade off - the product stays constant",
  },
  paired: "One fixed 120 km trip: 40 km/h takes 3 h; 60 km/h takes 2 h; 120 km/h takes 1 h. Direct, inverse, or neither? -> Inverse: products 40 × 3 = 60 × 2 = 120 × 1 = 120 (the constant distance, km), so k = ab = 120.",
  faded:
    "\"Rectangles all have area 36 cm²: widths 3, 4, 6 pair with lengths 12, 9, 6. Products: 3 × 12 = ___, 4 × 9 = ___, 6 × 6 = ___. The pairs are ___________ proportional.\" -> 36; 36; 36; inversely",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Workers", "Hours"],
      columns: [{ top: "2", bottom: "12" }, { top: "3", bottom: "8" }, { top: "4", bottom: "6" }, { top: "6", bottom: "4" }],
      caption:
        "The painters table: quotients collapse — 6, 2.67, 1.5, 0.67 — so NOT directly proportional. But every column's product is 24 worker-hours: constant. Inversely proportional, k = ab = 24.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Speed (km/h)", "Time (h)"],
      columns: [{ top: "40", bottom: "3" }, { top: "60", bottom: "2" }, { top: "120", bottom: "1" }],
      caption:
        "One fixed 120 km trip: the products are 120, 120, 120 — the constant distance. Inverse, with k = ab = 120.",
    } satisfies VisualSpec,
  },
};

export const G8U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Friends split a fixed $60 snack budget: 5 friends → $12 each; 6 friends → $10 each; 10 friends → $6 each; 12 friends → $5 each. Is this relationship directly proportional, inversely proportional, or neither? Give your evidence.",
    answer: "Inversely proportional - the products are constant: 5 × 12 = 6 × 10 = 10 × 6 = 12 × 5 = 60", accept: ["Inversely proportional - the PRODUCTS are constant: 5 × 12 = 6 × 10 = 10 × 6 = 12 × 5 = 60 (the budget), while the quotients (12/5, 10/6, ...) are not. As friends increase, each share shrinks.", "Inversely proportional, k = ab = 60"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Friends", "Share ($)"],
      columns: [{ top: "5", bottom: "12" }, { top: "6", bottom: "10" }, { top: "10", bottom: "6" }, { top: "12", bottom: "5" }],
      caption:
        "Sort with tests, not vibes: run the quotients down the columns, then the products. One of the two tests passes unanimously — and as friends increase, each share shrinks.",
    },
    hints: [
      "Sort with tests, not vibes: run the quotient test, then the product test. One of them passes unanimously.",
      "Table audit: quotients 2.4, 1.67, 0.6, 0.42 collapse row by row; products march 60, 60, 60, 60 without blinking.",
      "A constant product with a shrinking second quantity is the signature of the inverse bin - k = ab = 60.",
    ],
    wrongFeedback: "Run both tests before binning: the quotients collapse (2.4, 1.67, 0.6, 0.42), but the products march 5 x 12 = 6 x 10 = 10 x 6 = 12 x 5 = 60 without changing. A constant product is the inverse signature - inversely proportional, k = ab = 60.",
  },
  {
    n: 2, type: "short",
    question: "Sort each table: (A) x: 2, 4, 6 → y: 3, 6, 9. (B) x: 2, 3, 4 → y: 12, 8, 6. (C) x: 1, 2, 3 → y: 7, 9, 11. Label each DIRECT (give k), INVERSE (give k = ab), or NEITHER, naming the test you used.",
    answer: "(A) Direct, k = 1.5 (B) Inverse, k = ab = 24 (C) Neither", accept: ["(A) Direct - quotients 3/2 = 6/4 = 9/6 = 1.5, so k = 1.5. (B) Inverse - products 2 × 12 = 3 × 8 = 4 × 6 = 24, so k = ab = 24. (C) Neither - quotients 7, 4.5, 11/3 ≈ 3.67 differ AND products 7, 18, 33 differ; it is an additive pattern (+2)."],
    hints: [
      "Two tests, three tables: quotients first, products second. A table passes exactly one test, or none.",
      "For (C), notice the bait: its y-row is beautifully regular (+2 each step) - regularity is not proportionality. Check its products too before binning.",
      "(A) is constant-quotient 1.5; (B) is constant-product 24; (C) fails both tests, which is itself a verdict.",
    ],
    wrongFeedback: "One test at a time, per table. (A) quotients 1.5, 1.5, 1.5 - direct, k = 1.5. (B) products 24, 24, 24 - inverse, k = ab = 24. (C) is the bait: its +2 pattern is orderly, but quotients AND products both change - neither.",
  },
  {
    n: 3, type: "mc",
    question: "Which pair of quantities is inversely proportional?",
    choices: ["Hours worked and pay at a fixed hourly rate", "People sharing one pizza and the size of each person's slice", "A square's side length and its perimeter", "Tickets bought and total cost at a fixed price"], answer: "People sharing one pizza and the size of each person's slice",
    hints: [
      "Inverse means: one up, the other down, product fixed. Test each option's direction of travel.",
      "Three options all grow together (more input, more output - direct). Only one option has a fixed total being divided among more claimants.",
      "The pizza is the fixed product (1 pizza): more people, smaller slices, people × slice = 1.",
    ],
    wrongFeedback: "Inverse means a fixed total shared out: one quantity rises while the other falls, product constant. Pay, perimeter and ticket cost all grow together (direct). Only the pizza has a fixed product - more people, smaller slices, people x slice = 1 pizza.",
  },
  {
    n: 4, type: "short",
    question: "For the inversely proportional pairs (a, b) = (4, 15), (5, 12), (6, 10), state the constant product k = ab. (Recognition only - that single number is the whole task.)",
    answer: "k = ab = 60", accept: ["60 (4 × 15 = 5 × 12 = 6 × 10 = 60)", "60"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["a", "b"],
      columns: [{ top: "4", bottom: "15" }, { top: "5", bottom: "12" }, { top: "6", bottom: "10" }],
      caption:
        "Recognition only: multiply each pair. If the pairs truly belong to one inverse relationship, all three products MUST agree — that agreement is also the verification.",
    },
    hints: [
      "The inverse bin's constant lives in the products - multiply each pair.",
      "If the pairs truly belong to one inverse relationship, all three products MUST agree; that agreement is also your verification.",
      "60, 60, 60 - the constant product, and nothing else is being asked.",
    ],
    wrongFeedback: "The inverse constant lives in the products: multiply each pair - 4 x 15, 5 x 12, 6 x 10. All three give 60, and that agreement is the whole task: k = ab = 60. No quotient or missing value is being asked for.",
  },
  {
    n: 5, type: "short",
    question: "For a 240-page report, a faster printer setting finishes in less time: when the printing speed doubles, the printing time halves. What kind of proportionality connects speed and time here, and what quantity stays constant?",
    answer: "Inverse proportionality - the product speed × time stays constant at 240 pages", accept: ["Inverse proportionality. The product speed × time stays constant - it equals the job size, 240 pages. (Double speed → half time keeps the product unchanged.)"],
    hints: [
      "Translate \"doubles → halves\" into a test: if speed × time is the same at both settings, which bin is it?",
      "The job never changes size: pages = speed × time at EVERY setting, so the product is the invariant.",
      "A constant product with opposite directions of travel is the inverse signature; the constant is the 240 pages themselves.",
    ],
    wrongFeedback: "Translate the doubling-and-halving pattern into the product test: speed x time equals the job size at every setting - 240 pages - so the product never changes. Opposite directions with a constant product is inverse proportionality.",
  },
  {
    n: 6, type: "short",
    question: "y is directly proportional to x with k = 1.25. (a) Find y when x = 8. (b) Find x when y = 15.",
    answer: "(a) y = 10 (b) x = 12", accept: ["(a) y = 1.25 × 8 = 10. (b) x = 15 ÷ 1.25 = 12.", "10; 12"],
    visual: {
      kind: "doubleLine",
      top: { label: "x", max: 12, marks: [{ value: 8, text: "8" }] },
      bottom: { label: "y", max: 15, marks: [{ value: 10, text: "10" }] },
      caption:
        "Under k = 1.25 the pair (8, 10) is aligned. Check part (b) on the same alignment: the recovered x, multiplied by 1.25, must regenerate its y.",
    },
    hints: [
      "Two directions of the same constant: multiply to get y, divide to recover x.",
      "Double number line check for (b): if 8 maps to 10 under k = 1.25, then 12 maps to 15 (12 × 1.25) - the recovered x should re-generate the given y.",
      "1.25 × 8 = 10 and 15 ÷ 1.25 = 12, and 12 × 1.25 = 15 closes the audit.",
    ],
    wrongFeedback: "Two directions of one constant: (a) multiply, y = 1.25 x 8 = 10. (b) divide to run it backwards, x = 15 / 1.25 = 12. Check the recovery: 12 x 1.25 = 15 - if your (b) does not regenerate the given y, the direction flipped.",
  },
  {
    n: 7, type: "mc",
    question: "A straight line through (0, 0) and (6, 4) graphs a proportional relationship. Its k (as slope) is:",
    choices: ["1.5", "0.6", "2/3", "24"], answer: "2/3",
    visual: {
      kind: "graph",
      xRange: [0, 7], yRange: [0, 5], xStep: 1, yStep: 1,
      lines: [{ p1: [0, 0], p2: [6, 4], tone: "a" }],
      points: [{ at: [6, 4], label: "(6, 4)" }],
      caption:
        "The line from the question: it climbs 4 while running 6 from the origin — slope is rise ÷ run, in that order. The run-over-rise value is the inversion trap among the choices.",
    },
    hints: [
      "Slope = rise ÷ run from the origin point: the coordinates are (run, rise) = (6, 4) in that order.",
      "Watch the inversion trap: 6/4 = 1.5 is run over rise. The line climbs 4 while running 6, a gentle slope below 1.",
      "4 ÷ 6 = 2/3 ≈ 0.667 - note 0.6 is the rounded decoy, not the exact value.",
    ],
    wrongFeedback: "Slope from the origin point is rise / run = 4 / 6 = 2/3. The trap is the inversion 6/4 = 1.5, and 0.6 is just a rounded decoy - 2/3 is the exact value.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On a fixed-distance road trip, Arun records (speed, time) = (50 km/h, 4 h) and (100 km/h, 2 h) and concludes: \"The quotient time/speed changed, so this is not proportional in any way.\" Correct his statement.",
    answer: "Inversely proportional - k = ab = 200", accept: ["Half right, half wrong. It is NOT directly proportional (quotients differ). But it IS inversely proportional: the products are constant - 50 × 4 = 200 and 100 × 2 = 200, with k = ab = 200 (the trip distance in km). Inverse proportionality is a genuine multiplicative relationship; its constant lives in the product, not the quotient.", "Inverse - products constant at 200", "It IS inversely proportional: the products are constant - 50 × 4 = 100 × 2 = 200, so k = ab = 200"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Speed (km/h)", "Time (h)"],
      columns: [{ top: "50", bottom: "4" }, { top: "100", bottom: "2" }],
      caption:
        "Arun ran one test and stopped. Line the products up beside his quotients: the quotients differ — and the products are identical. One test fails; the other passes unanimously.",
    },
    hints: [
      "Arun ran one test and stopped. Which test did he skip - and what does it compute for his two pairs?",
      "Line up the products beside the quotients: quotients 0.08 and 0.02 (different), products 200 and 200 (identical). One test fails, one passes unanimously.",
      "\"Not directly proportional\" is the correct half; a constant product of 200 earns the relationship its inverse classification and its k.",
    ],
    wrongFeedback: "Arun ran only half the clinic. The quotients do change, so it is not DIRECTLY proportional - but the products agree: 50 x 4 = 100 x 2 = 200. A constant product means inversely proportional, with k = ab = 200.",
  },
  {
    n: 9, type: "short",
    question: "A scale drawing uses k = 1/20 (drawing length = (1/20) × actual length). (a) A wall is 460 cm long in reality. How long is it on the drawing? (b) A door is 4.5 cm on the drawing. How tall is the real door?",
    answer: "(a) 23 cm (b) 90 cm", accept: ["(a) 460 × (1/20) = 23 cm. (b) 4.5 ÷ (1/20) = 4.5 × 20 = 90 cm.", "23 cm; 90 cm"],
    visual: {
      kind: "doubleLine",
      top: { label: "Actual (cm)", max: 460, marks: [{ value: 20, text: "20", emphasis: true }, { value: 460, text: "460" }] },
      bottom: { label: "Drawing (cm)", max: 23, marks: [{ value: 1, text: "1", emphasis: true }] },
      caption:
        "The scale's unit pair emphasized: 20 cm actual ↔ 1 cm drawing. The wall's 460 actual is 23 unit-jumps forward; the door runs the alignment backward, 4.5 drawing-units times 20.",
    },
    hints: [
      "k < 1 shrinks. Part (a) applies k forward (multiply); part (b) runs it backward (divide by k - equivalently multiply by its reciprocal, 20).",
      "Double number line with the unit pair (20 cm actual ↔ 1 cm drawing): 460 actual is 23 unit-jumps; the door's 4.5 drawing-units are 4.5 × 20 actual centimetres.",
      "Forward: 460/20 = 23. Backward: 4.5 × 20 = 90 - and the audit is that 90 × (1/20) = 4.5 ✓.",
    ],
    wrongFeedback: "Keep the directions straight: (a) applies k forward - 460 x (1/20) = 23 cm on the drawing. (b) runs k backwards - divide by 1/20, i.e. multiply by 20: 4.5 x 20 = 90 cm in reality. Audit: 90 x (1/20) = 4.5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Decide and defend. Table A (juice cans bought, total cost): (6, $9), (10, $15), (14, $21). Table B (campers sharing one fixed crate of 48 cans, cans per camper): (6, 8), (8, 6), (12, 4). For EACH table: directly proportional (give k), inversely proportional (give k = ab), or neither - show the test that decides it.",
    answer: "Table A: directly proportional, k = 1.5. Table B: inversely proportional, k = ab = 48", accept: ["Table A: DIRECTLY proportional, k = 1.5 ($ per can) - quotients 9/6 = 15/10 = 21/14 = 1.5 in every row. Table B: INVERSELY proportional, k = ab = 48 (cans) - products 6 × 8 = 8 × 6 = 12 × 4 = 48 in every row (and its quotients 8/6, 6/8, 4/12 are not constant, ruling out direct).", "A direct, k = 1.5; B inverse, k = ab = 48"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Cans bought", "Total cost ($)"],
      columns: [{ top: "6", bottom: "9" }, { top: "10", bottom: "15" }, { top: "14", bottom: "21" }],
      caption:
        "Table A: run both tests — its story is 'pay per can', a quotient with a price tag. Table B's pairs (6, 8), (8, 6), (12, 4) stay in the question: its story is a fixed crate being shared, so predict which test it passes, then confirm.",
    },
    hints: [
      "Run BOTH tests on BOTH tables. Each table passes exactly one - find which.",
      "Table A's story is \"pay per can\" (a quotient with a price tag); Table B's story is \"a fixed crate being shared\" (a product with a fixed total) - let the story predict the test, then let the arithmetic confirm it.",
      "A: 1.5, 1.5, 1.5 - constant quotient. B: 48, 48, 48 - constant product. The deciding computations are the verdict.",
    ],
    wrongFeedback: "Run both tests on both tables. A: quotients 9/6 = 15/10 = 21/14 = 1.5 - directly proportional, k = 1.5. B: products 6 x 8 = 8 x 6 = 12 x 4 = 48 - inversely proportional, k = ab = 48.",
  },
];

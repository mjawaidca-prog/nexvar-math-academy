// Lesson G8U03 L5 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";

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
      "Direct proportionality needs a constant QUOTIENT; here the quotient collapses (6, 2.67, 1.5, 0.67) because the two quantities trade off - what stays constant is the product",
      "Because the numbers involve fractions",
    ],
    answer: "Direct proportionality needs a constant QUOTIENT; here the quotient collapses (6, 2.67, 1.5, 0.67) because the two quantities trade off - what stays constant is the product",
  },
  paired: "One fixed 120 km trip: 40 km/h takes 3 h; 60 km/h takes 2 h; 120 km/h takes 1 h. Direct, inverse, or neither? -> Inverse: products 40 × 3 = 60 × 2 = 120 × 1 = 120 (the constant distance, km), so k = ab = 120.",
  faded:
    "\"Rectangles all have area 36 cm²: widths 3, 4, 6 pair with lengths 12, 9, 6. Products: 3 × 12 = ___, 4 × 9 = ___, 6 × 6 = ___. The pairs are ___________ proportional.\" -> 36; 36; 36; inversely",
};

export const G8U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Friends split a fixed $60 snack budget: 5 friends → $12 each; 6 friends → $10 each; 10 friends → $6 each; 12 friends → $5 each. Is this relationship directly proportional, inversely proportional, or neither? Give your evidence.",
    answer: "Inversely proportional - the products are constant: 5 × 12 = 6 × 10 = 10 × 6 = 12 × 5 = 60", accept: ["Inversely proportional - the PRODUCTS are constant: 5 × 12 = 6 × 10 = 10 × 6 = 12 × 5 = 60 (the budget), while the quotients (12/5, 10/6, ...) are not. As friends increase, each share shrinks.", "Inversely proportional, k = ab = 60"],
    hints: [
      "Sort with tests, not vibes: run the quotient test, then the product test. One of them passes unanimously.",
      "Table audit: quotients 2.4, 1.67, 0.6, 0.42 collapse row by row; products march 60, 60, 60, 60 without blinking.",
      "A constant product with a shrinking second quantity is the signature of the inverse bin - k = ab = 60.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "For the inversely proportional pairs (a, b) = (4, 15), (5, 12), (6, 10), state the constant product k = ab. (Recognition only - that single number is the whole task.)",
    answer: "k = ab = 60", accept: ["60 (4 × 15 = 5 × 12 = 6 × 10 = 60)", "60"],
    hints: [
      "The inverse bin's constant lives in the products - multiply each pair.",
      "If the pairs truly belong to one inverse relationship, all three products MUST agree; that agreement is also your verification.",
      "60, 60, 60 - the constant product, and nothing else is being asked.",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "y is directly proportional to x with k = 1.25. (a) Find y when x = 8. (b) Find x when y = 15.",
    answer: "(a) y = 10 (b) x = 12", accept: ["(a) y = 1.25 × 8 = 10. (b) x = 15 ÷ 1.25 = 12.", "10; 12"],
    hints: [
      "Two directions of the same constant: multiply to get y, divide to recover x.",
      "Double number line check for (b): if 8 maps to 10 under k = 1.25, then 12 maps to 15 (12 × 1.25) - the recovered x should re-generate the given y.",
      "1.25 × 8 = 10 and 15 ÷ 1.25 = 12, and 12 × 1.25 = 15 closes the audit.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "A straight line through (0, 0) and (6, 4) graphs a proportional relationship. Its k (as slope) is:",
    choices: ["1.5", "0.6", "2/3", "24"], answer: "2/3",
    hints: [
      "Slope = rise ÷ run from the origin point: the coordinates are (run, rise) = (6, 4) in that order.",
      "Watch the inversion trap: 6/4 = 1.5 is run over rise. The line climbs 4 while running 6, a gentle slope below 1.",
      "4 ÷ 6 = 2/3 ≈ 0.667 - note 0.6 is the rounded decoy, not the exact value.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On a fixed-distance road trip, Arun records (speed, time) = (50 km/h, 4 h) and (100 km/h, 2 h) and concludes: \"The quotient time/speed changed, so this is not proportional in any way.\" Correct his statement.",
    answer: "It IS inversely proportional: the products are constant - 50 × 4 = 100 × 2 = 200, so k = ab = 200", accept: ["Half right, half wrong. It is NOT directly proportional (quotients differ). But it IS inversely proportional: the products are constant - 50 × 4 = 200 and 100 × 2 = 200, with k = ab = 200 (the trip distance in km). Inverse proportionality is a genuine multiplicative relationship; its constant lives in the product, not the quotient."],
    hints: [
      "Arun ran one test and stopped. Which test did he skip - and what does it compute for his two pairs?",
      "Line up the products beside the quotients: quotients 0.08 and 0.02 (different), products 200 and 200 (identical). One test fails, one passes unanimously.",
      "\"Not directly proportional\" is the correct half; a constant product of 200 earns the relationship its inverse classification and its k.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A scale drawing uses k = 1/20 (drawing length = (1/20) × actual length). (a) A wall is 460 cm long in reality. How long is it on the drawing? (b) A door is 4.5 cm on the drawing. How tall is the real door?",
    answer: "(a) 23 cm (b) 90 cm", accept: ["(a) 460 × (1/20) = 23 cm. (b) 4.5 ÷ (1/20) = 4.5 × 20 = 90 cm.", "23 cm; 90 cm"],
    hints: [
      "k < 1 shrinks. Part (a) applies k forward (multiply); part (b) runs it backward (divide by k - equivalently multiply by its reciprocal, 20).",
      "Double number line with the unit pair (20 cm actual ↔ 1 cm drawing): 460 actual is 23 unit-jumps; the door's 4.5 drawing-units are 4.5 × 20 actual centimetres.",
      "Forward: 460/20 = 23. Backward: 4.5 × 20 = 90 - and the audit is that 90 × (1/20) = 4.5 ✓.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Decide and defend. Table A (juice cans bought, total cost): (6, $9), (10, $15), (14, $21). Table B (campers sharing one fixed crate of 48 cans, cans per camper): (6, 8), (8, 6), (12, 4). For EACH table: directly proportional (give k), inversely proportional (give k = ab), or neither - show the test that decides it.",
    answer: "Table A: directly proportional, k = 1.5. Table B: inversely proportional, k = ab = 48", accept: ["Table A: DIRECTLY proportional, k = 1.5 ($ per can) - quotients 9/6 = 15/10 = 21/14 = 1.5 in every row. Table B: INVERSELY proportional, k = ab = 48 (cans) - products 6 × 8 = 8 × 6 = 12 × 4 = 48 in every row (and its quotients 8/6, 6/8, 4/12 are not constant, ruling out direct)."],
    hints: [
      "Run BOTH tests on BOTH tables. Each table passes exactly one - find which.",
      "Table A's story is \"pay per can\" (a quotient with a price tag); Table B's story is \"a fixed crate being shared\" (a product with a fixed total) - let the story predict the test, then let the arithmetic confirm it.",
      "A: 1.5, 1.5, 1.5 - constant quotient. B: 48, 48, 48 - constant product. The deciding computations are the verdict.",
    ],
  },
];

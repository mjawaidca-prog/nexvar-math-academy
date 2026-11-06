// Lesson G8U05 L5 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U05L5_GOAL =
  "I can build an equation from a real situation - choosing the variable, translating the story into symbols - and solve any equation this unit covers (rational coefficients, conversions, parentheses, variables on both sides), verifying every solution by substitution and interpreting the answer back in the situation.";

export const G8U05L5_VOCAB = [
  { term: "Model", def: "(verb) to translate a situation into an equation: deciding what the variable stands for and what equality the situation claims." },
  { term: "Consecutive integers", def: "integers that follow one another: n, n + 1, n + 2, ..." },
  { term: "Interpret", def: "to state the solution back in the situation's language, with units: not \"x = 5\" but \"the job takes 5 hours.\"" },
];

export const G8U05L5_TEACHING = {
  workedExample:
    "A plumber charges a $45 call-out fee plus $60 per hour. An electrician charges a $25 call-out fee plus $70 per hour. For what job length do the two tradespeople cost exactly the same? Step 1: Model: let h be the job length in hours. Plumber's cost: 45 + 60h. Electrician's cost: 25 + 70h. The situation claims these are equal: 45 + 60h = 25 + 70h. Step 2: Collect: subtract 60h from both sides -> 45 = 25 + 10h. Subtract 25: 20 = 10h. Step 3: h = 2. Step 4: Verify AND interpret: plumber 45 + 60(2) = $165; electrician 25 + 70(2) = $165. Interpretation: for a 2-hour job, both charge $165.",
  selfExplanation: {
    prompt: "Why does the model put 45 + 60h on one side and 25 + 70h on the other, rather than adding all four numbers together?",
    choices: [
      "Because the equation claims the two total costs are equal - each side is one tradesperson's complete price",
      "Because equations need two terms per side",
      "Because each fee must be paid separately, so the numbers can never be combined",
    ],
    answer: "Because the equation claims the two total costs are equal - each side is one tradesperson's complete price",
  },
  paired: "Two water tanks: Tank A starts with 30 L and fills at 4 L/min; Tank B starts with 10 L and fills at 6 L/min. When do they hold the same amount? -> 30 + 4t = 10 + 6t -> 20 = 2t -> t = 10 min (check: 30 + 40 = 70 L and 10 + 60 = 70 L)",
  faded:
    "\"45 + 60h = 25 + 70h: subtract 60h and then 25 from both sides to reach 20 = 10h, so h = ___\" -> 2",
  visuals: {
    paired: {
      kind: "balance",
      left: { groups: [{ count: 30 }, { boxes: 4, boxLabel: "t" }], label: "30 + 4t" },
      right: { groups: [{ count: 10 }, { boxes: 6, boxLabel: "t" }], label: "10 + 6t" },
      caption:
        "Tank A starts ahead — 30 loose units against 10 — but Tank B's pile of t-boxes is bigger. Unload 4t from both pans and 10 units from both: the pans meet at t = 10 minutes, 70 L each.",
    } satisfies VisualSpec,
  },
};

export const G8U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve (2/5)x + 3 = 11.",
    answer: "x = 20",
    hints: [
      "Undo the +3 first - what remains?",
      "(2/5)x = 8. Multiply both sides by 5: 2x = 40.",
      "x = 20. Verify: (2/5)(20) + 3 = 8 + 3 = 11.",
    ],
    wrongFeedback: "Undo the +3 first: (2/5)x = 8. Then multiply both sides by 5: 2x = 40, so x = 20. Check: (2/5)(20) + 3 = 11.",
  },
  {
    n: 2, type: "short",
    question: "Solve 4(x - 1) = 2x + 6.",
    answer: "x = 5",
    hints: [
      "Expand the left side first - what does it become?",
      "4x - 4 = 2x + 6. Subtract 2x from both sides: 2x - 4 = 6, so 2x = 10.",
      "x = 5. Verify: 4(5 - 1) = 16 and 2(5) + 6 = 16.",
    ],
    wrongFeedback: "Expand first: 4x - 4 = 2x + 6. Collect: 2x = 10, so x = 5. Check both sides: 4(5 - 1) = 16 and 2(5) + 6 = 16.",
  },
  {
    n: 3, type: "mc",
    question: "A number increased by half of itself equals 18. Which equation models this, and what is the number?",
    choices: ["x + 2x = 18; x = 6", "x + (1/2)x = 18; x = 12", "(1/2)x = 18; x = 36", "x + 18 = (1/2)x; x = -36"], answer: "x + (1/2)x = 18; x = 12",
    hints: [
      "\"Half of itself\" is (1/2)x, and \"increased by\" adds it to the number itself - which option says exactly that?",
      "The second option: x + (1/2)x = 18. Solve by converting (x2): 2x + x = 36, so 3x = 36.",
      "x = 12. Verify: 12 + 6 = 18.",
    ],
    wrongFeedback: "\"Half of itself\" is (1/2)x added to the number itself: x + (1/2)x = 18. Convert (multiply by 2): 3x = 36, so x = 12. Check: 12 + 6 = 18.",
  },
  {
    n: 4, type: "short",
    question: "A taxi charges a $4.50 flag-fall plus $1.75 per kilometre. A ride costs exactly $15.00. How many kilometres was the ride?",
    answer: "6 km", accept: ["k = 6", "6 kilometres"],
    hints: [
      "Build the equation: flag-fall + (per-km rate x k) = total.",
      "4.50 + 1.75k = 15.00, so 1.75k = 10.50. Convert to integers (x100): 175k = 1050.",
      "k = 6 km. Verify: 1.75 x 6 = 10.50, and 10.50 + 4.50 = 15.00.",
    ],
    wrongFeedback: "Model first: 4.50 + 1.75k = 15.00, so 1.75k = 10.50 and k = 6 km. Check: 1.75 x 6 = 10.50, and 10.50 + 4.50 = 15.00.",
  },
  {
    n: 5, type: "short",
    question: "Two consecutive integers add up to 35. Find both integers.",
    answer: "17 and 18", accept: ["n = 17 and n + 1 = 18"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "n" }, { boxes: 1, boxLabel: "n" }, { count: 1 }], label: "n + (n + 1)" },
      right: { groups: [{ count: 35 }], label: "35" },
      caption:
        "The two integers on one pan: an n-box, then the next integer — the same n-box with 1 loose unit riding with it — balancing 35. Collect the two boxes first; the smaller integer is what one box holds.",
    },
    hints: [
      "Let n be the smaller integer. What expression stands for the next consecutive integer?",
      "n + (n + 1) = 35, so 2n + 1 = 35 and 2n = 34.",
      "n = 17; the integers are 17 and 18. Verify: 17 + 18 = 35.",
    ],
    wrongFeedback: "Let the smaller integer be n; the next one is n + 1. n + (n + 1) = 35 gives 2n = 34, so n = 17 - the integers are 17 and 18.",
  },
  {
    n: 6, type: "short",
    question: "Solve (5/6)x - (1/3)x = 7.",
    answer: "x = 14",
    hints: [
      "Two fractional x-terms: convert the whole equation first - multiply every term by 6.",
      "5x - 2x = 42, so 3x = 42.",
      "x = 14. Verify: (5/6)(14) - (1/3)(14) = 70/6 - 28/6 = 42/6 = 7.",
    ],
    wrongFeedback: "Convert the whole equation (multiply by 6): 5x - 2x = 42, so 3x = 42 and x = 14. Check: 70/6 - 28/6 = 7.",
  },
  {
    n: 7, type: "short",
    question: "Solve 3(2x - 5) = 27.",
    answer: "x = 7",
    hints: [
      "Package-first is cleanest here: divide both sides by 3 - what remains inside the package?",
      "2x - 5 = 9, so 2x = 14.",
      "x = 7. Verify: 3(2(7) - 5) = 3 x 9 = 27.",
    ],
    wrongFeedback: "Package-first is cleanest: divide both sides by 3, so 2x - 5 = 9, then 2x = 14 and x = 7. Check: 3(2(7) - 5) = 27.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben solves 2(x + 4) = x + 13 by expanding to 2x + 4 = x + 13 and finishing with x = 9. Find his error, solve correctly, and verify.",
    answer: "x = 5", accept: ["Ben's expansion multiplied only the x by 2; the +4 must also be doubled: 2(x + 4) = 2x + 8. (His answer fails: 2(9 + 4) = 26, but 9 + 13 = 22.) Correct: 2x + 8 = x + 13, so x = 5. Verification: 2(5 + 4) = 18 and 5 + 13 = 18.", "Ben forgot to double the +4; correct expansion 2x + 8 gives x = 5"],
    hints: [
      "Substitute Ben's x = 9 into the ORIGINAL equation and compute each side separately.",
      "Left: 2 x 13 = 26; right: 22. Not equal - and the first line is where it broke: expanding 2(x + 4) stamps the 2 onto BOTH terms, giving 2x + 8.",
      "2x + 8 = x + 13, so x = 5. Verify: 18 = 18.",
    ],
    wrongFeedback: "Ben stamped the 2 onto the x but not onto the +4 - an expansion misses no term inside the package. Correct expansion: 2x + 8 = x + 13, so x = 5. His x = 9 fails (26 ≠ 22); x = 5 gives 18 on both sides.",
  },
  {
    n: 9, type: "short",
    question: "A rectangle has length (2x + 3) cm and width x cm. Its perimeter is 36 cm. Find x, and state the rectangle's dimensions.",
    answer: "x = 5; the rectangle is 5 cm by 13 cm", accept: ["x = 5 cm; length 13 cm, width 5 cm", "5 cm by 13 cm"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 8, h: 5, sideLabels: ["2x + 3 cm", "x cm", "2x + 3 cm", "x cm"], label: "the rectangle — perimeter 36 cm" }],
      caption:
        "The walk around this rectangle is the perimeter, 36 cm: the long sides carry the expression 2x + 3 and the short sides carry x. Write the walk as an equation — the drawing is not to scale; the labels carry the measures.",
    },
    hints: [
      "Perimeter is 2(length + width). Substitute the given expressions into that claim.",
      "2((2x + 3) + x) = 36, so 2(3x + 3) = 36. Divide by 2: 3x + 3 = 18, so 3x = 15.",
      "x = 5 cm; length = 2(5) + 3 = 13 cm. Verify in the situation: 2(13 + 5) = 36.",
    ],
    wrongFeedback: "Perimeter is 2(length + width): 2((2x + 3) + x) = 36, so 3x + 3 = 18 and x = 5. The width is 5 cm and the length is 2(5) + 3 = 13 cm. Check: 2(13 + 5) = 36.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (1/3)x + 5 = (1/2)x + 2. It is given that substituting x = 18 gives (1/3)(18) + 5 = 11 on the left and (1/2)(18) + 2 = 11 on the right.",
    answer: "x = 18", accept: ["x = 18. Convert (x6): 2x + 30 = 3x + 12; collect (subtract 2x): 30 = x + 12; so x = 18. Verification: left (1/3)(18) + 5 = 6 + 5 = 11; right (1/2)(18) + 2 = 9 + 2 = 11."],
    hints: [
      "Denominators 3 and 2: convert first - multiply every term by their LCM, 6.",
      "2x + 30 = 3x + 12. Subtract 2x from both sides: 30 = x + 12.",
      "x = 18. Verify in the ORIGINAL: 11 = 11.",
    ],
    wrongFeedback: "Denominators 3 and 2 - convert first with their LCM, 6: 2x + 30 = 3x + 12. Collect: 30 = x + 12, so x = 18. Verify in the original: both sides give 11.",
  },
];

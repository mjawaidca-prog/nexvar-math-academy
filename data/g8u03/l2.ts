// Lesson G8U03 L2 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U03L2_GOAL =
  "I can find the constant of proportionality k = a/b for a proportional relationship, use it to generate equivalent ratios and fill in missing quantities, and explain why k must be identical in every row - with k allowed to be a decimal, a fraction, or less than 1.";

export const G8U03L2_VOCAB = [
  { term: "Constant of proportionality (k)", def: "the fixed multiple relating two directly proportional quantities: if a = k·b in every row, that multiplier k is the constant of proportionality, and k = a/b." },
  { term: "Directly proportional", def: "two quantities are directly proportional when one is always the same multiple of the other: as one grows, the other grows by the same factor." },
  { term: "Equivalent ratios", def: "ratios with the same value and the same k: 8 : 2, 12 : 3, and 20 : 5 are equivalent because each gives k = 4." },
];

export const G8U03L2_TEACHING = {
  workedExample:
    "Juice is mixed from syrup: 2 cups of syrup make 8 cups of juice; 3 cups of syrup make 12 cups of juice. Juice j is directly proportional to syrup s. Step 1: Name the direction - juice in terms of syrup: j = k·s. Find k from the first row: k = j/s = 8/2 = 4. Step 2: Audit k on the second row: 12/3 = 4. Same value. That sameness is not a coincidence - it IS the proportionality. k is called CONSTANT because every equivalent ratio returns it. Step 3: Use k both ways the curriculum asks. Generate an equivalent ratio: s = 5 → j = 4 × 5 = 20. Find a missing quantity: j = 28 → s = 28 ÷ 4 = 7. Say it plainly: k = a/b is a division you can run on ANY row - and a relationship only earns the name \"proportional\" when every row returns the same k.",
  selfExplanation: {
    prompt: "Why must k come out identical for the rows (2, 8) and (3, 12)?",
    choices: [
      "Because equivalent ratios are the same comparison scaled, and scaling both quantities by the same factor leaves their quotient a/b unchanged",
      "Because the table was designed that way",
      "Because scaling a ratio up adds the same amount to both quantities, which preserves the quotient",
    ],
    answer: "Because equivalent ratios are the same comparison scaled, and scaling both quantities by the same factor leaves their quotient a/b unchanged",
  },
  paired: "y is directly proportional to x, with (x, y) = (5, 15) and (9, 27). Find k, then find y when x = 12. -> k = 15/5 = 3 (check: 27/9 = 3 ✓); y = 3 × 12 = 36.",
  faded:
    "\"w = k·t, and when t = 4, w = 10. So k = 10 ÷ ___ = ___.\" -> 4; 2.5",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Syrup (cups)", "Juice (cups)"],
      columns: [{ top: "2", bottom: "8" }, { top: "3", bottom: "12" }, { top: "5", bottom: "20" }],
      caption:
        "k = juice ÷ syrup on any row: 8/2 = 4 and 12/3 = 4 — the sameness IS the proportionality. The third column uses k forward: 4 × 5 = 20.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "5", bottom: "15" }, { top: "9", bottom: "27" }, { top: "12", bottom: "?" }],
      highlightCol: 2,
      caption:
        "Audit k on both given columns first — 15/5 and 27/9 must agree — then use it in the ? column: y is that constant times 12.",
    } satisfies VisualSpec,
  },
};

export const G8U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In the table x: 2, 6, 10 → y: 6, 18, 30, y is directly proportional to x. Find k (with k = y/x), then find y when x = 7.",
    answer: "k = 3; y = 21", accept: ["k = 3 (6/2 = 18/6 = 30/10 = 3); y = 3 × 7 = 21", "3; 21"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "2", bottom: "6" }, { top: "6", bottom: "18" }, { top: "10", bottom: "30" }, { top: "7", bottom: "?" }],
      highlightCol: 3,
      caption:
        "Run k = y/x down the given columns — each y is its x times one fixed multiplier. That multiplier, applied to 7, fills the ? column.",
    },
    hints: [
      "Run k = y/x on two different rows - do they agree?",
      "In the ratio table, each y is the x in its column times one fixed multiplier; spot it in the first column and audit it in the third.",
      "All three quotients equal 3, and 3 × 7 completes the pattern.",
    ],
    wrongFeedback: "k comes from dividing, and it must agree on every row: 6/2 = 18/6 = 30/10 = 3. If your rows disagreed, the table would not be proportional at all. Then y = 3 x 7 = 21.",
  },
  {
    n: 2, type: "short",
    question: "Determine k for the ratio a : b = 12 : 8, where a is directly proportional to b (k = a/b).",
    answer: "k = 1.5", accept: ["k = 12/8 = 1.5", "1.5"],
    visual: {
      kind: "doubleLine",
      top: { label: "b", max: 8, marks: [{ value: 8, text: "8" }] },
      bottom: { label: "a", max: 12, marks: [{ value: 12, text: "12" }] },
      caption:
        "The pair aligned: b = 8 maps to a = 12. The scale of that map is one number — find it by dividing the images, a ÷ b.",
    },
    hints: [
      "k is a division: which quantity is divided by which, given the stated direction?",
      "On the double number line, b = 8 maps to a = 12 - the scale of that map is one number; find it by dividing the images.",
      "12 ÷ 8 = 1.5 - a decimal k is allowed and expected here.",
    ],
    wrongFeedback: "Mind the direction: k = a/b with a = 12 and b = 8, so k = 12 / 8 = 1.5. The flipped division, 8/12, answers the reverse question (b in terms of a) - and a decimal k is perfectly legal.",
  },
  {
    n: 3, type: "mc",
    question: "A relationship has k = 0.25 with y = k·x. Which table fits?",
    choices: ["x = 2 → y = 8", "x = 4 → y = 1", "x = 3 → y = 12", "x = 8 → y = 32"], answer: "x = 4 → y = 1",
    hints: [
      "Substitute each option's x into y = 0.25x and compare with its y.",
      "k = 0.25 shrinks: y should be a QUARTER of x. Three options show y LARGER than x - they belong to k = 4.",
      "Only 1 = 0.25 × 4 satisfies the equation.",
    ],
    wrongFeedback: "A k of 0.25 shrinks: y should come out a quarter of x. Three options show y LARGER than x - those belong to k = 4, the reciprocal. Only x = 4 giving y = 1 satisfies y = 0.25x.",
  },
  {
    n: 4, type: "short",
    question: "Generate two equivalent ratios with k = 5 (a = 5b), starting from b = 3 and b = 6. Write each as a : b.",
    answer: "15 : 3 and 30 : 6", accept: ["15:3 and 30:6"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["b", "a"],
      columns: [{ top: "3", bottom: "?" }, { top: "6", bottom: "?" }],
      caption:
        "Generate, don't solve: with k = 5 in the header, each a is 5 × its b. Fill both ? cells with the multiplier.",
    },
    hints: [
      "\"Generate\" means apply the multiplier: a = 5 × b for each given b.",
      "Ratio table with the b row 3, 6 - the a row is the b row scaled by the constant in the unit header, 5.",
      "5 × 3 = 15 and 5 × 6 = 30, written in a : b order.",
    ],
    wrongFeedback: "Generate means apply the multiplier to each given b: a = 5 x 3 = 15 and a = 5 x 6 = 30. Keep the order a : b as you write them - 15 : 3 and 30 : 6 - since swapping the sides changes the ratio.",
  },
  {
    n: 5, type: "short",
    question: "A bakery's flour use is proportional to its loaves: 9 loaves need 6 cups of flour. (a) Find k for flour in terms of loaves. (b) How much flour do 15 loaves need?",
    answer: "(a) k = 2/3 cup per loaf (b) 10 cups", accept: ["(a) k = 6/9 = 2/3 cup per loaf. (b) 15 × (2/3) = 10 cups.", "2/3; 10 cups"],
    visual: {
      kind: "doubleLine",
      top: { label: "Loaves", max: 15, marks: [{ value: 1, text: "1", emphasis: true }, { value: 9, text: "9" }] },
      bottom: { label: "Flour (cups)", max: 10, marks: [{ value: 0.667, text: "2/3", emphasis: true }, { value: 6, text: "6" }] },
      caption:
        "The pair (9 loaves, 6 cups) shrinks to the emphasized unit pair (1 loaf, 2/3 cup) — that unit pair IS k, a fraction less than 1. Scale it up to 15 loaves.",
    },
    hints: [
      "Direction check: flour = k × loaves, so k = flour ÷ loaves - a fraction less than 1 is fine.",
      "Double number line: (9 loaves, 6 cups) shrinks to the unit pair (1 loaf, 2/3 cup); scale that pair up to 15.",
      "k = 2/3, and 15 × 2/3 = 30/3 = 10 cups.",
    ],
    wrongFeedback: "Direction first: flour = k x loaves, so k = 6 / 9 = 2/3 cup per loaf - a k below 1 is fine. Then 15 loaves need 15 x 2/3 = 10 cups; dividing instead of multiplying would shrink the flour while the bakery makes MORE loaves.",
  },
  {
    n: 6, type: "short",
    question: "Given k = 7 with m = 7n, find m when n = 0.5.",
    answer: "m = 3.5", accept: ["m = 7 × 0.5 = 3.5", "3.5"],
    hints: [
      "k is a multiplier, not a count - it works on decimal inputs too. Substitute n = 0.5 into m = 7n.",
      "On the number line, 7 × 0.5 is half of 7 - locate 3.5 between 3 and 4.",
      "Seven halves make 3.5; the multiplication is exact, no rounding involved.",
    ],
    wrongFeedback: "Substitute, don't count: m = 7n with n = 0.5 gives m = 7 x 0.5 = 3.5. A decimal input is allowed - k is a multiplier, and seven halves make exactly 3.5.",
  },
  {
    n: 7, type: "mc",
    question: "Which ratio has k = 4/5 (with k = a/b)?",
    choices: ["8 : 5", "5 : 8", "16 : 20", "20 : 16"], answer: "16 : 20",
    hints: [
      "Compute a/b for each option - you want the one equal to 0.8.",
      "Note the distractors: one option is the reciprocal 5/4 (20 : 16), one is 8/5 = 1.6 (8 : 5), one is 5/8 = 0.625 (5 : 8).",
      "16/20 simplifies to 4/5 - equivalent ratios keep the same k, simplified or not.",
    ],
    wrongFeedback: "Compute a/b for each option and hunt for 0.8. The decoys are the reciprocal 20 : 16 = 5/4 and the neighbours 8 : 5 and 5 : 8. Only 16 : 20 reduces to 4/5 - equivalent ratios keep the same k.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the table x: 2, 4, 6 → y: 10, 18, 26, Dana says: \"The constant of proportionality is 5, because 10 ÷ 2 = 5 - so y = 5x.\" Find her error and give the correct verdict on the table.",
    answer: "Not proportional - Dana checked only the first row; the quotients 5, 4.5, 4.33 differ, so there is NO constant of proportionality", accept: ["Dana checked only the first row. k must survive EVERY row: 18 ÷ 4 = 4.5 ≠ 5 and 26 ÷ 6 = 13/3 ≈ 4.33 ≠ 5. The quotients differ, so there is NO constant of proportionality - the table is not proportional. (Its pattern is additive: y grows by 8 while x grows by 2.)"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "2", bottom: "10" }, { top: "4", bottom: "18" }, { top: "6", bottom: "26" }],
      caption:
        "Dana's table, all three columns: a true constant makes every column the same stretch. Compare the stretches column by column — 5, then 4.5, then about 4.33. A constant that changes is not a constant.",
    },
    hints: [
      "Audit her claim: run k = y/x on rows two and three.",
      "In the ratio table, a true constant makes every column the same stretch; here the stretch shrinks from column to column - compare 5, 4.5, 4.33.",
      "A constant that changes is not a constant: rows 2 and 3 convict the table, whatever row 1 says.",
    ],
    wrongFeedback: "One row cannot crown a constant. Dana's k = 5 comes from row 1 only; rows 2 and 3 return 18/4 = 4.5 and 26/6 ≈ 4.33. The quotients differ, so the table is not proportional and has no constant of proportionality.",
  },
  {
    n: 9, type: "short",
    question: "Express k = 6/4 in two other forms: as a decimal, and as a ratio in lowest terms.",
    answer: "1.5; 3 : 2", accept: ["1.5 and 3:2"],
    hints: [
      "Decimal: divide 6 by 4. Ratio: reduce 6 : 4 by the common factor 2.",
      "The three costumes - fraction 6/4, decimal, ratio - must all name the same comparison; check the decimal against the ratio by dividing 3 by 2.",
      "6 ÷ 4 = 1.5 and 6 : 4 = 3 : 2, and 3 ÷ 2 = 1.5 closes the loop.",
    ],
    wrongFeedback: "Both forms name the same number: 6 / 4 = 1.5 as a decimal, and 6 : 4 reduced by the common factor 2 is 3 : 2. Check the loop closes: 3 / 2 = 1.5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A proportional relationship contains the pairs (x, y) = (6, 33) and (10, 55). (a) Find k, verifying it on both pairs. (b) Find y when x = 4. (c) Find x when y = 88.",
    answer: "(a) k = 5.5 (b) y = 22 (c) x = 16", accept: ["(a) k = 33/6 = 5.5, verified: 55/10 = 5.5 (b) y = 5.5 × 4 = 22 (c) x = 88 ÷ 5.5 = 16", "5.5; 22; 16"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "6", bottom: "33" }, { top: "10", bottom: "55" }, { top: "4", bottom: "?" }, { top: "?", bottom: "88" }],
      highlightCol: 2,
      caption:
        "One pair proposes k; the second pair is the audit — both quotients must agree before k is used anywhere. Then the ? columns run k in both directions: multiply to grow y, divide to recover x.",
    },
    hints: [
      "One pair gives a candidate k; the second pair is the audit - run both before using k anywhere.",
      "Parts (b) and (c) are the two directions of using k: multiply to grow y from x; divide to recover x from y. Picture both on the double number line.",
      "Both quotients are 11/2 = 5.5; then 5.5 × 4 = 22 and 88 ÷ 5.5 = 16 (check: 5.5 × 16 = 88 ✓).",
    ],
    wrongFeedback: "Audit k on both pairs before you use it: 33/6 = 5.5 and 55/10 = 5.5 agree, so k = 5.5. Then multiply for (b): y = 5.5 x 4 = 22, and divide for (c): x = 88 / 5.5 = 16.",
  },
];

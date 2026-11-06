// Lesson G8U01 L5 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L5)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U01L5_GOAL =
  "I can multiply and divide any two fractions or mixed numbers - positive or negative - using the area model for multiplication and reciprocal reasoning for division, and I can say WHY the procedures work.";

export const G8U01L5_VOCAB = [
  { term: "Reciprocal", def: "the fraction flipped so the product is 1: the reciprocal of 2/5 is 5/2, and 2/5 x 5/2 = 1 (review from L4, now the engine of division)." },
  { term: "Area model", def: "multiplication drawn as a rectangle: a 2/3-by-4/5 rectangle inside a unit square has area 8/15 - the grid shows WHY numerators multiply and denominators multiply." },
  { term: "Simplest form", def: "a fraction whose numerator and denominator share no common factor (review); cancelling a common factor BEFORE multiplying keeps numbers small." },
];

export const G8U01L5_TEACHING = {
  workedExample:
    "2/3 x 4/5. Step 1: Draw the unit square. Cut it vertically into 3 equal columns and shade 2 of them (2/3 of the width). Cut it horizontally into 5 equal rows and shade 4 of them (4/5 of the height). The overlap - the part shaded twice - is a rectangle of 2 columns by 4 rows. Step 2: Count: the whole square is 3 x 5 = 15 small cells; the overlap is 2 x 4 = 8 cells. So 2/3 x 4/5 = 8/15. The procedure \"multiply numerators, multiply denominators\" is just this counting, written down. Step 3: Signs ride along separately (L3): a negative factor flips the sign of the area, and cancelling common factors first (divide a numerator and a denominator by the same number) keeps the arithmetic small - it never changes the value.",
  selfExplanation: {
    prompt: "In the area model for 2/3 x 4/5, why is the denominator of the answer 15?",
    choices: [
      "The square is cut into 3 columns and 5 rows, making 15 equal cells - the denominator counts all the cells",
      "Denominators are added when multiplying, 3 + 5 = 8, then adjusted",
      "Because 15 is the least common multiple of 3 and 5, and multiplication uses the LCM as its denominator",
    ],
    answer: "The square is cut into 3 columns and 5 rows, making 15 equal cells - the denominator counts all the cells",
  },
  paired: "-3/4 x 2/9 -> different signs -> negative; cancel 3 with 9 first: -1/4 x 2/3 = -1/6",
  faded:
    "\"5/6 x 3/10: cancel 3 with 6 and 5 with 10 first - the product becomes 1/2 x 1/2 = ___.\" -> 1/4",
};

export const G8U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "3/5 x 2/7 = ___",
    answer: "6/35",
    hints: [
      "Both positive - sign settled. What does the area grid look like: how many columns, how many rows?",
      "The overlap is 3 x 2 cells out of 5 x 7 cells in the whole square.",
      "Multiply numerators together and denominators together; 6 and 35 share no common factor.",
    ],
    wrongFeedback:
      "Multiply straight across: numerators 3 x 2 = 6, denominators 5 x 7 = 35 - the area grid has 6 shaded cells out of 35. Adding the denominators (getting /12) is the addition move, not multiplication.",
  },
  {
    n: 2, type: "short",
    question: "-4/9 x 3/8 = ___",
    answer: "-1/6",
    hints: [
      "Sign first: different signs. Then - can anything cancel before you multiply?",
      "Cancel 4 with 8 and 3 with 9 on the area bookkeeping: the product becomes -1/3 x 1/2.",
      "Multiply what remains after cancelling and attach the sign.",
    ],
    wrongFeedback:
      "Different signs, so negative. Cancel before multiplying: 4 with 8 and 3 with 9 leaves -1/3 x 1/2 = -1/6. Multiplying first gives -12/72 - the same value, but it must still simplify to -1/6.",
  },
  {
    n: 3, type: "mc",
    question: "5/6 x (-1/2) = ?",
    choices: ["5/12", "-5/12", "-3/4", "10/6"], answer: "-5/12",
    hints: [
      "Sign: different signs. Magnitude: 5/6 of 1/2 - more or less than 1/2?",
      "Area model: 5 of 6 columns, 1 of 2 rows - the overlap is 5 cells of 12.",
      "(5 x 1)/(6 x 2) with the sign.",
    ],
    wrongFeedback:
      "A has the right size and forgets the sign - different signs give a negative product. D flips the second fraction before multiplying (that is the division move - nobody asked for a reciprocal here). C has the sign but the wrong size: picture the area model, 5 of 6 columns by 1 of 2 rows is 5 cells out of 12, not 3 out of 4. Multiply straight: (5 x 1)/(6 x 2) = 5/12, then attach the negative sign.",
  },
  {
    n: 4, type: "short",
    question: "7/8 / 7/4 = ___",
    answer: "1/2",
    hints: [
      "Read it as measurement: how many 7/4-lengths fit in 7/8? Less than one, clearly - so the quotient is a fraction of 1.",
      "Reciprocal route: flip 7/4 and multiply; the 7s cancel.",
      "7/8 x 4/7 - cancel, then multiply what is left.",
    ],
    wrongFeedback:
      "Division flips the divisor: 7/8 x 4/7. The 7s cancel, leaving 4/8 = 1/2. Multiplying straight across (49/32) runs the multiplication procedure on a division question.",
  },
  {
    n: 5, type: "short",
    question: "A garden plot is 3/4 m wide and 2/3 m long. What is its area?",
    answer: "1/2 m2", accept: ["1/2 m²", "0.5 m2", "0.5 m²"],
    hints: [
      "Area of a rectangle is length x width - area is a multiplication of two fractions here.",
      "Area model: the plot is 3 of 4 columns and 2 of 3 rows of a square metre.",
      "(3 x 2)/(4 x 3), then simplify by the common factor 6.",
    ],
    wrongFeedback:
      "Area is length x width: (3 x 2)/(4 x 3) = 6/12 = 1/2 m2. The plot covers 3 of 4 columns and 2 of 3 rows of the square metre - half of it.",
  },
  {
    n: 6, type: "short",
    question: "1 1/4 x 2 2/5 = ___",
    answer: "3",
    hints: [
      "Mixed numbers multiply cleanly only as improper fractions - convert both first.",
      "1 1/4 = 5/4 and 2 2/5 = 12/5; the 5s cancel across.",
      "Multiply the post-cancellation factors: what whole number results?",
    ],
    wrongFeedback:
      "Convert mixed numbers first: 5/4 x 12/5. The 5s cancel and 12/4 = 3. Multiplying the whole parts and the fraction parts separately misses the cross terms.",
  },
  {
    n: 7, type: "short",
    question: "-2/3 / 4/9 = ___",
    answer: "-3/2 = -1 1/2", accept: ["-1 1/2", "-3/2"],
    hints: [
      "Sign: different signs. Then flip the divisor - what is the reciprocal of 4/9?",
      "-2/3 x 9/4: cancel 2 with 4 and 3 with 9 before multiplying.",
      "After cancelling you have -1 x 3 over 1 x 2 - write it as a mixed number.",
    ],
    wrongFeedback:
      "Different signs, so negative. Flip the divisor and multiply: -2/3 x 9/4; cancel 2 with 4 and 3 with 9 to get -3/2 = -1 1/2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes 2/3 / 4/5 = 8/15: \"Division of fractions - multiply the numerators and multiply the denominators.\" Find Leo's mistake and write the correct quotient.",
    answer: "5/6 (flip the divisor: 2/3 x 5/4 = 5/6)", accept: ["Leo multiplied as if it were a multiplication question; division requires the reciprocal of the divisor. Correct: 2/3 / 4/5 = 2/3 x 5/4 = 10/12 = 5/6. (Check: 5/6 x 4/5 = 20/30 = 2/3 - Leo's 8/15 fails this check: 8/15 x 4/5 = 32/75, not 2/3.)"],
    hints: [
      "Apply L4's check to Leo's answer: multiply 8/15 by the divisor 4/5 - do you get back 2/3?",
      "Division asks \"how many 4/5 in 2/3?\" - less than 1, but Leo's method treats it as multiplication. Which operation undoes the divisor?",
      "Rewrite the division as a multiplication by 5/4, cancel the common factor 2, and multiply what remains.",
    ],
    wrongFeedback:
      "You ran the multiplication procedure on a division question. Division asks how many divisors fit in the dividend - flip the divisor to its reciprocal first, then multiply. Check by multiplying your quotient by the divisor: you must get the dividend back.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 3 3/4 L of juice. It is poured into bottles that each hold 3/4 L. How many full bottles are filled?",
    answer: "5 bottles", accept: ["5"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "3 3/4 L — whole 1", parts: 4, shaded: 4, tone: "a" },
        { label: "whole 2", parts: 4, shaded: 4, tone: "a" },
        { label: "whole 3", parts: 4, shaded: 4, tone: "a" },
        { label: "and 3/4", parts: 4, shaded: 3, tone: "a" },
      ],
      caption:
        "The jug in quarter-litres: 15 quarters in all. Each bottle takes 3 quarters — count how many groups of 3 the bars hold.",
    },
    hints: [
      "\"How many 3/4s in 3 3/4?\" is which operation?",
      "Convert 3 3/4 to an improper fraction, then divide by counting quarter-litres: 15 quarters / 3 quarters per bottle.",
      "15/4 x 4/3 - cancel the 4s and the 3, and the count of bottles remains.",
    ],
    wrongFeedback:
      "'How many 3/4s in 3 3/4?' is division: 15/4 / (3/4) = 15/4 x 4/3 = 5 full bottles. Multiplying the two amounts would measure juice, not count bottles.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(-3/4) / (-9/8) = ___",
    answer: "2/3",
    hints: [
      "Sign: same signs - the quotient is positive. Then flip the divisor.",
      "-3/4 x (-8/9): cancel 3 with 9 and 4 with 8 before multiplying.",
      "After cancelling you have 1 x 2 over 1 x 3 - write the fraction.",
    ],
    wrongFeedback:
      "Flip the divisor before you multiply: (-3/4) / (-9/8) = (-3/4) x (-8/9). Cancel 3 with 9 and 4 with 8, and the same signs give a positive answer: 2/3.",
  },
];

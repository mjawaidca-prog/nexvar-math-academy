// Lesson USALG1U02 L3 - Algebra I HSA-REI.B.4a, HSA-REI.B.4b (the quadratic formula)
import type { PracticeItem } from "../u04";
import type { USALG1U02LessonData } from "./index";

export const USALG1U02L3_GOAL =
  "I can solve a quadratic equation with the quadratic formula, and I can use the discriminant to state how many real solutions the equation has.";

export const USALG1U02L3_VOCAB = [
  { term: "Quadratic formula", def: "the formula x = (-b + sqrt(b^2 - 4ac)) / (2a) and x = (-b - sqrt(b^2 - 4ac)) / (2a), which solves any equation ax^2 + bx + c = 0." },
  { term: "Discriminant", def: "the part of the quadratic formula under the square root, b^2 - 4ac; its sign tells how many real solutions the equation has." },
  { term: "Real solution", def: "a solution that is a real number; a quadratic equation has two, one (repeated), or no real solutions, depending on the discriminant." },
  { term: "Standard form", def: "a quadratic equation written as ax^2 + bx + c = 0, with a, b and c read off in order: a is the x^2 coefficient, b the x coefficient, c the constant." },
];

export const USALG1U02L3_TEACHING: USALG1U02LessonData["teaching"] = {
  workedExample:
    "Where the formula comes from: start with ax^2 + bx + c = 0. Divide by a, move the constant across, and complete the square on x^2 + (b / a)x by adding (b / (2a))^2 to both sides. The left side becomes the perfect square (x + b / (2a))^2, and taking square roots and isolating x gives the quadratic formula: x = (-b + sqrt(b^2 - 4ac)) / (2a) or x = (-b - sqrt(b^2 - 4ac)) / (2a). Now use it on 2x^2 - 7x + 3 = 0, where a = 2, b = -7, c = 3. Discriminant: b^2 - 4ac = 49 - 24 = 25, which is positive, so there are two real solutions. Then x = (7 + 5) / 4 = 3 or x = (7 - 5) / 4 = 2 / 4 = 1/2. The solutions are x = 3 and x = 1/2. The discriminant rules: positive means two real solutions, zero means one repeated real solution, negative means no real solutions.",
  selfExplanation: {
    prompt: "The discriminant of 2x^2 - 7x + 3 = 0 is 25, and that tells us there are two real solutions because...",
    choices: [
      "25 is a large number, so there must be many solutions",
      "A positive discriminant gives a real square root, used with + and with -",
      "The discriminant is computed by squaring b and subtracting four times a times c, and any equation whose discriminant happens to be a perfect square like twenty-five automatically gets exactly two solutions by definition",
    ],
    answer: "A positive discriminant gives a real square root, used with + and with -",
  },
  paired:
    "Solve x^2 - 5x + 4 = 0 with the quadratic formula. -> a = 1, b = -5, c = 4. Discriminant: 25 - 16 = 9, sqrt(9) = 3. x = (5 + 3) / 2 = 4 or x = (5 - 3) / 2 = 1. The solutions are x = 4 and x = 1.",
  faded:
    "\"For x^2 + 2x - 8 = 0: discriminant = 2^2 - 4(1)(-8) = 4 + 32 = ___\" -> 36",
};

export const USALG1U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the discriminant of x^2 - 5x + 6 = 0?",
    answer: "1", accept: ["1"],
    hints: [
      "Discriminant = b^2 - 4ac, with a = 1, b = -5, c = 6.",
      "b^2 = (-5)^2 = 25 and 4ac = 4 x 1 x 6 = 24.",
      "Subtract: 25 - 24.",
    ],
    wrongFeedback:
      "The discriminant is (-5)^2 - 4(1)(6) = 25 - 24 = 1. Note that b^2 is positive even though b is negative - squaring -5 gives +25, a common place to lose the problem.",
  },
  {
    n: 2, type: "mc",
    question: "A quadratic equation has discriminant 17. How many real solutions does it have?",
    choices: ["No real solutions", "One repeated real solution", "Two real solutions", "17 real solutions"], answer: "Two real solutions",
    hints: [
      "Only the SIGN of the discriminant matters: positive, zero, or negative.",
      "17 is positive, so sqrt(17) is a real number.",
      "The formula uses that root with a + and with a -, giving two values.",
    ],
    wrongFeedback:
      "A positive discriminant (17 > 0) means the square root in the formula is a real number, and using it with + and - gives two real solutions. The size of the discriminant does not count solutions - only its sign does.",
  },
  {
    n: 3, type: "short",
    question: "Solve x^2 - 5x + 6 = 0 with the quadratic formula. What is the larger solution?",
    answer: "3", accept: ["3", "x = 3"],
    hints: [
      "The discriminant is 1 (b^2 - 4ac = 25 - 24), so sqrt of it is 1.",
      "x = (5 + 1) / 2 or x = (5 - 1) / 2.",
      "The larger solution uses the + sign.",
    ],
    wrongFeedback:
      "x = (-(-5) + 1) / 2 = 6 / 2 = 3 is the larger solution (the other is 2). Remember -b: with b = -5, the top of the formula starts with +5, not -5.",
  },
  {
    n: 4, type: "mc",
    question: "In the equation 3x^2 + 2x - 1 = 0, what is the value of b?",
    choices: ["3", "2", "-1", "0"], answer: "2",
    hints: [
      "In standard form ax^2 + bx + c = 0, the letters follow the terms in order.",
      "a multiplies x^2, b multiplies x, c is the constant.",
      "The coefficient of the plain x term is b.",
    ],
    wrongFeedback:
      "b is the coefficient of x, which is 2 (a = 3 and c = -1). Reading a, b and c in the wrong order poisons every later step of the formula, so always label them first.",
  },
  {
    n: 5, type: "short",
    question: "What is the discriminant of x^2 + 2x + 5 = 0?",
    answer: "-16", accept: ["-16"],
    hints: [
      "Discriminant = b^2 - 4ac, with a = 1, b = 2, c = 5.",
      "b^2 = 4 and 4ac = 20.",
      "Subtract: 4 - 20.",
    ],
    wrongFeedback:
      "The discriminant is 2^2 - 4(1)(5) = 4 - 20 = -16. A negative result is possible and meaningful: it says this equation has no real solutions, because a negative number has no real square root.",
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has discriminant -16. How many real solutions does it have?",
    choices: ["Two real solutions", "One repeated real solution", "No real solutions", "Four real solutions"], answer: "No real solutions",
    hints: [
      "The discriminant sits under a square root in the formula.",
      "A negative number has no real square root.",
      "So the formula produces no real values at all.",
    ],
    wrongFeedback:
      "With discriminant -16, the formula would need sqrt(-16), which is not a real number, so the equation has no real solutions (its parabola never crosses the x-axis). Zero discriminant is the one-solution case - negative is the no-solution case.",
  },
  {
    n: 7, type: "short",
    question: "Solve x^2 - 7x + 10 = 0 with the quadratic formula. What is the smaller solution?",
    answer: "2", accept: ["2", "x = 2"],
    hints: [
      "Discriminant: (-7)^2 - 4(1)(10) = 49 - 40 = 9, and sqrt(9) = 3.",
      "x = (7 + 3) / 2 or x = (7 - 3) / 2.",
      "The smaller solution uses the - sign: (7 - 3) / 2.",
    ],
    wrongFeedback:
      "x = (7 - 3) / 2 = 4 / 2 = 2 is the smaller solution (the other is 5). Both branches of the formula must be computed - stopping after the + branch gives only half the answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom computes the discriminant of x^2 - 8x + 16 = 0 as 64 + 64 = 128 and says the equation has two real solutions. Find Tom's mistake: what is the correct discriminant?",
    answer: "0", accept: ["0", "The discriminant is 0 - Tom added 4ac instead of subtracting. 64 - 64 = 0, so there is one repeated real solution."],
    hints: [
      "Recompute carefully: b^2 - 4ac with b = -8, a = 1, c = 16.",
      "b^2 = 64 and 4ac = 64. The formula SUBTRACTS 4ac.",
      "Compute 64 - 64.",
    ],
    wrongFeedback:
      "Tom added where the formula subtracts: the discriminant is (-8)^2 - 4(1)(16) = 64 - 64 = 0. A discriminant of 0 means one repeated real solution (here x = 4), not two - the minus sign in b^2 - 4ac is essential.",
  },
  {
    n: 9, type: "short",
    question: "Solve x^2 + 3x - 10 = 0 with the quadratic formula. What is the positive solution?",
    answer: "2", accept: ["2", "x = 2"],
    hints: [
      "Discriminant: 3^2 - 4(1)(-10). Watch the sign of c = -10.",
      "9 + 40 = 49, and sqrt(49) = 7.",
      "x = (-3 + 7) / 2 gives the positive solution.",
    ],
    wrongFeedback:
      "The discriminant is 9 - 4(1)(-10) = 9 + 40 = 49, so x = (-3 + 7) / 2 = 2 is the positive solution (the other is -5). With c negative, -4ac becomes addition - treating it as subtraction gives the wrong discriminant  -31.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For 3x^2 - 10x + 3 = 0: (a) What is the discriminant? (b) What is the smaller solution?",
    answer: "(a) 64 (b) 1/3", accept: ["64; 1/3", "(a) 64 (b) 1/3", "Discriminant 64, smaller solution 1/3"],
    hints: [
      "For (a): b^2 - 4ac with a = 3, b = -10, c = 3. For (b): use the - branch of the formula.",
      "(a) 100 - 36 = 64, sqrt(64) = 8. (b) x = (10 - 8) / 6.",
      "Simplify (10 - 8) / 6 = 2 / 6 to lowest terms.",
    ],
    wrongFeedback:
      "Part (a): the discriminant is (-10)^2 - 4(3)(3) = 100 - 36 = 64. Part (b): x = (10 - 8) / (2 x 3) = 2 / 6 = 1/3 is the smaller solution (the other is 3). The denominator is 2a = 6, not 2 - a frequent final-step slip.",
  },
];

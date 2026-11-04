// Lesson G8U02 L4 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L4)
import type { PracticeItem } from "../u04";

export const G8U02L4_GOAL =
  "I can handle every trap in this unit mixed together: √ signs hiding integers, calculator displays pretending to end, roots of fractions and decimals, negative numbers on the line, and problems that want the exact value and the approximate value kept separate.";

export const G8U02L4_VOCAB = [
  { term: "Irrational number", def: "a number whose decimal never terminates and never repeats." },
  { term: "Exact value", def: "the number itself with nothing lost: √30 is an exact value." },
  { term: "Approximate value", def: "a rounded stand-in: √30 ≈ 5.5." },
  { term: "Principal root", def: "the √ sign names the positive root only; equations get ± (both roots)." },
];

export const G8U02L4_TEACHING = {
  workedExample:
    "Classify each as rational or irrational: (a) √0.25 (b) 0.01001000100001... (c) -7/3. Step 1: (a) Evaluate first. 0.5 x 0.5 = 0.25, so √0.25 = 0.5 exactly - a terminating decimal -> rational, radical costume and all. Step 2: (b) The blocks of 0s between the 1s grow by one each time - the decimal never terminates and never repeats a fixed block -> irrational. Step 3: (c) -7/3 is written as a quotient of integers, so it is rational by definition (its decimal, -2.333..., repeats). Say it plainly: the clinic rule from L1 still runs everything - classify the VALUE, using the decimal's behaviour or an exact evaluation, never the costume.",
  selfExplanation: {
    prompt: "Why is √0.25 rational even though it wears a radical sign?",
    choices: [
      "Because its value is exactly 0.5, and classification is always about the value a number equals, not the symbol used to write it",
      "Because 0.25 is a small number",
    ],
    answer: "Because its value is exactly 0.5, and classification is always about the value a number equals, not the symbol used to write it",
  },
  paired: "Classify √1.44. -> Rational: √1.44 = 1.2 exactly, because 1.2 x 1.2 = 1.44.",
  faded:
    "\"√(49/81) = ___ / ___ = ___/___, so it is ___________.\" -> √49 / √81 = 7/9; rational",
};

export const G8U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify √36 + 2 as rational or irrational, with a reason.",
    answer: "Rational", accept: ["Rational - √36 = 6, so the value is 8, an integer"],
    hints: [
      "Evaluate the root before anything else - what does the whole expression equal?",
      "On the number line the expression lands exactly on an integer tick, not between ticks.",
      "6 + 2 = 8 = 8/1 - a quotient of integers settles the family.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Which is an EXACT value of an irrational number?",
    choices: ["3.14", "22/7", "√7", "1.414"], answer: "√7",
    hints: [
      "Exact means \"nothing lost, nothing rounded.\" Which option loses nothing?",
      "A and D are terminating decimals - rational approximations; B is a fraction, hence rational by definition.",
      "Only the radical names its number in full - the others are decimals/fractions standing nearby.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Give a square-root-form irrational number between 3 and 4.",
    answer: "√11", accept: ["√11 (any of √10, √11, √12, √13, √14, √15 earns the mark)"],
    hints: [
      "Rewrite the endpoints as roots: 3 = √9, 4 = √16. What radicands live between 9 and 16?",
      "The square-area model: areas 10 through 15 all have sides trapped between sides 3 and 4 - exclude any perfect squares in the range (there are none strictly between 9 and 16).",
      "Every whole radicand from 10 to 15 gives an irrational in the interval; the model answer uses 11.",
    ],
  },
  {
    n: 4, type: "short",
    question: "What are both square roots of 0.64?",
    answer: "0.8 and -0.8", accept: ["±0.8", "0.8, -0.8"],
    hints: [
      "A decimal can be a perfect square too. Which tenth, times itself, gives 0.64?",
      "Square-area model with a decimal side: 0.8 x 0.8 tiles an area of 0.64 - and the equation-style question asks for both signs.",
      "8 x 8 = 64 shifted two decimal places gives 0.64, so the pair is ±0.8.",
    ],
  },
  {
    n: 5, type: "short",
    question: "One square tile has area 144 cm2; a second square tile has area 130 cm2. About how much shorter is the second tile's side, to the nearest tenth of a centimetre?",
    answer: "≈ 0.6 cm shorter", accept: ["About 0.6 cm shorter", "0.6 cm"],
    hints: [
      "Get each side separately: one is exact, the other needs bracketing and refining.",
      "Square-area model: area 144 is a family-list member; area 130 sits between areas 121 and 144, so its side is in the 11-to-12 row, closer to 11.4 (square the tenths there).",
      "√130 ≈ 11.4 (11.4^2 = 129.96, off by 0.04); the gap is 12 - 11.4 = 0.6 cm.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve x^2 = 20 - exact solutions first, then approximate solutions to the nearest tenth.",
    answer: "x = ±√20 exactly; x ≈ ±4.5 approximately", accept: ["±√20; ±4.5"],
    hints: [
      "Two lanes: the equation's solutions are a ± pair - write them exactly before reaching for decimals.",
      "Bracket 20 between 16 and 25, then square the tenths in the 4-to-5 row and compare distances to 20.",
      "20.25 overshoots by 0.25 while 19.36 falls short by 0.64, so the nearer tenth is 4.5 - and the mirror solution is -4.5.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "√110 lies between which two consecutive tenths?",
    choices: ["10.4 and 10.5", "10.5 and 10.6", "10.9 and 11.0", "11.0 and 11.1"], answer: "10.4 and 10.5",
    hints: [
      "Square the options' boundaries and see which pair straddles 110.",
      "On the zoomed line: 10.4^2 = 108.16 and 10.5^2 = 110.25 - 110 falls inside this cell; check the neighbouring cells to be sure.",
      "110.25 > 110 rules B out from below (10.5^2 already overshoots), and 108.16 < 110 keeps A as the straddling pair (true value 10.4881...).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"Between 0.5 and 0.6 there is no irrational number, because the only decimals in there are the tenths and hundredths like 0.55.\" Correct him: give an irrational number between 0.5 and 0.6 and explain why it is irrational and why it fits.",
    answer: "0.51511511151111...", accept: ["0.51511511151111... (the block of 1s grows by one each time) lies between 0.5 and 0.6 and is irrational - its decimal never terminates and never repeats a fixed block, so no fraction produces it. The line is dense with BOTH families: hundredths are just the landmarks we bother to name, not the only residents."],
    hints: [
      "Sam is imagining the named landmarks are all the numbers. Zoom into (0.5, 0.6) once - what kinds of decimals appear?",
      "Build a decimal in that interval whose block lengths keep growing, like the L1 examples, and check it against 0.5 and 0.6 digit by digit.",
      "A growing-block decimal starting 0.51... sits above 0.5 and below 0.6, and its pattern can never be a fraction's decimal.",
    ],
    wrongFeedback:
      "There are always infinitely many of both families between two decimals. If you can name the endpoints, you can build a growing-block decimal between them (irrationals) and a midpoint between them (rationals).",
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: -√5, -2.1, -2.5, 0.",
    answer: "-2.5 < -√5 < -2.1 < 0", accept: ["-2.5, -√5, -2.1, 0"],
    hints: [
      "Negative numbers reverse the order you expect - first get √5's approximate value, then attach the sign.",
      "On the number line, more negative means further LEFT: plot -2.5, then -√5 ≈ -2.24, then -2.1, then 0.",
      "√5 ≈ 2.236 (2.2^2 = 4.84, 2.3^2 = 5.29, closer to 2.2's side - precisely 2.236), so -√5 ≈ -2.236 sits between -2.5 and -2.1.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A square quilt block has area 84 cm2. (a) Write its exact side length. (b) Approximate the side length to the nearest tenth, showing your squared tests. (c) Is the side length rational or irrational? Justify.",
    answer: "(a) √84 cm. (b) ≈ 9.2 cm. (c) Irrational", accept: ["(a) √84 cm. (b) About 9.2 cm (9.1^2 = 82.81, short by 1.19; 9.2^2 = 84.64, over by 0.64 - 9.2 wins). (c) Irrational - 84 is a non-perfect square (81 < 84 < 100), so √84 is non-terminating and non-repeating."],
    hints: [
      "Three lanes: exact first (a radical), then approximation (bracket, then square tenths), then family (which kind of square is 84?).",
      "The cage is 81 < 84 < 100; inside the 9-to-10 row, square 9.1 and 9.2 and measure each square's distance to 84.",
      "84.64 is 0.64 over and 82.81 is 1.19 under, so the nearer tenth is 9.2; and a radicand trapped between consecutive perfect squares gives an irrational root.",
    ],
  },
];

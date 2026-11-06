// Lesson G8U02 L4 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L4)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Because every square root of a decimal is rational",
    ],
    answer: "Because its value is exactly 0.5, and classification is always about the value a number equals, not the symbol used to write it",
  },
  paired: "Classify √1.44. -> Rational: √1.44 = 1.2 exactly, because 1.2 x 1.2 = 1.44.",
  faded:
    "\"√(49/81) = ___ / ___ = ___/___, so it is ___________.\" -> √49 / √81 = 7/9; rational",
  visuals: {
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["1.2", "1.2", "1.2", "1.2"],
          areaLabel: "1.44",
        },
      ],
      caption:
        "1.2 × 1.2 tiles an area of exactly 1.44 — a decimal side can still be exact. So √1.44 = 1.2, a terminating decimal: rational.",
    } satisfies VisualSpec,
  },
};

export const G8U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify √64 + 3 as rational or irrational, with a reason.",
    answer: "Rational", accept: ["Rational - √64 = 8, so the value is 11, an integer"],
    hints: [
      "Evaluate the root before anything else - what does the whole expression equal?",
      "On the number line the expression lands exactly on an integer tick, not between ticks.",
      "8 + 3 = 11 = 11/1 - a quotient of integers settles the family.",
    ],
    wrongFeedback:
      "Evaluate the root first: √64 = 8, so the expression equals 8 + 3 = 11, an integer - rational. The √ sign is a costume; classify the value 11, not the symbol.",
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
    wrongFeedback:
      "Exact means nothing rounded away. 3.14, 22/7 and 1.414 are all rational stand-ins; only √7 names an irrational number in full, losing nothing.",
  },
  {
    n: 3, type: "short",
    question: "Give a square-root-form irrational number between 3 and 4.",
    answer: "√11", accept: ["√11 (any of √10, √11, √12, √13, √14, √15 earns the mark)"],
    visual: {
      kind: "numberLine",
      min: 3,
      max: 4,
      step: 0.5,
      points: [
        { value: 3, label: "3 = √9" },
        { value: 3.32, label: "?", tone: "attention" },
        { value: 4, label: "4 = √16" },
      ],
      caption:
        "The endpoints as roots: √9 and √16. Every whole radicand strictly between 9 and 16 stands at a ? point between them — name one.",
    },
    hints: [
      "Rewrite the endpoints as roots: 3 = √9, 4 = √16. What radicands live between 9 and 16?",
      "The square-area model: areas 10 through 15 all have sides trapped between sides 3 and 4 - exclude any perfect squares in the range (there are none strictly between 9 and 16).",
      "Every whole radicand from 10 to 15 gives an irrational in the interval; the model answer uses 11.",
    ],
    wrongFeedback:
      "Rewrite the endpoints as roots: 3 = √9 and 4 = √16. Any radicand strictly between 9 and 16 works - √11 is one. √9 and √16 themselves sit ON the endpoints, not between them.",
  },
  {
    n: 4, type: "short",
    question: "What are both square roots of 0.64?",
    answer: "0.8 and -0.8", accept: ["±0.8", "0.8, -0.8"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "0.64",
        },
      ],
      caption:
        "A decimal area can be a perfect square too: the ? side is the tenth that times itself gives 0.64 — and the question asks for both signs of it.",
    },
    hints: [
      "A decimal can be a perfect square too. Which tenth, times itself, gives 0.64?",
      "Square-area model with a decimal side: 0.8 x 0.8 tiles an area of 0.64 - and the equation-style question asks for both signs.",
      "8 x 8 = 64 shifted two decimal places gives 0.64, so the pair is ±0.8.",
    ],
    wrongFeedback:
      "Decimals can be perfect squares too: 0.8 x 0.8 = 0.64. Both signs square to the same value, so the square roots of 0.64 are 0.8 and -0.8 - 0.8 alone is only half the answer.",
  },
  {
    n: 5, type: "short",
    question: "One square tile has area 144 cm2; a second square tile has area 130 cm2. About how much shorter is the second tile's side, to the nearest tenth of a centimetre?",
    answer: "≈ 0.6 cm shorter", accept: ["About 0.6 cm shorter", "0.6 cm"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          w: 12,
          h: 12,
          sideLabels: ["12 cm", "12 cm", "12 cm", "12 cm"],
          areaLabel: "144 cm²",
          label: "tile 1",
        },
        {
          preset: "square",
          w: 11.4,
          h: 11.4,
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "130 cm²",
          label: "tile 2",
        },
      ],
      sharedScale: true,
      caption:
        "Drawn to the same scale: tile 1's side is exact from the family list; tile 2's ? side sits in the 11-to-12 row, close to the tenth whose square is 129.96. The gap between the sides is the answer.",
    },
    hints: [
      "Get each side separately: one is exact, the other needs bracketing and refining.",
      "Square-area model: area 144 is a family-list member; area 130 sits between areas 121 and 144, so its side is in the 11-to-12 row, closer to 11.4 (square the tenths there).",
      "√130 ≈ 11.4 (11.4^2 = 129.96, off by 0.04); the gap is 12 - 11.4 = 0.6 cm.",
    ],
    wrongFeedback:
      "Get both sides first: √144 = 12 cm exactly, and √130 ≈ 11.4 cm (11.4^2 = 129.96, off by only 0.04). The gap is 12 - 11.4 = 0.6 cm - compare the SIDES, not the areas (144 - 130 = 14 is the trap).",
  },
  {
    n: 6, type: "short",
    question: "Solve x^2 = 20 - exact solutions first, then approximate solutions to the nearest tenth.",
    answer: "x = ±√20 exactly; x ≈ ±4.5 approximately", accept: ["±√20; ±4.5"],
    visual: {
      kind: "numberLine",
      min: -6,
      max: 6,
      step: 1,
      points: [
        { value: -4.47, label: "?", tone: "attention" },
        { value: 4.47, label: "?", tone: "attention" },
      ],
      caption:
        "The solutions are a ± pair, mirrored about 0. Bracket 20 between 16 and 25, square the tenths in the 4-to-5 row, and read the pair's distance off the axis.",
    },
    hints: [
      "Two lanes: the equation's solutions are a ± pair - write them exactly before reaching for decimals.",
      "Bracket 20 between 16 and 25, then square the tenths in the 4-to-5 row and compare distances to 20.",
      "20.25 overshoots by 0.25 while 19.36 falls short by 0.64, so the nearer tenth is 4.5 - and the mirror solution is -4.5.",
    ],
    wrongFeedback:
      "Keep the lanes separate: exactly, x = ±√20. Approximately, 4.5^2 = 20.25 (over by 0.25) beats 4.4^2 = 19.36 (short by 0.64), so x ≈ ±4.5 - and both lanes need the ± pair.",
  },
  {
    n: 7, type: "mc",
    question: "√110 lies between which two consecutive tenths?",
    choices: ["10.4 and 10.5", "10.5 and 10.6", "10.9 and 11.0", "11.0 and 11.1"], answer: "10.4 and 10.5",
    hints: [
      "Square the options' boundaries and see which pair straddles 110.",
      "On the zoomed line: 10.4^2 = 108.16 and 10.5^2 = 110.25 - 110 falls inside this cell; check the neighbouring cells to be sure.",
      "10.5^2 = 110.25 already overshoots 110, so √110 is below 10.5 - B, C and D all start at or above 10.5 and are out. 10.4^2 = 108.16 < 110 keeps A as the straddling pair (true value 10.4881...).",
    ],
    wrongFeedback:
      "Square the boundaries: 10.4^2 = 108.16 < 110 < 110.25 = 10.5^2, so √110 sits between 10.4 and 10.5. Every other pair starts at or above 10.5, whose square already overshoots 110.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"Between 0.5 and 0.6 there is no irrational number, because the only decimals in there are the tenths and hundredths like 0.55.\" Correct him: give an irrational number between 0.5 and 0.6 and explain why it is irrational and why it fits.",
    answer: "0.51511511151111...", accept: ["0.51511511151111... (the block of 1s grows by one each time) lies between 0.5 and 0.6 and is irrational - its decimal never terminates and never repeats a fixed block, so no fraction produces it. The line is dense with BOTH families: hundredths are just the landmarks we bother to name, not the only residents.", "0.5454454445...", "0.5252252225...", "√0.3"],
    visual: {
      kind: "numberLine",
      min: 0.5,
      max: 0.6,
      step: 0.01,
      points: [
        { value: 0.5, label: "0.5" },
        { value: 0.515, label: "?", tone: "attention" },
        { value: 0.6, label: "0.6" },
      ],
      caption:
        "Zoom into the segment from 0.5 to 0.6 once: the landmarks Sam named are not the only residents. A decimal starting 0.51… whose block of 1s keeps growing stands at the ? point — strictly inside the segment.",
    },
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
    visual: {
      kind: "numberLine",
      min: -3,
      max: 0,
      step: 0.5,
      points: [
        { value: -2.5, label: "-2.5" },
        { value: -2.236, label: "-√5" },
        { value: -2.1, label: "-2.1" },
        { value: 0, label: "0" },
      ],
      caption:
        "Placed on the line: -√5 stands at about -2.236, between -2.5 and -2.1. For negatives, further LEFT means smaller — read the order off the line.",
    },
    hints: [
      "Negative numbers reverse the order you expect - first get √5's approximate value, then attach the sign.",
      "On the number line, more negative means further LEFT: plot -2.5, then -√5 ≈ -2.24, then -2.1, then 0.",
      "√5 ≈ 2.236 (2.2^2 = 4.84, 2.3^2 = 5.29, closer to 2.2's side - precisely 2.236), so -√5 ≈ -2.236 sits between -2.5 and -2.1.",
    ],
    wrongFeedback:
      "Get the value first: √5 ≈ 2.24, so -√5 ≈ -2.24. For negatives, bigger magnitude means further LEFT on the line: -2.5 < -√5 < -2.1 < 0.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A square quilt block has area 84 cm2. (a) Write its exact side length. (b) Approximate the side length to the nearest tenth. (c) Is the side length rational or irrational?",
    answer: "(a) √84 cm. (b) ≈ 9.2 cm. (c) Irrational", accept: ["(a) √84 cm. (b) About 9.2 cm (9.1^2 = 82.81, short by 1.19; 9.2^2 = 84.64, over by 0.64 - 9.2 wins). (c) Irrational - 84 is a non-perfect square (81 < 84 < 100), so √84 is non-terminating and non-repeating.", "√84 cm; ≈ 9.2 cm; irrational"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "84 cm²",
        },
      ],
      caption:
        "The quilt block: its ? side is trapped by the cage 81 < 84 < 100. Inside the 9-to-10 row, square 9.1 and 9.2 and measure each square's distance to 84.",
    },
    hints: [
      "Three lanes: exact first (a radical), then approximation (bracket, then square tenths), then family (which kind of square is 84?).",
      "The cage is 81 < 84 < 100; inside the 9-to-10 row, square 9.1 and 9.2 and measure each square's distance to 84.",
      "84.64 is 0.64 over and 82.81 is 1.19 under, so the nearer tenth is 9.2; and a radicand trapped between consecutive perfect squares gives an irrational root.",
    ],
    wrongFeedback:
      "Keep the three lanes separate. (a) Exact side: √84 cm. (b) 9.1^2 = 82.81 falls short of 84 by 1.19 while 9.2^2 = 84.64 overshoots by only 0.64, so ≈ 9.2 cm. (c) 84 is a non-perfect square, so the side is irrational.",
  },
];

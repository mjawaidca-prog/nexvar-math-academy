// Lesson G8U02 L1 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L1)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U02L1_GOAL =
  "I can tell a rational number from an irrational number by looking at its decimal, I can write an irrational number as an exact value or as an approximate value, and I can find rational and irrational numbers hiding between any two numbers on the number line.";

export const G8U02L1_VOCAB = [
  { term: "Irrational number", def: "a real number that is NOT a quotient of two integers. Its decimal never terminates and never repeats: π = 3.14159265..., √2 = 1.41421356..." },
  { term: "Exact value", def: "the number itself, named with a symbol that loses nothing: √2 and π are exact values." },
  { term: "Approximate value", def: "a rounded decimal standing in for the number: √2 ≈ 1.41. The ≈ sign says \"approximately equal to.\"" },
  { term: "Density", def: "the number line has no gaps and no \"next number\": between any two numbers there is always another number, and infinitely many of them." },
];

export const G8U02L1_TEACHING = {
  workedExample:
    "Is 0.12122122212222... rational or irrational? The pattern of 2s grows by one each time: 12, then 122, then 1222... Step 1: A rational number's decimal does one of two things - it terminates (0.375) or it repeats one fixed block forever (0.121212... repeats \"12\"). Step 2: This decimal never terminates, and no fixed block repeats: the block of 2s keeps growing, so the decimal can never settle into a repeating pattern. Step 3: A decimal that never terminates and never repeats is irrational - it is not the decimal of any fraction a/b. Say it plainly: classify by the DECIMAL'S BEHAVIOUR, not by whether the number \"looks strange.\" π is the most famous irrational: π = 3.1415926535..., non-terminating and non-repeating. Written exactly it is just π; written as 3.1416 it is an approximation.",
  selfExplanation: {
    prompt: "Why is 0.121212... rational but 0.121221222... irrational?",
    choices: [
      "The first repeats one fixed block forever, so it is a fraction; the second's blocks keep growing and never repeat",
      "The first one is shorter",
      "Because 0.121221222... can be written as a fraction with a very large denominator",
    ],
    answer: "The first repeats one fixed block forever, so it is a fraction; the second's blocks keep growing and never repeat",
  },
  paired: "Is √9 rational or irrational? -> Rational. √9 = 3 exactly, because 3 x 3 = 9 - and 3 = 3/1 is a quotient of integers. The √ costume does not decide; the value does.",
  faded:
    "\"π = 3.14159265... never terminates and never repeats, so π is an ___________ number, and 3.1416 is its ___________ value.\" -> irrational; approximate",
  visuals: {
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["3", "3", "3", "3"],
          areaLabel: "9",
        },
      ],
      caption:
        "A square of area 9 has side exactly 3 — so √9 = 3 = 3/1, a quotient of integers. The √ costume does not decide; the value does.",
    } satisfies VisualSpec,
  },
};

export const G8U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The decimal of 7/9 is 0.777... Is 7/9 rational or irrational? Justify in one sentence.",
    answer: "Rational - its decimal repeats the fixed block \"7\" forever", accept: ["Rational - its decimal repeats the fixed block \"7\" forever, and every repeating decimal is the decimal form of a fraction"],
    hints: [
      "Does the decimal terminate, repeat a fixed block, or wander without a pattern?",
      "On the number-line zoom, 7/9 sits at one exact point, 0.777... - the bar over the 7 says the block never changes.",
      "A decimal that repeats one fixed block forever is always some fraction a/b written out - and fractions are the rational family.",
    ],
    wrongFeedback:
      "Look at the decimal's behaviour, not its length: 0.777... repeats the fixed block '7' forever, and every repeating decimal is a fraction written out. 7/9 is rational.",
  },
  {
    n: 2, type: "short",
    question: "Is -√16 rational or irrational? Justify.",
    answer: "Rational - √16 = 4, so -√16 = -4", accept: ["Rational - √16 = 4 because 4 x 4 = 16, so -√16 = -4 = -4/1, a quotient of integers"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["4", "4", "4", "4"],
          areaLabel: "16",
        },
      ],
      caption:
        "Area 16 is built by a side of exactly 4 — so -√16 lands on the integer -4, and integers are rational.",
    },
    hints: [
      "Before you classify, can you evaluate the root exactly?",
      "Which whole number, times itself, gives 16? Place that on the number line: -√16 lands exactly on an integer tick.",
      "16 = 4 x 4, so the value under the sign is just -4, and integers are rational.",
    ],
    wrongFeedback:
      "Evaluate before you classify: √16 = 4, so -√16 = -4 = -4/1, a quotient of integers. The √ sign is a costume - the value -4 is rational.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is irrational?",
    choices: ["0.333...", "√25", "0.101001000100001... (blocks of 0s keep growing)", "22/7"], answer: "0.101001000100001... (blocks of 0s keep growing)",
    hints: [
      "Three of these can be written as a quotient a/b. Hunt for the one that can't.",
      "Sort them on the \"decimal behaviour\" chart: A repeats \"3\"; B equals 5 exactly; D is already written as a quotient.",
      "In C the zeros between the 1s grow by one each time, so no fixed block ever repeats and no fraction produces it.",
    ],
    wrongFeedback:
      "Evaluate each costume: 0.333... repeats a fixed block, √25 = 5 exactly, and 22/7 is already a quotient - all rational. Only the growing-blocks decimal never terminates and never repeats a fixed block, so it is the irrational one.",
  },
  {
    n: 4, type: "short",
    question: "A calculator displays \"√10 = 3.16227766\". Which is the exact value, √10 or 3.16227766 - and what is the other one?",
    answer: "√10 is the exact value; 3.16227766 is an approximate value", accept: ["Exact: √10; approximate: 3.16227766"],
    hints: [
      "Which of the two has been cut off to fit a screen?",
      "Zoom mentally past the last shown digit: does √10's decimal stop there, or keep going?",
      "The symbol √10 names the full number exactly; the displayed decimal is a rounded snapshot of it.",
    ],
    wrongFeedback:
      "The symbol names the whole number; the screen shows a cut-off snapshot. √10 is the exact value, and 3.16227766 is an approximate value - √10's decimal continues past the last digit shown.",
  },
  {
    n: 5, type: "short",
    question: "A square garden has area 50 m2, so its side length is √50 m. Is the side length rational or irrational? Give its length to one decimal place.",
    answer: "Irrational; approx. 7.1 m", accept: ["Irrational; √50 ≈ 7.1 m", "Irrational; about 7.1 m"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["√50 m", "√50 m", "√50 m", "√50 m"],
          areaLabel: "50 m²",
        },
      ],
      caption:
        "The garden square: its side is the number that squares to 50. Since 7 × 7 = 49 is a little too small and 8 × 8 = 64 much too big, the side is a non-whole number just above 7.",
    },
    hints: [
      "The side squared must give 50. Between which two whole-number squares does 50 sit?",
      "Draw the square-area model: 7 x 7 = 49 is a little too small, 8 x 8 = 64 is much too big - the true side is a non-whole number just above 7.",
      "49 < 50 < 64 puts √50 between 7 and 8 and not equal to any whole number; testing 7.1^2 = 50.41 against 7.0^2 = 49 shows √50 ≈ 7.1.",
    ],
    wrongFeedback:
      "50 is not a perfect square (49 < 50 < 64), so √50's decimal never terminates or repeats - the side is irrational. For its size: 7.1^2 = 50.41 misses 50 by only 0.41 while 7.0^2 = 49 misses by 1, so the side is about 7.1 m.",
  },
  {
    n: 6, type: "short",
    question: "Find a rational number with three decimal places that lies between 2.31 and 2.32. (There are many correct answers.)",
    answer: "2.315", accept: ["2.315 (any of 2.311-2.319 earns the mark)"],
    visual: {
      kind: "numberLine",
      min: 2.31,
      max: 2.32,
      step: 0.001,
      points: [
        { value: 2.31, label: "2.31" },
        { value: 2.315, label: "?", tone: "attention" },
        { value: 2.32, label: "2.32" },
      ],
      caption:
        "One zoom level deeper: the tiny segment from 2.31 to 2.32 is marked in thousandths — 2.311, 2.312, … all live strictly inside it, and the ? point is its midpoint.",
    },
    hints: [
      "Zoom one level: what do the hundredths between 2.31 and 2.32 look like when you magnify that tiny segment?",
      "The magnified segment is marked in thousandths: 2.311, 2.312, ..., 2.319 all live strictly inside it.",
      "The midpoint of 2.31 and 2.32 is (2.31 + 2.32) / 2 = 2.315 - guaranteed to sit between them.",
    ],
    wrongFeedback:
      "Zoom to thousandths: 2.311 through 2.319 all sit strictly between 2.31 and 2.32 - the midpoint 2.315 is the safe pick. A value like 2.32 sits ON an endpoint, not between the endpoints.",
  },
  {
    n: 7, type: "mc",
    question: "Which number between 0 and 1 is irrational?",
    choices: ["0.5", "0.121212... (the block \"12\" repeats)", "0.23233233323333... (the block of 3s grows)", "1/3"], answer: "0.23233233323333... (the block of 3s grows)",
    hints: [
      "Which option's decimal neither terminates nor repeats a fixed block?",
      "A terminates; B repeats \"12\"; D = 0.333... repeats \"3\".",
      "Only C's pattern keeps changing its block length, so only C cannot be a fraction.",
    ],
    wrongFeedback:
      "Classify by behaviour: 0.5 terminates, the '12' option repeats a fixed block, and 1/3 = 0.333... repeats '3' - all rational. Only the growing-block decimal (blocks of 3s: 3, then 33, then 333...) never settles into a fixed block, so it is irrational.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marcus says: \"√4 is irrational, because it has a √ sign, and every number written with a √ sign is irrational.\" Find his mistake and give the correct classification of √4.",
    answer: "Rational - √4 = 2", accept: ["The sign does not decide the family - the value does. √4 = 2 because 2 x 2 = 4, and 2 is an integer, so √4 is rational. Marcus classified the costume instead of the number.", "Rational"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["2", "2", "2", "2"],
          areaLabel: "4",
        },
      ],
      caption:
        "A square of area 4 has side exactly 2 — √4 lands on a whole-number tick. Classify the VALUE, never the costume.",
    },
    hints: [
      "Evaluate before you classify: what is √4 actually worth?",
      "On the square-area model, a square of area 4 has side exactly 2 - a whole-number tick on the number line.",
      "4 = 2 x 2, so √4 = 2 = 2/1, a quotient of integers.",
    ],
    wrongFeedback:
      "The sign is a costume - classify the VALUE. √4 = 2 and √9 = 3 are integers in disguise. Ask first: can this root be evaluated exactly? If it lands on a whole number or a fraction, it is rational.",
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: √10, 3.1, 3.25, π.",
    answer: "3.1 < π < √10 < 3.25", accept: ["3.1, π, √10, 3.25"],
    visual: {
      kind: "numberLine",
      min: 3,
      max: 3.3,
      step: 0.05,
      points: [
        { value: 3.1, label: "3.1" },
        { value: 3.1416, label: "π" },
        { value: 3.1623, label: "√10" },
        { value: 3.25, label: "3.25" },
      ],
      caption:
        "The zoomed line from 3.1 to 3.3: each symbol is placed by its approximate decimal address — π at about 3.142, √10 at about 3.162. Read the order off the line.",
    },
    hints: [
      "You cannot order symbols - first give each irrational an approximate decimal address.",
      "On the zoomed line from 3.1 to 3.3: π lands at about 3.142, √10 at about 3.162, and 3.25 is the quarter mark.",
      "π ≈ 3.1416 sits just right of 3.1; √10 ≈ 3.1623 sits just right of π; both sit left of 3.25.",
    ],
    wrongFeedback:
      "Give each symbol a decimal address first: π ≈ 3.1416 and √10 ≈ 3.1623. The line then reads 3.1 < π < √10 < 3.25 - ordering bare symbols without values is guessing the middle two.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Is there an irrational number between 1 and 2? If yes, give one. If no, say so.",
    answer: "Yes - √2", accept: ["Yes - √2. 1 = √1 and 2 = √4, and 1 < 2 < 4, so √1 < √2 < √4, i.e. 1 < √2 < 2 (about 1.414). And 2 is not a perfect square, so √2 is non-terminating and non-repeating - irrational. (√3 or any non-repeating decimal like 1.1010010001... also earns the mark.)"],
    visual: {
      kind: "numberLine",
      min: 1,
      max: 2,
      step: 0.25,
      points: [
        { value: 1, label: "√1 = 1" },
        { value: 1.414, label: "?", tone: "attention" },
        { value: 2, label: "√4 = 2" },
      ],
      caption:
        "The endpoints rewritten as roots: √1 = 1 and √4 = 2. A radicand strictly between 1 and 4 that is not a perfect square names an irrational standing at the ? point.",
    },
    hints: [
      "Rewrite the endpoints as square roots: 1 = √1 and 2 = √4. What radicands live between theirs?",
      "Picture the squares: areas 1, 2, 3, 4 have sides √1, √2, √3, √4 lined up in order on the number line.",
      "Any radicand strictly between 1 and 4 that is not a perfect square gives an irrational strictly between 1 and 2 - the smallest candidate is 2 itself.",
    ],
    wrongFeedback:
      "Name a candidate and test both claims. √2 sits between 1 and 2 because 1 = √1 < √2 < √4 = 2, and 2 is not a perfect square, so √2's decimal never terminates or repeats - it is irrational, and 'yes' is the verdict.",
  },
];

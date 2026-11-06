// Lesson G2U06 L1 - transcribed from curriculum/content/G2U06-unit-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U06L1_GOAL =
  "I can tell if the parts of a whole are equal parts.";

export const G2U06L1_VOCAB = [
  { term: "Whole", def: "one full thing: one whole cake, one whole strip, one whole set." },
  { term: "Part", def: "one piece of a whole." },
  { term: "Equal parts", def: "parts that are all the same size." },
  { term: "Unequal parts", def: "parts that are not all the same size." },
];

export const G2U06L1_TEACHING = {
  workedExample:
    "A paper strip is folded so the two ends meet. It is cut on the fold. Step 1: Count the parts: 2 parts. Step 2: Hold the parts together. They match - they are the same size. Step 3: Parts that are the same size are called equal parts.",
  selfExplanation: {
    prompt: "The 2 parts are equal parts because:",
    choices: [
      "they are the same size",
      "there are 2 of them",
      "one part is shaded",
    ],
    answer: "they are the same size",
  },
  paired: "A cake is cut into 4 parts. All 4 parts are the same size. Are they equal parts? -> Yes, equal parts",
  faded:
    "\"A bar is split into 3 parts, all the same size. The parts are ___ parts.\" -> equal",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 0 }], caption: "The strip is folded so the ends meet and cut on the fold: 2 parts. Hold them together — they match. Parts that are the same size are equal parts." } satisfies VisualSpec,
    paired: { kind: "circle", sectors: [{ angle: 90 }, { angle: 90 }, { angle: 90 }, { angle: 90 }], caption: "A cake cut into 4 parts, all the same size: equal parts." } satisfies VisualSpec,
  },
};

export const G2U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle is split into 2 parts, the same size. Are the parts equal parts?",
    answer: "Yes", accept: ["Yes - equal parts", "equal parts"],
    visual: { kind: "circle", sectors: [{ angle: 180 }, { angle: 180 }], caption: "A circle split into 2 parts, the same size: equal parts." },
    hints: [
      "What must be true about the sizes of equal parts?",
      "Picture the circle: 2 parts that match exactly.",
      "Parts that are the same size are called ___ parts.",
    ],
    wrongFeedback:
      "Look at the sizes. Equal parts are parts that are the same size - these 2 parts match, so they are equal parts.",
  },
  {
    n: 2, type: "short",
    question: "A square is split into 4 parts. 1 part is big. 3 parts are small. Are the parts equal?",
    answer: "No", accept: ["No - unequal parts", "unequal parts"],
    hints: [
      "For equal parts, can one part be big and the others small?",
      "Put the parts side by side in your mind: do they all match?",
      "Parts that do not all match are called ___ parts.",
    ],
    wrongFeedback:
      "Equal parts must ALL be the same size. Here the parts do not match: 1 is big and 3 are small.",
  },
  {
    n: 3, type: "mc",
    question: "Which split shows equal parts?",
    choices: ["A bar in 3 parts, 1 part much bigger", "A bar in 3 parts, all the same size", "A bar in 2 parts, 1 part tiny"], answer: "A bar in 3 parts, all the same size",
    hints: [
      "In which choice do all the parts match in size?",
      "Check A: one part is much bigger - out. Check C: one part is tiny - out.",
      "The choice where every part is the same size is the equal-parts split.",
    ],
    wrongFeedback:
      "Equal parts are all the same size. Only B has parts that all match.",
  },
  {
    n: 4, type: "short",
    question: "A pizza is cut for 4 friends. Each part is the same size. How many equal parts?",
    answer: "4 equal parts", accept: ["4"],
    visual: { kind: "circle", sectors: [{ angle: 90 }, { angle: 90 }, { angle: 90 }, { angle: 90 }], caption: "The pizza is cut for 4 friends, every part the same size: 4 equal parts." },
    hints: [
      "How many friends get a part?",
      "One same-size part for each friend. Count the friends.",
      "There are ___ friends, so there are ___ equal parts.",
    ],
    wrongFeedback:
      "Count the parts that are the same size. One part for each friend: 4 friends, 4 same-size parts.",
  },
  {
    n: 5, type: "short",
    question: "Mia folds a strip so the ends meet. She cuts on the fold. How many equal parts?",
    answer: "2 equal parts", accept: ["2"],
    hints: [
      "When the ends of a strip meet and you cut the fold, how many pieces do you get?",
      "The fold is in the middle, so the 2 pieces match in size.",
      "Mia gets ___ parts, and they are equal.",
    ],
    wrongFeedback:
      "The fold makes 2 parts. The ends met, so the 2 parts match - they are the same size.",
  },
  {
    n: 6, type: "short",
    question: "A bar is split into 5 equal parts. Tom eats 1 part. How many parts are left?",
    answer: "4 parts", accept: ["4"],
    visual: { kind: "fraction", bars: [{ label: "1/5", parts: 5, shaded: 5, crossedOut: 1 }], caption: "5 equal parts. The crossed-out part is the one Tom eats — 4 parts are left." },
    hints: [
      "How many parts did the bar start with?",
      "Show 5 fingers; put 1 down for the part Tom ate.",
      "5 - 1 = ___ parts left.",
    ],
    wrongFeedback:
      "Start with 5 parts and take 1 away: 5 - 1 = 4 parts left.",
  },
  {
    n: 7, type: "mc",
    question: "Which split is fair for 2 friends?",
    choices: ["1 friend gets most of the cake", "The cake is cut into 2 parts, the same size", "The cake is cut into 3 parts"], answer: "The cake is cut into 2 parts, the same size",
    hints: [
      "\"Fair\" means each friend's part is what size compared to the other?",
      "2 friends need 2 parts. The parts must match.",
      "The fair choice cuts the cake into 2 parts that are the ___ size.",
    ],
    wrongFeedback:
      "Fair means the parts are the same size. 2 friends need 2 parts that match.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rex cuts a ribbon into 2 parts. 1 part is long. 1 part is short. Rex says, \"The parts are equal.\" Is Rex right?",
    answer: "No - unequal parts", accept: ["No. The parts are not the same size, so they are unequal parts", "unequal parts", "No - unequal", "No, they are not equal"],
    visual: { kind: "polygons", sharedScale: true, shapes: [{ preset: "rectangle", w: 6, h: 1, label: "the long part" }, { preset: "rectangle", w: 3, h: 1, label: "the short part" }], caption: "Rex's two parts: one long, one short. Parts that do not match are not equal parts." },
    hints: [
      "Rex's 2 parts: are \"long\" and \"short\" the same size?",
      "Equal parts must match. Long and short do not match.",
      "Rex is wrong: his parts are ___ parts.",
    ],
    wrongFeedback:
      "Equal parts must match in size. Long and short do not match, so Rex's parts are unequal.",
  },
  {
    n: 9, type: "short",
    question: "2 children share a sandwich. It is cut into 2 parts, the same size. Each child gets 1 part. Is the share fair?",
    answer: "Yes", accept: ["Yes - the parts are the same size"],
    visual: { kind: "fraction", bars: [{ label: "1/2", parts: 2, shaded: 1 }], caption: "The sandwich is cut into 2 parts, the same size. Each child gets 1 part — a fair share." },
    hints: [
      "Each child gets 1 part. Are the 2 parts the same size?",
      "The sandwich was cut into 2 parts that match. Same-size parts are a fair share.",
      "Same size means the share is ___.",
    ],
    wrongFeedback:
      "Each child gets a part, and the parts are the same size. Same size parts make a fair share.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A circle is split into 10 equal parts. How many parts make the whole circle?",
    answer: "10 parts", accept: ["10"],
    visual: { kind: "circle", sectors: [{ angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }, { angle: 36 }], caption: "The circle is split into 10 equal parts — so it takes all 10 parts to make the whole circle." },
    hints: [
      "The whole circle is made of all its parts joined together.",
      "Count the parts the circle is split into: the problem says the number.",
      "The circle is split into ___ parts, so that many parts make the whole.",
    ],
    wrongFeedback:
      "The whole circle is all of its parts put together. The circle is split into 10 parts, so 10 parts make the whole.",
  },
];

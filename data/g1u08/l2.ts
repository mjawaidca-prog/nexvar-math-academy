// Lesson G1U08 L2 - transcribed from curriculum/content/G1U08-one-half.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U08L2_GOAL =
  "I can split a shape into two equal pieces, and call one piece one-half.";

export const G1U08L2_VOCAB = [
  { term: "Piece", def: "one part of a whole shape after it is split." },
  { term: "Fold", def: "bend a shape so one side lands exactly on the other side." },
  { term: "Match", def: "two pieces match when they are exactly the same size and cover each other." },
];

const G1U08L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "fraction",
    bars: [
      {
        label: "one-half of the rectangle",
        parts: 2,
        shaded: 1,
      },
    ],
    caption: "Fold the rectangle so the two pieces match exactly. The shaded piece is one-half of the rectangle.",
  },
  paired: {
    kind: "circle",
    sectors: [
      {
        angle: 180,
        tone: "a",
      },
      {
        angle: 180,
      },
    ],
    caption: "The circle is cut into 2 pieces that match exactly. Each piece is one-half of the circle.",
  },
};

export const G1U08L2_TEACHING = {
  workedExample:
    "Take a rectangle made of paper. Fold it so the two sides land exactly on each other. Crease it, then cut on the fold. Now there are two pieces. Hold one on top of the other: they match exactly. Each piece is one-half of the rectangle. Say it plainly: one-half of a shape is one of two pieces that are the same size.",
  selfExplanation: {
    prompt: "How do we know the pieces are halves?",
    choices: [
      "The pieces match exactly",
      "There are 2 pieces, so each piece is a half",
      "It was cut just one time",
    ],
    answer: "The pieces match exactly",
  },
  paired: "A circle is cut into two pieces that match exactly. What is each piece called? -> One-half of the circle",
  faded:
    "\"Fold a square so the two pieces match. Each piece is one-___ of the square.\" -> half (one-half)",
  visuals: G1U08L2_VISUALS,
};

export const G1U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A cake is cut into 2 equal pieces. Each piece is one-___ of the cake.",
    answer: "one-half", accept: ["half", "one half", "1/2"],
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "one-half of the cake",
          parts: 2,
          shaded: 1,
        },
      ],
      caption: "The cake is cut into 2 pieces that match. Each piece is one-half.",
    },
    hints: [
      "How many pieces are there? Are they equal?",
      "One of two equal pieces has a special name in this unit.",
      "That name is one-half.",
    ],
    wrongFeedback: "Two pieces that are the same size are called halves. One of them is one-half.",
  },
  {
    n: 2, type: "mc",
    question: "Which cut makes one-half of a rectangle?",
    choices: ["Two pieces that match", "A big piece and a small piece", "Three pieces that match"], answer: "Two pieces that match",
    hints: [
      "One-half needs two things: just two pieces, and pieces that are the same size. Check each cut.",
      "One cut has unequal pieces. One cut has three pieces.",
      "Only the cut with two matching pieces makes halves.",
    ],
    wrongFeedback: "Count the pieces AND check they match. One-half needs both.",
  },
  {
    n: 3, type: "short",
    question: "A strip of paper is folded. The ends match. One piece is one-___ of the strip.",
    answer: "one-half", accept: ["half", "one half", "1/2"],
    hints: [
      "The fold made the ends land on each other. What does that tell us about the pieces?",
      "Matching ends mean the pieces are equal.",
      "One of two equal pieces is one-half.",
    ],
    wrongFeedback: "When the fold matches, the pieces are equal - and one equal piece of two is one-half.",
  },
  {
    n: 4, type: "short",
    question: "A circle is cut into a big piece and a little piece. Is the big piece one-half of the circle?",
    answer: "No", accept: ["no"],
    visual: {
      kind: "circle",
      sectors: [
        {
          angle: 240,
          tone: "a",
        },
        {
          angle: 120,
        },
      ],
      caption: "The pieces do not match. The big piece is more than one-half of the circle.",
    },
    hints: [
      "Put the pieces on top of each other in your mind. Do they match?",
      "One-half must be one of two pieces that are the same size.",
      "These pieces are different sizes, so the answer is No.",
    ],
    wrongFeedback: "A big piece can be more than one-half. Halves must be equal.",
  },
  {
    n: 5, type: "short",
    question: "Ana cuts a sandwich into 2 pieces. The pieces are the same size. She eats 1 piece. What part did she eat?",
    answer: "one-half", accept: ["half", "one half", "1/2"],
    hints: [
      "How many pieces are there? Are they the same size?",
      "She ate one of the two equal pieces.",
      "One of two equal pieces is one-half.",
    ],
    wrongFeedback: "She did not eat the whole sandwich - just one of its two equal pieces.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo cuts a rectangle into 2 pieces. One piece is much bigger. He says the big piece is one-half. What went wrong?",
    choices: ["The pieces are not the same size, so neither piece is one-half", "Nothing — a big piece can be one-half", "He cut the rectangle into too many pieces"], answer: "The pieces are not the same size, so neither piece is one-half",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 2,
          label: "Leo's big piece",
        },
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          label: "Leo's little piece",
        },
      ],
      sharedScale: true,
      caption: "Leo's two pieces do not match — one is much bigger than the other. Pieces that do not match are not halves.",
    },
    hints: [
      "Fold Leo's pieces together in your mind: do they match?",
      "One-half means one of two pieces that are the same size.",
      "The pieces do not match, so the big piece is not one-half.",
    ],
    wrongFeedback: "Two pieces is not enough. If the pieces do not match, there are no halves.",
  },
  {
    n: 7, type: "short",
    question: "A square cracker breaks into two pieces that match exactly. Each piece is one-___ of the cracker.",
    answer: "one-half", accept: ["half", "one half", "1/2"],
    hints: [
      "The pieces match exactly. What does matching tell us?",
      "Matching pieces are equal pieces.",
      "One of two equal pieces is one-half.",
    ],
    wrongFeedback: "Matching pieces are equal, and one of two equal pieces is always one-half.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ribbon is folded so the two sides match, then cut on the fold. Each piece is one-___ of the ribbon.",
    answer: "one-half", accept: ["half", "one half", "1/2"],
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "one-half of the ribbon",
          parts: 2,
          shaded: 1,
        },
      ],
      caption: "The ribbon is folded into 2 matching pieces. Each piece is one-half of the ribbon.",
    },
    hints: [
      "The fold made the two sides match. What will the two pieces be like?",
      "Matching sides mean equal pieces.",
      "One of the two equal pieces is one-half.",
    ],
    wrongFeedback: "A matching fold always makes equal pieces. One of them is one-half of the ribbon.",
  },
];

// Lesson G1U11 L1 - transcribed from curriculum/content/G1U11-comparing-length-size.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U11L1_GOAL =
  "I can tell which thing is longer, shorter, or taller. I line up the ends first.";

export const G1U11L1_VOCAB = [
  { term: "Longer", def: "reaches farther, when the ends are lined up." },
  { term: "Shorter", def: "does not reach as far, when the ends are lined up." },
  { term: "Taller", def: "reaches higher, when things stand up." },
  { term: "Line up the ends", def: "start both things at the same place." },
];

const G1U11L1_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 0,
    max: 10,
    points: [
      {
        value: 8,
        label: "red ribbon ends here",
        tone: "a",
      },
      {
        value: 6,
        label: "blue ribbon ends here",
        tone: "b",
      },
    ],
    caption: "Both ribbons start at the same line. The red ribbon reaches farther — it is longer. The blue ribbon is shorter.",
  },
};

export const G1U11L1_TEACHING = {
  workedExample:
    "A red ribbon and a blue ribbon lie on the table. Step 1: Line up the ends. Both ribbons start at the same line. Step 2: Look at the other ends. The red ribbon reaches farther. Step 3: Say it: the red ribbon is longer. The blue ribbon is shorter. Say it plainly: always line up the ends first. Then look at who reaches farther.",
  selfExplanation: {
    prompt: "Why do we line up the ends first?",
    choices: [
      "So both ribbons start at the same place",
      "So both ribbons start in the middle",
      "To make both ribbons the same length",
    ],
    answer: "So both ribbons start at the same place",
  },
  paired: "Two sticks lie side by side. Their left ends line up. The brown stick reaches farther. Which stick is longer? -> The brown stick",
  faded:
    "\"Two scarves line up at the top. The green scarf hangs down farther. The green scarf is ___ and the white scarf is ___.\" -> longer; shorter",
  visuals: G1U11L1_VISUALS,
};

export const G1U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two pencils lie side by side. Their left ends line up. The red pencil reaches farther. Which pencil is longer?",
    answer: "The red pencil", accept: ["the red pencil", "red pencil"],
    hints: [
      "What do you look at after the ends are lined up?",
      "Look at the far ends of the pencils. One reaches farther.",
      "The pencil that reaches farther is the longer one - which colour is it?",
    ],
    wrongFeedback:
      "Line up the ends, then look at the far ends. The pencil that reaches farther is longer.",
  },
  {
    n: 2, type: "mc",
    question: "Two ribbons start at the same line. The blue ribbon ends first. The red ribbon keeps going. Which ribbon is shorter?",
    choices: ["The blue ribbon", "The red ribbon", "They are the same"], answer: "The blue ribbon",
    hints: [
      "Which ribbon ends first?",
      "Ending first means it does not reach as far.",
      "The ribbon that does not reach as far is shorter - pick its colour.",
    ],
    wrongFeedback:
      "The ribbon that ends first does not reach as far. That ribbon is shorter.",
  },
  {
    n: 3, type: "short",
    question: "A giraffe toy and a dog toy stand side by side. The giraffe's head is higher. Which toy is taller?",
    answer: "The giraffe toy", accept: ["the giraffe toy", "giraffe toy"],
    hints: [
      "The toys stand up. What do you look at?",
      "Look at the tops. One head is higher.",
      "The toy with the higher top is taller - which toy is it?",
    ],
    wrongFeedback:
      "For things that stand up, look at the tops. The higher top is taller.",
  },
  {
    n: 4, type: "short",
    question: "Mia's scarf and Tom's scarf hang on hooks. Their tops line up. Mia's scarf hangs down farther. Whose scarf is longer?",
    answer: "Mia's scarf", accept: ["mia's scarf"],
    hints: [
      "Where do the scarves start?",
      "Both tops line up, so look at the bottom ends. One hangs down farther.",
      "Hanging down farther from the same start means longer - whose scarf is it?",
    ],
    wrongFeedback:
      "The scarves start at the same place. The one that hangs down farther is longer.",
  },
  {
    n: 5, type: "short",
    question: "Two sticks lie side by side. Their ends line up at both ends. What can you say about their lengths?",
    answer: "They are the same length", accept: ["they are the same length", "the same length", "same length"],
    hints: [
      "Do the sticks match at the left ends? Do they match at the right ends too?",
      "Neither stick reaches farther than the other.",
      "When both ends match, the lengths are the ___.",
    ],
    wrongFeedback:
      "If both ends match, neither stick reaches farther. Their lengths are the same.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay puts a long stick and a short stick on the table. The short stick starts farther to the right. Jay says, \"This short stick is longer.\" What did Jay do wrong?",
    choices: ["He did not line up the ends", "He put the sticks on the table", "He used a short stick"], answer: "He did not line up the ends",
    hints: [
      "Did the two sticks start at the same place?",
      "The short stick started farther right, so its far end is farther right too.",
      "Jay forgot the first step of comparing: line up the ___ first.",
    ],
    wrongFeedback:
      "Reaching farther right does not count if the sticks did not start together. Line up the ends first, then compare.",
  },
  {
    n: 7, type: "short",
    question: "A book and a mug stand on a shelf. The top of the book is higher than the top of the mug. Which is taller, the book or the mug?",
    answer: "The book", accept: ["the book", "book"],
    hints: [
      "Both things stand on the same shelf. What do you compare?",
      "Compare the tops. One top is higher.",
      "The thing with the higher top is taller - is it the book or the mug?",
    ],
    wrongFeedback:
      "Both stand on the same shelf. The top that is higher belongs to the taller thing.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two ropes line up at the left. The green rope reaches farther. Which rope is longer, and which is shorter?",
    choices: ["Green is longer, yellow is shorter", "Yellow is longer, green is shorter", "They are the same"], answer: "Green is longer, yellow is shorter",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 10,
      points: [
        {
          value: 9,
          label: "green rope ends here",
          tone: "a",
        },
        {
          value: 7,
          label: "yellow rope ends here",
          tone: "b",
        },
      ],
      caption: "Left ends lined up. The green rope reaches farther right: green is longer, yellow is shorter.",
    },
    hints: [
      "Are the left ends lined up?",
      "Yes - so the rope that reaches farther right is longer.",
      "Name the longer rope first. Then name the rope that stopped first as the shorter one.",
    ],
    wrongFeedback:
      "The ends are lined up, so reaching farther right means longer. The rope that stops first is shorter.",
  },
];

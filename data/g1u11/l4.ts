// Lesson G1U11 L4 - transcribed from curriculum/content/G1U11-comparing-length-size.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U11L4_GOAL =
  "I can use a third thing to compare two things that cannot move.";

export const G1U11L4_VOCAB = [
  { term: "Third object", def: "a thing we carry from one thing to the other to compare them." },
  { term: "Cannot move", def: "stays in one place, like a tree or a door." },
  { term: "In between", def: "in the middle of two things." },
  { term: "Just reaches", def: "ends right at the top or the edge, not past it." },
];

const G1U11L4_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 0,
    max: 11,
    points: [
      {
        value: 9,
        label: "Tree 1",
        tone: "a",
      },
      {
        value: 7,
        label: "the rope",
        tone: "b",
      },
      {
        value: 5,
        label: "Tree 2",
        tone: "neutral",
      },
    ],
    caption: "The rope stands between the trees: Tree 1 reaches past the rope, and the rope reaches past Tree 2. So Tree 1 is taller than Tree 2.",
  },
};

export const G1U11L4_TEACHING = {
  workedExample:
    "Two trees grow in the yard. Trees cannot move, so we cannot stand them side by side. We use a long rope as our third object. Step 1: Hold the rope beside Tree 1. The rope's top is below Tree 1's top. Tree 1 is taller than the rope. Step 2: Carry the SAME rope to Tree 2. The rope's top is above Tree 2's top. The rope is taller than Tree 2.",
  selfExplanation: {
    prompt: "Why do we carry the rope to the trees?",
    choices: [
      "The trees cannot move to us",
      "The rope is taller than both trees",
      "We can only compare things side by side",
    ],
    answer: "The trees cannot move to us",
  },
  paired: "A ribbon just reaches the top of the bookshelf. The same ribbon does not reach the top of the cabinet. Which is taller, the bookshelf or the cabinet? -> The cabinet (the ribbon matches the bookshelf but falls short of the cabinet)\n\nPut it together: Tree 1 is taller than the rope, and the rope is taller than Tree 2. So Tree 1 is taller than Tree 2. The third object goes in the middle. It must be the SAME object both times.",
  faded:
    "\"A stick is longer than the plant. The same stick is shorter than the shelf. The shelf is ___ than the plant.\" -> taller",
  visuals: G1U11L4_VISUALS,
};

export const G1U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rope is held by Tree 1. Tree 1 is taller than the rope. The same rope is held by Tree 2. The rope is taller than Tree 2. Which tree is taller?",
    answer: "Tree 1", accept: ["tree 1"],
    hints: [
      "What is the third object here?",
      "Tree 1 is taller than the rope. The rope is taller than Tree 2.",
      "Tree 1 beats rope beats Tree 2 - so the tallest tree is ___.",
    ],
    wrongFeedback:
      "Put the rope in the middle: Tree 1 beats the rope, and the rope beats Tree 2.",
  },
  {
    n: 2, type: "mc",
    question: "A stick held upright reaches higher than the red door. Held by the blue door, the same stick does not reach the top. Which door is taller?",
    choices: ["The red door", "The blue door", "They are the same"], answer: "The blue door",
    hints: [
      "Compare the stick to each door, one at a time.",
      "The stick reaches past the red door's top. The blue door's top is higher than the stick.",
      "Blue door beats stick beats red door - the taller door is the ___ one.",
    ],
    wrongFeedback:
      "The stick beats the red door but loses to the blue door. The blue door beats the stick, so it is the tallest of the three.",
  },
  {
    n: 3, type: "short",
    question: "Why do we use a rope to compare two trees?",
    answer: "Because the trees cannot move to stand side by side.", accept: ["because the trees cannot move to stand side by side", "The trees cannot move", "the trees cannot move"],
    hints: [
      "Can the two trees be put side by side?",
      "Trees are stuck in the ground - they cannot move.",
      "We use the rope because the trees ___ ___ (two words: cannot move).",
    ],
    wrongFeedback:
      "Trees are stuck in the ground. The rope can travel; the trees cannot.",
  },
  {
    n: 4, type: "short",
    question: "A string just reaches the top of the dresser. The same string does not reach the top of the wardrobe. Which is taller, the dresser or the wardrobe?",
    answer: "The wardrobe", accept: ["the wardrobe", "wardrobe"],
    hints: [
      "What does the string say about the dresser?",
      "It just reaches the dresser top, but the wardrobe top is higher than the string.",
      "Wardrobe beats string = dresser - the taller one is the ___.",
    ],
    wrongFeedback:
      "The string matches the dresser. The wardrobe is more than the string, so the wardrobe is taller.",
  },
  {
    n: 5, type: "short",
    question: "A string matches the width of Desk A exactly. Held at Desk B, the same string is too short - part of the desk sticks out past it. Which desk is wider?",
    answer: "Desk B", accept: ["desk b"],
    hints: [
      "What does the string say about Desk A?",
      "It matches Desk A exactly. At Desk B, the desk sticks out past the string.",
      "Desk B beats string = Desk A - the wider desk is ___.",
    ],
    wrongFeedback:
      "Desk B is more than the string. The string is exactly Desk A. More than the string means wider than Desk A.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max holds a string up to Poster 1. Then he cuts the string shorter and holds it up to Poster 2. What did Max do wrong?",
    choices: ["He changed the string — the third thing must stay the same", "He held the string up to the poster", "Poster 2 is on a wall"], answer: "He changed the string — the third thing must stay the same",
    hints: [
      "What did Max do to the string between the two posters?",
      "A cut string is a different, shorter string. The middle thing changed.",
      "Comparing breaks when the third object ___ - it must stay the same.",
    ],
    wrongFeedback:
      "Comparing only works if the middle thing stays the same. A cut string is a new string.",
  },
  {
    n: 7, type: "mc",
    question: "A rope is shorter than the fence. The same rope is longer than the gate. Which is longer?",
    choices: ["The fence", "The gate", "The rope"], answer: "The fence",
    hints: [
      "Put the rope in the middle. What beats the rope?",
      "The fence is longer than the rope. The rope is longer than the gate.",
      "Fence beats rope beats gate - the longest is the ___.",
    ],
    wrongFeedback:
      "Put the rope in the middle: the fence beats the rope, and the rope beats the gate.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two flag poles stand far apart. A long ribbon just reaches the top of Pole 1. By Pole 2, the same ribbon reaches past the top. Which pole is taller?",
    answer: "Pole 1 is taller. The ribbon just reaches Pole 1, but the ribbon is longer than Pole 2, so Pole 1 matches the longer ribbon.", accept: ["Pole 1 is taller", "pole 1 is taller", "Pole 1"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 11,
      points: [
        {
          value: 9,
          label: "Pole 1 — the ribbon just reaches it",
          tone: "a",
        },
        {
          value: 7,
          label: "Pole 2 — the ribbon reaches past it",
          tone: "neutral",
        },
      ],
      caption: "The same ribbon just reaches Pole 1 but reaches PAST Pole 2, with ribbon left over. Pole 1 is taller.",
    },
    hints: [
      "What does the ribbon say about Pole 1? About Pole 2?",
      "It just reaches Pole 1. It is longer than Pole 2 - ribbon is left over.",
      "Pole 1 matches the whole ribbon. Pole 2 is less than the ribbon. So the taller pole is ___.",
    ],
    wrongFeedback:
      "The ribbon matches Pole 1 exactly. Pole 2 is shorter than the ribbon. So Pole 1 is taller than Pole 2.",
  },
];

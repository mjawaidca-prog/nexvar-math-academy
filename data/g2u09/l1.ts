// Lesson G2U09 L1 - transcribed from curriculum/content/G2U09-patterns.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U09L1_GOAL =
  "I can find repeating patterns around me and say what part repeats.";

export const G2U09L1_VOCAB = [
  { term: "Pattern", def: "something that repeats or changes in a regular way, so you can tell what comes next." },
  { term: "Repeat", def: "to happen again in the same way. In a repeating pattern, the same part happens again and again." },
  { term: "Change", def: "to become different. Some patterns do not repeat a part; they change a little each time, in a regular way." },
  { term: "Surroundings", def: "the things all around you: your classroom, your home, your street, and the land outside." },
];

export const G2U09L1_TEACHING = {
  workedExample:
    "A bracelet is beaded like this: red, red, blue, red, red, blue, red, red, blue. Step 1 - LOOK FOR THE PART THAT COMES BACK: after blue, the beads start again with red, red. Step 2 - NAME THE REPEATING PART: red, red, blue. It happens 3 times. Step 3 - USE IT: you can tell the next bead without counting everything: after blue, the part starts again - red. Say it plainly: in a repeating pattern, one part happens again and again, always in the same order. Find that part, and you know what comes next.",
  selfExplanation: {
    prompt: "How do you find the repeating part of a pattern?",
    choices: [
      "Look for the part that happens again in the same order",
      "Count all the beads and stop",
      "Look for the longest colour in the row",
    ],
    answer: "Look for the part that happens again in the same order",
  },
  paired: "A fence goes: post, rail, post, rail, post, rail. What repeats? -> post, rail",
  faded:
    "\"Tiles go: black, white, black, white. The repeating part is ___.\" -> black, white",
};

export const G2U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bracelet goes: blue, green, blue, green, blue, green. What part repeats?",
    answer: "Blue, green",
    hints: [
      "Which colours come back again in the same order?",
      "After the first green, the row starts over with blue.",
      "The part is 2 beads long: it starts with blue.",
    ],
    wrongFeedback:
      "Find the part that happens again in the same order: after green, blue starts the part again.",
  },
  {
    n: 2, type: "short",
    question: "A quilt row goes: star, moon, star, moon, star. What comes next?",
    answer: "Moon",
    hints: [
      "What is the repeating part in this row?",
      "The part is \"star, moon.\" The row ends with a star - the middle of the part.",
      "The part finishes with its second element.",
    ],
    wrongFeedback:
      "The part \"star, moon\" repeats. After a star, the part finishes with a moon.",
  },
  {
    n: 3, type: "mc",
    question: "Which row shows a pattern?",
    choices: ["Rock, leaf, car, shoe, cup", "Circle, square, circle, square, circle", "Just one dot", "K, p, z, m"], answer: "Circle, square, circle, square, circle",
    hints: [
      "In which row can you tell what comes next?",
      "Look for a part that repeats, or a change that is regular.",
      "Only one row has the same 2 shapes coming back in order.",
    ],
    wrongFeedback:
      "A pattern repeats a part or changes in a regular way. Only B repeats the same part again and again.",
  },
  {
    n: 4, type: "short",
    question: "Flower petals: flower 1 has 5 petals, flower 2 has 5, flower 3 has 5. What stays the same?",
    answer: "The petal count: 5 petals on every flower", accept: ["5 petals on every flower", "5 petals"],
    hints: [
      "Read the 3 petal counts out loud. What do you notice?",
      "5, 5, 5 - the count does the same thing each time.",
      "Say what the count is for every flower.",
    ],
    wrongFeedback:
      "Look at what is true for every flower. The number never changes: 5 each time.",
  },
  {
    n: 5, type: "short",
    question: "Wall tiles go: white, black, white, black, white, black. Maya says the next tile is black. Is Maya right? Tell why.",
    answer: "No. The part \"white, black\" repeats, so after black comes white.", accept: ["No - after black, the part restarts with white"],
    hints: [
      "What part repeats in the tile row?",
      "The part is \"white, black.\" The row ends on black.",
      "After the last part-element, the part restarts: the next tile is the part's first colour.",
    ],
    wrongFeedback:
      "Follow the repeating part to the end of the row: the last tile is black, so the part starts again.",
  },
  {
    n: 6, type: "short",
    question: "A plant's leaves each week: 3, 6, 9. How does the count change each week?",
    answer: "It grows by 3 each week", accept: ["grows by 3", "grows by 3 each week"],
    hints: [
      "How much bigger is 6 than 3? And 9 than 6?",
      "Both jumps are the same size.",
      "The count grows by that jump each week.",
    ],
    wrongFeedback:
      "Compare neighbours: 3 -> 6 and 6 -> 9. The count goes up by the same amount both times.",
    visual: {
      kind: "numberLine",
      min: 0, max: 12, start: 3,
      jumps: [
        { from: 3, to: 6, label: "+3" },
        { from: 6, to: 9, label: "+3" },
      ],
      caption: "The plant's leaf count each week: 3, 6, 9. Each week it grows by the same step: +3.",
    } satisfies VisualSpec,
  },
  {
    n: 7, type: "mc",
    question: "Bricks, beads, and pinecones can all show patterns. Patterns like these are found...",
    choices: ["only in math books", "all around us, in our surroundings", "only on screens", "only in winter"], answer: "all around us, in our surroundings",
    hints: [
      "Where did the lesson find its patterns: books only, or the world?",
      "Bricks are buildings, beads are art, pinecones are nature.",
      "Pick the option that means \"everywhere around us.\"",
    ],
    wrongFeedback:
      "The lesson's hunt found patterns in art, buildings, and nature - our surroundings.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe lists beads: red, blue, green, red, blue, yellow. Zoe says, \"The part red, blue repeats.\" Why is Zoe wrong?",
    answer: "The groups do not match. The first group is red, blue, green and the second is red, blue, yellow. A repeating part must be the same every time.", accept: ["The groups differ (green vs yellow), so \"red, blue\" is not a repeating part", "The two groups do not match"],
    hints: [
      "Write Zoe's two groups one over the other. Are they the same?",
      "Group 1 ends in green. Group 2 ends in yellow.",
      "A repeating part must match exactly, every time.",
    ],
    wrongFeedback:
      "Lay the two groups side by side: red-blue-green against red-blue-yellow. If one bead differs, the part did not repeat.",
  },
  {
    n: 9, type: "short",
    question: "Bricks in a wall go: long, short, long, short, long. The pattern keeps going. What are the next 2 bricks?",
    answer: "Short, long",
    hints: [
      "What is the repeating part, and where does the row stop inside it?",
      "Part: \"long, short.\" The row stops after \"long.\"",
      "Finish the part, then start it again: 2 bricks.",
    ],
    wrongFeedback:
      "The part is \"long, short.\" The row ends on \"long,\" so the part finishes, then starts again.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A scarf pattern goes: stripe, dot, stripe, dot, stripe, dot. (a) What part repeats? (b) What are the next 2 parts of the scarf?",
    answer: "(a) Stripe, dot. (b) Stripe, dot.", accept: ["Stripe, dot; stripe, dot", "Stripe, dot"],
    hints: [
      "(a) What 2 elements come back in order? (b) The row ends on dot - what starts the part again?",
      "(a) The part is the first pair. (b) Restart the part.",
      "(a) Name the pair. (b) Write the pair one more time.",
    ],
    wrongFeedback:
      "(a) Find the smallest part that happens again in the same order. (b) After the last dot, the part starts again from its first element.",
  },
];

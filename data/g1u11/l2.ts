// Lesson G1U11 L2 - transcribed from curriculum/content/G1U11-comparing-length-size.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U11L2_GOAL =
  "I can put three things in order by length.";

export const G1U11L2_VOCAB = [
  { term: "Order", def: "putting things in a line, like longest to shortest." },
  { term: "Height", def: "how tall a thing is, from the bottom to the top." },
  { term: "Width", def: "how wide a thing is, from one side to the other side." },
  { term: "Depth", def: "how deep a thing is, from the front to the back." },
];

const G1U11L2_VISUALS: {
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
        label: "red — longest",
        tone: "a",
      },
      {
        value: 7,
        label: "green — middle",
        tone: "neutral",
      },
      {
        value: 5,
        label: "blue — shortest",
        tone: "b",
      },
    ],
    caption: "All three left ends line up. From longest to shortest: red, green, blue.",
  },
};

export const G1U11L2_TEACHING = {
  workedExample:
    "Three ribbons lie on the table: red, blue, green. Step 1: Line up all the left ends on the same line. Step 2: Look at the far ends. The red ribbon reaches farthest. Red is the longest. Step 3: The blue ribbon stops first. Blue is the shortest. Step 4: The green ribbon stops in the middle. Green goes in the middle. Say it: longest to shortest - red, green, blue. Say it plainly: order means every thing gets a place: first, middle, last.",
  selfExplanation: {
    prompt: "The green ribbon stops in the middle. Where does it go in the order?",
    choices: [
      "In the middle",
      "At the front",
      "At the end",
    ],
    answer: "In the middle",
  },
  paired: "Three strings line up at the left. String A reaches farthest. String C stops first. String B stops in the middle. Write the order from longest to shortest. -> A, B, C",
  faded:
    "\"Three scarves hang from one rail. Ana's hangs lowest. Ben's hangs least. Lucy's hangs in the middle. Longest to shortest: ___, ___, ___.\" -> Ana's, Lucy's, Ben's",
  visuals: G1U11L2_VISUALS,
};

export const G1U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Three ribbons line up at the left. The yellow ribbon reaches farthest. The purple ribbon stops first. The orange ribbon stops in the middle. Which ribbon is the longest?",
    answer: "The yellow ribbon", accept: ["the yellow ribbon", "yellow ribbon"],
    hints: [
      "Look at the far ends of the three ribbons.",
      "One ribbon reaches farthest of all.",
      "Reaching farthest means longest - which colour is it?",
    ],
    wrongFeedback:
      "Reaching farthest from a lined-up start means longest.",
  },
  {
    n: 2, type: "short",
    question: "Three crayons line up at the left. The pink crayon stops first. The black crayon goes farthest. The white crayon stops in the middle. Write the crayons in order from shortest to longest.",
    answer: "Pink, white, black", accept: ["pink, white, black", "pink white black"],
    hints: [
      "Who stops first? Who goes farthest?",
      "Shortest first: the one that stops first. Longest last: the one that goes farthest.",
      "Put the middle one between them and say all three in order.",
    ],
    wrongFeedback:
      "Shortest stops first. Longest goes farthest. The one in the middle goes in the middle.",
  },
  {
    n: 3, type: "short",
    question: "String M is the longest. String K is the shortest. Where does String J go: first, middle, or last?",
    answer: "Middle", accept: ["middle"],
    hints: [
      "Which string is first in longest-first order?",
      "M is longest, so M is first. K is shortest, so K is last.",
      "Only one place is left for J - which place is it?",
    ],
    wrongFeedback:
      "M is first and K is last. The one left over goes in the middle.",
  },
  {
    n: 4, type: "short",
    question: "A ladder stands tall against a wall. Then Dad lays the ladder flat on the ground. Did the ladder's length change?",
    answer: "No. Its length stayed the same.", accept: ["no", "No, its length stayed the same", "no, its length stayed the same"],
    hints: [
      "Is it the same ladder, or a new ladder?",
      "The ladder only moved. Nothing was added or cut off.",
      "Moving a thing does not change its length, so the answer starts with \"No - it stayed the ___.\"",
    ],
    wrongFeedback:
      "Moving a thing does not change its length. It is the same ladder, just lying down.",
  },
  {
    n: 5, type: "mc",
    question: "A door goes from the floor to high up. From the floor to the top of the door is the door's:",
    choices: ["width", "height", "depth"], answer: "height",
    hints: [
      "The door's length here goes from the floor up to the top. Which word goes bottom to top?",
      "Width is side to side. Depth is front to back.",
      "Bottom to top is called its ___.",
    ],
    wrongFeedback:
      "Bottom to top is height. Width goes side to side, and depth goes front to back.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "String A reaches farthest. String B stops in the middle. String C stops first. Kim writes: \"Longest first: B, A, C.\" What is Kim's mistake?",
    choices: ["A is the longest, so A goes first: A, B, C", "C goes first because it stops first", "B is the longest"], answer: "A is the longest, so A goes first: A, B, C",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 11,
      points: [
        {
          value: 9,
          label: "String A — longest",
          tone: "a",
        },
        {
          value: 7,
          label: "String B — middle",
          tone: "neutral",
        },
        {
          value: 5,
          label: "String C — shortest",
          tone: "b",
        },
      ],
      caption: "A reaches farthest, so A is the longest — not B. The order is A, B, C.",
    },
    hints: [
      "Who reaches farthest - A, B, or C?",
      "Longest first means the farthest-reaching string goes first. Kim put B first.",
      "Say the right first string, then the middle one, then the shortest.",
    ],
    wrongFeedback:
      "Check who reaches farthest first. That string must be first in longest-first order.",
  },
  {
    n: 7, type: "short",
    question: "A book lies flat on a desk. Across the front cover, from left to right, is the book's height, width, or depth?",
    answer: "Width", accept: ["width"],
    hints: [
      "Which way does this length go: up and down, side to side, or front to back?",
      "Left to right is side to side.",
      "Side to side across the front is called the ___.",
    ],
    wrongFeedback:
      "Left to right across the front is width. Height goes bottom to top.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sara's scarf hangs lowest. Ben's scarf hangs the least. Lucy's scarf hangs in the middle. Which order is longest to shortest?",
    choices: ["Sara's, Lucy's, Ben's", "Ben's, Lucy's, Sara's", "Lucy's, Sara's, Ben's"], answer: "Sara's, Lucy's, Ben's",
    hints: [
      "The scarves hang down. Which scarf reaches lowest?",
      "Reaching lowest means it hangs farthest - that scarf is the longest.",
      "Longest first, then the middle scarf, then the one that hangs least.",
    ],
    wrongFeedback:
      "A hanging scarf that reaches lowest is the longest. The one that hangs least is the shortest.",
  },
];

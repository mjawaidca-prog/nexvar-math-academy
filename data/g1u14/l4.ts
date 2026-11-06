// Lesson G1U14 L4 - transcribed from curriculum/content/G1U14-data.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U14L4_GOAL =
  "I can turn a concrete graph into a pictograph, and I can read a pictograph.";

export const G1U14L4_VOCAB = [
  { term: "Pictograph", def: "a graph that uses pictures. Each picture stands for one answer." },
  { term: "Picture", def: "a drawing that stands for one answer in a pictograph." },
  { term: "Title", def: "the words at the top that tell what the graph shows." },
];

const G1U14L4_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "grid",
    rowCounts: [
      4,
      6,
    ],
    rowLabels: [
      "juice",
      "milk",
    ],
    caption: "The pictograph \"Drinks We Like\": one picture for each block. Juice gets 4 pictures, milk gets 6 — the same data as the concrete graph.",
  },
};

export const G1U14L4_TEACHING = {
  workedExample:
    "Our concrete graph shows juice 4, milk 6. Step 1: We draw the juice row. One picture for each block: 4 juice pictures. Step 2: We draw the milk row: 6 milk pictures. Step 3: We write a title on top: \"Drinks We Like.\" Now anyone can read our graph. Say it plainly: a pictograph is the same data with pictures. One picture stands for one answer, just like one block did.",
  selfExplanation: {
    prompt: "The concrete row has 6 cubes. How many pictures do we draw?",
    choices: [
      "6",
      "1",
      "3",
    ],
    answer: "6",
  },
  paired: "A concrete row has 3 blocks. How many pictures go in the pictograph row? -> 3",
  faded:
    "\"In a pictograph, one picture stands for one ___.\" -> answer",
  visuals: G1U14L4_VISUALS,
};

export const G1U14L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In our pictographs, one picture stands for how many answers?",
    answer: "One (1)", accept: ["One", "one", "1"],
    hints: [
      "Think of one kid's answer in a pictograph. How many pictures stand for it?",
      "Pictographs in Grade 1 are one-to-one, like concrete graphs.",
      "One answer gets exactly one picture.",
    ],
    wrongFeedback:
      "Just like blocks in a concrete graph: one picture = one answer. Always one-to-one in Grade 1.",
  },
  {
    n: 2, type: "short",
    question: "A pictograph shows pets. Dogs row: 6 pictures. Cats row: 4 pictures. How many more pictures are in the dogs row?",
    answer: "2",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [
        6,
        4,
      ],
      rowLabels: [
        "dogs",
        "cats",
      ],
      caption: "Dogs row: 6 pictures. Cats row: 4 pictures. The dogs row has more pictures — count how many more.",
    },
    hints: [
      "How many more - what do we do with 6 and 4?",
      "Line the rows up: 4 cat pictures match 4 dog pictures. The leftovers are the \"more.\"",
      "Count the leftover dog pictures: 6 - 4 leaves a small number.",
    ],
    wrongFeedback:
      "Take the cats count away from the dogs count: 6 - 4.",
  },
  {
    n: 3, type: "mc",
    question: "What does a pictograph need so we know what it shows?",
    choices: ["A title", "Bigger pictures", "More rows"], answer: "A title",
    hints: [
      "What words on a graph tell us what the graph is about?",
      "They sit at the top of the graph.",
      "The graph needs its name at the top.",
    ],
    wrongFeedback:
      "The title tells what the graph is about. Bigger pictures or more rows do not tell what the data means.",
  },
  {
    n: 4, type: "short",
    question: "A concrete graph has a row of 5 blocks. We make a pictograph. How many pictures go in that row?",
    answer: "5",
    hints: [
      "When blocks become pictures, does the count change?",
      "One picture for each block - the trade is one-for-one.",
      "The row of 5 blocks becomes a row of the same number of pictures.",
    ],
    wrongFeedback:
      "One picture for each block. The row keeps the same count when it becomes pictures.",
  },
  {
    n: 5, type: "short",
    question: "A pictograph shows colours: red 3 pictures, blue 5 pictures, yellow 2 pictures. How many pictures are there in all?",
    answer: "10",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [
        3,
        5,
        2,
      ],
      rowLabels: [
        "red",
        "blue",
        "yellow",
      ],
      caption: "Red 3 pictures, blue 5 pictures, yellow 2 pictures.",
    },
    hints: [
      "How many pictures in all - add or take away?",
      "Add the rows in parts: 3 + 5 = 8, then add the last row.",
      "8 + 2 finishes the total.",
    ],
    wrongFeedback:
      "Add all three rows: 3 + 5 + 2.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "For 3 votes, Nia draws 5 big pictures \"to make it look more.\" What is wrong?",
    choices: ["One picture stands for one answer — 3 votes need 3 pictures", "Pictures must be big", "Nothing is wrong"], answer: "One picture stands for one answer — 3 votes need 3 pictures",
    hints: [
      "Count Nia's pictures for 3 votes. How many should there be?",
      "One picture stands for one answer - big pictures still count as one.",
      "3 votes must be 3 pictures. Nia's 5 pictures claim 2 answers that nobody gave.",
    ],
    wrongFeedback:
      "In a pictograph, pictures count - size does not. 3 answers must be 3 pictures, big or small.",
  },
  {
    n: 7, type: "mc",
    question: "A pictograph row shows 7 smiley faces. How many answers is that?",
    choices: ["7", "1", "70"], answer: "7",
    hints: [
      "What is the pictograph rule about pictures and answers?",
      "One picture = one answer, always in Grade 1.",
      "Count the faces: the count of pictures is the count of answers.",
    ],
    wrongFeedback:
      "One picture = one answer, so 7 pictures = 7 answers.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Our concrete graph: juice 4, milk 6, water 2. In the pictograph, how many pictures go in each row, and which drink has the most?",
    choices: ["Juice 4, milk 6, water 2 — milk has the most", "Juice 4, milk 6, water 2 — juice has the most", "Juice 6, milk 4, water 2 — juice has the most"], answer: "Juice 4, milk 6, water 2 — milk has the most",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [
        4,
        6,
        2,
      ],
      rowLabels: [
        "juice",
        "milk",
        "water",
      ],
      caption: "Juice: 4 pictures. Milk: 6 pictures. Water: 2 pictures. Milk has the most.",
    },
    hints: [
      "Trade each row of blocks for pictures, one for one. What are the three counts?",
      "Juice 4, milk 6, water 2 - the pictograph rows keep these numbers.",
      "Compare 4, 6, and 2. The biggest count is the drink with the most.",
    ],
    wrongFeedback:
      "Copy each count with pictures, one for one. Then compare the rows: 6 is the biggest count.",
  },
];

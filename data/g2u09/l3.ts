// Lesson G2U09 L3 - transcribed from curriculum/content/G2U09-patterns.md
import type { PracticeItem } from "../u04";

export const G2U09L3_GOAL =
  "I can find the core of a repeating pattern — the smallest part that repeats.";

export const G2U09L3_VOCAB = [
  { term: "Core", def: "the smallest part of a repeating pattern. The core happens again and again to make the whole pattern." },
  { term: "Element", def: "one single thing in a pattern: one bead, one shape, one clap." },
  { term: "Attribute", def: "a way elements can differ: colour, shape, size, or sound." },
  { term: "Extend", def: "to make a pattern longer by adding more repeats of its core." },
];

export const G2U09L3_TEACHING = {
  workedExample:
    "A necklace goes: triangle, circle, square, triangle, circle, square, triangle, circle, square. Step 1 - LOOK FOR THE SHORTEST PART THAT COMES BACK: \"triangle\" alone does not repeat by itself - after triangle comes circle, then square, then triangle again. Step 2 - TEST THE PART: triangle, circle, square. Lay it along the necklace: it matches, then matches again, then again. Step 3 - NAME THE CORE: the core is triangle, circle, square - 3 elements. Say it plainly: the core is the SMALLEST part that tiles the whole pattern with no leftovers and no changes.",
  selfExplanation: {
    prompt: "Why is 'triangle' not the core of the necklace?",
    choices: [
      "The core repeats in order — after triangle comes circle, not triangle again",
      "Because triangle comes first in the row",
      "The core is the first element of the pattern",
    ],
    answer: "The core repeats in order — after triangle comes circle, not triangle again",
  },
  paired: "Drums and bells: drum, bell, drum, bell, drum, bell. What is the core? -> drum, bell",
  faded:
    "\"Pattern: moon, star, moon, star. The core is ___.\" -> moon, star",
};

export const G2U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Star, moon, star, moon, star, moon. What is the core?",
    answer: "Star, moon",
    hints: [
      "What is the shortest part that comes back?",
      "Try 2 elements: does the pair tile the row?",
      "The core starts with star and has 2 elements.",
    ],
    wrongFeedback:
      "Test the shortest part: does \"star, moon\" tile the whole row with nothing left over? It does.",
  },
  {
    n: 2, type: "short",
    question: "The core is: cup, cup, plate. Write the pattern with the core used 2 times.",
    answer: "Cup, cup, plate, cup, cup, plate",
    hints: [
      "What does \"used 2 times\" mean for writing the row?",
      "Write the core once, then write it again, whole.",
      "Your row has 6 elements: the core, then the core again.",
    ],
    wrongFeedback:
      "Write the core, then write the whole core again, in the same order.",
  },
  {
    n: 3, type: "mc",
    question: "What is the core of: red, blue, blue, red, blue, blue?",
    choices: ["red", "blue, blue", "red, blue", "red, blue, blue"], answer: "red, blue, blue",
    hints: [
      "Test choice C first: does \"red, blue\" tile the row?",
      "Tiling \"red, blue\" gives red, blue, red, blue - the row has an extra blue each time.",
      "The true core has 3 elements and ends in 2 blues.",
    ],
    wrongFeedback:
      "Test each choice by tiling: only \"red, blue, blue\" covers the row exactly, twice.",
  },
  {
    n: 4, type: "short",
    question: "Bell, drum, bell, drum, bell, __. What comes next?",
    answer: "Drum",
    hints: [
      "What is the core here?",
      "The core is a pair; the row stops on the pair's first element.",
      "The pair's second element comes next.",
    ],
    wrongFeedback:
      "The core is \"bell, drum.\" The row stops after a bell - the core's first element - so the second element follows.",
  },
  {
    n: 5, type: "short",
    question: "A necklace core is: gold bead, gold bead, black bead. The core is used 3 times. How many gold beads are in the necklace?",
    answer: "6 gold beads", accept: ["6"],
    hints: [
      "How many gold beads are in ONE core?",
      "2 gold beads per core, and 3 cores.",
      "Add 2 three times.",
    ],
    wrongFeedback:
      "Each core holds 2 gold beads. The core is used 3 times: 2 + 2 + 2.",
  },
  {
    n: 6, type: "short",
    question: "Fill the gap: sun, star, sun, __, sun, star.",
    answer: "Star",
    hints: [
      "What is the core of this row?",
      "The core is \"sun, star\"; the gap is inside the second repeat.",
      "The gap takes the core's second element.",
    ],
    wrongFeedback:
      "The core is \"sun, star.\" The gap sits in the second spot of a core: the core's second element.",
  },
  {
    n: 7, type: "mc",
    question: "Which core changes by colour AND shape?",
    choices: ["Red circle, red circle", "Big star, big star", "Red circle, blue square", "Blue dot, blue dot"], answer: "Red circle, blue square",
    hints: [
      "In each choice, what changes from element 1 to element 2?",
      "Look for one choice where colour changes AND shape changes.",
      "Red -> blue with circle -> square is one choice only.",
    ],
    wrongFeedback:
      "In C, red -> blue changes colour, and circle -> square changes shape. The others repeat one element unchanged.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim looks at: apple, pear, apple, banana, apple, pear, apple, banana. Kim says the core is \"apple, pear.\" What is the true core?",
    answer: "\"Apple, pear\" does not tile the row: in the fourth spot the row has a banana where the core would need a pear. The true core is 4 elements: apple, pear, apple, banana.", accept: ["\"Apple, pear\" fails at the fourth spot (banana); the core is apple, pear, apple, banana", "The core is apple, pear, apple, banana"],
    hints: [
      "Tile Kim's core along the row: apple, pear, apple, pear... where does it break?",
      "Spot 4: the core needs a pear; the row has a banana.",
      "The core must be longer: it is the part that truly repeats - count its elements.",
    ],
    wrongFeedback:
      "Tile \"apple, pear\" along the row and watch the fourth spot: the core asks for a pear, but the row has a banana. A core must match everywhere.",
  },
  {
    n: 9, type: "short",
    question: "A border core has 4 elements: leaf, leaf, flower, berry. The border uses the core 3 times. How many elements are in the border?",
    answer: "12 elements", accept: ["12"],
    hints: [
      "How many elements does one use of the core add?",
      "4 elements, used 3 times.",
      "Add 4 + 4 + 4.",
    ],
    wrongFeedback:
      "Each use adds 4 elements. 3 uses: 4 + 4 + 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Big fish, small fish, shell, big fish, small fish, shell, big fish, __, __. (a) What is the core? (b) Fill the 2 gaps.",
    answer: "(a) Big fish, small fish, shell. (b) Small fish, shell.", accept: ["big fish, small fish, shell; small fish, shell", "Big fish, small fish, shell. Small fish, shell.", "Big fish, small fish, shell; small fish; shell"],
    hints: [
      "(a) Lay the first 3 elements along the row - do they tile it? (b) The gaps are in the third repeat of the core.",
      "(a) The first 3 elements repeat exactly. (b) The third repeat starts with big fish; its next 2 elements are the gaps.",
      "(a) Name the 3 elements. (b) Continue the core from big fish.",
    ],
    wrongFeedback:
      "(a) The smallest part that tiles the row exactly. (b) After the third core starts with big fish, its second and third elements follow.",
  },
];

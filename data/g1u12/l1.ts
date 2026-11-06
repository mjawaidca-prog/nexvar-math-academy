// Lesson G1U12 L1 - transcribed from curriculum/content/G1U12-patterns-cycles.md
import type { PracticeItem } from "../u04";

export const G1U12L1_GOAL =
  "I can find the core - the part that repeats - in a pattern.";

export const G1U12L1_VOCAB = [
  { term: "Pattern", def: "something that repeats in the same way, over and over." },
  { term: "Core", def: "the part of the pattern that repeats." },
  { term: "Repeat", def: "to happen again in the same way." },
  { term: "Part", def: "one piece of the core, like one colour or one sound." },
];

export const G1U12L1_TEACHING = {
  workedExample:
    "Pattern: red, blue, red, blue, red, blue. Step 1: Read it slowly: red, blue - red, blue - red, blue. Step 2: The same part keeps coming back: red, blue. Step 3: Say it: the core is red, blue. The core has 2 parts. Say it plainly: the core is the smallest part that repeats to make the whole pattern.",
  selfExplanation: {
    prompt: "Pattern: sun, moon, sun, moon. What is the core?",
    choices: [
      "Sun, moon",
      "Sun, moon, sun",
      "Moon, sun",
    ],
    answer: "Sun, moon",
  },
  paired: "Pattern: cat, dog, cat, dog, cat, dog. What is the core? -> Cat, dog",
  faded:
    "\"Pattern: up, down, up, down. The core is ___ and ___.\" -> up; down",
};

export const G1U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: green, yellow, green, yellow, green, yellow. What is the core?",
    answer: "Green, yellow", accept: ["green, yellow"],
    hints: [
      "Read the pattern slowly. Where does it start over?",
      "Green, yellow - then green, yellow again.",
      "The part that repeats is the first two colours: ___ , ___.",
    ],
    wrongFeedback:
      "Read the pattern in chunks. The core is the chunk that comes back again and again.",
  },
  {
    n: 2, type: "mc",
    question: "Pattern: star, star, moon, star, star, moon. What is the core?",
    choices: ["Star, moon", "Star, star, moon", "Moon, star"], answer: "Star, star, moon",
    hints: [
      "How many stars come before each moon?",
      "Two stars, then a moon - then it starts over.",
      "Pick the choice with two stars and a moon, in that order.",
    ],
    wrongFeedback:
      "Count the stars before the moon: two stars, then a moon. That whole chunk repeats.",
  },
  {
    n: 3, type: "short",
    question: "Pattern: up, down, up, down, up, down. How many parts are in the core?",
    answer: "2",
    hints: [
      "What is the core of this pattern?",
      "The core is up, down.",
      "Count the parts in up, down: how many?",
    ],
    wrongFeedback:
      "The core is up, down. Count the parts in the core, not in the whole pattern.",
  },
  {
    n: 4, type: "short",
    question: "Pattern: circle, circle, circle, circle. What is the core?",
    answer: "Circle", accept: ["circle"],
    hints: [
      "Is anything different in this pattern?",
      "Every part is a circle. The pattern still repeats.",
      "A core can be just 1 part. The core is ___.",
    ],
    wrongFeedback:
      "The same part over and over can be a core of just 1 part.",
  },
  {
    n: 5, type: "short",
    question: "Sam makes a pattern with blocks: green, green, yellow, green, green, yellow. Tell Sam the core of his pattern.",
    answer: "Green, green, yellow", accept: ["green, green, yellow"],
    hints: [
      "Where does Sam's pattern start over?",
      "Green, green, yellow - then green again. The start-over point is after the yellow.",
      "The core is everything up to the yellow: green, ___, ___.",
    ],
    wrongFeedback:
      "Find where the pattern starts over. Everything from the start to that point is the core.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern: cat, dog, bird, cat, dog, bird. Mia says the core is \"cat, dog.\" Why is Mia wrong?",
    choices: ["The core is cat, dog, bird — she left out the bird", "The core is cat, dog — Mia is right", "The core is just bird"], answer: "The core is cat, dog, bird — she left out the bird",
    hints: [
      "What comes after dog in the pattern?",
      "Bird comes after dog - then the pattern starts over at cat.",
      "The core has three parts, not two: cat, ___, ___.",
    ],
    wrongFeedback:
      "After dog comes bird, not cat. The core must have every part that comes before the pattern starts over.",
  },
  {
    n: 7, type: "short",
    question: "Pattern: A, B, C, D, A, B, C, D. How many parts are in the core?",
    answer: "4",
    hints: [
      "Where does the pattern start over?",
      "It starts over at the second A.",
      "Count the parts before the second A: A, B, C, ___ - that count is your answer.",
    ],
    wrongFeedback:
      "The pattern starts over at the second A. Count the parts before it: A, B, C, D.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: drum, bell, bell, drum, bell, bell. What is the core?",
    choices: ["Drum, bell, bell", "Drum, bell", "Bell, bell, drum"], answer: "Drum, bell, bell",
    hints: [
      "Read it slowly: drum, bell, bell - what comes next?",
      "Drum comes again. That is the start-over point.",
      "Write all the parts before the pattern starts over: drum, ___, ___.",
    ],
    wrongFeedback:
      "Say the pattern slowly and stop where it starts over. Write every part up to that point.",
  },
];

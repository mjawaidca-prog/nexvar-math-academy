// Lesson G1U12 L4 - transcribed from curriculum/content/G1U12-patterns-cycles.md
import type { PracticeItem } from "../u04";

export const G1U12L4_GOAL =
  "I can show the same pattern in a different way.";

export const G1U12L4_VOCAB = [
  { term: "Same pattern", def: "the core repeats in the same way, even with new parts." },
  { term: "Different way", def: "new parts or new actions, but the same core shape." },
  { term: "Match", def: "two patterns match when their cores work the same way." },
];

export const G1U12L4_TEACHING = {
  workedExample:
    "Pattern 1: red, blue, red, blue. Pattern 2: clap, stomp, clap, stomp. Step 1: Find each core. Pattern 1: red, blue. Pattern 2: clap, stomp. Step 2: Give the parts letters. Red = A, blue = B: A, B. Clap = A, stomp = B: A, B. Step 3: The letter cores are the same: A, B. Say it: the two patterns are the same pattern in different ways. Say it plainly: new parts are fine. The core must work the same way.",
  selfExplanation: {
    prompt: "How can you tell two patterns are the same pattern?",
    choices: [
      "Their letter cores match",
      "They use the same colours",
    ],
    answer: "Their letter cores match",
  },
  paired: "Pattern 1: up, down, up, down. Use A for up and B for down. Write the pattern with letters. -> A, B, A, B",
  faded:
    "\"Pattern: green, green, red, green, green, red. With letters (green = A, red = B), the core is ___, ___, ___.\" -> A, A, B",
};

export const G1U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern 1: red, blue, red, blue. Pattern 2: clap, stomp, clap, stomp. Do they show the same pattern?",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Find the core of each pattern.",
      "Pattern 1: red, blue. Pattern 2: clap, stomp. Both are two different parts taking turns.",
      "Two parts taking turns is the same core shape - so yes or no?",
    ],
    wrongFeedback:
      "Both cores work as A, B - two different parts taking turns. New parts, same pattern.",
  },
  {
    n: 2, type: "mc",
    question: "Pattern: A, B, A, B. Which shows the same pattern?",
    choices: ["Sun, sun, moon, sun", "Big, small, big, small", "Cat, dog, bird, cat"], answer: "Big, small, big, small",
    hints: [
      "The letter pattern is A, B - two parts taking turns.",
      "Check A: sun comes twice in a row. Check C: it has three different parts.",
      "Only one choice takes turns with exactly two parts - which one?",
    ],
    wrongFeedback:
      "Only B takes turns with two different parts: big = A, small = B. A repeats sun twice; C has three different parts.",
  },
  {
    n: 3, type: "short",
    question: "Show the pattern \"up, down, up, down\" with letters. Use A for up and B for down. Write the letters.",
    answer: "A, B, A, B",
    hints: [
      "Go part by part. What letter stands for up? For down?",
      "Up -> A, down -> B, up -> A, down -> B.",
      "Write the four letters in order, with commas.",
    ],
    wrongFeedback:
      "Swap each part for its letter, in the same order: up -> A, down -> B, up -> A, down -> B.",
  },
  {
    n: 4, type: "short",
    question: "Pattern 1: green, green, red, green, green, red. Pattern 2: drum, drum, bell, drum, drum, bell. Pattern 3: green, red, green, red. Which two patterns show the same pattern?",
    answer: "Patterns 1 and 2", accept: ["patterns 1 and 2", "1 and 2"],
    hints: [
      "Write the letter core of each pattern.",
      "Pattern 1: A, A, B. Pattern 2: A, A, B. Pattern 3: A, B.",
      "The two patterns with the same letter core are numbers ___ and ___.",
    ],
    wrongFeedback:
      "Patterns 1 and 2 both work as A, A, B. Pattern 3 works as A, B - a different core.",
  },
  {
    n: 5, type: "short",
    question: "Mia made a pattern with shapes: circle, circle, square, circle, circle, square. She wants the same pattern with sounds. A circle means clap. A square means stomp. What sounds does she make?",
    answer: "Clap, clap, stomp, clap, clap, stomp", accept: ["clap, clap, stomp, clap, clap, stomp"],
    hints: [
      "What is the letter core of Mia's shape pattern?",
      "Circle, circle, square is A, A, B. Now swap: circle -> clap, square -> stomp.",
      "Say the core with sounds, then say it again: clap, ___, ___, ...",
    ],
    wrongFeedback:
      "Swap each shape for its sound, in the same order. The core stays A, A, B: clap, clap, stomp.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern 1: A, B, C, A, B, C. Pattern 2: red, red, blue, red, red, blue. Jay says, \"They are the same pattern - both cores have three parts.\" Why is Jay wrong?",
    answer: "Three parts is not enough. In Pattern 1 all three parts are different (A, B, C). In Pattern 2 the first two parts are the same (A, A, B). The patterns do not match.", accept: ["The parts repeat in different ways (A, B, C vs A, A, B)", "the parts repeat in different ways", "Three parts is not enough"],
    hints: [
      "Write the letter core of Pattern 2.",
      "Pattern 2 is A, A, B: the first two parts are the same part. Pattern 1 is A, B, C: all different.",
      "Jay only counted parts. Say what is different about HOW the parts repeat.",
    ],
    wrongFeedback:
      "Count is only one thing to check. Look at HOW the parts repeat: all different is not the same as two-the-same-then-one-different.",
  },
  {
    n: 7, type: "mc",
    question: "Which letter pattern matches \"clap, clap, stomp\"?",
    choices: ["A, A, B", "A, B, A", "A, B, B"], answer: "A, A, B",
    hints: [
      "Give clap a letter. It comes first, twice.",
      "Clap, clap is A, A. Stomp is a new part, so it gets a new letter.",
      "Pick the choice that starts with two of the same letter.",
    ],
    wrongFeedback:
      "Clap repeats first: clap = A, clap = A, then a new part: stomp = B.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Make the same pattern as \"sun, moon, moon\" using shapes. Use a star for sun and a heart for moon. Write the pattern two times.",
    answer: "Star, heart, heart, star, heart, heart", accept: ["star, heart, heart, star, heart, heart"],
    hints: [
      "What is the core shape of sun, moon, moon?",
      "It is A, B, B: one of the first, two of the second. Swap in the shapes: sun -> star, moon -> heart.",
      "Write A, B, B with shapes, then write it a second time.",
    ],
    wrongFeedback:
      "Keep the core shape: one of the first part, then two of the second part - twice. Swap sun -> star and moon -> heart everywhere.",
  },
];

// Lesson G3U06 L1 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";

export const G3U06L1_GOAL =
  "I can split one whole into equal parts and name one part a unit fraction - and I know the parts must be EQUAL, and that more parts means smaller parts.";

export const G3U06L1_VOCAB = [
  { term: "Whole", def: "the one full thing a fraction talks about: one strip, one pizza, one group." },
  { term: "Equal parts", def: "parts that are exactly the same size. Fractions only count equal parts." },
  { term: "Unit fraction", def: "one equal part of a whole: 1/4 is one part when a whole is split into 4 equal parts." },
  { term: "Denominator", def: "the total number of equal parts in the whole. In 1/4, the denominator 4 says the whole was split into 4 equal parts." },
];

export const G3U06L1_TEACHING = {
  workedExample:
    "One paper strip is ONE whole. Fold it so it makes 4 parts. Open it up: the 4 parts are exactly the same size - they are EQUAL parts. One of these parts is called 1/4 (one fourth). Say what the 4 means: the whole was split into 4 equal parts. The 1 means: we are talking about ONE of the parts. Every fraction in this unit starts the same way: one whole, split into equal parts.",
  selfExplanation: {
    prompt: "In 1/4, what does the 4 tell you?",
    choices: [
      "The whole was split into 4 equal parts",
      "There are 4 wholes",
    ],
    answer: "The whole was split into 4 equal parts",
  },
  paired: "A whole is split into 6 equal parts. What is one part called? -> 1/6",
  faded:
    "\"A whole split into 8 equal parts: one part is ___.\" -> 1/8",
};

export const G3U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A sandwich is cut into 4 equal parts. What fraction is one part?",
    answer: "1/4",
    hints: [
      "How many equal parts is the whole cut into?",
      "One part of a whole split into 4 equal parts is written with denominator 4 and numerator 1.",
      "The unit fraction is 1 over the number of equal parts.",
    ],
    wrongFeedback:
      "The denominator counts ALL the equal parts in the whole: 4. One part is the unit fraction.",
  },
  {
    n: 2, type: "mc",
    question: "Which shows a unit fraction?",
    choices: ["3/4", "1/6", "4/4", "2/5"], answer: "1/6",
    hints: [
      "What makes a fraction a UNIT fraction? Look at the numerators.",
      "Only one choice has numerator 1.",
      "The choice with 1 over 6 is one equal part of a whole split into 6.",
    ],
    wrongFeedback:
      "A unit fraction is ONE equal part - its numerator is 1. 4/4 is one whole, not one part.",
  },
  {
    n: 3, type: "short",
    question: "A ribbon is folded into 8 equal parts. Each part is ___ of the ribbon.",
    answer: "1/8",
    hints: [
      "Count the equal parts in the whole ribbon.",
      "One part gets numerator 1; the total parts become the denominator.",
      "Write 1 over the count of parts.",
    ],
    wrongFeedback:
      "One part of 8 equal parts. The denominator is the total number of equal parts.",
  },
  {
    n: 4, type: "mc",
    question: "A pie is cut into 3 pieces. The pieces are NOT the same size. Can each piece be called 1/3?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "What must be true about the parts before a fraction can name them?",
      "Fractions count parts that are all the same size. These are not.",
      "The answer is the one that says the pieces cannot be named 1/3.",
    ],
    wrongFeedback:
      "Fractions name EQUAL parts only. Unequal pieces cannot be named with a denominator.",
  },
  {
    n: 5, type: "short",
    question: "Maya shares one granola bar with her sister. The bar is cut into 2 equal parts. What fraction of the bar does each girl get?",
    answer: "1/2",
    hints: [
      "How many equal parts is the one bar cut into?",
      "Each girl gets ONE of the parts.",
      "One part of 2 equal parts has denominator 2.",
    ],
    wrongFeedback:
      "One whole bar, 2 equal parts, one part each.",
  },
  {
    n: 6, type: "short",
    question: "A whole is split into 12 equal parts. Write the unit fraction for one part.",
    answer: "1/12",
    hints: [
      "A unit fraction has numerator 1. What goes underneath?",
      "The total number of equal parts in the whole: 12.",
      "Write 1 over 12.",
    ],
    wrongFeedback:
      "The biggest denominator in Grade 3 is 12 - the naming works the same way: 1 over the total parts.",
  },
  {
    n: 7, type: "short",
    question: "Two wholes are the same size. Whole A is split into 4 equal parts. Whole B is split into 8 equal parts. Which unit fraction is bigger, 1/4 or 1/8?",
    answer: "1/4",
    hints: [
      "The wholes are the same size. Which split makes FEWER parts?",
      "Fewer parts in the same whole means each part takes more of the whole.",
      "The whole split into 4 makes the bigger unit fraction.",
    ],
    wrongFeedback:
      "Same whole size: fewer parts means each part is bigger. 4 parts beat 8 parts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai cuts a strip into 4 parts and says each part is 1/4. But his parts are NOT equal - one part is much longer than the others. Find Kai's mistake.",
    answer: "The parts are not equal, so they cannot be called 1/4", accept: ["The parts are not equal, so they cannot be called 1/4. A denominator counts only EQUAL parts - Kai must cut 4 parts that are all the same size"],
    hints: [
      "What does the name 1/4 promise about the parts?",
      "It promises 4 parts that are all the same size. Look at Kai's longest part.",
      "His mistake is calling unequal parts by an equal-parts name.",
    ],
    wrongFeedback:
      "Naming the parts 1/4 claims they are equal. If one part is longer, the name is false, even though there are 4 parts.",
  },
  {
    n: 9, type: "short",
    question: "One whole pizza is cut into 6 equal slices. Jon eats one slice. What fraction of the pizza did Jon eat?",
    answer: "1/6",
    hints: [
      "How many equal slices is the whole pizza cut into?",
      "Jon ate one slice - one part.",
      "One part of 6 equal parts: numerator 1, denominator 6.",
    ],
    wrongFeedback:
      "One slice out of 6 equal slices: the unit fraction with denominator 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A whole is split into 10 equal parts. (a) What fraction is one part? (b) A same-size whole is split into 5 equal parts - what fraction is one part? (c) Which part is bigger?",
    answer: "(a) 1/10 (b) 1/5 (c) The 1/5 part is bigger", accept: ["1/10; 1/5; 1/5 is bigger", "1/10, 1/5, the 1/5 part"],
    hints: [
      "Part (a): one part of 10 equal parts. Part (b): one part of 5 equal parts.",
      "Part (c): same whole size - fewer parts means bigger parts.",
      "Compare your two unit fractions: the one with the smaller denominator names the bigger part.",
    ],
    wrongFeedback:
      "All three parts must be right. Fewer equal parts in the same whole means bigger parts: 5 parts beat 10 parts.",
  },
];

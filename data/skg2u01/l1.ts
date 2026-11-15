// Lesson SKG2U01 L1 - SK G2 SS2.2 "Demonstrate understanding of non-standard
// units for measurement of mass" (estimating, measuring, comparing).
import type { PracticeItem } from "../u04";
import type { SKG2U01LessonData } from "./index";

export const SKG2U01L1_GOAL =
  "I can measure the mass of an object with a balance using non-standard units, like marbles or blocks, and compare masses measured in the same unit.";

export const SKG2U01L1_VOCAB = [
  { term: "Mass", def: "how heavy something is. We measure mass with a balance." },
  { term: "Non-standard unit", def: "an everyday object you use to measure with, like a marble, a block, or a paper clip - not a scale unit like a kilogram." },
  { term: "Balance", def: "a tool with two pans. You put the object on one pan and units on the other; when the pans are level, the masses match." },
];

export const SKG2U01L1_TEACHING: SKG2U01LessonData["teaching"] = {
  workedExample:
    "We measure the mass of a book with marbles. Put the book on one pan of the balance. Add marbles to the other pan, one at a time: 1, 2, 3 ... until the pans are level. It takes 8 marbles to balance the book, so the mass of the book is about 8 marbles. Two rules make the measurement fair: every unit on the pan must be the SAME unit (all marbles, not a mix), and you count the units only when the pans are level.",
  selfExplanation: {
    prompt: "Why must every unit on the pan be the same unit?",
    choices: [
      "So the count tells the mass in ONE unit - mixing units makes the count meaningless",
      "Because marbles look nicer when they are all in a row",
      "Because a balance only works when you use marbles",
    ],
    answer: "So the count tells the mass in ONE unit - mixing units makes the count meaningless",
  },
  paired:
    "An apple is placed on a balance. Blocks are added to the other pan until the pans are level: it takes 5 blocks. What is the mass of the apple in blocks? -> About 5 blocks - the pans are level, and 5 blocks were needed.",
  faded:
    "A boot balances 12 cubes, so the mass of the boot is about ___ cubes. A shoe balances 7 of the same cubes, so the ___ is heavier. -> 12; boot",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ count: 1 }], label: "book" },
      right: { groups: [{ count: 8 }], label: "8 marbles" },
      tilt: "level",
      caption: "The book balances 8 marbles, so the mass of the book is about 8 marbles. (The single counter on the left pan stands for the book.)",
    },
    paired: {
      kind: "balance",
      left: { groups: [{ count: 1 }], label: "apple" },
      right: { groups: [{ count: 5 }], label: "5 blocks" },
      tilt: "level",
      caption: "The apple balances 5 blocks, so its mass is about 5 blocks.",
    },
  },
};

export const SKG2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to measure the mass of a book 'in marbles'?",
    choices: [
      "Count how many marbles balance the book on a balance",
      "Count the pages of the book",
      "See how long the book is in marbles",
    ],
    answer: "Count how many marbles balance the book on a balance",
    hints: [
      "Mass is about heaviness, measured on a balance.",
      "You put the book on one pan and marbles on the other until they are level.",
      "Pick the choice about balancing the book with marbles.",
    ],
    wrongFeedback:
      "Measuring mass in marbles means balancing: put the book on one pan and count the marbles that make the other pan level. Counting pages is counting, and length in marbles measures how long, not how heavy.",
  },
  {
    n: 2, type: "short",
    question: "A lunchbox balances 6 blocks. A juice box balances 2 blocks. How many more blocks does the lunchbox balance than the juice box?",
    answer: "4 blocks", accept: ["4", "four blocks"],
    hints: [
      "Both were measured in the same unit - blocks - so you can compare the counts.",
      "Lunchbox 6 blocks, juice box 2 blocks. Subtract.",
      "6 - 2 = 4 blocks.",
    ],
    wrongFeedback:
      "Both masses are in blocks, so compare the counts directly: 6 - 2 = 4. The lunchbox balances 4 more blocks than the juice box.",
  },
  {
    n: 3, type: "mc",
    question: "To measure mass fairly with a balance, the units you add to the pan must be...",
    choices: ["All the same unit", "A mix of different objects", "Heavier than the object you are measuring"],
    answer: "All the same unit",
    hints: [
      "What did the worked example say about the marbles?",
      "If the units are different sizes, the count does not tell one clear mass.",
      "Fair measuring uses one unit, repeated: all the same unit.",
    ],
    wrongFeedback:
      "A fair measurement repeats ONE unit - all marbles, or all blocks. A mix of different objects gives a count that does not mean anything, because the objects are not the same size.",
  },
  {
    n: 4, type: "short",
    question: "A boot balances 9 cubes. A shoe balances 4 of the same cubes. Which is heavier: the boot or the shoe?",
    answer: "The boot", accept: ["boot", "The boot is heavier"],
    hints: [
      "Same unit (cubes), so compare the counts.",
      "9 cubes against 4 cubes - which count is bigger?",
      "The object that balances more cubes is heavier: the boot.",
    ],
    wrongFeedback:
      "Both were measured in cubes, so the bigger count means the heavier object. The boot balances 9 cubes and the shoe only 4, so the boot is heavier.",
  },
  {
    n: 5, type: "mc",
    question: "You measure a pencil case in marbles: 10 marbles. Then you measure it in big blocks: 4 blocks. Why is the number smaller with blocks?",
    choices: [
      "Blocks are bigger units, so you need fewer of them",
      "The pencil case got lighter while you measured",
      "Blocks are always the best unit for everything",
    ],
    answer: "Blocks are bigger units, so you need fewer of them",
    hints: [
      "Did the pencil case change, or did the unit change?",
      "A bigger unit covers more mass each time, so the count goes down.",
      "Same mass, bigger unit, smaller count.",
    ],
    wrongFeedback:
      "The pencil case never changed - the unit did. Each block is a bigger unit than each marble, so fewer blocks are needed to balance the same mass. Bigger unit, smaller count.",
  },
  {
    n: 6, type: "short",
    question: "An apple balances 5 erasers. A pear also balances 5 erasers. What can you say about the masses of the apple and the pear?",
    answer: "They have the same mass", accept: ["the same mass", "equal", "They are equal", "the same"],
    hints: [
      "Same unit (erasers), and the counts are the same too.",
      "5 erasers and 5 erasers - compare.",
      "Equal counts in the same unit mean equal masses.",
    ],
    wrongFeedback:
      "Both balance exactly 5 of the same unit, so their masses match: the apple and the pear have the same mass.",
  },
  {
    n: 7, type: "mc",
    question: "You know a book balances about 8 marbles. A full backpack is much heavier than the book. Which is the best estimate for the mass of the backpack in marbles?",
    choices: ["About 2 marbles", "About 9 marbles", "About 30 marbles"],
    answer: "About 30 marbles",
    hints: [
      "Use the book as your known object: it is about 8 marbles.",
      "The backpack is MUCH heavier than the book, so its estimate must be much more than 8.",
      "Much more than 8 marbles - about 30.",
    ],
    wrongFeedback:
      "Estimates use what you know: the book is about 8 marbles, and the backpack is much heavier, so its mass must be much more than 8 marbles. About 9 is barely more than the book, and 2 is less. About 30 fits 'much heavier'.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Paz measures a rock on a balance. She puts 3 marbles and 2 big keys on the pan and says, 'The rock's mass is 5.' What is Paz's mistake?",
    answer: "She mixed two different units",
    accept: [
      "She used two different units",
      "The units must all be the same",
      "She mixed units - 3 marbles and 2 keys cannot be counted together as 5 of one unit",
    ],
    hints: [
      "Look at WHAT Paz put on the pan, not just how many things.",
      "Marbles and keys are not the same size. Can they be counted as one unit?",
      "A fair measurement repeats one unit. Paz mixed two different units.",
    ],
    wrongFeedback:
      "Paz counted 5 objects, but they were 3 marbles and 2 keys - two different units of different sizes. A count only tells the mass when every unit is the same. She should measure the rock in all marbles or all keys.",
  },
  {
    n: 9, type: "short",
    question: "A kitten balances 4 blocks. A puppy balances 9 blocks. A rabbit balances 6 blocks. Which animal is the heaviest?",
    answer: "The puppy", accept: ["puppy", "The puppy is heaviest"],
    hints: [
      "All three were measured in the same unit - blocks.",
      "Compare the counts: 4, 9, and 6.",
      "The biggest count is 9 - the puppy.",
    ],
    wrongFeedback:
      "Same unit, so the biggest count is the heaviest animal: the puppy balances 9 blocks, more than the rabbit's 6 and the kitten's 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A mug balances 5 spoons. A bowl balances 8 spoons. Which is heavier: the mug or the bowl? (b) How many more spoons does the heavier one balance?",
    answer: "(a) The bowl (b) 3 spoons",
    accept: ["the bowl; 3 spoons", "Bowl and 3", "(a) Bowl (b) 3"],
    hints: [
      "Same unit (spoons), so compare 5 and 8.",
      "(a) 8 is more than 5. (b) Subtract: 8 - 5.",
      "(a) The bowl. (b) 8 - 5 = 3 spoons.",
    ],
    wrongFeedback:
      "Part (a): both are in spoons, and 8 > 5, so the bowl is heavier. Part (b): 8 - 5 = 3, so the bowl balances 3 more spoons.",
  },
];

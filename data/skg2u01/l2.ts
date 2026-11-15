// Lesson SKG2U01 L2 - SK G2 SS2.2 "Demonstrate understanding of non-standard
// units for measurement of mass" (choosing units, comparing and analysing).
// Indicators served include SK's own examples: an eraser is a poor unit for
// a desk (too many needed); a student is a poor unit for a library book
// (already heavier than the book).
import type { PracticeItem } from "../u04";
import type { SKG2U01LessonData } from "./index";

export const SKG2U01L2_GOAL =
  "I can choose a good non-standard unit for measuring a mass, explain why a unit is a bad choice, and compare masses fairly by using the same unit.";

export const SKG2U01L2_VOCAB = [
  { term: "Good unit choice", def: "a unit that is much smaller than the object, but not so tiny that you need hundreds of them to balance it." },
  { term: "Compare fairly", def: "measure the objects you want to compare with the SAME unit, so the counts can be compared." },
  { term: "Order by mass", def: "line objects up from lightest to heaviest (or heaviest to lightest) using their measurements." },
];

export const SKG2U01L2_TEACHING: SKG2U01LessonData["teaching"] = {
  workedExample:
    "Choosing the unit matters. To measure the mass of a desk with erasers, you would need hundreds of erasers - the unit is far too small, and counting would take forever and invite mistakes. Measuring the same desk in books works better: about 6 books. And some units are too BIG: a library book cannot be measured in 'students', because one student is already heavier than the book - the book balances less than 1 student, which tells you almost nothing. One more rule: to compare two objects, measure BOTH in the same unit. 'The chair balanced 20 marbles and the table balanced 15 blocks' does NOT tell you which is heavier, because marbles and blocks are different units.",
  selfExplanation: {
    prompt: "Why can't we use 'the chair balanced 20 marbles' and 'the table balanced 15 blocks' to decide which is heavier?",
    choices: [
      "Marbles are always heavier than blocks, so any count measured in marbles beats any count measured in blocks",
      "The units are different sizes, so the counts cannot be compared directly",
      "20 is a bigger number than 15, so the chair is heavier and there is nothing to decide",
    ],
    answer: "The units are different sizes, so the counts cannot be compared directly",
  },
  paired:
    "You want to measure the mass of a library book. A classmate suggests using a student as the unit. Is that a good choice? -> No. One student is already heavier than the book, so the book balances less than 1 student - the unit is too big to tell us the book's mass.",
  faded:
    "To compare the masses of two toys fairly, measure both with the ___ unit. A watermelon measured in grapes would take far too many grapes; a better unit would be a ___ unit, like apples. -> same; bigger",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ count: 1 }], label: "desk" },
      right: { groups: [{ count: 6 }], label: "6 books" },
      tilt: "level",
      caption: "A desk balances about 6 books - a workable unit. In erasers it would take hundreds, and a student is too big a unit for small objects.",
    },
  },
};

export const SKG2U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which unit would be a BAD choice for measuring the mass of a desk?",
    choices: ["An eraser", "A book", "A brick"],
    answer: "An eraser",
    hints: [
      "Think about how many of each unit you would need to balance a heavy desk.",
      "A very tiny unit for a very heavy object means counting hundreds of them.",
      "An eraser is far too small for a desk - you would need hundreds.",
    ],
    wrongFeedback:
      "A desk is heavy and an eraser is tiny, so you would need hundreds of erasers - slow and easy to miscount. Books and bricks are much bigger units, so their counts stay small and workable.",
  },
  {
    n: 2, type: "mc",
    question: "Which unit would be a BAD choice for measuring the mass of a library book?",
    choices: ["A marble", "A block", "A student in your class"],
    answer: "A student in your class",
    hints: [
      "Compare the unit itself with the book. Is any unit already heavier than the book?",
      "A unit must be smaller than the object it measures.",
      "A student is already heavier than a library book, so the book balances less than 1 student.",
    ],
    wrongFeedback:
      "A student is heavier than the book all by herself, so the book would balance 'less than 1 student' - the unit is too big to measure the book. Marbles and blocks are smaller than the book, so they work.",
  },
  {
    n: 3, type: "short",
    question: "(a) A chair measures 20 marbles. A table measures 15 big blocks. Can you tell which one is heavier from these measurements? Answer yes or no. (b) What must be the same in both measurements before the counts can be compared?",
    answer: "(a) No (b) The unit",
    accept: ["no; the unit", "No - the same unit must be used for both", "No, the unit must be the same"],
    hints: [
      "Marbles and blocks are different sizes. Does '20' in one unit beat '15' in another?",
      "(a) Different units cannot be compared by count. (b) Both objects must be measured in the same...",
      "(a) No. (b) The unit must be the same.",
    ],
    wrongFeedback:
      "Part (a): No - 20 marbles and 15 blocks are counts in different-sized units, so the numbers cannot be compared directly. Part (b): both objects must be measured in the same unit before their counts mean anything side by side.",
  },
  {
    n: 4, type: "short",
    question: "A pumpkin balances 6 big cans. A squash also balances 6 big cans. A melon balances 4 big cans. Write the order from heaviest to lightest.",
    answer: "Pumpkin and squash are equal and heaviest; melon is lightest",
    accept: ["Pumpkin = squash, then melon", "pumpkin and squash tie, then melon", "Pumpkin, squash, melon"],
    hints: [
      "Same unit (big cans) for all three, so compare the counts.",
      "Pumpkin 6, squash 6, melon 4. Two of them tie.",
      "6 = 6 is a tie for heaviest; 4 is the lightest.",
    ],
    wrongFeedback:
      "All three used big cans, so compare counts: pumpkin 6 and squash 6 tie as heaviest, and the melon at 4 cans is lightest.",
  },
  {
    n: 5, type: "mc",
    question: "Sam measures a bag of potatoes with small stones: 40 stones. Then he measures the same bag with big stones: 16 stones. The bag's mass did not change. Why are the counts different?",
    choices: [
      "Bigger units give smaller counts for the same mass",
      "The bag lost some potatoes between the two measurements",
      "Small stones are heavier than big stones",
    ],
    answer: "Bigger units give smaller counts for the same mass",
    hints: [
      "The bag stayed the same. What changed - the object or the unit?",
      "Each big stone covers more mass, so fewer are needed.",
      "Same mass: bigger unit, smaller count.",
    ],
    wrongFeedback:
      "Nothing about the bag changed - the unit did. Big stones each stand for more mass, so only 16 are needed where 40 small stones were needed. Bigger unit, smaller count, same mass.",
  },
  {
    n: 6, type: "short",
    question: "One winter boot balances about 12 cubes. Estimate: about how many cubes would TWO matching boots balance?",
    answer: "About 24 cubes", accept: ["24", "about 24", "24 cubes"],
    hints: [
      "Two boots are two copies of the same mass.",
      "One boot is about 12 cubes. Double it.",
      "2 x 12 = 24 cubes.",
    ],
    wrongFeedback:
      "Each boot is about 12 cubes, and the two boots match, so together they balance about 2 x 12 = 24 cubes.",
  },
  {
    n: 7, type: "mc",
    question: "To measure the mass of a watermelon, which is the BEST unit choice?",
    choices: ["A grape", "An apple", "A sheet of paper"],
    answer: "An apple",
    hints: [
      "A watermelon is fairly heavy. Which unit gives a count that is easy to work with?",
      "Grapes are so small you would need hundreds. A sheet of paper is far too light.",
      "An apple is a medium unit - a watermelon balances a sensible number of apples.",
    ],
    wrongFeedback:
      "A grape is too small - you would need hundreds to balance a watermelon - and a sheet of paper is lighter still. An apple is big enough that the count stays small and easy to check.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rin says: 'My backpack is heavier than yours. Mine balanced 18 erasers and yours balanced 12 blocks, and 18 is more than 12.' What is wrong with Rin's claim?",
    answer: "The two measurements use different units, so the counts cannot be compared",
    accept: [
      "Different units cannot be compared",
      "She compared counts in different units - erasers and blocks are not the same size",
      "Both backpacks must be measured in the same unit first",
    ],
    hints: [
      "Look at the units in Rin's two measurements. Are they the same?",
      "18 erasers vs 12 blocks: erasers and blocks are different sizes.",
      "Counts can only be compared when the unit is the same.",
    ],
    wrongFeedback:
      "Rin compared counts from two different units. Erasers are much smaller than blocks, so 18 erasers might be less mass than 12 blocks - nobody can tell from those numbers. Both backpacks must be measured in the same unit before anyone can say which is heavier.",
  },
  {
    n: 9, type: "short",
    question: "A teddy bear balances 9 buttons. A doll balances 13 buttons. A robot balances 11 buttons. Which toy is the lightest?",
    answer: "The teddy bear", accept: ["teddy bear", "The teddy bear is lightest"],
    hints: [
      "Same unit (buttons) for all three toys.",
      "Compare 9, 13, and 11. The smallest count is the lightest toy.",
      "9 buttons is the smallest count - the teddy bear.",
    ],
    wrongFeedback:
      "All three were measured in buttons, so the smallest count is the lightest: the teddy bear at 9 buttons, before the robot's 11 and the doll's 13.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) You want to measure the mass of your desk. Which is the better unit: a paper clip or a book? (b) Is the better unit the bigger one or the smaller one?",
    answer: "(a) A book (b) Bigger",
    accept: ["a book; bigger", "Book and bigger", "(a) Book (b) Bigger"],
    hints: [
      "A desk is heavy. Which unit keeps the count small enough to manage?",
      "Paper clips would be needed in the hundreds. A book is a much bigger unit.",
      "(a) A book. (b) The better unit here is the bigger one.",
    ],
    wrongFeedback:
      "Part (a): a book - a desk would need hundreds of paper clips, which is slow and easy to miscount. Part (b): the book works because it is the BIGGER unit, so the count stays small.",
  },
];

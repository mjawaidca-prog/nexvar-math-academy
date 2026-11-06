// Lesson G5U05 L1 - transcribed from curriculum/content/G5U05-improper-mixed.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U05L1_GOAL =
  "I can count in unit fractions past 1 whole, and I can read a model two ways - as an improper fraction and as a mixed number - because both name the same amount.";

export const G5U05L1_VOCAB = [
  { term: "Unit fraction", def: "one equal part of a whole: 1/4 is one quarter-part. Counting unit fractions is how all fractions are built." },
  { term: "Improper fraction", def: "a fraction whose numerator is greater than its denominator, like 7/4. It names an amount bigger than 1 whole. (When the numerator equals the denominator, the fraction is exactly 1 whole.)" },
  { term: "Mixed number", def: "a whole number and a fraction written together, like 1 3/4. It names one amount: 1 whole and 3 quarter-parts more." },
  { term: "Whole", def: "one complete unit: 4/4, 5/5, 6/6 each make exactly 1 whole." },
];

export const G5U05L1_TEACHING = {
  workedExample:
    "Count in quarters. One pizza is cut into 4 equal quarters. Count the quarters as they are served: 1/4, 2/4, 3/4, 4/4. Stop and name it: 4 quarters rebuild the whole pizza, so 4/4 = 1. But the count does not stop - a second pizza is being served. Keep counting: 5/4, 6/4, 7/4, 8/4. 8/4 = 2 wholes. In 5/4 the numerator (5) is greater than the denominator (4). 5/4 is an improper fraction, and it is a perfectly good number: 5/4 = 4/4 + 1/4 = 1 1/4. Past 1, the quarters keep the same size - only the count grows.",
  selfExplanation: {
    prompt: "Why doesn't the count stop at 4/4?",
    choices: [
      "4/4 is exactly 1 whole, and there are more quarter-parts to count past it",
      "The count stops because the first pizza is finished",
      "The count stops at 4/4 because 4/4 uses up both numbers",
    ],
    answer: "4/4 is exactly 1 whole, and there are more quarter-parts to count past it",
  },
  paired: "Count in thirds: 1/3, 2/3, 3/3 = 1, then the next two counts -> 4/3, 5/3",
  faded:
    "\"In sixths: 5/6, 6/6 = 1, ___, 8/6. The missing count is ___ sixths in total, which is 1 whole and ___ sixth.\" -> 7/6; 7; 1 (7/6 = 1 1/6.)",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "1 whole", parts: 4, shaded: 4 }, { label: "5/4", parts: 4, shaded: 1 }], line: { divisions: 4, points: [{ at: { n: 5, d: 4 }, label: "5/4", sublabel: "1 1/4" }] }, caption: "Count in quarters past the whole: 4/4 fills the bar, and the 5th quarter starts a new one — 5/4 = 1 1/4." } satisfies VisualSpec,
  },
};

export const G5U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Counting in fifths: 3/5, 4/5, 5/5, ___, 7/5, 8/5. What fraction is missing?",
    answer: "6/5",
    hints: [
      "Each step adds one fifth - what count comes right after 5/5?",
      "On the line marked in fifths, count the marks in order: 1/5, 2/5, 3/5, 4/5, 5/5, then the next mark.",
      "The mark after 5/5 counts 6 fifth-parts altogether. Write that count over the denominator 5.",
    ],
    wrongFeedback:
      "The count keeps going past 5/5 = 1. Count the fifth-parts one by one and write the total over 5.",
  },
  {
    n: 2, type: "short",
    question: "A 0-2 number line is marked in thirds. On which mark (counting from 0) does 5/3 land, and between which two whole numbers does it sit?",
    answer: "The 5th third mark; between 1 and 2", accept: ["5th mark; between 1 and 2", "The 5th mark, between 1 and 2 (5/3 = 1 2/3)"],
    hints: [
      "How many thirds make 1 whole? Is 5/3 smaller or bigger than 1?",
      "Count third marks from 0: 1/3, 2/3, 3/3 = 1, 4/3, 5/3.",
      "5/3 is two third-steps past 3/3 = 1, so it sits between 1 and the next whole number up.",
    ],
    wrongFeedback:
      "Count the third-marks from 0 without stopping at 1 - the count continues into the second whole.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an improper fraction?",
    choices: ["4/9", "6/6", "11/8", "7/10"], answer: "11/8",
    hints: [
      "An improper fraction has a numerator greater than its denominator - compare the numerator with the denominator in each option.",
      "6/6 has equal numerator and denominator, so it is exactly 1 - not greater.",
      "Only one option counts more parts (11) than the whole is split into (8). Pick that one.",
    ],
    wrongFeedback:
      "Check each option: is the numerator greater than, equal to, or less than the denominator? Only one is greater.",
  },
  {
    n: 4, type: "short",
    question: "Written as bars split into sixths, how many sixth-parts are shaded in 1 5/6?",
    answer: "11 sixth-parts", accept: ["11"],
    hints: [
      "How many sixths are in 1 whole bar?",
      "One whole bar is 6 sixths, and the mixed number adds 5 more sixths.",
      "Add the sixths in the whole bar to the extra sixths and write the total count.",
    ],
    wrongFeedback:
      "A whole bar split in sixths holds 6 sixth-parts. Add the 5 extra parts to those 6.",
  },
  {
    n: 5, type: "short",
    question: "Mina walks on a path marked every 1/4 km. She stops at the mark labelled 7/4 km. How many quarter-kilometre marks did she pass, and how far past the 1 km mark is she?",
    answer: "7 marks; 3/4 km past the 1 km mark", accept: ["7 quarter-kilometre marks; 3/4 km past 1 km", "7 marks, 3/4 km past the 1 km mark (7/4 = 1 3/4)"],
    hints: [
      "The numerator counts the marks - how many quarters are in 7/4?",
      "On the line in quarters, 4/4 = 1 km; count the quarters that come after 4/4 up to 7/4.",
      "Past 1 km there are 7 - 4 quarters left - write that many quarters of a kilometre.",
    ],
    wrongFeedback:
      "7/4 means 7 quarter-marks. Four of them make the first kilometre; count what is left over.",
  },
  {
    n: 6, type: "short",
    question: "Two identical bars are each split into 5 equal parts. The first bar is completely shaded. On the second bar, 3 parts are shaded. Write the total shaded amount (a) as a fraction, (b) as a mixed number.",
    answer: "(a) 8/5 (b) 1 3/5", accept: ["8/5 and 1 3/5", "8/5; 1 3/5"],
    visual: { kind: "fraction", bars: [{ label: "1 whole", parts: 5, shaded: 5 }, { label: "8/5", parts: 5, shaded: 3 }], line: { divisions: 5, points: [{ at: { n: 8, d: 5 }, label: "8/5", sublabel: "1 3/5" }] }, caption: "5 fifths fill the first bar; 3 more make 8/5 = 1 3/5." },
    hints: [
      "Count every shaded fifth, including all the fifths in the full bar.",
      "The full bar holds 5 fifths; the second bar adds 3 more fifths.",
      "For (b): write 1 whole for the full bar, then the leftover fifths over 5.",
    ],
    wrongFeedback:
      "Do not stop counting at the end of the first bar - count all the shaded fifths, then group 5 of them into 1 whole.",
  },
  {
    n: 7, type: "short",
    question: "(a) Write the whole number 3 as a fraction with denominator 4. (b) Write 12/4 as a whole number.",
    answer: "(a) 12/4 (b) 3", accept: ["12/4; 3"],
    hints: [
      "A denominator of 4 means each whole is split into quarters - how many quarters are in 3 wholes?",
      "3 wholes = 3 groups of 4 quarters; 12/4 groups into bundles of 4 quarters.",
      "Write 3 x 4 quarters over 4 for (a); for (b), write the count of full groups.",
    ],
    wrongFeedback:
      "Count in quarters: each whole holds 4 of them, so whole numbers can be written with denominator 4 - and 12 quarters group back into wholes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom counts in fifths: 3/5, 4/5, 5/5 - and then stops. He says: \"6/5 doesn't exist, because a whole only has 5 parts, so you can't have 6 of them.\" Tom's mistake is stopping at one whole - the count of fifth-parts keeps going. Write 6/5 as a mixed number.",
    answer: "6/5 = 1 1/5", accept: ["The count does not stop at one whole. 6/5 is 6 unit fifths: 5 of them rebuild 1 whole (5/5) and 1 fifth is left over, so 6/5 = 1 1/5 - a number bigger than 1.", "1 1/5"],
    hints: [
      "When you count in fifths, what exactly are you counting - wholes, or fifth-parts?",
      "Lay out 6 fifth-parts: 5 of them rebuild 1 whole. What is left over?",
      "Write 6/5 as 5/5 + 1/5 and name the total as a mixed number.",
    ],
    wrongFeedback:
      "A denominator says how many parts make ONE whole - it does not limit how many parts you may count.",
  },
  {
    n: 9, type: "mc",
    question: "Jay says: \"13/6 can't be a real fraction, because the numerator is bigger than the denominator.\" Which reply is correct?",
    choices: [
      "Jay is right - fractions must be smaller than 1",
      "Jay is wrong - 13/6 is a number bigger than 1, the same amount as 2 1/6",
      "Jay is wrong - 13/6 is exactly 2",
      "Jay is wrong - 13/6 is actually smaller than 1",
    ], answer: "Jay is wrong - 13/6 is a number bigger than 1, the same amount as 2 1/6",
    hints: [
      "How many sixths make 1 whole? Can you keep counting sixths past that?",
      "12 sixths make 2 wholes; 13/6 is one sixth more than 2 wholes.",
      "The correct reply says 13/6 is bigger than 1 and gives its mixed-number name.",
    ],
    wrongFeedback:
      "Count in sixths past 6/6 and past 12/6. A fraction is a number - it does not stop existing at 1 whole.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A baker fills trays that hold 6 muffins each. He fills 2 full trays and then bakes 5 more muffins on a third tray. Write the muffins he baked (a) as a fraction of a tray, (b) as a mixed number of trays.",
    answer: "(a) 17/6 (b) 2 5/6 trays", accept: ["17/6; 2 5/6", "17/6 of a tray; 2 5/6 trays"],
    visual: { kind: "fraction", bars: [{ label: "1 whole", parts: 6, shaded: 6 }, { label: "whole", parts: 6, shaded: 6 }, { label: "17/6", parts: 6, shaded: 5 }], line: { max: 3, divisions: 6, points: [{ at: { n: 17, d: 6 }, label: "17/6", sublabel: "2 5/6" }] }, caption: "17 sixths fill two whole trays and 5 sixths of a third: 2 5/6." },
    hints: [
      "How many muffins are in 2 full trays? What fraction of a tray is one muffin?",
      "Count all the muffins in sixths: each full tray is 6/6 of a tray.",
      "For (b): the 2 full trays are the whole-number part - the leftover muffins are the fraction part, over 6.",
    ],
    wrongFeedback:
      "Count every muffin as 1/6 of a tray first (that gives the fraction), then group the sixths into whole trays.",
  },
];

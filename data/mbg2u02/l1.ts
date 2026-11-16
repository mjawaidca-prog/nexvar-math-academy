// Lesson MBG2U02 L1 - MB G2 2.SS.5 "Demonstrate that changing the
// orientation of an object does not alter the measurements of its
// attributes."
import type { PracticeItem } from "../u04";
import type { MBG2U02LessonData } from "./index";

export const MBG2U02L1_GOAL =
  "I can show that turning, tilting, or flipping an object does not change how long it is, how much it holds, how heavy it is, or how much space it covers.";

export const MBG2U02L1_VOCAB = [
  { term: "Orientation", def: "the way an object is turned or facing - standing up, lying down, tilted, or flipped over." },
  { term: "Attribute", def: "something about an object that you can measure, like its length, its mass, or how much it holds." },
  { term: "Capacity", def: "how much an object can hold. A jug with a capacity of 4 cups holds 4 cups of water when it is full." },
  { term: "Measure", def: "to find how long, how heavy, or how big something is, using cubes, centimetres, or other units." },
];

export const MBG2U02L1_TEACHING: MBG2U02LessonData["teaching"] = {
  workedExample:
    "A storybook in a Winnipeg classroom measures 8 cubes long when it is lying flat on a desk. Step 1: stand the book up on its bottom edge and measure the same long side again - it is still 8 cubes. Step 2: flip the book over so the back cover faces up, and measure the long side once more - still 8 cubes. Step 3: the book did not grow or shrink. Only the way it was facing changed. Turning, standing, or flipping an object changes its orientation, but it does not change the object's measurements. That is why the length stayed 8 cubes every time.",
  selfExplanation: {
    prompt: "Why did the book still measure 8 cubes long after it was stood up and flipped over?",
    choices: [
      "Because turning an object does not stretch it or shrink it",
      "Because the cubes get longer when a book stands up on its edge",
      "Because 8 is a lucky number that never changes",
    ],
    answer: "Because turning an object does not stretch it or shrink it",
  },
  paired:
    "A full jug holds 4 cups of water when it stands upright on the counter. The jug is tilted a little to pour, then set upright again, and no water was poured out. -> The jug still holds 4 cups of water: tilting the jug did not change how much it can hold.",
  faded:
    "A ribbon measures 10 cubes long. The ribbon is flipped over end to end. Now the ribbon measures ___ cubes long. -> 10",
};

export const MBG2U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A book lying flat on a desk measures 12 cm along its long side. The book is stood up on its edge. How long is that same side now?",
    choices: ["12 cm", "10 cm", "14 cm"],
    answer: "12 cm",
    hints: [
      "Did standing the book up stretch the book or shrink it?",
      "Only the way the book faces changed. The book itself is the same.",
      "A side that measured 12 cm lying down measures the same standing up.",
    ],
    wrongFeedback:
      "Standing a book up changes its orientation, not its size. The side that measured 12 cm lying flat still measures 12 cm standing up.",
  },
  {
    n: 2, type: "short",
    question: "A full jug holds 4 cups of water. The jug is tilted and then set upright again, and no water is poured out. How many cups of water does the jug hold now?",
    answer: "4 cups", accept: ["4", "four cups", "four"],
    hints: [
      "Tilting a jug does not make a new, bigger or smaller jug.",
      "No water went in and no water came out.",
      "The jug held 4 cups before the tilt, so it holds the same after.",
    ],
    wrongFeedback:
      "Tilting the jug changed only how it was facing. No water was added or poured out, so the jug still holds 4 cups of water.",
  },
  {
    n: 3, type: "mc",
    question: "A flat paper shape covers exactly 6 squares on a grid. The shape is turned around on the grid. How many squares does it cover now?",
    choices: ["4 squares", "8 squares", "6 squares"],
    answer: "6 squares",
    hints: [
      "Turning a shape around does not make the shape bigger or smaller.",
      "The shape is the same piece of paper - it covers the same space.",
      "It covered 6 squares before the turn, so it covers the same number after.",
    ],
    wrongFeedback:
      "Turning a shape changes where it points, not how big it is. The shape still covers exactly 6 squares after it is turned around.",
  },
  {
    n: 4, type: "short",
    question: "A ribbon measures 10 cubes long. The ribbon is flipped over end to end on the table. How many cubes long is the ribbon now?",
    answer: "10 cubes", accept: ["10", "ten cubes", "ten"],
    hints: [
      "Flipping the ribbon does not cut it or stretch it.",
      "It is the same ribbon, just facing the other way.",
      "It measured 10 cubes before the flip, so it measures the same after.",
    ],
    wrongFeedback:
      "Flipping a ribbon over changes its orientation only. The ribbon is still the same length: 10 cubes long.",
  },
  {
    n: 5, type: "mc",
    question: "A closed box has a mass of 3 kg when it sits flat on a scale in Brandon. The box is turned onto its side on the same scale. What is its mass now?",
    choices: ["2 kg", "3 kg", "5 kg"],
    answer: "3 kg",
    hints: [
      "Turning a box does not add anything to it or take anything away.",
      "The box and everything inside it stayed exactly the same.",
      "A mass of 3 kg stays the same when the box is turned.",
    ],
    wrongFeedback:
      "Turning a box onto its side does not change what is inside it or what it is made of, so its mass stays 3 kg.",
  },
  {
    n: 6, type: "short",
    question: "A water bottle measures 20 cm from its top to its bottom. The bottle is laid down on its side on a table. How many centimetres is the bottle from one end to the other while it lies on its side?",
    answer: "20 cm", accept: ["20", "twenty cm", "twenty centimetres"],
    hints: [
      "Lying down does not shorten the bottle.",
      "The distance from one end of the bottle to the other end is the same, standing or lying.",
      "It measured 20 cm standing up, so it measures the same lying down.",
    ],
    wrongFeedback:
      "Laying a bottle on its side changes how it faces, not how long it is. The bottle still measures 20 cm from one end to the other.",
  },
  {
    n: 7, type: "mc",
    question: "A flat mat covers exactly 8 squares on the floor of a gym in Churchill. The mat is flipped over onto its other side. How many squares does it cover now?",
    choices: ["8 squares", "6 squares", "10 squares"],
    answer: "8 squares",
    hints: [
      "Flipping the mat does not make it a bigger or smaller mat.",
      "The mat covers the same amount of floor on either side.",
      "It covered 8 squares before the flip, so it covers the same after.",
    ],
    wrongFeedback:
      "Flipping a mat over does not change its size. The mat still covers exactly 8 squares after it is flipped.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A card measures 9 cm long. Sara flips the card over so the back faces up. How many centimetres long is the card now?",
    answer: "9 cm", accept: ["9", "nine cm", "nine centimetres"],
    hints: [
      "Flipping the card shows its back, but the card itself does not change size.",
      "Nothing was cut off the card and nothing was added to it.",
      "The card was 9 cm long before the flip, so it is the same after.",
    ],
    wrongFeedback:
      "Flipping a card over changes which side faces up, not how long the card is. The card still measures 9 cm long.",
  },
  {
    n: 9, type: "mc",
    question: "A sealed bottle holds 500 mL of water when it stands upright. The bottle is laid on its side in a lunch bag, still sealed. How much water does the bottle hold now?",
    choices: ["400 mL", "600 mL", "500 mL"],
    answer: "500 mL",
    hints: [
      "The bottle is sealed, so no water went in or out.",
      "Lying down does not change how much a bottle can hold.",
      "It held 500 mL standing up, so it holds the same lying down.",
    ],
    wrongFeedback:
      "The sealed bottle holds the same amount of water no matter how it is facing. It still holds 500 mL when it lies on its side.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Tom turns a book upside down and says, 'Now the book is heavier, because it is upside down.' Is Tom correct?",
    choices: [
      "Yes - upside-down objects are heavier",
      "No - turning a book does not change its mass",
      "Yes - upside-down books always gain mass",
    ],
    answer: "No - turning a book does not change its mass",
    hints: [
      "Did turning the book add pages to it or take pages away?",
      "The book is exactly the same book, just facing a new way.",
      "Mass does not change when only the orientation changes.",
    ],
    wrongFeedback:
      "Turning a book upside down changes its orientation only. Nothing was added to the book, so its mass stays exactly the same. Tom is not correct.",
  },
];

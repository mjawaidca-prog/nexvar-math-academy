// Lesson G2U05 L7 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U05L7_GOAL =
  "I can read a length story and choose the operation that fits it.";

export const G2U05L7_VOCAB = [
  { term: "Centimetre", def: "a unit for measuring length, written cm. A fingernail is about 1 cm wide." },
  { term: "Length", def: "how long something is, from one end to the other." },
  { term: "Total", def: "the whole amount when parts join. Joining lengths gives a total length." },
  { term: "Left", def: "what remains after part of a length is cut or used." },
];

export const G2U05L7_TEACHING = {
  workedExample:
    "A red ribbon is 46 cm long. A blue ribbon is 38 cm long. How long are they together? Step 1 - READ THE STORY: the ribbons join end to end, so we add. Step 2 - ADD WITH PARTS: tens 40 + 30 = 70; ones 6 + 8 = 14; join: 70 + 14 = 84. Step 3 - NAME THE UNIT: the answer is a length: 84 cm.",
  selfExplanation: {
    prompt: "Why is the answer written with 'cm'?",
    choices: [
      "We added lengths, so the answer is a length in centimetres",
      "Every answer in this unit needs cm",
      "The story was about a ribbon, and ribbons are measured in cm",
    ],
    answer: "We added lengths, so the answer is a length in centimetres",
  },
  paired: "A string is 57 cm. A second string is 29 cm. How long together? -> 86 cm (70 + 16)",
  faded: "A board is 64 cm. A strip is 27 cm. Together: 64 + 27 = ___ cm -> 91 cm",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 88, start: 0, jumps: [{ from: 0, to: 46, label: "46 cm" }, { from: 46, to: 84, label: "38 cm more" }], caption: "Joining lengths end to end is adding jumps: the red ribbon's 46 cm, then the blue ribbon's 38 cm more, lands on 84 cm." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 90, start: 0, jumps: [{ from: 0, to: 57, label: "57 cm" }, { from: 57, to: 86, label: "29 cm more" }], caption: "57 cm, then 29 cm more: 86 cm together." } satisfies VisualSpec,
  },
};

export const G2U05L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "35 cm + 42 cm = ___",
    answer: "77 cm", accept: ["77"],
    hints: [
      "Both parts are lengths that join. Which operation?",
      "Tens: 30 + 40 = 70. Ones: 5 + 2 = 7.",
      "Join the parts and write the unit.",
    ],
    wrongFeedback: "Tens part 70, ones part 7. Join them, and keep the unit: cm.",
  },
  {
    n: 2, type: "short",
    question: "94 cm - 37 cm = ___",
    answer: "57 cm", accept: ["57"],
    hints: [
      "Count on from 37. Which ten comes first?",
      "37 -> 40 is 3, and 40 -> 90 is 50.",
      "Add the last jump, 90 -> 94, to your jumps.",
    ],
    wrongFeedback: "Count on from 37 to 94: land on 40, then on 90, then on 94.",
  },
  {
    n: 3, type: "mc",
    question: "A pencil is 16 cm long. A ruler is 30 cm long. Together they are:",
    choices: ["14 cm", "44 cm", "46 cm", "56 cm"], answer: "46 cm",
    hints: [
      "Do the pencil and ruler join, or does one leave?",
      "Joining means 16 + 30.",
      "16 + 30 is 16 with 3 more tens - count the tens.",
    ],
    wrongFeedback: "\"Together\" means join the lengths: add 16 and 30. Taking them apart (30 - 16) answers a different story.",
  },
  {
    n: 4, type: "short",
    question: "68 cm - 29 cm = ___",
    answer: "39 cm", accept: ["39"],
    hints: [
      "Count on from 29: what is the first landing?",
      "29 -> 30 is 1, and 30 -> 60 is 30.",
      "Add the last jump, 60 -> 68, to your jumps.",
    ],
    wrongFeedback: "Count on from 29: land on 30, then on 60, then on 68.",
  },
  {
    n: 5, type: "short",
    question: "A hose is 75 cm long. Mia joins on a piece 18 cm long. How long is the hose now?",
    answer: "93 cm", accept: ["93"],
    visual: { kind: "numberLine", min: 0, max: 96, start: 0, jumps: [{ from: 0, to: 75, label: "75 cm" }, { from: 75, to: 93, label: "18 cm more" }], caption: "The hose was 75 cm. Joining on an 18 cm piece lands on 93 cm." },
    hints: [
      "Does the hose get longer or shorter?",
      "Add: land on 80 first - 75 + 5.",
      "Now add the rest of the 18.",
    ],
    wrongFeedback: "Joining makes it longer: 75 + 18. Land on 80 first: 75 + 5, then + 13.",
  },
  {
    n: 6, type: "short",
    question: "51 cm + 39 cm = ___",
    answer: "90 cm", accept: ["90"],
    hints: [
      "Add the parts: what are the tens and the ones?",
      "Ones: 1 + 9 = 10 - a whole ten by itself.",
      "Join 80 and the new ten.",
    ],
    wrongFeedback: "Tens part is 80 and ones part is 10 - the ones make a whole ten on their own.",
  },
  {
    n: 7, type: "mc",
    question: "A ribbon is 96 cm. Sam cuts off 48 cm. How much is left?",
    choices: ["44 cm", "48 cm", "52 cm", "58 cm"], answer: "48 cm",
    hints: [
      "Sam cuts a piece OFF. Which operation finds what is left?",
      "Count on from 48: 48 -> 50 is 2, 50 -> 90 is 40.",
      "Add the last jump, 90 -> 96, and match the choice.",
    ],
    wrongFeedback: "Cutting off means subtract: 96 - 48. Count on from 48 to 96.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lena has two ribbons: 54 cm and 36 cm. She says: \"Together they are 54 - 36 = 18 cm.\" How long are they together?",
    answer: "90 cm",
    accept: ["\"Together\" means add, not subtract. The ribbons join to 54 + 36 = 90 cm.", "Together means add: 90 cm", "90"],
    hints: [
      "Lena's ribbons join together. What does \"together\" ask us to do?",
      "Her work took the ribbons apart. Joining needs the other operation.",
      "Add the two lengths and compare with her 18 cm.",
    ],
    wrongFeedback:
      "The story picks the operation. Joining stories add; cutting and leaving stories subtract.",
  },
  {
    n: 9, type: "short",
    question: "A path is 90 cm long. A snail crawls 40 cm, then 25 cm more. How far has it crawled in all?",
    answer: "65 cm", accept: ["65"],
    hints: [
      "How many crawls does the snail make?",
      "First crawl: 40 cm. Keep that number - the story is not done.",
      "Add the second crawl: 40 + 25.",
    ],
    wrongFeedback: "Add both crawls, in order: 40 + 25 = 65 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Jo has an 88 cm string. She cuts off 25 cm, then 17 cm more. How much string is left?",
    answer: "46 cm",
    accept: ["46", "46 cm (88 - 25 = 63, then 63 - 17 = 46)"],
    visual: { kind: "numberLine", min: 42, max: 92, start: 88, jumps: [{ from: 88, to: 63, label: "−25 cm" }, { from: 63, to: 46, label: "−17 cm" }], caption: "Jo's 88 cm string: cut off 25 cm (63 left), then 17 cm more: 46 cm of string remains." },
    hints: [
      "How many pieces does Jo cut off?",
      "First cut: 88 - 25 = 63. Keep that number - the story is not done.",
      "Second cut: take 17 from the 63.",
    ],
    wrongFeedback: "The gate needs both cuts subtracted, in order. One cut alone does not finish the story.",
  },
];

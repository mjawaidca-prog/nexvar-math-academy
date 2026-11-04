// Lesson C10U01 L1 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L1_GOAL =
  "I can choose the right SI unit (mm, cm, m, km) for a measurement, name a personal referent for each unit and explain my choice, read a measurement from a ruler, and move between SI units by powers of ten.";

export const C10U01L1_VOCAB = [
  { term: "Referent", def: "a familiar object or body part whose size you know, used to judge or estimate an unknown length (e.g., your fingernail's width is about 1 cm)." },
  { term: "SI system (metric)", def: "the measurement system built on powers of ten: millimetre, centimetre, metre, kilometre." },
  { term: "Millimetre (mm)", def: "one thousandth of a metre; about the thickness of a dime." },
  { term: "Kilometre (km)", def: "1000 metres; about 2.5 laps of a standard 400 m running track." },
];

export const C10U01L1_TEACHING = {
  workedExample:
    "Match each object to a unit and a referent: (a) thickness of a phone -> mm (one phone is about 8 mm, and mm keeps the number whole). (b) length of a classroom -> m (about 9 doorknob heights, about 9 m). (c) distance from school to the next town -> km (about 30 track laps). Say it plainly: pick the unit that makes the number land roughly between 1 and 1000, and anchor it to something your body knows.",
  selfExplanation: {
    prompt: "Why is 1 cm a better unit than 1 mm for the length of a pencil?",
    choices: [
      "A pencil is about 18 cm but 180 mm - both work, but cm keeps the number smaller and easier to picture against a fingernail referent",
      "Millimetres cannot measure pencils",
    ],
    answer: "A pencil is about 18 cm but 180 mm - both work, but cm keeps the number smaller and easier to picture against a fingernail referent",
  },
  paired: "Length of a bed -> unit and referent? -> m; about two doorknob heights, about 2 m",
  faded:
    "\"Height of a cereal box -> cm; referent: about ___ fingernail widths\" -> about 30",
};

export const C10U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which SI unit is best for the length of a pencil?",
    choices: ["km", "m", "cm", "mm"], answer: "cm",
    hints: [
      "Picture each unit against its referent - which one gives a number between 1 and 1000?",
      "A pencil is roughly 18 fingernail widths.",
      "cm - a pencil is about 18 cm. (mm gives 180 - usable but clumsy; km and m are far too big.)",
    ],
  },
  {
    n: 2, type: "short",
    question: "Name a familiar object that is about 1 mm thick, and say why it makes a good personal referent.",
    answer: "A dime - it is about 1 mm thick and you can carry the picture of it in your head anywhere", accept: ["A credit card (bank card) - it is about 1 mm thick and you can carry the picture of it in your head anywhere", "A dime (or a credit card) - about 1 mm thick"],
    hints: [
      "Think of the thinnest everyday object you handle often.",
      "A coin in your pocket is about a millimetre thick.",
      "A dime is about 1 mm thick.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A line measured on a ruler measures 7.3 cm. Express the length in millimetres.",
    answer: "73 mm",
    hints: [
      "cm -> mm moves which way on the ladder, and by what factor?",
      "1 cm = 10 mm, so multiply: 7.3 x 10.",
      "73 mm.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 1.25 m long. How many centimetres is that?",
    answer: "125 cm",
    hints: [
      "m -> cm: multiply or divide, and by what?",
      "x100: 1.25 x 100.",
      "125 cm.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "Which SI unit is best for the distance from Calgary to Edmonton (about 300 km)?",
    choices: ["m", "km", "cm", "mm"], answer: "km",
    hints: [
      "Which unit keeps the number near 300 instead of 300,000 or 300,000,000?",
      "Distances between cities are counted in track laps (km).",
      "km.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A door is 2.04 m tall. Express its height in centimetres.",
    answer: "204 cm",
    hints: [
      "m -> cm is x100 - where does the decimal point land?",
      "2.04 x 100.",
      "204 cm.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Sam's stride is about 80 cm. About how many strides does Sam take to walk 1 km?",
    answer: "1250 strides", accept: ["1,250 strides", "1250"],
    hints: [
      "Get both lengths into the same unit first - which one?",
      "1 km = 100,000 cm; divide by the stride length.",
      "100,000 / 80 = 1250 strides.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya measures a desk as 12 cm wide and writes: \"12 cm = 1200 mm, because to go from centimetres to millimetres you multiply by 100.\" Find Priya's mistake and give the correct measurement.",
    answer: "120 mm - the factor is wrong: 1 cm = 10 mm, not 100 mm, so 12 cm x 10 = 120 mm", accept: ["The factor is wrong: 1 cm = 10 mm, not 100 mm. 12 cm x 10 = 120 mm. (x100 is the metre-to-centimetre factor - Priya grabbed the wrong rung of the ladder.)", "120 mm"],
    hints: [
      "Check with a referent: is a 12 cm desk width closer to a metre stick (1000 mm) or to a long pencil (about 180 mm)?",
      "cm -> mm is one rung: x10.",
      "12 x 10 = 120 mm.",
    ],
    wrongFeedback:
      "Centimetres to millimetres is ONE rung of the ladder: x10. x100 is metres to centimetres. Name the two units out loud, find their rungs, then move.",
  },
  {
    n: 9, type: "short",
    question: "A smartphone is about 8 mm thick. Why is the millimetre a better unit than the centimetre for this measurement? Answer in one or two sentences.",
    answer: "In centimetres the thickness is 0.8 cm - a decimal smaller than 1, which is awkward to say and easy to misread. Millimetres give a whole number, 8 mm, and match the size of the thing being measured.", accept: ["Millimetres give a whole number, 8 mm, instead of 0.8 cm", "mm gives the whole number 8 mm instead of 0.8 cm"],
    hints: [
      "Write the thickness in cm first - what does it look like?",
      "0.8 cm vs 8 mm: which is easier to say, write, and compare?",
      "mm, because it gives a whole number near the dime referent.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A running track is 400 m around. A runner completes 2.5 laps. How many kilometres did she run?",
    answer: "1 km", accept: ["1 km (400 x 2.5 = 1000 m; 1000 m = 1 km)"],
    hints: [
      "First find the total distance in metres - laps x lap length.",
      "400 x 2.5 = 1000 m; now change units: m -> km is /1000.",
      "1000 / 1000 = 1 km.",
    ],
  },
];

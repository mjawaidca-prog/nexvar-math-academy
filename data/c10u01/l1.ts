// Lesson C10U01 L1 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L1_GOAL =
  "I can choose the right SI unit (mm, cm, m, km) for a measurement, name a personal referent for each unit and explain my choice, read a measurement from a ruler, and move between SI units by powers of ten.";

export const C10U01L1_VOCAB = [
  { term: "Referent", def: "a familiar object or body part whose size you know, used to judge or estimate an unknown length (e.g., your fingernail's width is about 1 cm)." },
  { term: "SI system (metric)", def: "the measurement system built on powers of ten: millimetre, centimetre, metre, kilometre." },
  { term: "Millimetre (mm)", def: "one thousandth of a metre; about the thickness of a dime." },
  { term: "Kilometre (km)", def: "1000 metres; about 2.5 laps of a standard 400 m running track." },
];

export const C10U01L1_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "Match each object to a unit and a referent: (a) thickness of a phone -> mm (one phone is about 8 mm, and mm keeps the number whole). (b) length of a classroom -> m (about 9 doorknob heights, about 9 m). (c) distance from school to the next town -> km (about 30 track laps). Say it plainly: pick the unit that makes the number land roughly between 1 and 1000, and anchor it to something your body knows.",
  selfExplanation: {
    prompt: "Why is 1 cm a better unit than 1 mm for the length of a pencil?",
    choices: [
      "18 cm beats 180 mm for a pencil: cm keeps the number smaller and matches the fingernail referent",
      "Millimetres cannot measure pencils",
      "Because millimetres are only for objects thinner than a dime",
    ],
    answer: "18 cm beats 180 mm for a pencil: cm keeps the number smaller and matches the fingernail referent",
  },
  paired: "Length of a bed -> unit and referent? -> m; about two doorknob heights, about 2 m",
  faded:
    "\"Height of a cereal box -> cm; referent: about ___ fingernail widths\" -> about 30",
};

export const C10U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which SI unit is best for the width of a paperback book?",
    choices: ["km", "m", "cm", "mm"], answer: "cm",
    hints: [
      "Picture each unit against its referent - which one gives a number between 1 and 1000?",
      "A paperback's width is roughly 15 fingernail widths.",
      "cm - a paperback is about 15 cm wide. (mm gives 150 - usable but clumsy; km and m are far too big.)",
    ],
    wrongFeedback:
      "A paperback book is about 15 cm wide - roughly 15 fingernail widths. Millimetres would give 150 and metres or kilometres are far too big; cm keeps the number readable.",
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
    wrongFeedback:
      "Think thinner than a fingernail, which is about 1 cm wide: a dime (or a credit card) is about 1 mm thick - that is why you can picture it anywhere.",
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
    wrongFeedback:
      "Centimetres to millimetres is one rung: x10, not x100. 7.3 x 10 = 73 mm - x100 is the metre-to-centimetre move.",
    visual: {
      kind: "doubleLine",
      top: { label: "centimetres", max: 10, marks: [{ value: 0, text: "0" }, { value: 7.3, text: "7.3", emphasis: true }] },
      bottom: { label: "millimetres", max: 100, marks: [{ value: 0, text: "0" }, { value: 73, text: "?" }] },
      caption:
        "The same length on two lines: 7.3 centimetres on the top line, and its mark on the millimetre line below — labelled ?. Centimetres to millimetres is one ladder step: multiply by 10.",
    },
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
    wrongFeedback:
      "Metres to centimetres is x100: 1.25 x 100 = 125 cm. If you got 12.5, you used x10 - that is the centimetre-to-millimetre rung.",
    visual: {
      kind: "doubleLine",
      top: { label: "metres", max: 2, marks: [{ value: 0, text: "0" }, { value: 1.25, text: "1.25", emphasis: true }] },
      bottom: { label: "centimetres", max: 200, marks: [{ value: 0, text: "0" }, { value: 125, text: "?" }] },
      caption:
        "1.25 metres on the top line; the same length on the centimetre line is ?. Metres to centimetres is two ladder steps — multiply by 100.",
    },
  },
  {
    n: 5, type: "mc",
    question: "Which SI unit is best for the distance from Calgary to Edmonton?",
    choices: ["m", "km", "cm", "mm"], answer: "km",
    hints: [
      "Which unit keeps the number near 300 instead of 300,000 or 300,000,000?",
      "Distances between cities are counted in track laps (km).",
      "km.",
    ],
    wrongFeedback:
      "City-to-city distance is counted in kilometres: in metres it would be about 300,000 m. Pick the unit that keeps the number between 1 and 1000.",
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
    wrongFeedback:
      "Metres to centimetres is x100: 2.04 x 100 = 204 cm. Watch the decimal - 20.4 cm would be only x10.",
    visual: {
      kind: "doubleLine",
      top: { label: "metres", max: 3, marks: [{ value: 0, text: "0" }, { value: 2.04, text: "2.04", emphasis: true }] },
      bottom: { label: "centimetres", max: 300, marks: [{ value: 0, text: "0" }, { value: 204, text: "?" }] },
      caption:
        "The door's height, 2.04 metres, on the top line. Read its mark on the centimetre line — labelled ? — after multiplying by 100.",
    },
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
    wrongFeedback:
      "Get both lengths into one unit first: 1 km = 100,000 cm. Then 100,000 / 80 = 1250 strides. Dividing 1000 by 80 mixes metres with centimetres.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Distance (cm)", "Strides"],
      columns: [{ top: "80", bottom: "1" }, { top: "100 000", bottom: "?" }],
      highlightCol: 1,
      caption:
        "One stride is 80 cm. One kilometre is 100 000 cm — the second column. How many 80 cm strides fit into it? The stride count is the ?.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya measures a desk as 12 cm wide and writes: \"12 cm = 1200 mm, because to go from centimetres to millimetres you multiply by 100.\" Find Priya's mistake and give the correct measurement.",
    answer: "120 mm - the factor is wrong: 1 cm = 10 mm, not 100 mm, so 12 cm x 10 = 120 mm", accept: ["The factor is wrong: 1 cm = 10 mm, not 100 mm. 12 cm x 10 = 120 mm. (x100 is the metre-to-centimetre factor - Priya grabbed the wrong rung of the ladder.)"],
    hints: [
      "Check with a referent: is a 12 cm desk width closer to a metre stick (1000 mm) or to a long pencil (about 180 mm)?",
      "cm -> mm is one rung: x10.",
      "12 x 10 = 120 mm.",
    ],
    wrongFeedback:
      "Centimetres to millimetres is ONE rung of the ladder: x10. x100 is metres to centimetres. Name the two units out loud, find their rungs, then move.",
    visual: {
      kind: "doubleLine",
      top: { label: "centimetres", max: 15, marks: [{ value: 0, text: "0" }, { value: 12, text: "12", emphasis: true }] },
      bottom: { label: "millimetres", max: 150, marks: [{ value: 0, text: "0" }, { value: 120, text: "?" }] },
      caption:
        "Priya's desk: 12 centimetres on the top line, its millimetre mark labelled ?. Priya multiplied by 100. Check the ladder: centimetres to millimetres is a single step of 10 — her factor belongs to a different step.",
    },
  },
  {
    n: 9, type: "short",
    question: "A door hinge leaves a gap of about 2 mm. Why is the millimetre a better unit than the centimetre for this measurement? Answer in one or two sentences.",
    answer: "In centimetres the gap is 0.2 cm - a decimal smaller than 1, which is awkward to say and easy to misread. Millimetres give a whole number, 2 mm, and match the size of the thing being measured.", accept: ["Millimetres give a whole number, 2 mm, instead of 0.2 cm", "mm gives the whole number 2 mm instead of 0.2 cm", "0.2 cm is awkward; 2 mm is a whole number"],
    hints: [
      "Write the gap in cm first - what does it look like?",
      "0.2 cm vs 2 mm: which is easier to say, write, and compare?",
      "mm, because it gives a whole number near the dime referent.",
    ],
    wrongFeedback:
      "In centimetres the gap is 0.2 cm - a decimal under 1 that is easy to misread. Millimetres give the whole number 2 mm, matching the tiny gap.",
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
    wrongFeedback:
      "Work in metres first: 400 x 2.5 = 1000 m. Then climb the ladder: metres to kilometres is /1000, so 1000 m = 1 km exactly.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Laps", "Distance (km)"],
      columns: [{ top: "1", bottom: "0.4" }, { top: "2.5", bottom: "?" }],
      highlightCol: 1,
      caption:
        "One lap of the track is 400 m, which is 0.4 km. The runner's 2.5 laps sit in the second column — the distance in kilometres is the ?.",
    },
  },
];

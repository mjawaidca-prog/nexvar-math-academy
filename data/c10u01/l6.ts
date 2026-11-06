// Lesson C10U01 L6 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L6_GOAL =
  "I can estimate a linear measurement using a personal referent and explain the process, choose and justify the best unit for a measuring task, and judge whether a stated measurement or conversion is reasonable - before calculating anything.";

export const C10U01L6_VOCAB = [
  { term: "Estimate", def: "a reasoned value, close enough for the purpose, produced from a referent or a rounded calculation - not a guess." },
  { term: "Reasonable", def: "consistent with the referents and units involved; a measurement that survives the question \"compared to what?\"" },
  { term: "Justify", def: "to give the mathematical reason for a choice (of unit, of referent, of method), not just the choice itself." },
];

export const C10U01L6_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "Estimate the length of a classroom whiteboard using a hand span. My span (thumb to pinky, stretched) is about 20 cm - I measured it once against a ruler, which is what makes it a referent and not a guess. The board takes about 15 spans: 15 x 20 cm = 300 cm = about 3 m. Report it AS an estimate: \"about 3 m.\" Say it plainly: estimate = (count of referents) x (size of referent), and the referent's size must be stated, or the estimate can't be checked.",
  selfExplanation: {
    prompt: "Why must an estimation method state the size of the referent?",
    choices: [
      "So someone else can reproduce or challenge the estimate - an unstated referent is just a guess",
      "Because spans are always 20 cm",
      "Because an estimate becomes exact once you state a referent",
    ],
    answer: "So someone else can reproduce or challenge the estimate - an unstated referent is just a guess",
  },
  paired: "Your pace (one giant step) is about 1 m. You pace a gym in 28 paces -> estimate -> about 28 m",
  faded:
    "\"A car is a bit more than twice a door's height (2 m): estimate is about ___ m\" -> about 4.5 m (accept 4-5 m)",
};

export const C10U01L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the best estimate for the height of a classroom door?",
    choices: ["1 m", "2 m", "5 m", "20 m"], answer: "2 m",
    hints: [
      "Hold the door against your metre referent (doorknob is about 1 m): how many doorknob-heights tall is a door?",
      "About two - taller than a person, far short of a house.",
      "2 m.",
    ],
    wrongFeedback:
      "A door is about two doorknob heights, and a doorknob is about 1 m up: about 2 m. 1 m reaches only the doorknob, and 5 m is closer to a house than a door.",
  },
  {
    n: 2, type: "short",
    question: "A school bus is about five times as long as a door is tall (a door is about 2 m). Estimate the length of the bus, and name the referent you used.",
    answer: "About 10 m; referent: door height, about 2 m", accept: ["About 10 m (accept 9-11 m); referent: door height is about 2 m"],
    hints: [
      "\"Five times the referent\" - multiply the referent's size by five.",
      "5 x 2 m = 10 m.",
      "About 10 m.",
    ],
    wrongFeedback:
      "Multiply the referent: five times a 2 m door height is 5 x 2 = 10 m. Name the referent - door height, about 2 m - or the estimate cannot be checked.",
  },
  {
    n: 3, type: "short",
    question: "Choose the best unit for measuring the length of a marathon course, and justify your choice in one sentence.",
    answer: "Kilometres - the course is about 42 km; in metres it is 42,195 m, a number too long to read or compare at a glance", accept: ["Kilometres (readable number about 42 vs 42,195 in m)", "km - 42.2 km is readable, 42,195 m is not"],
    hints: [
      "Try the statement both ways: \"42.2 km\" vs \"42,195 m.\" Which can you picture?",
      "The unit that keeps the number readable (1-1000) wins.",
      "km, because 42.2 is readable and 42,195 is not.",
    ],
    wrongFeedback:
      "Try the course both ways: about 42 km is readable, while 42,195 m is the same length in a number too long to picture. Choose kilometres, and say why.",
  },
  {
    n: 4, type: "short",
    question: "A football field, including end zones, is about 100 m long. About how many field lengths make 1 km?",
    answer: "About 10", accept: ["About 10 (1000 / 100)", "10"],
    hints: [
      "This makes the field your referent for a kilometre - how many referents fit?",
      "1000 / 100.",
      "About 10 fields.",
    ],
    wrongFeedback:
      "Use the field as the referent: 1000 m / 100 m per field = about 10 field lengths in 1 km.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Field lengths", "Distance (km)"],
      columns: [{ top: "1", bottom: "0.1" }, { top: "?", bottom: "1" }],
      highlightCol: 1,
      caption:
        "One field length is about 100 m, which is 0.1 km. The second column asks the reverse: how many field lengths make the full 1 km? The count is the ?.",
    },
  },
  {
    n: 5, type: "mc",
    question: "Which measurement is reasonable for the length of a school gymnasium?",
    choices: ["3 m", "30 m", "300 m", "3000 m"], answer: "30 m",
    hints: [
      "Compare each to the track referent (400 m around a whole track).",
      "A gym is much shorter than a track lap but much longer than a classroom door is tall.",
      "30 m.",
    ],
    wrongFeedback:
      "A gym is far longer than a 2 m door but far shorter than a 400 m track lap: 30 m fits. 300 m would be track scale, not a school gym.",
  },
  {
    n: 6, type: "short",
    question: "Your hand span is about 20 cm. You count 6 spans across a desk. Estimate the desk's length in centimetres and in metres, and state your referent.",
    answer: "About 120 cm = 1.2 m; referent: hand span, about 20 cm", accept: ["About 120 cm = 1.2 m; referent: hand span is about 20 cm (6 x 20 = 120)"],
    hints: [
      "Estimate = spans x span size.",
      "6 x 20 = 120 cm; cm -> m is /100.",
      "About 120 cm, i.e. about 1.2 m.",
    ],
    wrongFeedback:
      "An estimate is count times referent size: 6 x 20 cm = 120 cm = 1.2 m. State the referent - hand span, about 20 cm - alongside both unit forms.",
  },
  {
    n: 7, type: "short",
    question: "A hiker estimates a trail section at 800 m. The measured length is 0.95 km. Express the measured length in metres, and say how far off the estimate was.",
    answer: "950 m; the estimate was 150 m less than the measured length", accept: ["950 m; estimate 150 m low", "950 m; the estimate was 150 m off"],
    hints: [
      "Convert the measured value to the estimate's unit.",
      "0.95 km = 950 m.",
      "950 - 800 = 150 m off - reasonable for pacing.",
    ],
    wrongFeedback:
      "Convert the measured length first: 0.95 km = 950 m. Then 950 - 800 = 150 m - the 800 m estimate was 150 m low, not high.",
    visual: {
      kind: "doubleLine",
      top: { label: "kilometres", max: 1, marks: [{ value: 0, text: "0" }, { value: 0.95, text: "0.95", emphasis: true }] },
      bottom: { label: "metres", max: 1000, marks: [{ value: 0, text: "0" }, { value: 950, text: "?" }] },
      caption:
        "The measured trail length: 0.95 kilometres on the top line, its metre mark ?. The hiker's estimate was 800 m — once you have the measured length in metres, say how far the estimate sits from it.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia estimates a table's length. Her hand span is 15 cm and the table is 10 spans long, but she reports: \"The table is 15 m long.\" Find Mia's mistake and give the correct estimate.",
    answer: "1.5 m - Mia used 1 m as the size of one span instead of 15 cm; correct estimate: 10 x 15 cm = 150 cm = 1.5 m", accept: ["Mia used 1 m as the size of one span instead of 15 cm - she multiplied the count (10) by the wrong referent value and skipped the unit. Correct estimate: 10 x 15 cm = 150 cm = 1.5 m."],
    hints: [
      "Check her answer against a referent: is any table 15 m long - half a gym?",
      "Estimate = count x referent size: 10 x 15 cm.",
      "150 cm = 1.5 m.",
    ],
    wrongFeedback:
      "A number with no referent is a guess. Say the referent and its size out loud - \"about 6 spans of 20 cm\" - or the estimate can't be checked, including by you.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Spans", "Length (cm)"],
      columns: [{ top: "1", bottom: "15" }, { top: "10", bottom: "?" }],
      highlightCol: 1,
      caption:
        "Mia's own referent, in a table: ONE span is 15 cm. The table is 10 spans long, so its length in centimetres is the ?. Mia reported 15 m — she used the size of one span as if it were the whole table, and in the wrong unit as well.",
    },
  },
  {
    n: 9, type: "short",
    question: "A plywood sheet's thickness must be recorded for a hardware-store order form. Choose mm, cm, or m, and justify the choice.",
    answer: "Millimetres - the sheet is about 12 mm thick; mm gives an exact whole number at the size of the object, while cm forces a decimal (1.2 cm) and m is absurd (0.012 m)", accept: ["Millimetres (12 mm: whole and exact)"],
    hints: [
      "Write the thickness in each unit and look at the three numbers.",
      "Pick the one that is whole, exact, and readable.",
      "mm (12 mm).",
    ],
    wrongFeedback:
      "Write the thickness all three ways: about 12 mm is whole and exact, 1.2 cm forces a decimal, and 0.012 m is absurd for a sheet. Millimetres, with that reason.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A road sign says the next town is 26 km away. Estimate this distance in miles (estimate factor: 1 mi is about 1.6 km), and explain why an estimate - not an exact conversion - is appropriate here.",
    answer: "About 16 mi - and an estimate is appropriate because the sign's 26 km is itself rounded, and a driver needs the size of the trip, not a decimal", accept: ["About 16 mi (26 / 1.6 = 16.25, about 16 mi); the sign value is already rounded, so an estimate suffices", "About 16 mi; estimate - the 26 km is already rounded"],
    hints: [
      "Miles are longer than kilometres - the count shrinks: divide by 1.6.",
      "26 / 1.6 = 16.25.",
      "Round and justify: about 16 mi; the input was already rounded, so an estimate is honest.",
    ],
    wrongFeedback:
      "26 / 1.6 = 16.25, about 16 mi. And say why an estimate is enough: the sign's 26 km is already a rounded number, so an exact conversion would pretend to a precision the sign never had. (This gate also takes the C10-F2 accept fix.)",
    visual: {
      kind: "doubleLine",
      top: { label: "kilometres", max: 30, marks: [{ value: 0, text: "0" }, { value: 26, text: "26", emphasis: true }] },
      bottom: { label: "miles (estimate)", max: 20, marks: [{ value: 0, text: "0" }, { value: 16.25, text: "?" }] },
      caption:
        "The road sign's 26 kilometres on the top line; its mark on the ESTIMATE miles line is ?. With 1 mi ≈ 1.6 km, divide 26 by 1.6 — and because the sign's number is itself rounded, an estimate is the honest answer.",
    },
  },
];

// Lesson C10U01 L3 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L3_GOAL =
  "I can convert a measurement within or between the SI and imperial systems using proportional reasoning, verify the conversion with unit analysis, and check the answer for reasonableness with mental mathematics - using only the factors given.";

export const C10U01L3_VOCAB = [
  { term: "Conversion factor", def: "a rate that equals 1, written as a fraction, e.g. 2.54 cm / 1 in. Multiplying by it changes the unit without changing the length." },
  { term: "Proportional reasoning", def: "solving by keeping a ratio equal: if 1 in = 2.54 cm, then 5 in = 5 x 2.54 cm." },
  { term: "Unit analysis", def: "tracking the units through a calculation so they cancel like variables: in x (cm/in) = cm. If the units don't land where you want, the setup is wrong." },
];

export const C10U01L3_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "Convert 5 in to centimetres. Factor given: 1 in = 2.54 cm. Set up the proportion: the number of centimetres must be 2.54 times the number of inches. 5 x 2.54 = 12.7 cm. Unit analysis: 5 in x (2.54 cm / 1 in) - the inches cancel, centimetres remain. Sanity check: centimetres are smaller than inches, so the count should GROW: 12.7 > 5.",
  selfExplanation: {
    prompt: "Why does the answer have MORE centimetres than the measurement had inches?",
    choices: [
      "Because a centimetre is a smaller unit, so more of them are needed to cover the same length",
      "Because 2.54 is bigger than 1",
      "Because dividing by 2.54 always gives the answer in centimetres",
    ],
    answer: "Because a centimetre is a smaller unit, so more of them are needed to cover the same length",
  },
  paired: "9 in -> cm -> 22.86 cm (9 x 2.54)",
  faded:
    "\"25 cm -> mm: 25 x 10 = ___ mm\" -> 250 mm",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: { label: "inches", max: 6, marks: [{ value: 0, text: "0" }, { value: 5, text: "5", emphasis: true }] },
      bottom: { label: "centimetres", max: 15, marks: [{ value: 0, text: "0" }, { value: 12.7, text: "12.7" }] },
      caption:
        "5 inches on the top line lines up with 12.7 centimetres below: 5 × 2.54 = 12.7. Centimetres are the smaller unit, so the count grows — 12.7 is bigger than 5, which is the sanity check.",
    },
    paired: {
      kind: "doubleLine",
      top: { label: "inches", max: 10, marks: [{ value: 0, text: "0" }, { value: 9, text: "9", emphasis: true }] },
      bottom: { label: "centimetres", max: 25, marks: [{ value: 0, text: "0" }, { value: 22.86, text: "22.86" }] },
      caption:
        "9 × 2.54 = 22.86: the 9-inch mark lines up with 22.86 centimetres. Smaller unit, bigger count.",
    },
  },
};

export const C10U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 7 in to centimetres. (Factor: 1 in = 2.54 cm.)",
    answer: "17.78 cm",
    hints: [
      "Smaller unit -> the count grows: multiply or divide by 2.54?",
      "7 x 2.54, with unit analysis in x (cm/in) = cm.",
      "17.78 cm.",
    ],
    wrongFeedback:
      "Centimetres are smaller, so the count grows - multiply: 7 x 2.54 = 17.78 cm. Dividing would shrink the count to about 2.76, the wrong direction.",
    visual: {
      kind: "doubleLine",
      top: { label: "inches", max: 8, marks: [{ value: 0, text: "0" }, { value: 7, text: "7", emphasis: true }] },
      bottom: { label: "centimetres", max: 20, marks: [{ value: 0, text: "0" }, { value: 17.78, text: "?" }] },
      caption:
        "7 inches on the top line; its centimetre mark is ?. The factor is 1 in = 2.54 cm — multiply, and check that the count grows, because centimetres are smaller than inches.",
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 180 cm to metres.",
    answer: "1.8 m",
    hints: [
      "Within SI: cm -> m is which ladder move?",
      "/100.",
      "180 / 100 = 1.8 m.",
    ],
    wrongFeedback:
      "Centimetres to metres climbs by /100: 180 / 100 = 1.8 m. Dividing by 10 gives 18 - too big by a factor of ten.",
    visual: {
      kind: "doubleLine",
      top: { label: "centimetres", max: 200, marks: [{ value: 0, text: "0" }, { value: 180, text: "180", emphasis: true }] },
      bottom: { label: "metres", max: 2, marks: [{ value: 0, text: "0" }, { value: 1.8, text: "?" }] },
      caption:
        "180 centimetres on the top line; the metre mark is ?. Centimetres to metres moves up the ladder — divide by 100, so the count shrinks.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Convert 10 ft to centimetres. (Factor: 1 ft = 30.48 cm.)",
    choices: ["30.48 cm", "304.8 cm", "25.4 cm", "3048 cm"], answer: "304.8 cm",
    hints: [
      "Estimate first: 1 ft is about 30 cm, so 10 ft is about 300 cm. Which option is near 300?",
      "10 x 30.48.",
      "304.8 cm. (30.48 cm forgot the x10; 3048 cm used the millimetre factor.)",
    ],
    wrongFeedback:
      "Estimate near 300 cm first: 10 x 30.48 = 304.8 cm. 30.48 cm is only one foot, and 3048 cm slipped in an extra factor of ten.",
    visual: {
      kind: "doubleLine",
      top: { label: "feet", max: 12, marks: [{ value: 0, text: "0" }, { value: 10, text: "10", emphasis: true }] },
      bottom: { label: "centimetres", max: 360, marks: [{ value: 0, text: "0" }, { value: 304.8, text: "?" }] },
      caption:
        "10 feet on the top line; its centimetre mark is ?. The factor is 1 ft = 30.48 cm — multiply the 10 by the factor.",
    },
  },
  {
    n: 4, type: "short",
    question: "A driveway is 25 ft long. Express its length in metres. (Factor: 1 ft = 0.3048 m.)",
    answer: "7.62 m",
    hints: [
      "The factor is already in metres - multiply or divide?",
      "25 x 0.3048.",
      "7.62 m.",
    ],
    wrongFeedback:
      "The factor is already in metres, so multiply: 25 x 0.3048 = 7.62 m. Dividing would give about 82 m - far too long for a 25 ft driveway.",
    visual: {
      kind: "doubleLine",
      top: { label: "feet", max: 30, marks: [{ value: 0, text: "0" }, { value: 25, text: "25", emphasis: true }] },
      bottom: { label: "metres", max: 9, marks: [{ value: 0, text: "0" }, { value: 7.62, text: "?" }] },
      caption:
        "The driveway: 25 feet on the top line, its metre mark ?. The factor is 1 ft = 0.3048 m. Metres are the longer unit here, so the count should shrink.",
    },
  },
  {
    n: 5, type: "short",
    question: "Convert 3 mi to kilometres. (Factor: 1 mi = 1.609 km.)",
    answer: "4.827 km", accept: ["4.83 km", "4.827 km, about 4.83 km"],
    hints: [
      "Kilometres are shorter than miles, so the count grows: multiply.",
      "3 x 1.609.",
      "4.827 km, about 4.83 km.",
    ],
    wrongFeedback:
      "Kilometres are shorter than miles, so the count grows: 3 x 1.609 = 4.827 km, about 4.83 km. Round only at the end.",
    visual: {
      kind: "doubleLine",
      top: { label: "miles", max: 4, marks: [{ value: 0, text: "0" }, { value: 3, text: "3", emphasis: true }] },
      bottom: { label: "kilometres", max: 6, marks: [{ value: 0, text: "0" }, { value: 4.827, text: "?" }] },
      caption:
        "3 miles on the top line; the kilometre mark is ?. The factor is 1 mi = 1.609 km — a kilometre is shorter than a mile, so the count grows.",
    },
  },
  {
    n: 6, type: "short",
    question: "A rope is 254 cm long. Express its length in inches. (Factor: 1 in = 2.54 cm.)",
    answer: "100 in",
    hints: [
      "Bigger unit -> the count shrinks: which operation runs the factor backwards?",
      "254 / 2.54.",
      "100 in.",
    ],
    wrongFeedback:
      "Inches are the bigger unit, so the count shrinks - run the factor backwards: 254 / 2.54 = 100 in. Multiplying gives 645.16, which is not a count of inches.",
    visual: {
      kind: "doubleLine",
      top: { label: "centimetres", max: 300, marks: [{ value: 0, text: "0" }, { value: 254, text: "254", emphasis: true }] },
      bottom: { label: "inches", max: 120, marks: [{ value: 0, text: "0" }, { value: 100, text: "?" }] },
      caption:
        "The rope: 254 centimetres on the top line, its inch mark ?. This conversion runs the factor backwards — 1 in = 2.54 cm, so divide 254 by 2.54.",
    },
  },
  {
    n: 7, type: "short",
    question: "A door is 6 ft 8 in tall. Express its height in centimetres. (Factor: 1 in = 2.54 cm.)",
    answer: "203.2 cm", accept: ["203.2 cm (6 ft 8 in = 80 in; 80 x 2.54 = 203.2 cm)"],
    hints: [
      "First make it a single unit - how many inches in 6 ft 8 in?",
      "80 in; now apply the factor.",
      "80 x 2.54 = 203.2 cm.",
    ],
    wrongFeedback:
      "Make it a single unit first: 6 ft 8 in = 80 in. Then 80 x 2.54 = 203.2 cm. Converting only the 6 ft loses the extra 8 in (20.32 cm).",
    visual: {
      kind: "doubleLine",
      top: { label: "inches", max: 90, marks: [{ value: 0, text: "0" }, { value: 80, text: "80", emphasis: true }] },
      bottom: { label: "centimetres", max: 225, marks: [{ value: 0, text: "0" }, { value: 203.2, text: "?" }] },
      caption:
        "First glue the mixed measure together: 6 ft 8 in is 80 inches — the mark on the top line. Its centimetre mark is ?. Multiply by 2.54.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar converts 12 in to centimetres by writing 12 / 2.54 = about 4.72 cm. He explains: \"Centimetres are smaller, so I divided.\" Find Omar's mistake and give the correct conversion. (Factor: 1 in = 2.54 cm.)",
    answer: "30.48 cm - the conclusion is backwards: a smaller unit means MORE of them, so multiply: 12 x 2.54 = 30.48 cm", accept: ["The conclusion is backwards. Smaller unit means MORE of them, so multiply: 12 x 2.54 = 30.48 cm. Unit analysis catches it: in / (cm/in) doesn't give cm, but in x (cm/in) does. His 4.72 cm is also unreasonable - 12 in is a foot, about 30 cm."],
    hints: [
      "Sanity-check first: a foot is about how many cm - near 5 or near 30?",
      "Unit analysis: which setup makes the inches cancel and leaves cm?",
      "12 x 2.54 = 30.48 cm.",
    ],
    wrongFeedback:
      "Smaller unit, BIGGER count. If your count shrank when the unit shrank, the operation is backwards. Run unit analysis: the unit you start with must cancel, the unit you want must survive.",
    visual: {
      kind: "doubleLine",
      top: { label: "inches", max: 14, marks: [{ value: 0, text: "0" }, { value: 12, text: "12", emphasis: true }] },
      bottom: { label: "centimetres", max: 35, marks: [{ value: 0, text: "0" }, { value: 30.48, text: "?" }] },
      caption:
        "Omar's 12 inches on the top line; the centimetre mark is ?. Omar divided because 'centimetres are smaller' — but a smaller unit means MORE of them are needed to cover the same length, so the count must grow past 12, not shrink below it.",
    },
  },
  {
    n: 9, type: "short",
    question: "Without calculating exactly: a person is 6 ft tall. Is their height in centimetres closer to 18, 180, or 1800? Explain your mental mathematics. (Factor if needed: 1 ft = 30.48 cm.)",
    answer: "180 cm - 1 ft is about 30 cm, so 6 ft is about 6 x 30 = 180 cm", accept: ["180 cm. Mental math: 1 ft is about 30 cm, so 6 ft is about 6 x 30 = 180 cm. (18 would be using about 3 cm per foot; 1800 would be using the mm factor.)"],
    hints: [
      "Round the factor to a friendly number first.",
      "1 ft is about 30 cm -> 6 ft is about 180 cm.",
      "180 cm.",
    ],
    wrongFeedback:
      "Round the factor: 1 ft is about 30 cm, so 6 ft is about 6 x 30 = 180 cm. 18 uses about 3 cm per foot; 1800 uses the millimetre scale.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A hiking trail is 5.5 km long. Express its length in miles, to the nearest tenth of a mile. (Factor: 1 mi = 1.609 km.)",
    answer: "3.4 mi", accept: ["About 3.4 mi", "3.4 mi (5.5 / 1.609 = 3.418..., rounded after the last step)"],
    hints: [
      "Miles are longer units - the count shrinks, so divide 5.5 by the factor.",
      "5.5 / 1.609 is about 3.418.",
      "Round after the last step: 3.4 mi.",
    ],
    wrongFeedback:
      "The factor 1 mi = 1.609 km converts miles INTO kilometres, so going the other way you divide: 5.5 / 1.609 = 3.418..., which rounds to 3.4 mi. Round only at the last step.",
    visual: {
      kind: "doubleLine",
      top: { label: "kilometres", max: 6, marks: [{ value: 0, text: "0" }, { value: 5.5, text: "5.5", emphasis: true }] },
      bottom: { label: "miles", max: 4, marks: [{ value: 0, text: "0" }, { value: 3.4, text: "?" }] },
      caption:
        "The trail: 5.5 kilometres on the top line, its mile mark — to the nearest tenth — is ?. The factor is 1 mi = 1.609 km, so this conversion divides: miles are longer, and the count must shrink.",
    },
  },
];

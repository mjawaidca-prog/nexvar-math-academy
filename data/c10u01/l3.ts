// Lesson C10U01 L3 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L3_GOAL =
  "I can convert a measurement within or between the SI and imperial systems using proportional reasoning, verify the conversion with unit analysis, and check the answer for reasonableness with mental mathematics - using only the factors given.";

export const C10U01L3_VOCAB = [
  { term: "Conversion factor", def: "a rate that equals 1, written as a fraction, e.g. 2.54 cm / 1 in. Multiplying by it changes the unit without changing the length." },
  { term: "Proportional reasoning", def: "solving by keeping a ratio equal: if 1 in = 2.54 cm, then 5 in = 5 x 2.54 cm." },
  { term: "Unit analysis", def: "tracking the units through a calculation so they cancel like variables: in x (cm/in) = cm. If the units don't land where you want, the setup is wrong." },
];

export const C10U01L3_TEACHING = {
  workedExample:
    "Convert 5 in to centimetres. Factor given: 1 in = 2.54 cm. Set up the proportion: the number of centimetres must be 2.54 times the number of inches. 5 x 2.54 = 12.7 cm. Unit analysis: 5 in x (2.54 cm / 1 in) - the inches cancel, centimetres remain. Sanity check: centimetres are smaller than inches, so the count should GROW: 12.7 > 5.",
  selfExplanation: {
    prompt: "Why does the answer have MORE centimetres than the measurement had inches?",
    choices: [
      "Because a centimetre is a smaller unit, so more of them are needed to cover the same length",
      "Because 2.54 is bigger than 1",
    ],
    answer: "Because a centimetre is a smaller unit, so more of them are needed to cover the same length",
  },
  paired: "9 in -> cm -> 22.86 cm (9 x 2.54)",
  faded:
    "\"25 cm -> mm: 25 x 10 = ___ mm\" -> 250 mm",
};

export const C10U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 5 in to centimetres. (Factor: 1 in = 2.54 cm.)",
    answer: "12.7 cm",
    hints: [
      "Smaller unit -> the count grows: multiply or divide by 2.54?",
      "5 x 2.54, with unit analysis in x (cm/in) = cm.",
      "12.7 cm.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar converts 12 in to centimetres by writing 12 / 2.54 = about 4.72 cm. He explains: \"Centimetres are smaller, so I divided.\" Find Omar's mistake and give the correct conversion. (Factor: 1 in = 2.54 cm.)",
    answer: "30.48 cm - the conclusion is backwards: a smaller unit means MORE of them, so multiply: 12 x 2.54 = 30.48 cm", accept: ["The conclusion is backwards. Smaller unit means MORE of them, so multiply: 12 x 2.54 = 30.48 cm. Unit analysis catches it: in / (cm/in) doesn't give cm, but in x (cm/in) does. His 4.72 cm is also unreasonable - 12 in is a foot, about 30 cm.", "30.48 cm"],
    hints: [
      "Sanity-check first: a foot is about how many cm - near 5 or near 30?",
      "Unit analysis: which setup makes the inches cancel and leaves cm?",
      "12 x 2.54 = 30.48 cm.",
    ],
    wrongFeedback:
      "Smaller unit, BIGGER count. If your count shrank when the unit shrank, the operation is backwards. Run unit analysis: the unit you start with must cancel, the unit you want must survive.",
  },
  {
    n: 9, type: "short",
    question: "Without calculating exactly: a person is 6 ft tall. Is their height in centimetres closer to 18, 180, or 1800? Explain your mental mathematics. (Factor if needed: 1 ft = 30.48 cm.)",
    answer: "180 cm - 1 ft is about 30 cm, so 6 ft is about 6 x 30 = 180 cm", accept: ["180 cm. Mental math: 1 ft is about 30 cm, so 6 ft is about 6 x 30 = 180 cm. (18 would be using about 3 cm per foot; 1800 would be using the mm factor.)", "180"],
    hints: [
      "Round the factor to a friendly number first.",
      "1 ft is about 30 cm -> 6 ft is about 180 cm.",
      "180 cm.",
    ],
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
  },
];

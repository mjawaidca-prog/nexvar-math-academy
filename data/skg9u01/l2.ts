// Lesson SKG9U01 L2 - SK G9 SS9.1 circle properties: "the measure of a
// central angle is twice the measure of an inscribed angle subtending the
// same arc" and "inscribed angles subtended by the same arc have the same
// measure" - including the semicircle case and finding a diameter from an
// inscribed angle of 90 degrees (SK indicator).
import type { PracticeItem } from "../u04";
import type { SKG9U01LessonData } from "./index";

export const SKG9U01L2_GOAL =
  "I can use the circle angle properties: a central angle is twice the inscribed angle on the same arc, inscribed angles on the same arc are equal, and an angle in a semicircle is 90 degrees.";

export const SKG9U01L2_VOCAB = [
  { term: "Arc", def: "a part of the circle's rim between two points. An angle 'subtends' the arc it opens onto." },
  { term: "Subtend", def: "to open onto an arc. A central angle and an inscribed angle that open onto the same arc subtend that arc." },
  { term: "Semicircle", def: "half of a circle, cut off by a diameter. Any angle inscribed in a semicircle is 90 degrees." },
];

export const SKG9U01L2_TEACHING: SKG9U01LessonData["teaching"] = {
  workedExample:
    "Points A and B sit on a circle with centre O. The central angle AOB (vertex at the centre) opens onto arc AB. Now put a point C on the rim, on the other side of the chord AB: the inscribed angle ACB (vertex on the circle) opens onto the SAME arc AB. The property: the central angle is always TWICE the inscribed angle on the same arc. Example: if angle AOB is 84 degrees, then angle ACB is 84 / 2 = 42 degrees. Two consequences follow at once: any two inscribed angles on the same arc are EQUAL (each is half of the same central angle), and an angle in a semicircle is 90 degrees, because its central angle is a straight 180 degrees and 180 / 2 = 90.",
  selfExplanation: {
    prompt: "An inscribed angle measures 42 degrees and the central angle on the same arc measures 84 degrees. Why exactly half?",
    choices: [
      "The central angle on the same arc is always twice the inscribed angle",
      "Because the inscribed angle is drawn inside the circle, and angles drawn inside shapes are always the smaller ones",
      "Because angles on a circle always come in pairs that add to 180 degrees, so each angle must be half of the other one",
    ],
    answer: "The central angle on the same arc is always twice the inscribed angle",
  },
  paired:
    "A central angle measures 130 degrees. An inscribed angle subtends the same arc. Find the inscribed angle. -> 65 degrees: half of the central angle, 130 / 2 = 65.",
  faded:
    "A central angle on arc PQ is 70 degrees. An inscribed angle on the same arc measures ___ degrees, and a second inscribed angle on the same arc measures ___ degrees. -> 35; 35",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      sectors: [
        { angle: 84, label: "central angle 84°", tone: "a" },
        { angle: 276 },
      ],
      caption: "The figure shows the central angle at O opening onto its arc: 84 degrees. The inscribed angle is not drawn - the worked example describes it standing on the same arc, vertex on the rim, where it measures half of the central angle: 42 degrees.",
    },
  },
};

export const SKG9U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A central angle measures 96 degrees. An inscribed angle subtends the same arc. Find the measure of the inscribed angle.",
    answer: "48 degrees", accept: ["48", "48°"],
    hints: [
      "The inscribed angle on the same arc is half the central angle.",
      "96 / 2.",
      "The inscribed angle is 48 degrees.",
    ],
    wrongFeedback:
      "Same arc, so the inscribed angle is half the central angle: 96 / 2 = 48 degrees.",
  },
  {
    n: 2, type: "mc",
    question: "Two inscribed angles subtend the same arc. The first measures 37 degrees. The second measures...",
    choices: ["74 degrees", "37 degrees", "143 degrees"],
    answer: "37 degrees",
    hints: [
      "Both angles are half of the SAME central angle.",
      "Inscribed angles on the same arc are equal.",
      "The second is also 37 degrees.",
    ],
    wrongFeedback:
      "Inscribed angles subtended by the same arc have the same measure - each is half of the one central angle for that arc. So the second angle is 37 degrees, not double or supplementary.",
  },
  {
    n: 3, type: "short",
    question: "An inscribed angle measures 29 degrees. Find the measure of the central angle subtending the same arc.",
    answer: "58 degrees", accept: ["58", "58°"],
    hints: [
      "This time you are given the half and need the whole.",
      "Central = 2 x inscribed.",
      "2 x 29 = 58 degrees.",
    ],
    wrongFeedback:
      "The central angle is twice the inscribed angle on the same arc: 2 x 29 = 58 degrees.",
  },
  {
    n: 4, type: "mc",
    question: "An angle inscribed in a semicircle measures...",
    choices: ["45 degrees", "90 degrees", "180 degrees"],
    answer: "90 degrees",
    hints: [
      "A semicircle's central angle is a straight line: 180 degrees.",
      "The inscribed angle is half of its central angle.",
      "180 / 2 = 90 degrees.",
    ],
    wrongFeedback:
      "The diameter makes a central angle of 180 degrees, and the inscribed angle on the same arc is half of that: 90 degrees. Every angle in a semicircle is a right angle.",
  },
  {
    n: 5, type: "short",
    question: "A central angle measures 64 degrees. Two different inscribed angles stand on the same arc. What is the sum of the two inscribed angles?",
    answer: "64 degrees", accept: ["64", "64°"],
    hints: [
      "Find each inscribed angle first - they are equal.",
      "Each one is 64 / 2 = 32 degrees.",
      "32 + 32 = 64 degrees.",
    ],
    wrongFeedback:
      "Each inscribed angle is half the central angle: 32 degrees. Two of them sum to 32 + 32 = 64 degrees.",
  },
  {
    n: 6, type: "mc",
    question: "An inscribed angle and a central angle stand on the same arc. The inscribed angle is 45 degrees. The central angle must be...",
    choices: ["45 degrees", "90 degrees", "22.5 degrees"],
    answer: "90 degrees",
    hints: [
      "Which of the two angles is the double one?",
      "Central = 2 x inscribed, always, on the same arc.",
      "2 x 45 = 90 degrees.",
    ],
    wrongFeedback:
      "The central angle is the double, not the half: 2 x 45 = 90 degrees. (22.5 would be halving the wrong angle.)",
  },
  {
    n: 7, type: "short",
    question: "An inscribed angle of 90 degrees stands on chord AB, so AB must be a diameter. The radius of the circle is 7 cm. How long is AB?",
    answer: "14 cm", accept: ["14", "14 centimetres"],
    hints: [
      "A 90-degree inscribed angle only happens in a semicircle - its chord is a diameter.",
      "Diameter = 2 x radius.",
      "AB = 2 x 7 = 14 cm.",
    ],
    wrongFeedback:
      "An inscribed angle of 90 degrees means the chord it stands on is a diameter (this is how surveyors check for a diameter). So AB = 2 x 7 cm = 14 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar says: 'The inscribed angle is 80 degrees and the central angle on the same arc is 40 degrees, because the inscribed angle is the bigger one.' (a) Is Omar right? Answer yes or no. (b) What should the central angle be?",
    answer: "(a) No (b) 160 degrees",
    accept: ["no; 160 degrees", "No - the central angle is 160 degrees", "(a) No (b) 160"],
    hints: [
      "Which angle is double the other, by the property?",
      "The CENTRAL angle is twice the inscribed angle, never the other way round.",
      "(a) No. (b) 2 x 80 = 160 degrees.",
    ],
    wrongFeedback:
      "Omar reversed the property. The central angle is always the double of the inscribed angle on the same arc: 2 x 80 = 160 degrees. His 40 degrees is the inscribed angle halved, which no property allows.",
  },
  {
    n: 9, type: "short",
    question: "The measure of an arc is given by its central angle, 118 degrees. Find the measure of an inscribed angle subtending that arc.",
    answer: "59 degrees", accept: ["59", "59°"],
    hints: [
      "The inscribed angle on an arc is half the arc's central angle.",
      "118 / 2.",
      "The inscribed angle is 59 degrees.",
    ],
    wrongFeedback:
      "Inscribed angle = half the central angle on the same arc: 118 / 2 = 59 degrees.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A central angle on arc CD measures 76 degrees. Find the measure of an inscribed angle on the same arc. (b) The inscribed angle is what fraction of the central angle?",
    answer: "(a) 38 degrees (b) One half",
    accept: ["38 degrees; one half", "38 and 1/2", "(a) 38 (b) 1/2"],
    hints: [
      "(a) Halve the central angle. (b) The property in one fraction.",
      "(a) 76 / 2 = 38. (b) The inscribed angle is always the same fraction of the central.",
      "(a) 38 degrees. (b) One half.",
    ],
    wrongFeedback:
      "Part (a): the inscribed angle is half the central angle: 76 / 2 = 38 degrees. Part (b): that 'half' IS the property - the inscribed angle is always one half of the central angle on the same arc.",
  },
];

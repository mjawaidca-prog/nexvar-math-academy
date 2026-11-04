// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U08-lines-angles.md (outcomes AB-MAT10-3-G5/G6)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates per the source mastery rule: Q5 and Q10.

import type { PracticeItem } from "../u04";

export const T3U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the standard configuration, angles 4 and 6 are:",
    choices: ["Corresponding angles", "Alternate interior angles", "Interior angles on the same side", "Vertically opposite angles"], answer: "Alternate interior angles",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Lines m and n are parallel and angle 2 = 128°. Find angle 5.",
    answer: "52°", accept: ["52"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "The smaller angle between two arms measures 96°. Find the reflex angle.",
    answer: "264°", accept: ["264"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Two lines are perpendicular. This means they:",
    choices: ["Never meet", "Meet at exactly 90°", "Stay the same distance apart everywhere", "Meet at 45°"], answer: "Meet at exactly 90°",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Lines m and n are parallel and angle 3 = 73°. Angle 6 measures:",
    choices: ["73°", "107°", "17°", "180°"], answer: "107°",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "An angle of 148° is bisected. How large is each resulting angle?",
    answer: "74°", accept: ["74"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Estimate the angle that opens about halfway between the 60° referent and the 90° referent.",
    answer: "About 75°", accept: ["75°", "70°", "80°", "any estimate roughly 70°-80°"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question:
      "Lee says: \"Angles 1 and 8 are equal because they are both on the left side of the transversal. Angle 1 is 60°, so angle 8 is 60°.\" The lines are parallel. Find Lee's mistake and give the correct measure of angle 8.",
    answer: "120°", accept: ["Lee's mistake: \"same side\" pairs are SUPPLEMENTARY, not equal. Angles 1 and 8 are exterior angles on the same side (co-exterior), so angle 8 = 180° - 60° = 120°.", "Angle 8 is 120°, not 60°"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two parallel garden borders are crossed by a straight path. At the top border, the angle above the border on the right side of the path (angle 2) measures 143°. Find the angle just below the top border on the right side of the path (angle 3).",
    answer: "37°", accept: ["37"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which sequence correctly bisects an angle with compass and straightedge?",
    choices: [
      "1) Measure the angle with a protractor and divide by 2. 2) Draw the ray at the half-measure.",
      "1) Draw an arc centred at the vertex, crossing both arms. 2) From each crossing point, draw arcs with the SAME opening that cross inside the angle. 3) Draw the ray from the vertex through the crossing point of the arcs.",
      "1) Draw an arc centred at the vertex. 2) Draw arcs from the two crossing points using different openings for each. 3) Join the vertex to wherever the arcs cross.",
      "1) Estimate the middle of the angle by eye. 2) Draw the ray.",
    ],
    answer: "1) Draw an arc centred at the vertex, crossing both arms. 2) From each crossing point, draw arcs with the SAME opening that cross inside the angle. 3) Draw the ray from the vertex through the crossing point of the arcs.",
    hints: ["", "", ""],
  },
];

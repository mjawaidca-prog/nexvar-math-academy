// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U08-lines-angles.md (outcomes AB-MAT10-3-G5/G6)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates per the source mastery rule: Q5 and Q10.

import type { PracticeItem } from "../u04";

export const T3U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the standard configuration, angles 1 and 7 are:",
    choices: ["Corresponding angles", "Alternate exterior angles", "Exterior angles on the same side", "Adjacent angles"], answer: "Alternate exterior angles",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Lines m and n are parallel and angle 4 = 57°. Find angle 6.",
    answer: "57°", accept: ["57"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "The smaller angle between two arms measures 152°. Find the reflex angle.",
    answer: "208°", accept: ["208"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Line a never meets line b and stays the same distance from it everywhere. Line c crosses line b at exactly 90°. Line a is ___ to line b, and line c is ___ to line b:",
    choices: ["Parallel; perpendicular", "Perpendicular; parallel", "Neither; neither", "Parallel; parallel"], answer: "Parallel; perpendicular",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Lines m and n are parallel and angle 1 = 64°. Angle 8 measures:",
    choices: ["64°", "116°", "26°", "90°"], answer: "116°",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "An angle of 98° is bisected. How large is each resulting angle?",
    answer: "49°", accept: ["49"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Estimate the angle that opens to about the same width as a 45° referent and a 22.5° referent laid side by side.",
    answer: "About 67.5°", accept: ["67.5°", "65°", "70°", "63°", "72°", "60°", "75°"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question:
      "Priya measures an angle with a protractor. The arm crosses the scale at the mark that reads 55 on one scale and 125 on the other. The angle is obtuse, but Priya records 55°. Find Priya's mistake and give the correct measure.",
    answer: "125°", accept: ["Priya read the wrong scale. The two scale readings always sum to 180° (55 + 125 = 180); an obtuse angle takes the reading over 90°, so the angle measures 125°.", "The angle is 125°, not 55°"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two parallel conveyor rails are crossed by a support bar. At the top rail, the angle below the rail on the left side of the bar (angle 4) measures 71°. Find the angle above the bottom rail on the left side of the bar (angle 5).",
    answer: "109°", accept: ["109"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which sequence correctly bisects an angle with compass and straightedge?",
    choices: ["1) Draw an arc centred at the vertex. 2) Draw arcs from the two crossing points using different openings for each. 3) Join the vertex to wherever the arcs cross.", "1) Estimate the middle of the angle by eye. 2) Draw the ray.", "1) Draw an arc centred at the vertex, crossing both arms. 2) From each crossing point, draw arcs with the SAME opening that cross inside the angle. 3) Draw the ray from the vertex through the crossing point of the arcs.", "1) Measure the angle with a protractor and divide by 2. 2) Draw the ray at the half-measure."],
    answer: "1) Draw an arc centred at the vertex, crossing both arms. 2) From each crossing point, draw arcs with the SAME opening that cross inside the angle. 3) Draw the ray from the vertex through the crossing point of the arcs.",
    hints: ["", "", ""],
  },
];

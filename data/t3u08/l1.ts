// Lesson T3U08 L1 - transcribed from curriculum/content/T3U08-lines-angles.md
import type { PracticeItem } from "../u04";
import type { T3U08LessonData } from "./index";

export const T3U08L1_GOAL =
  "I can name every pair of angles formed when a transversal cuts two lines, and - when the lines are parallel - I can find any angle from one given angle using corresponding, vertically opposite, alternate and same-side relationships. I can also explain why those shortcuts fail when the lines are not parallel.";

export const T3U08L1_VOCAB = [
  { term: "Transversal", def: "a line that crosses two or more other lines, like a diagonal brace crossing two rails." },
  { term: "Corresponding angles", def: "angles in the same corner position at each crossing (angle 2 and angle 6 are both upper-right). Equal when the lines are parallel." },
  { term: "Alternate interior angles", def: "angles between the two lines, on opposite sides of the transversal (angles 4 and 6; angles 3 and 5). Equal when the lines are parallel." },
  { term: "Vertically opposite angles", def: "the angles directly across from each other at one crossing (angles 2 and 4). Always equal, parallel or not." },
];

export const T3U08L1_TEACHING: T3U08LessonData["teaching"] = {
  workedExample:
    "Lines m and n are parallel, cut by transversal t. Angle 2 measures 115°. Find angles 6, 5 and 4. Angle 6 is in the same corner (upper-right) at the lower crossing: a corresponding angle. Parallel lines make corresponding angles equal, so angle 6 = 115°. Angle 5 sits beside angle 6 on the straight lower line: a linear pair, so the two sum to 180°. Angle 5 = 180° - 115° = 65°. Angle 4 is directly across the upper crossing from angle 2: vertically opposite angles, always equal. Angle 4 = 115°. Say it plainly: on parallel lines, every angle is either equal to the given angle or supplementary to it (180° minus it). There are only two sizes at the crossings.",
  selfExplanation: {
    prompt: "Angle 5 came out supplementary to angle 2 even though they are at different crossings because...",
    choices: [
      "Angle 5 equals the supplement of angle 6, and angle 6 equals angle 2 (corresponding), so angle 5 = 180° - angle 2",
      "Angles at different crossings are always supplementary",
      "Because angles at different crossings are always equal when the lines are parallel",
    ],
    answer: "Angle 5 equals the supplement of angle 6, and angle 6 equals angle 2 (corresponding), so angle 5 = 180° - angle 2",
  },
  paired: "With angle 2 = 115°, find angle 3 and say which relationship you used. -> 65° - angle 3 is a linear pair with angle 2 at the same crossing (or vertically opposite angle 1)",
  faded:
    "\"Angle 7 equals angle 3 because they are ___ angles, so angle 7 = ___.\" -> Corresponding; 65°",
};

export const T3U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the standard configuration (two horizontal lines cut by a transversal slanting down to the right; angles numbered clockwise from upper-left at each crossing), angles 2 and 6 are:",
    choices: ["Vertically opposite angles", "Alternate interior angles", "Corresponding angles", "Interior angles on the same side"], answer: "Corresponding angles",
    hints: [
      "Compare the two corners: which position does each angle occupy at its own crossing?",
      "Angle 2 is upper-right at the upper crossing; angle 6 is upper-right at the lower crossing - the same corner, twice.",
      "Angles in the same corner position at two crossings carry the \"corresponding\" name.",
    ],
    wrongFeedback:
      "Angles 2 and 6 sit in the same corner (upper-right) at their two crossings - that is the corresponding pair. Alternate pairs sit on opposite sides of the transversal.",
  },
  {
    n: 2, type: "short",
    question: "Lines m and n are parallel, angle 2 = 128°. Find angle 6.",
    answer: "128°", accept: ["128"],
    hints: [
      "Angle 6 is the same-corner partner of angle 2 - what do parallel lines promise about that pair?",
      "Corresponding angles on parallel lines are equal.",
      "Angle 6 takes the same measure as its corresponding partner, angle 2.",
    ],
    wrongFeedback:
      "Angle 6 is angle 2's corresponding partner - same corner, other crossing - so it copies the measure: 128°.",
  },
  {
    n: 3, type: "short",
    question: "Lines m and n are parallel, angle 2 = 128°. Find angle 5.",
    answer: "52°", accept: ["52"],
    hints: [
      "Angle 5 sits next to angle 6 on a straight line - what do neighbours on a straight line add to?",
      "A linear pair sums to 180°, and angle 6 is 128° by Q2's relationship.",
      "Subtract angle 6's measure from 180°.",
    ],
    wrongFeedback:
      "Angle 5 neighbours angle 6 on a straight line: first angle 6 = 128° (corresponding), then angle 5 = 180 - 128 = 52°.",
  },
  {
    n: 4, type: "short",
    question: "Lines m and n are parallel, angle 2 = 128°. Find angle 4.",
    answer: "128°", accept: ["128"],
    hints: [
      "Angle 4 is directly across the same crossing from angle 2 - which relationship ignores the second line completely?",
      "Angles across a single crossing from each other are always equal.",
      "Angle 4 copies the measure of the angle opposite it, angle 2.",
    ],
    wrongFeedback:
      "Angle 4 sits directly across the crossing from angle 2 - vertically opposite angles are equal: 128°.",
  },
  {
    n: 5, type: "short",
    question: "Two parallel shelf boards are crossed by a diagonal brace. The angle above the top board, on the right side of the brace (angle 2), measures 70°. Find the angle just below the top board on the right side of the brace (angle 3).",
    answer: "110°", accept: ["110"],
    hints: [
      "Angles 2 and 3 share the same crossing and together make the straight underside/overside of the board - what is their sum?",
      "Adjacent angles on a straight line sum to 180°.",
      "Subtract the given 70° from 180°.",
    ],
    wrongFeedback:
      "Angles 2 and 3 sit on a straight line at the same crossing, so they sum to 180°: angle 3 = 180 - 70 = 110°.",
  },
  {
    n: 6, type: "short",
    question: "A transversal is perpendicular to line m, and m is parallel to n. What angle does the transversal make with line n?",
    answer: "90°", accept: ["90"],
    hints: [
      "The angle at m is 90°; the angle at n is in the corresponding position. What does \"parallel\" do to corresponding angles?",
      "It makes them equal.",
      "The transversal meets n at the same measure it meets m.",
    ],
    wrongFeedback:
      "A transversal perpendicular to one of two parallel lines is perpendicular to the other as well: corresponding angles carry the 90° across, so it meets line n at 90°.",
    visual: {
      kind: "graph", xRange: [0, 6], yRange: [0, 6], xStep: 1, yStep: 1,
      lines: [
        { p1: [0, 2], p2: [6, 2], tone: "a", label: "line m" },
        { p1: [0, 5], p2: [6, 5], tone: "b", label: "line n" },
        { p1: [3, 0], p2: [3, 6], tone: "ink" },
      ],
      caption:
        "Line m and line n drawn parallel, with a straight transversal crossing both at a right angle — it stands square to line m, meeting it at 90 degrees. No angles are numbered in this picture, because the question is about the configuration itself: the transversal meets line n in the corresponding position to where it meets line m.",
    },
  },
  {
    n: 7, type: "mc",
    question: "A transversal cuts lines a and b. Angle 2 = 95° and angle 6 = 95°. Lines a and b are:",
    choices: ["Parallel - corresponding angles are equal", "Not parallel", "Perpendicular", "Impossible to say anything about"], answer: "Parallel - corresponding angles are equal",
    hints: [
      "Angles 2 and 6 are a corresponding pair. What does it mean when a corresponding pair comes out equal?",
      "Equal corresponding angles happen only when the two lines never meet and keep a constant distance.",
      "Equal corresponding angles is the test that the lines pass - they are parallel.",
    ],
    wrongFeedback:
      "Equal corresponding angles are the test for parallel lines: angle 2 = angle 6 = 95°, so the lines are parallel.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Dana says: \"The lines are parallel and angle 2 is 72°, so angle 5 is also 72°, because angles 2 and 5 are corresponding angles.\" Find Dana's mistake and give the correct measure of angle 5.",
    answer: "108°", accept: ["Dana picked the wrong partner. The corresponding angle to angle 2 is angle 6 (same corner, upper-right), not angle 5 (upper-left). Angle 5 sits beside angle 6 on a straight line, so angle 5 = 180° - 72° = 108°.", "Angle 5 is 108°, not 72°"],
    hints: ["Hold angle 2's corner in mind - upper-right. Which lower-crossing angle is also upper-right?", "Angle 6, not angle 5. Angle 5 is the neighbour of angle 6 on the straight line.", "Find the true corresponding angle first (equal to 72°), then use the straight-line sum at angle 5's crossing."],
    wrongFeedback:
      "Corresponding means the SAME corner at each crossing - upper-right matches upper-right. Name the corner of each angle first; if the corners differ, it is a different pair with a different promise.",
  },
  {
    n: 9, type: "short",
    question: "A fence has two parallel horizontal rails crossed by a diagonal brace. At the top rail, the angle above the rail on the right side of the brace (angle 2) measures 125°. The carpenter needs the angle below the top rail on the LEFT side of the brace (angle 4). Find it.",
    answer: "125°", accept: ["125"],
    hints: [
      "Both angles are at the SAME crossing. Which relationship works within one crossing?",
      "Directly-across angles are equal, parallel or not.",
      "Angle 4 copies the measure of the angle across from it.",
    ],
    wrongFeedback:
      "Angle 4 sits directly across the same crossing from angle 2 - vertically opposite angles are equal, parallel or not - so angle 4 = 125°. No trip to the lower rail is needed.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Lines m and n are parallel and angle 1 = 62°. (a) Find angle 7, naming the relationship. (b) Find angle 8, naming the relationship.",
    answer: "(a) 62° - alternate exterior angles (b) 118° - linear pair with angle 7: 180° - 62°",
    accept: ["(a) 62° — alternate exterior angles (angles 1 and 7 are outside the two lines, on opposite sides of the transversal). (b) 118° — angle 8 forms a linear pair with angle 7 on the straight lower line: 180 − 62 = 118. (Check: angles 1 and 8 are exterior on the same side, so they are supplementary: 62 + 118 = 180.)"],
    hints: [
      "(a) Both angles are outside the strip between m and n, on opposite sides of t - which \"alternate\" family is that? (b) Angle 8 sits beside angle 7 on a straight line.",
      "(a) Outside + opposite sides = alternate exterior, equal on parallel lines. (b) Neighbours on a straight line sum to 180°.",
      "(a) Copy angle 1's measure across using the alternate-exterior relationship. (b) Subtract angle 7's measure from 180°.",
    ],
    wrongFeedback:
      "(a) Angle 7 = 62° - alternate exterior angles are equal on parallel lines. (b) Angle 8 sits beside angle 7 on a straight line: 180° - 62° = 118°. Name the relationship for each angle as you find it.",
  },
];

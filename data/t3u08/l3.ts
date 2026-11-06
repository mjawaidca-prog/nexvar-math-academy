// Lesson T3U08 L3 - transcribed from curriculum/content/T3U08-lines-angles.md
import type { PracticeItem } from "../u04";
import type { T3U08LessonData } from "./index";

export const T3U08L3_GOAL =
  "I can move fluently between the two halves of this unit: given one angle where a transversal cuts parallel lines I can produce any other angle and justify it, and given any angle - including reflex angles - I can classify it, estimate it, measure it, copy it and bisect it. I can also check a real corner for square (perpendicular) using a 3-4-5 triangle.";

export const T3U08L3_VOCAB = [
  { term: "Complementary angles", def: "two angles whose measures sum to 90°." },
  { term: "Supplementary angles", def: "two angles whose measures sum to 180°." },
  { term: "Adjacent angles", def: "two angles that share a vertex and a side, with no overlap (they may or may not be complementary or supplementary)." },
  { term: "Co-interior angles", def: "interior angles on the SAME side of the transversal (angles 4 and 5; angles 3 and 6); supplementary when the lines are parallel." },
];

export const T3U08L3_TEACHING: T3U08LessonData["teaching"] = {
  workedExample:
    "Lines m and n are parallel, angle 1 = 55°. Produce angles 7, 8 and 3, each with its justification. Angle 7: alternate exterior to angle 1, so 55°. Angle 8: linear pair with angle 7, so 180 - 55 = 125°. (Also co-exterior with angle 1: 55 + 125 = 180 - two routes, one answer.) Angle 3: vertically opposite angle 1, so 55°. (Also corresponding to angle 7.) Say it plainly: start from the given angle, name each relationship BEFORE you compute, and cross-check with a second route whenever one exists.",
  selfExplanation: {
    prompt: "Angle 8 was found by two different routes that must agree because...",
    choices: [
      "On parallel lines the eight angles take only two values - the given angle and its supplement",
      "Angle 8 is special and always equals 125°",
      "Because angle 8 is a corresponding angle, and corresponding angles are always 125°",
    ],
    answer: "On parallel lines the eight angles take only two values - the given angle and its supplement",
  },
  paired: "With angle 1 = 55°, find angle 5 and justify two ways. -> 55° - corresponding to angle 1 (same corner, upper-left), and vertically opposite angle 7 (55°)",
  faded:
    "\"Angle 6 is co-interior with angle 3 (55°), so angle 6 = 180° - ___ = ___.\" -> 55°; 125°",
};

export const T3U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Complementary angles are two angles whose measures sum to:",
    choices: ["45°", "90°", "180°", "360°"], answer: "90°",
    hints: [
      "Complementary pairs complete which landmark angle?",
      "Together they exactly fill a right angle.",
      "The sum that defines \"complementary\" is the right-angle measure.",
    ],
    wrongFeedback:
      "Complementary pairs complete a right angle: they sum to 90°. Pairs summing to 180° are supplementary instead.",
  },
  {
    n: 2, type: "short",
    question: "Two angles are supplementary. One measures 47°. Find the other.",
    answer: "133°", accept: ["133"],
    hints: [
      "Supplementary pairs sum to which landmark?",
      "A straight angle: 180°.",
      "Subtract the given angle from the straight-angle total.",
    ],
    wrongFeedback:
      "Supplementary angles complete a straight line: 180 - 47 = 133°.",
  },
  {
    n: 3, type: "short",
    question: "Lines m and n are parallel and angle 3 = 104°. Find angle 5.",
    answer: "104°", accept: ["104"],
    hints: [
      "Both angles are BETWEEN m and n. Are they on the same side of t or opposite sides?",
      "Opposite sides + between the lines = alternate interior, and alternate interior angles on parallel lines are equal.",
      "Angle 5 takes the measure of its alternate interior partner.",
    ],
    wrongFeedback:
      "Angle 5 is angle 3's alternate interior partner - between the lines, on the opposite side of the transversal - so it copies the measure: 104°.",
  },
  {
    n: 4, type: "short",
    question: "A wall meets a floor. Using the 3-4-5 check, a worker marks 60 cm along the floor and 80 cm up the wall, then measures 100 cm between the marks. Is the wall perpendicular to the floor? Justify with numbers.",
    answer: "Yes", accept: ["Yes. 60^2 + 80^2 = 3600 + 6400 = 10 000 = 100^2, so the triangle satisfies the Pythagorean relationship (3-4-5 scaled by 20) and the corner is a right angle - wall perpendicular to floor.", "Yes - the corner is square"],
    hints: [
      "Square (perpendicular) is proven by which numerical test on the three lengths?",
      "Check whether the two shorter lengths squared add to the diagonal squared.",
      "Compute 60^2 + 80^2 and compare with 100^2 - equality means the right-angle test passes.",
    ],
    wrongFeedback:
      "Run the check: 60² + 80² = 3,600 + 6,400 = 10,000 = 100². The diagonal matches the 3-4-5 pattern scaled by 20, so the corner is square.",
  },
  {
    n: 5, type: "short",
    question: "Two parallel beams are joined by a brace that is perpendicular to the first beam. What angle does the brace make with the second beam, and why?",
    answer: "90°", accept: ["90° - the brace's angle at the second beam is a corresponding angle to its 90° angle at the first beam, and corresponding angles on parallel lines are equal, so the brace is perpendicular to the second beam too.", "90°, by corresponding angles"],
    hints: [
      "The brace is a transversal of two parallel lines. Which pair links its angle at beam 1 to its angle at beam 2?",
      "Corresponding angles, equal on parallel lines.",
      "The second angle inherits the first angle's measure: a right angle.",
    ],
    wrongFeedback:
      "The brace is perpendicular to the first beam, and the beams are parallel, so corresponding angles carry the right angle to the second beam: 90°.",
    visual: {
      kind: "graph", xRange: [0, 6], yRange: [0, 6], xStep: 1, yStep: 1,
      lines: [
        { p1: [0, 2], p2: [6, 2], tone: "a", label: "first beam" },
        { p1: [0, 5], p2: [6, 5], tone: "b", label: "second beam" },
        { p1: [3, 0], p2: [3, 6], tone: "ink" },
      ],
      caption:
        "Two parallel beams with a brace crossing both, standing square to the first beam — the brace is a transversal of two parallel lines, and it meets the first beam at 90 degrees. The angle it makes with the second beam is in the corresponding position, and no angle values are printed, because that second angle is what the question asks for.",
    },
  },
  {
    n: 6, type: "short",
    question: "The smaller angle between two gate arms measures 75°. Find the reflex angle.",
    answer: "285°", accept: ["285"],
    hints: [
      "The two sides of the arms complete which total?",
      "One full turn, 360°.",
      "Subtract the smaller angle from the full turn.",
    ],
    wrongFeedback:
      "Reflex = the rest of the full turn: 360 - 75 = 285°.",
    visual: {
      kind: "angle", degrees: 285, label: "?",
      caption:
        "Two gate arms with a reflex opening sweeping the long way around between them, marked with a question mark. The smaller angle between the same arms is 75 degrees, given in the question. The two openings around the hinge complete one full turn.",
    },
  },
  {
    n: 7, type: "mc",
    question: "A transversal cuts lines p and q. A corresponding pair measures 97° and 89°. What follows?",
    choices: ["p and q are parallel", "p and q are not parallel - corresponding angles are equal only when lines are parallel", "p and q are perpendicular", "The angles must be re-measured; nothing can be concluded"], answer: "p and q are not parallel - corresponding angles are equal only when lines are parallel",
    hints: [
      "Corresponding angles carry a promise that holds for exactly one line arrangement. Is that promise kept here (97° vs 89°)?",
      "The promise - equality - is broken, so the arrangement that guarantees it is absent.",
      "Unequal corresponding angles settle it: the lines fail the parallel test.",
    ],
    wrongFeedback:
      "Corresponding angles are equal ONLY when the lines are parallel. Here the pair measures 97° and 89° - unequal - so the lines cannot be parallel.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam must bisect a reflex angle of 238°. He measures the small angle beside it (122°), halves it to get 61°, and announces that each half of the reflex angle is 61°. Find Sam's mistake and give the correct halves.",
    answer: "119°", accept: ["Sam halved the WRONG angle - the small neighbour (122°) instead of the reflex angle he was asked to bisect. Each half of the 238° angle is 238 / 2 = 119°. (Check: the small angle is 360 - 238 = 122°, consistent with his measurement; its half, 61°, belongs to a different angle.)", "Each half is 119°"],
    hints: [
      "Which angle did the task name - and which angle's measure did Sam actually divide?",
      "He divided 122° (the small side). The named angle is 238°; bisecting always halves the named angle.",
      "Take the reflex measure itself and halve it.",
    ],
    wrongFeedback:
      "Two different angles live at every pair of arms: the small side and the reflex side. Circle which one the question names - by position words, not by which looks bigger in a sketch.",
    visual: {
      kind: "angle", degrees: 238, label: "238°",
      caption:
        "A reflex angle of 238 degrees, drawn with the arc sweeping the long way around its two arms and the opening labelled 238 degrees. The smaller angle on the other side of the arms — the one Sam measured — is not labelled and is not the angle he was asked to bisect. Bisecting always halves the angle the question names.",
    },
  },
  {
    n: 9, type: "short",
    question: "Two parallel studs in a wall are crossed by a diagonal brace. The interior angle on the upper stud, on the right side of the brace (angle 3), measures 96°. Find the interior angle on the lower stud on the SAME (right) side of the brace (angle 6).",
    answer: "84°", accept: ["84"],
    hints: [
      "Both angles are between the studs and on the same side of the brace. Which family is that, and what is its sum rule?",
      "Co-interior pairs on parallel lines sum to 180°.",
      "Subtract the given interior angle from 180°.",
    ],
    wrongFeedback:
      "Angle 3 and the wanted interior angle are co-interior - same side, between the studs - so they are supplementary: 180 - 96 = 84°.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Lines m and n are parallel and angle 1 = 48°. (a) Find angle 7 and name the relationship. (b) Find the supplement of angle 7. (c) Is angle 8 equal to angle 1? Justify with numbers.",
    answer: "(a) 48° - alternate exterior angles (b) 132° (c) No - angle 8 = 132°, not 48°",
    accept: ["(a) 48° — alternate exterior angles. (b) 132° (180 − 48). (c) No. Angle 8 is a linear pair with angle 7, so angle 8 = 132°, not 48°; equivalently, angles 1 and 8 are co-exterior and supplementary (48 + 132 = 180)."],
    hints: ["(a) Angles 1 and 7 are both outside the strip, on opposite sides of t. (b) A supplement completes 180°. (c) Locate angle 8 relative to angle 7 first - same crossing, straight line.", "(a) Outside + opposite sides = alternate exterior = equal. (b) Subtract from 180°. (c) Angle 8 = 180° - angle 7; compare that number with 48°.", "(a) Copy angle 1's measure via the alternate-exterior pair. (b) Subtract angle 7 from the straight-angle total. (c) Angle 8 comes out as angle 7's supplement - set the two numbers side by side to answer."],
    wrongFeedback:
      "(a) Angle 7 = 48° (alternate exterior). (b) Its supplement is 180° - 48° = 132°. (c) No - angle 8 forms a linear pair with angle 7, so angle 8 = 132°, not 48°.",
  },
];

// Lesson G7U08 L1 - transcribed from curriculum/content/G7U08-L1-constructing-perpendicular-and-parallel.md
import type { PracticeItem } from "../u04";

export const G7U08L1_GOAL =
  "I can state and order the compass-and-straightedge steps for constructing a perpendicular at a point on a line and a parallel through a point, and I know the properties that make the results exact: perpendicular means 90°, and parallels stay the same distance apart everywhere.";

export const G7U08L1_VOCAB = [
  { term: "Perpendicular", def: "meeting at exactly 90° (a right angle), like the corner of a page." },
  { term: "Parallel", def: "always the same distance apart and never meeting, however far extended, like railway tracks." },
  { term: "Straightedge", def: "an unmarked ruler used in constructions only for drawing straight lines - lengths are never measured off it; the compass carries all lengths." },
  { term: "Arc", def: "part of a circle drawn by the compass; construction arcs mark off equal distances from a point." },
];

export const G7U08L1_TEACHING = {
  workedExample:
    "Construct a line perpendicular to line l at point P on l. Step 1: Plant the compass point on P. Draw arcs that cross l on BOTH sides of P. Call the crossing points A and B. (PA = PB, because both are radii of the same arc setting.) Step 2: Open the compass wider. From A, draw an arc above the line. WITHOUT changing the opening, from B draw an arc that crosses it. Call the crossing point Q. Step 3: Draw the straight line through P and Q (straightedge). That line is perpendicular to l at P - it meets l at exactly 90°. Say it plainly: the equal arcs force Q to sit exactly over P. Equal distances are what make the right angle exact - it is built, not eyeballed.\n\nThere is a second construction hiding inside this one: a PARALLEL through a point. To construct a line through point P parallel to line l (P not on l), use the perpendicular build twice. Step 1: Construct a line through P perpendicular to l, with the same equal-arcs build (arcs centred at P cross l at two points; equal arcs from those points cross; the line through P and that crossing is the perpendicular). Call it m. Step 2: Construct a line through P perpendicular to m, the same way. Call it n. The line n is parallel to l. Why it works: n and l are both perpendicular to the same line m, and two lines perpendicular to the same line run in the same direction - they never meet, and they stay the same distance apart everywhere. Say it plainly: each perpendicular turns the direction by 90°, and two turns bring it back to the original direction. This two-perpendiculars construction is how parallels are BUILT - not eyeballed, not measured.",
  selfExplanation: {
    prompt: "In Step 2, the arcs from A and from B must use the same compass opening because...",
    choices: [
      "Q must be the same distance from A as from B, so that Q lands exactly above the midpoint P",
      "The compass is hard to reset",
      "Because the compass opening must stay the same for the whole construction",
    ],
    answer: "Q must be the same distance from A as from B, so that Q lands exactly above the midpoint P",
  },
  paired:
    "In the worked example, what is drawn immediately after the arcs from A and B cross at Q? -> The straight line through P and Q",
  faded:
    "\"Perpendicular at P: 1) arcs from P cross the line at A and B; 2) with a wider, unchanged opening, arcs from A and B cross at ___; 3) draw the line through ___ and ___.\" -> Q; P and Q",
};

export const G7U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Two line segments are perpendicular. The angle between them is:",
    choices: ["45°", "90°", "180°", "It can be any angle"], answer: "90°",
    hints: [
      "\"Perpendicular\" names one exact angle - the corner of a square page.",
      "A right angle.",
      "90° - the second choice.",
    ],
    wrongFeedback:
      "Perpendicular is not 'roughly square' - it names exactly one angle: 90°, the corner of a page. 45° is half of that; 180° is a straight line.",
  },
  {
    n: 2, type: "mc",
    question: "To begin constructing a perpendicular at point P on a line, the first construction step is:",
    choices: [
      "Draw arcs centred at P that cross the line on both sides of P",
      "Draw the new perpendicular line freehand",
      "Erase the given line",
      "Measure a 90° angle with a protractor",
    ],
    answer: "Draw arcs centred at P that cross the line on both sides of P",
    hints: [
      "A construction builds with compass first - what must exist before any new line can be drawn?",
      "The arcs from P mark two points A and B the same distance from P; everything after depends on them. (A protractor measures; a construction BUILDS.)",
      "Arcs from P crossing the line on both sides - the first choice.",
    ],
    wrongFeedback:
      "A protractor MEASURES an angle that is already drawn; a construction BUILDS the angle exactly with compass and straightedge. Put the protractor away - the arcs do the work.",
  },
  {
    n: 3, type: "short",
    question:
      "In a construction, segment s and segment t are both built perpendicular to the same line m. What is true about s and t?",
    answer: "They are parallel to each other",
    accept: ["Parallel", "They are parallel", "s and t are parallel"],
    hints: [
      "This is exactly the finish of the two-perpendiculars construction in the worked example - what was the result called?",
      "Both lines make 90° with m, so they run in the same direction.",
      "s and t are parallel: two lines perpendicular to the same line never meet and stay the same distance apart.",
    ],
    wrongFeedback:
      "Two lines perpendicular to the SAME line point in the same direction - that is the finish of the two-perpendiculars construction. Lines like that never meet: s and t are parallel.",
  },
  {
    n: 4, type: "mc",
    question: "A geometric construction is made with which pair of tools?",
    choices: ["Compass and straightedge", "Protractor and calculator", "Marking ruler and scissors", "Compass and protractor"],
    answer: "Compass and straightedge",
    hints: [
      "One tool carries lengths, the other only draws straight lines - which pair is that?",
      "The compass carries every length as an opening; the straightedge is unmarked and only draws lines. Measuring tools (protractor, marked ruler) are not construction tools.",
      "Compass and straightedge - the first choice.",
    ],
    wrongFeedback:
      "The straightedge is unmarked on purpose - it only draws straight lines. Every length in a construction is carried by the compass opening.",
  },
  {
    n: 5, type: "short",
    question:
      "A student is constructing a line through P parallel to line l. She has built a line through P perpendicular to l, and then a second line through P perpendicular to the first. What is true about the second line, and why?",
    answer: "It is parallel to l - both it and l are perpendicular to the same first line, so they never meet and stay the same distance apart",
    accept: ["Parallel to l", "It is parallel to l because both are perpendicular to the same line"],
    hints: [
      "Which construction did she just finish, and what does it guarantee about the second line and l?",
      "Both the second line and l are perpendicular to the same first line - lines perpendicular to the same line run in the same direction.",
      "The second line is parallel to l: same direction, never meeting, the same distance apart everywhere.",
    ],
    wrongFeedback:
      "Reread the build: the first line through P is perpendicular to l, and the second line is perpendicular to the FIRST line. Two lines perpendicular to the same line run in the same direction - so the second line is parallel to l, never meeting it and staying the same distance from it everywhere.",
  },
  {
    n: 6, type: "short",
    question: "Two parallel segments are measured: they are 4 cm apart near their left ends. How far apart are they near their right ends?",
    answer: "4 cm", accept: ["4"],
    hints: [
      "What does \"parallel\" promise about distance along the whole length?",
      "Railway tracks never get closer or farther apart; that constant distance IS the definition.",
      "4 cm at the right ends too.",
    ],
    wrongFeedback:
      "Parallel segments keep ONE distance between them along their whole length - that constancy is the definition of parallel. 4 cm near the left ends means 4 cm near the right ends too; if the gap changed, the segments would not be parallel.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 7],
      lines: [
        { p1: [0, 1], p2: [10, 1], tone: "a" },
        { p1: [0, 5], p2: [10, 5], tone: "b" },
      ],
      caption: "The two parallel segments drawn as railway tracks: the gap between them is 4 cm at the left ends, and parallel lines keep the same gap everywhere along their length.",
    },
  },
  {
    n: 7, type: "mc",
    question: "In the perpendicular construction, the FIRST arcs (centred at P) must be drawn so that they:",
    choices: [
      "Cross the line on both sides of P, at the same distance from P",
      "Cross the line exactly at P",
      "Stay on one side of P",
      "Have an opening of exactly 1 cm",
    ],
    answer: "Cross the line on both sides of P, at the same distance from P",
    hints: [
      "What must the first arcs create before anything else in the construction can be built?",
      "Two points, A and B - one on EACH side of P and the same distance from P, because both are radii of the one setting centred at P.",
      "Cross the line on both sides of P, at the same distance from P - the first choice.",
    ],
    wrongFeedback:
      "The first arcs have one job: mark A and B on OPPOSITE sides of P, the same distance from P. If both crossings land on one side - or at P itself - there is no centred pair for the upper arcs to work from, and nothing later can be exact.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia constructs a \"perpendicular\" at P: she draws arcs from P crossing the line at A and B, then draws the upper arcs using a WIDE opening from A but a NARROWER opening from B. The arcs cross at a point off to one side, and her finished line leans - it is not at 90°. Find Mia's mistake.",
    answer:
      "Mia changed the compass opening between the two upper arcs. The arcs from A and from B must be drawn with the SAME opening, so the crossing point Q is the same distance from A as from B and lands exactly above P. With unequal openings, Q shifts sideways and the line through P and Q is slanted, not perpendicular.",
    accept: ["She used different openings for the two upper arcs", "The two upper arcs must use the same opening", "She changed the compass opening"],
    hints: [
      "Compare Mia's arcs with the worked example: one setting was not held constant. Which one?",
      "The upper arcs: wide from A, narrow from B. Equal distances are what centre Q over P.",
      "The two upper arcs must share one opening; unequal openings -> off-centre Q -> not 90°.",
    ],
    wrongFeedback:
      "Paired arcs must share ONE opening. Equal distances from A and from B are the only reason the crossing point lands exactly where it must. Change the opening and the point drifts - and the angle drifts with it.",
  },
  {
    n: 9, type: "short",
    question:
      "Complete the recipe: to construct a line through point P parallel to a given line, first construct a ______ through P meeting the given line, then construct a ______ to that new line, also through P.",
    answer: "Perpendicular; perpendicular",
    accept: ["Perpendicular, then perpendicular", "perpendicular; perpendicular"],
    hints: [
      "Parallels were built out of which simpler construction, used twice?",
      "Each step turns the direction by 90°; two turns bring you back to the original direction - parallel.",
      "Perpendicular, then perpendicular (the second line is parallel to the given line because both are perpendicular to the first constructed line).",
    ],
    wrongFeedback:
      "A parallel is built out of two perpendiculars: first a perpendicular through P to the given line, then a perpendicular to THAT line, also through P. Two 90° turns bring the direction back to the original - parallel.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - full step sequence",
    question: "Which sequence correctly constructs a perpendicular at point P on line l?",
    choices: [
      "1) Draw any line through P that looks like a right angle. 2) Check it with a protractor.",
      "1) Arcs centred at P cross l at A and B. 2) With one wider opening used for both, arcs from A and from B cross above the line at Q. 3) Draw the line through P and Q with a straightedge.",
      "1) Arcs centred at P cross l at A and B. 2) Draw the line through A and B. 3) Mark Q anywhere above the line and join P to Q.",
      "1) Measure 90° at P with a protractor. 2) Draw the line.",
    ],
    answer:
      "1) Arcs centred at P cross l at A and B. 2) With one wider opening used for both, arcs from A and from B cross above the line at Q. 3) Draw the line through P and Q with a straightedge.",
    hints: [
      "A construction may not measure or eyeball - which options break that rule immediately?",
      "The first and fourth options use a protractor or appearance. The third joins A to B (that just redraws l) and places Q \"anywhere,\" so nothing forces 90°.",
      "Only the second: equal arcs locate Q exactly above P, and the straightedge join builds the 90°.",
    ],
    wrongFeedback:
      "A construction builds the angle - it never measures it or eyeballs it. Arcs centred at P cross l at A and B; one wider opening, used for BOTH upper arcs, crosses them at Q; the straightedge line through P and Q is the perpendicular.",
  },
];

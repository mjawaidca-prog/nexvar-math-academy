// Lesson G7U08 L2 - transcribed from curriculum/content/G7U08-L2-constructing-bisectors.md
import type { PracticeItem } from "../u04";
import type { G7U08LessonData } from "./index";

export const G7U08L2_GOAL =
  "I can state and order the steps for constructing a perpendicular bisector of a segment and an angle bisector, and I can use what a bisector guarantees: it passes through the midpoint at 90° (segment) or splits the angle into two equal angles, and every point on a perpendicular bisector is the same distance from both endpoints.";

export const G7U08L2_VOCAB = [
  { term: "Bisect", def: "to cut exactly in half: a bisector produces two equal parts." },
  { term: "Perpendicular bisector", def: "the line that crosses a segment at its midpoint AND at 90°. It is built with the same equal-arc method as L1's perpendicular." },
  { term: "Midpoint", def: "the point exactly halfway along a segment, the same distance from both endpoints." },
  { term: "Equidistant", def: "the same distance away. Every point on a perpendicular bisector is equidistant from the segment's two endpoints." },
];

export const G7U08L2_TEACHING: G7U08LessonData["teaching"] = {
  workedExample:
    "Construct the perpendicular bisector of segment AB, length 10 cm. Step 1: Open the compass to MORE than half of AB - more than 5 cm, say about 7 cm. (Why more: the arcs from the two ends must be able to REACH each other and cross.) Step 2: Point at A: draw an arc above AB and another below AB, same opening. Step 3: WITHOUT changing the opening, point at B: draw arcs that cross the first pair - one crossing above (call it Q) and one below (call it R). Step 4: Draw the line through Q and R. That line is the perpendicular bisector: it crosses AB at its midpoint (5 cm from A) and at exactly 90°. Say it plainly: L1's perpendicular needed arcs that cross ONCE; a bisector of a whole segment needs crossings on BOTH sides so the straightedge has two points to join.\n\nThe lesson's second construction uses the same idea inside an angle: bisect an ANGLE. Step 1: Plant the compass point on the VERTEX of the angle and draw one arc that crosses BOTH sides of the angle. Call the crossing points S and T. (S and T are the same distance from the vertex - both are radii of that one arc.) Step 2: Point at S and draw an arc inside the angle. WITHOUT changing the opening, point at T and draw an arc that crosses it. Call the crossing point W. Step 3: Draw the ray from the vertex through W. That ray is the angle bisector: it splits the angle into two equal angles. Why it works: W is the same distance from S as from T - equal arcs again - so it sits exactly over the angle's middle, and the split is exact, not eyeballed. Say it plainly: mark equal distances from the vertex first, then let equal arcs fix the middle.",
  selfExplanation: {
    prompt: "The opening must be more than half the segment because...",
    choices: [
      "Arcs from the two endpoints must reach and cross each other - at half or less, they cannot cross",
      "A bigger opening makes a thicker line",
      "Because each arc must reach all the way to the other endpoint",
    ],
    answer: "Arcs from the two endpoints must reach and cross each other - at half or less, they cannot cross",
  },
  paired:
    "Segment CD is 8 cm. To start its perpendicular bisector, the compass opening must be more than ___ cm. -> 4 cm",
  faded:
    "\"Perpendicular bisector: 1) opening more than half; 2) arcs from both endpoints, above and below; 3) the two crossing points are joined by ___.\" -> A straight line (the perpendicular bisector itself)",
  visuals: {
    paired: {
      kind: "graph",
      xRange: [-1, 9],
      yRange: [-3, 3],
      lines: [{ p1: [0, 0], p2: [8, 0], tone: "a" }],
      points: [
        { at: [0, 0], label: "C" },
        { at: [8, 0], label: "D" },
      ],
      caption: "Segment CD is 8 cm long. The compass opening for its perpendicular bisector must beat half of this length, or the arcs from C and D can never cross.",
    },
  },
};

export const G7U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Segment AB is 16 cm long. Its perpendicular bisector crosses AB at the midpoint. How far is that crossing point from A?",
    answer: "8 cm", accept: ["8"],
    hints: [
      "The bisector crosses at which named point of the segment?",
      "The midpoint is halfway: half of 16 cm.",
      "16 / 2 = 8 cm from A (and 8 cm from B).",
    ],
    wrongFeedback:
      "The bisector crosses at the MIDPOINT - the halfway point of the segment. Half of 16 cm is 8 cm, so the crossing sits 8 cm from A (and 8 cm from B).",
    visual: {
      kind: "graph",
      xRange: [-1, 17],
      yRange: [-3, 3],
      lines: [{ p1: [0, 0], p2: [16, 0], tone: "a" }],
      points: [
        { at: [0, 0], label: "A" },
        { at: [16, 0], label: "B" },
      ],
      caption: "Segment AB is 16 cm long. Its perpendicular bisector crosses AB at one point — the midpoint — and that crossing point's distance from A is what you must find.",
    },
  },
  {
    n: 2, type: "mc",
    question: "To construct the perpendicular bisector of a segment, the compass opening must be:",
    choices: [
      "Exactly half the segment's length",
      "Less than half the segment's length",
      "More than half the segment's length",
      "Exactly 1 cm, whatever the segment",
    ],
    answer: "More than half the segment's length",
    hints: [
      "The arcs from the two endpoints have one job: cross each other above AND below. What opening makes that possible?",
      "With exactly half, arcs from the ends only TOUCH at the midpoint - no crossings, no line. Less than half, they never meet.",
      "More than half - the third choice.",
    ],
    wrongFeedback:
      "Picture the two arcs at exactly half: they meet at ONE point, like two fingertips touching. A line needs two points to aim at - one above the segment and one below. Touching is not crossing: with no second point, no bisector line can be drawn from that setting.",
  },
  {
    n: 3, type: "short",
    question: "State the two things the perpendicular bisector of a segment always does to that segment.",
    answer: "It crosses the segment at its midpoint, and it crosses at 90° (perpendicular)",
    accept: ["Through the midpoint, at 90°", "It passes through the midpoint and is perpendicular to the segment"],
    hints: [
      "The name holds both facts: \"bisector\" gives one, \"perpendicular\" gives the other.",
      "Bisect = cut in half -> through the midpoint. Perpendicular = at a right angle.",
      "Through the midpoint, at 90°.",
    ],
    wrongFeedback:
      "The name is the checklist: 'bisector' - it cuts the segment in half, crossing at the midpoint; 'perpendicular' - it crosses at 90°. An answer naming only one of the two is half an answer.",
  },
  {
    n: 4, type: "short",
    question: "An angle of 70° is bisected by construction. How large is each resulting angle?",
    answer: "35°", accept: ["35", "35° each"],
    hints: [
      "\"Bisect\" does what to a measure?",
      "Splits it into two equal parts: 70 / 2.",
      "35° each.",
    ],
    wrongFeedback:
      "Bisect means split into two EQUAL parts: 70 / 2 = 35. If your two halves do not add back to 70°, the split was not a bisection.",
    visual: {
      kind: "angle",
      degrees: 70,
      label: "70°",
      caption: "The given angle, 70°. Bisecting splits this opening into two equal angles — each one is the same number of degrees, and finding it is your work.",
    },
  },
  {
    n: 5, type: "mc",
    question: "What is the FIRST step in constructing an angle bisector?",
    choices: [
      "Draw arcs from the two sides of the angle",
      "Draw an arc centred at the vertex that crosses both sides of the angle",
      "Measure the angle with a protractor",
      "Draw a ray from the vertex in any direction",
    ],
    answer: "Draw an arc centred at the vertex that crosses both sides of the angle",
    hints: [
      "Every construction so far starts by fixing equal distances from one key point. For an angle, which point is key?",
      "The vertex: one arc from it marks points S and T at equal distances on both sides - the setup for the equal arcs that follow.",
      "Arc centred at the vertex, crossing both sides - the second choice.",
    ],
    wrongFeedback:
      "The bisector ray is fixed by the crossing of EQUAL arcs from the two points the vertex arc marked. Eyeballing the middle of an angle does not bisect it - the equal distances do.",
  },
  {
    n: 6, type: "short",
    question: "Point P lies on the perpendicular bisector of segment AB. The distance from P to A is 6 cm. What is the distance from P to B?",
    answer: "6 cm", accept: ["6"],
    hints: [
      "P was built (as the crossing of equal arcs) to be the same distance from both ends - what property is that?",
      "Equidistant: PA = PB, always, for any point on the bisector.",
      "PB = 6 cm.",
    ],
    wrongFeedback:
      "Every point on a perpendicular bisector is the same distance from both endpoints - that is WHY the construction works, and it lets you answer distance questions without measuring.",
  },
  {
    n: 7, type: "short",
    question:
      "In a perpendicular-bisector construction, equal arcs from the two endpoints have crossed at one point above the segment and one point below it. What is the next - and final - step?",
    answer: "Join the two crossing points with a straight line (straightedge). That line is the perpendicular bisector.",
    accept: ["Draw the line through both crossings", "Join the two crossing points with a straight line"],
    hints: [
      "The compass work is done; two fixed points now define a line. Which tool draws it?",
      "The straightedge, through the upper and lower crossings.",
      "Draw the line through both crossings - it passes through the midpoint at 90°.",
    ],
    wrongFeedback:
      "Once the equal arcs have crossed above AND below, the compass work is finished. The two crossings are the two points the straightedge joins - that line is the perpendicular bisector.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom constructs the perpendicular bisector of segment MN. He sets the compass to EXACTLY half the length of MN and draws arcs from M and from N. The arcs just touch at a single point on the segment itself, and Tom cannot draw his bisector line. Find Tom's mistake and state what he should change.",
    answer:
      "Tom's opening was too small. With the opening exactly half the segment, the arcs from M and N meet only AT the midpoint - they never cross above and below the segment, so there are no two points to join into a line. He must open the compass to MORE than half of MN (any wider setting, kept the same for both endpoints), so the arcs cross at one point above and one point below.",
    accept: ["His opening was exactly half; he must open it to more than half of MN", "Open the compass to more than half of MN", "Open the compass wider than half of MN"],
    hints: [
      "Compare Tom's setting with the rule from the worked example - what size must the opening be, in relation to half?",
      "Exactly half gives arcs that touch at one point on the segment: one point cannot define the bisector line.",
      "Opening more than half of MN, same from both ends -> crossings above and below -> join them.",
    ],
    wrongFeedback:
      "With the opening at exactly half the segment, the arcs only TOUCH at the midpoint - they never cross above and below, so no line can be drawn. Open the compass to MORE than half, and keep that opening for both endpoints.",
  },
  {
    n: 9, type: "short",
    question:
      "A designer bisects a wide angle of 124° in a logo so the two halves can be coloured differently. How large is each half-angle?",
    answer: "62°", accept: ["62", "62° each"],
    hints: [
      "Bisecting splits a measure into two equal parts - which operation?",
      "124 / 2.",
      "62° each. Check: 62 + 62 = 124.",
    ],
    wrongFeedback:
      "Each half is 124 / 2 = 62°. Check by doubling: 62 + 62 = 124 - the two halves must rebuild the whole angle.",
    visual: {
      kind: "angle",
      degrees: 124,
      label: "124°",
      caption: "The wide angle in the logo, 124°. It is split into two equal half-angles; each half is the same size, and the two halves must add back to 124°.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - perpendicular bisector, both guarantees",
    question:
      "Segment CD is 14 cm long. You construct its perpendicular bisector. (a) How far from C does the bisector cross CD? (b) At what angle does it cross CD?",
    answer: "(a) 7 cm from C (b) 90°",
    accept: ["7 cm; 90°", "(a) 7 cm. (b) At 90°.", "7 cm and 90°"],
    hints: [
      "The bisector crosses at the midpoint - halfway along 14 cm - and its name promises the angle.",
      "(a) 14 / 2 = 7 cm. (b) \"Perpendicular\" bisector: it meets CD at a right angle.",
      "(a) 7 cm; (b) 90°.",
    ],
    wrongFeedback:
      "The bisector's name carries both answers: 'bisector' crosses at the midpoint - 14 / 2 = 7 cm from C - and 'perpendicular' crosses at 90°. If either half of the name is missing from your answer, half the gate is missing too.",
    visual: {
      kind: "graph",
      xRange: [-1, 15],
      yRange: [-3, 3],
      lines: [{ p1: [0, 0], p2: [14, 0], tone: "a" }],
      points: [
        { at: [0, 0], label: "C" },
        { at: [14, 0], label: "D" },
      ],
      caption: "Segment CD is 14 cm long. The perpendicular bisector crosses this segment at its midpoint and at a right angle — part (a) asks where, part (b) asks at what angle.",
    },
  },
];

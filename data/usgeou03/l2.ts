// Lesson USGEOU03 L2 - CCSS HSG-C.A.3 (inscribed and circumscribed circles of a triangle; cyclic quadrilaterals)
import type { PracticeItem } from "../u04";
import type { USGEOU03LessonData } from "./index";

export const USGEOU03L2_GOAL =
  "I can identify the inscribed circle of a triangle (its center is the incenter, where the angle bisectors meet, and its radius is the perpendicular distance from the incenter to a side) and the circumscribed circle of a triangle (its center is the circumcenter, where the perpendicular bisectors meet), and I can use the theorem that opposite angles of a quadrilateral inscribed in a circle are supplementary.";

export const USGEOU03L2_VOCAB = [
  { term: "Incenter", def: "the point where the three angle bisectors of a triangle meet; it is the center of the triangle's inscribed circle and is the same distance from all three sides." },
  { term: "Circumcenter", def: "the point where the three perpendicular bisectors of a triangle's sides meet; it is the center of the triangle's circumscribed circle and is the same distance from all three vertices." },
  { term: "Angle bisector", def: "a ray or segment that splits an angle into two equal angles." },
  { term: "Perpendicular bisector", def: "a line that passes through the midpoint of a segment at a right angle, splitting the segment into two equal parts." },
];

export const USGEOU03L2_TEACHING: USGEOU03LessonData["teaching"] = {
  workedExample:
    "Two special circles belong to every triangle. THE INSCRIBED CIRCLE sits inside the triangle and touches all three sides. To construct it: Step 1, draw the bisector of two (or all three) angles of the triangle - the bisectors all meet at one point, the INCENTER. Step 2, from the incenter drop a perpendicular segment to any side; its length is the radius, because the incenter is the same perpendicular distance from every side. Step 3, draw the circle with center the incenter and that radius; it touches each side at exactly one point. THE CIRCUMSCRIBED CIRCLE passes through all three vertices. To construct it: Step 1, draw the perpendicular bisector of two (or all three) sides - they all meet at one point, the CIRCUMCENTER, which is the same distance from every vertex. Step 2, draw the circle with center the circumcenter and radius equal to the distance from the circumcenter to any vertex. Finally, a quadrilateral inscribed in a circle (all four vertices on the circle) has a special angle property: OPPOSITE angles are supplementary, meaning they add to 180 degrees. Example: one angle of an inscribed quadrilateral measures 110 degrees, so its opposite angle measures 180 - 110 = 70 degrees.",
  selfExplanation: {
    prompt: "Opposite angles of a quadrilateral inscribed in a circle add to 180 degrees because...",
    choices: [
      "All quadrilateral angles are equal",
      "The two angles stand on the same chord of the circle, and any two angles standing on the same chord of a circle are always supplementary, so their measures must add to exactly 180 degrees",
      "Each angle is half its intercepted arc, and the two arcs together make the whole circle (360 degrees), so the angles sum to half of 360 degrees: 180 degrees",
    ],
    answer: "Each angle is half its intercepted arc, and the two arcs together make the whole circle (360 degrees), so the angles sum to half of 360 degrees: 180 degrees",
  },
  paired:
    "A quadrilateral is inscribed in a circle. One of its angles measures 95 degrees. What does the opposite angle measure? -> Opposite angles are supplementary: 180 - 95 = 85 degrees.",
  faded:
    "\"The center of a triangle's inscribed circle is the intersection of its ___\" -> angle bisectors",
};

export const USGEOU03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The incenter of a triangle is the point where which three lines meet?",
    choices: ["The perpendicular bisectors of the sides", "The angle bisectors", "The medians to the sides", "The altitudes"], answer: "The angle bisectors",
    hints: [
      "The incenter is the center of the circle inscribed INSIDE the triangle.",
      "Its name gives a clue: it comes from splitting the ANGLES.",
      "Pick the lines that split angles into two equal parts.",
    ],
    wrongFeedback:
      "The angle bisectors meet at the incenter. The perpendicular bisectors meet at the circumcenter instead - mixing up the two centers is the classic error here.",
  },
  {
    n: 2, type: "mc",
    question: "The circumcenter of a triangle is the point where which three lines meet?",
    choices: ["The angle bisectors", "The altitudes", "The perpendicular bisectors of the sides", "The medians to the sides"], answer: "The perpendicular bisectors of the sides",
    hints: [
      "The circumcenter is the center of the circle drawn AROUND the triangle, through its vertices.",
      "It must be the same distance from all three vertices.",
      "Pick the lines built from the midpoints of the sides at right angles.",
    ],
    wrongFeedback:
      "The perpendicular bisectors of the sides meet at the circumcenter, which is equidistant from all three vertices. The angle bisectors meet at the incenter instead.",
  },
  {
    n: 3, type: "short",
    question: "A quadrilateral is inscribed in a circle. One angle measures 115 degrees. What does the opposite angle measure?",
    answer: "65 degrees", accept: ["65", "65 deg"],
    hints: [
      "Opposite angles of an inscribed quadrilateral are supplementary.",
      "Supplementary angles add to 180 degrees.",
      "Compute: 180 - 115.",
    ],
    wrongFeedback:
      "Opposite angles of a quadrilateral inscribed in a circle are supplementary: 180 - 115 = 65 degrees. They are not equal - equal opposite angles would only happen for a 90-degree pair.",
  },
  {
    n: 4, type: "short",
    question: "A quadrilateral is inscribed in a circle. One angle measures 82 degrees. What does the opposite angle measure?",
    answer: "98 degrees", accept: ["98", "98 deg"],
    hints: [
      "Use the supplementary rule for opposite angles in an inscribed quadrilateral.",
      "Subtract the given angle from 180 degrees.",
      "Compute: 180 - 82.",
    ],
    wrongFeedback:
      "180 - 82 = 98 degrees. Opposite angles of an inscribed quadrilateral always total 180 degrees, so the partner of an acute 82-degree angle must be obtuse.",
  },
  {
    n: 5, type: "mc",
    question: "What is the radius of the inscribed circle of a triangle?",
    choices: [
      "The distance from the incenter to a vertex",
      "The perpendicular distance from the incenter to a side",
      "The length of the longest side",
      "Half the perimeter of the triangle",
    ], answer: "The perpendicular distance from the incenter to a side",
    hints: [
      "The inscribed circle touches each side at exactly one point.",
      "The radius runs from the incenter to a point where the circle touches a side.",
      "Pick the distance measured at a right angle to a side.",
    ],
    wrongFeedback:
      "The inscribed circle touches the sides, so its radius is the perpendicular distance from the incenter to a side. The distance from a center to a VERTEX is the radius of the circumscribed circle, not this one.",
  },
  {
    n: 6, type: "short",
    question: "A quadrilateral is inscribed in a circle. One angle measures 73 degrees. What does the opposite angle measure?",
    answer: "107 degrees", accept: ["107", "107 deg"],
    hints: [
      "Opposite angles of an inscribed quadrilateral are supplementary.",
      "Subtract the given angle from 180 degrees.",
      "Compute: 180 - 73.",
    ],
    wrongFeedback:
      "180 - 73 = 107 degrees. Check the pair: 73 + 107 = 180, as supplementary opposite angles must.",
  },
  {
    n: 7, type: "mc",
    question: "Which point of a triangle is the same distance from all three vertices of the triangle?",
    choices: ["The incenter", "The circumcenter", "The midpoint of the longest side", "Any vertex of the triangle"], answer: "The circumcenter",
    hints: [
      "This point is the center of the circle passing through all three vertices.",
      "A circle's center is the same distance from every point on the circle.",
      "Pick the center of the circumscribed circle.",
    ],
    wrongFeedback:
      "The circumcenter is equidistant from all three vertices - that is why the circumscribed circle centered there passes through each vertex. The incenter is equidistant from the SIDES, not the vertices.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"A quadrilateral inscribed in a circle has one angle of 100 degrees, so the opposite angle is also 100 degrees, because opposite angles are equal.\" Find Leo's mistake: what does the opposite angle actually measure?",
    answer: "80 degrees", accept: ["80", "80 deg", "Leo treated opposite angles as equal. Opposite angles of an inscribed quadrilateral are supplementary: 180 - 100 = 80 degrees."],
    hints: [
      "Leo used a rule for a different figure. What do opposite angles of an INSCRIBED quadrilateral do?",
      "They are supplementary, not equal.",
      "Compute: 180 - 100.",
    ],
    wrongFeedback:
      "Leo's mistake is treating opposite angles as equal. Opposite angles of a quadrilateral inscribed in a circle are supplementary: 180 - 100 = 80 degrees.",
  },
  {
    n: 9, type: "short",
    question: "The three angle bisectors of a triangle all meet at a single point. What is that point called?",
    answer: "The incenter", accept: ["incenter", "Incenter"],
    hints: [
      "This point is the center of the circle inscribed inside the triangle.",
      "Its name starts with 'in-' because the circle sits inside.",
      "It is the same distance from all three sides.",
    ],
    wrongFeedback:
      "The angle bisectors meet at the incenter, the center of the inscribed circle. The circumcenter is where the perpendicular bisectors meet - keep the two centers tied to the two different constructions.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A quadrilateral is inscribed in a circle. One angle measures 108 degrees. What does the opposite angle measure? (b) What is the name of the center of the circumscribed circle of a triangle?",
    answer: "(a) 72 degrees (b) The circumcenter", accept: ["72; circumcenter", "72 degrees and the circumcenter", "(a) 72 degrees. (b) The circumcenter - where the perpendicular bisectors meet."],
    hints: [
      "For (a): opposite angles of an inscribed quadrilateral are supplementary. For (b): recall which center belongs to the circle through the vertices.",
      "(a) Compute 180 - 108. (b) It is where the perpendicular bisectors meet.",
      "Write both answers: (a) the angle; (b) the center's name.",
    ],
    wrongFeedback:
      "Part (a): 180 - 108 = 72 degrees, because opposite angles of an inscribed quadrilateral are supplementary. Part (b): the circumcenter - the intersection of the perpendicular bisectors, equidistant from all three vertices.",
  },
];

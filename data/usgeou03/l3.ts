// Lesson USGEOU03 L3 - CCSS HSG-C.B.5, HSG-GPE.A.1 (arc length, radians, sector area; equation of a circle)
import type { PracticeItem } from "../u04";
import type { USGEOU03LessonData } from "./index";

export const USGEOU03L3_GOAL =
  "I can compute arc length as a fraction of the circumference, s = (theta/360) x 2 x pi x r, use radian measure (arc length = r x theta, and 180 degrees = pi radians), compute sector area as the same fraction of the circle's area, and derive and use the equation of a circle, (x - h)^2 + (y - k)^2 = r^2, including finding the center and radius from an equation.";

export const USGEOU03L3_VOCAB = [
  { term: "Arc length", def: "the distance along a circle between two points on it; for a central angle of theta degrees in a circle of radius r it is s = (theta/360) x 2 x pi x r." },
  { term: "Radian measure", def: "a way to measure angles using the radius: an angle of theta radians cuts off an arc of length r x theta, and 180 degrees = pi radians." },
  { term: "Sector", def: "the region of a circle bounded by two radii and the arc between them, like a slice of pie; its area is the fraction theta/360 of the full area pi x r^2." },
  { term: "Equation of a circle", def: "for a circle with center (h, k) and radius r: (x - h)^2 + (y - k)^2 = r^2, which comes from the Pythagorean theorem applied to the distance from (x, y) to the center." },
];

export const USGEOU03L3_TEACHING: USGEOU03LessonData["teaching"] = {
  workedExample:
    "ARC LENGTH. A central angle of 90 degrees in a circle of radius 6: Step 1 (the fraction): 90/360 = 1/4 of the full circle. Step 2 (apply the formula): s = (theta/360) x 2 x pi x r = (1/4) x 2 x pi x 6 = (1/4) x 12pi = 3pi. RADIAN MEASURE says the same thing faster: 180 degrees = pi radians, so 90 degrees = pi/2 radians, and arc length = r x theta = 6 x (pi/2) = 3pi - the same answer. SECTOR AREA uses the same fraction of the full area: (1/4) x pi x 6^2 = (1/4) x 36pi = 9pi. EQUATION OF A CIRCLE. A point (x, y) is on the circle with center (h, k) and radius r exactly when its distance from the center is r. By the Pythagorean theorem that distance condition is (x - h)^2 + (y - k)^2 = r^2. Example: center (2, -3), radius 5 gives (x - 2)^2 + (y - (-3))^2 = 5^2, which is (x - 2)^2 + (y + 3)^2 = 25. Reading one backwards, including by completing the square: x^2 + y^2 - 4x + 6y - 12 = 0 groups as (x^2 - 4x + 4) + (y^2 + 6y + 9) = 12 + 4 + 9 = 25, so it is (x - 2)^2 + (y + 3)^2 = 25 - center (2, -3), radius 5, the same circle.",
  selfExplanation: {
    prompt: "The arc for 90 degrees is exactly one quarter of the circumference because...",
    choices: [
      "90 is one quarter of 360, the full turn",
      "Every arc is one quarter of its circle",
      "The radius is 6, and dividing the circumference by the radius and then by the angle produces one quarter in this particular worked example only",
    ],
    answer: "90 is one quarter of 360, the full turn",
  },
  paired:
    "Find the arc length for a central angle of 180 degrees in a circle of radius 5. -> The fraction is 180/360 = 1/2, so s = (1/2) x 2 x pi x 5 = 5pi.",
  faded:
    "\"Sector area for 90 degrees in a circle of radius 4: (90/360) x pi x 4^2 = (1/4) x ___pi\" -> 16",
};

export const USGEOU03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the arc length for a central angle of 180 degrees in a circle of radius 4. Give the exact answer in terms of pi.",
    answer: "4pi", accept: ["4 pi"],
    hints: [
      "Use s = (theta/360) x 2 x pi x r with theta = 180 and r = 4.",
      "The fraction 180/360 simplifies to 1/2 - half the circumference.",
      "Compute: (1/2) x 2 x pi x 4.",
    ],
    wrongFeedback:
      "The fraction is 180/360 = 1/2, so s = (1/2) x 2 x pi x 4 = 4pi. Using the full circumference 8pi forgets that 180 degrees is only half a turn.",
  },
  {
    n: 2, type: "mc",
    question: "What is 180 degrees in radian measure?",
    choices: ["pi radians", "2pi radians", "pi/2 radians", "3pi/2 radians"], answer: "pi radians",
    hints: [
      "The conversion anchor is stated in the lesson: 180 degrees equals a specific number of radians.",
      "A full turn, 360 degrees, is 2pi radians; 180 degrees is half of that.",
      "Take half of 2pi.",
    ],
    wrongFeedback:
      "180 degrees = pi radians - half of the full turn's 2pi radians. The choice 2pi radians is the full 360 degrees, twice too big.",
  },
  {
    n: 3, type: "short",
    question: "Find the area of a sector with central angle 90 degrees in a circle of radius 6. Give the exact answer in terms of pi.",
    answer: "9pi", accept: ["9 pi"],
    hints: [
      "Sector area is the fraction theta/360 of the full area pi x r^2.",
      "The fraction here is 90/360 = 1/4, and the full area is pi x 36.",
      "Compute: (1/4) x 36pi.",
    ],
    wrongFeedback:
      "The sector is 1/4 of the circle, and the full area is pi x 6^2 = 36pi, so the sector area is (1/4) x 36pi = 9pi. Using the circumference formula here mixes up area with arc length.",
  },
  {
    n: 4, type: "short",
    question: "Write the equation of the circle with center (1, 2) and radius 4.",
    answer: "(x - 1)^2 + (y - 2)^2 = 16", accept: ["(x-1)^2 + (y-2)^2 = 16", "(x - 1)^2+(y - 2)^2=16"],
    hints: [
      "Use (x - h)^2 + (y - k)^2 = r^2 with (h, k) = (1, 2) and r = 4.",
      "The right side is r^2 = 4^2, not 4.",
      "Substitute h = 1, k = 2, r^2 = 16.",
    ],
    wrongFeedback:
      "With center (1, 2) and radius 4: (x - 1)^2 + (y - 2)^2 = 4^2 = 16. The right side must be r^2 = 16, not r = 4 - that is the most common slip in this form.",
  },
  {
    n: 5, type: "short",
    question: "A circle has equation (x - 3)^2 + (y + 1)^2 = 36. State its center and radius.",
    answer: "Center (3, -1), radius 6", accept: ["(3, -1); 6", "center is (3, -1) and radius is 6", "(3, -1), 6"],
    hints: [
      "Match the equation to (x - h)^2 + (y - k)^2 = r^2.",
      "Watch the signs: (y + 1) means k = -1, and r^2 = 36 means r = 6.",
      "Read off h = 3, k = -1, r = 6.",
    ],
    wrongFeedback:
      "In (x - 3)^2 + (y + 1)^2 = 36, the center is (3, -1) - the plus sign flips to k = -1 - and the radius is the square root of 36, which is 6, not 36.",
  },
  {
    n: 6, type: "short",
    question: "An angle of 2 radians is at the center of a circle of radius 10. Find the length of the arc it cuts off.",
    answer: "20", accept: ["20 units"],
    hints: [
      "In radian measure, arc length = r x theta - no 360 fraction is needed.",
      "Use r = 10 and theta = 2.",
      "Compute: 10 x 2.",
    ],
    wrongFeedback:
      "With radians, arc length = r x theta = 10 x 2 = 20. Do not use the degree formula here - the radian formula is a single multiplication.",
  },
  {
    n: 7, type: "mc",
    question: "What is 90 degrees in radian measure?",
    choices: ["pi radians", "2pi radians", "pi/2 radians", "pi/4 radians"], answer: "pi/2 radians",
    hints: [
      "Start from 180 degrees = pi radians.",
      "90 degrees is half of 180 degrees, so take half of pi radians.",
      "Half of pi is pi/2.",
    ],
    wrongFeedback:
      "90 degrees is half of 180 degrees, and 180 degrees = pi radians, so 90 degrees = pi/2 radians. The choice pi radians is 180 degrees, double the angle asked for.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The arc length for a central angle of 90 degrees in a circle of radius 8 is 16pi, because 2 x pi x 8 = 16pi.\" Find Sam's mistake: what is the correct arc length? Give the exact answer in terms of pi.",
    answer: "4pi", accept: ["4 pi", "Sam used the full circumference. 90 degrees is 1/4 of the circle, so the arc is (1/4) x 16pi = 4pi."],
    hints: [
      "Sam's 16pi is a real quantity in this problem - but what does it measure?",
      "16pi is the FULL circumference. A 90-degree arc is only a fraction of the circle.",
      "Multiply the full circumference by the fraction 90/360.",
    ],
    wrongFeedback:
      "Sam computed the full circumference and stopped. A 90-degree angle cuts off 90/360 = 1/4 of the circle, so the arc length is (1/4) x 16pi = 4pi.",
  },
  {
    n: 9, type: "short",
    question: "A circle has equation x^2 + y^2 + 2x - 4y - 4 = 0. Complete the square to find its center and radius.",
    answer: "Center (-1, 2), radius 3", accept: ["(-1, 2); 3", "center is (-1, 2) and radius is 3", "(-1, 2), 3"],
    hints: [
      "Group the x terms and the y terms, then complete each square.",
      "(x^2 + 2x + 1) + (y^2 - 4y + 4) = 4 + 1 + 4, giving (x + 1)^2 + (y - 2)^2 = 9.",
      "Now read the center and radius from (x - h)^2 + (y - k)^2 = r^2 form.",
    ],
    wrongFeedback:
      "Completing the square: (x + 1)^2 + (y - 2)^2 = 9, so the center is (-1, 2) and the radius is 3. Watch the x sign: (x + 1) means h = -1, and remember to add the completed-square constants to the right side too.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the area of a sector with central angle 180 degrees in a circle of radius 4. Give the exact answer in terms of pi. (b) Write the equation of the circle with center (-1, 5) and radius 2.",
    answer: "(a) 8pi (b) (x + 1)^2 + (y - 5)^2 = 4", accept: ["8pi; (x + 1)^2 + (y - 5)^2 = 4", "(a) 8pi. (b) (x + 1)^2 + (y - 5)^2 = 4"],
    hints: [
      "For (a): the fraction is 180/360 = 1/2 of the full area pi x 4^2. For (b): use (x - h)^2 + (y - k)^2 = r^2 with h = -1.",
      "(a) (1/2) x 16pi. (b) h = -1 gives (x + 1) in the equation, and r^2 = 4.",
      "Write both answers: (a) the sector area; (b) the full equation.",
    ],
    wrongFeedback:
      "Part (a): half of pi x 16 is 8pi. Part (b): center (-1, 5), radius 2 gives (x + 1)^2 + (y - 5)^2 = 4 - note (x - (-1)) becomes (x + 1), and the right side is 2^2 = 4.",
  },
];

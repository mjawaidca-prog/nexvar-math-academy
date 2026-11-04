// Lesson T3U07 L1 - transcribed from curriculum/content/T3U07-trigonometry.md
import type { PracticeItem } from "../u04";

export const T3U07L1_GOAL =
  "I can show that for one FIXED acute angle, the ratios opposite/adjacent, opposite/hypotenuse and adjacent/hypotenuse are the same in every right triangle that contains that angle - and I can use those constant ratios to predict sides of bigger or smaller triangles in the family.";

export const T3U07L1_VOCAB = [
  { term: "Opposite", def: "the side across from the marked acute angle; it does not touch that angle's vertex." },
  { term: "Adjacent", def: "the leg that touches the marked acute angle (the other leg, not the hypotenuse)." },
  { term: "Hypotenuse", def: "the side opposite the right angle; it never counts as \"adjacent,\" even though it also touches the marked angle." },
  { term: "Ratio (for an angle)", def: "one of the three fixed quotients opposite/adjacent, opposite/hypotenuse, adjacent/hypotenuse belonging to a marked angle." },
];

export const T3U07L1_TEACHING = {
  workedExample:
    "Three right triangles share the acute angle at A, drawn nested: small (opposite 3 cm, adjacent 4 cm, hypotenuse 5 cm), medium (6, 8, 10), large (9, 12, 15). Step 1 (compute the ratio in the small): opposite/adjacent = 3/4 = 0.75. Step 2 (medium): 6/8 = 0.75. Step 3 (large): 9/12 = 0.75. Say it plainly: the triangles grew by scale factors 2 and 3, and BOTH sides in the ratio grew by the same factor - so the ratio cannot change. This quotient, opposite/adjacent for angle A, is a property of the ANGLE, not of the triangle's size. In L2 it gets its name: the tangent of A. Ratio table for angle A: opposite/adjacent - 3/4 = 0.75, 6/8 = 0.75, 9/12 = 0.75.",
  selfExplanation: {
    prompt: "The ratio stayed 0.75 in all three triangles because...",
    choices: [
      "Coincidence - it changes with bigger triangles",
      "The triangles are similar, so both sides scale by the same factor and the factor cancels in the quotient",
    ],
    answer: "The triangles are similar, so both sides scale by the same factor and the factor cancels in the quotient",
  },
  paired: "A fourth triangle in the family has adjacent side 20 cm. Its opposite side? -> 15 cm (0.75 x 20; also 3-4-5 scaled by 5)",
  faded:
    "\"In the family, opposite/adjacent = ___. A triangle with opposite side 24 cm has adjacent side 24 / ___ = ___ cm.\" -> 0.75; 0.75; 32 cm",
};

export const T3U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the marked angle A in a right triangle, the side opposite A is 6 cm, the side adjacent to A is 8 cm, and the hypotenuse is 10 cm. Write the ratio opposite/adjacent as a decimal.",
    answer: "0.75", accept: ["0.75 (6/8)", "6/8 = 0.75"],
    hints: [
      "Which two sides does opposite/adjacent pair?",
      "Ratio table habit: numerator is the side across from A.",
      "6 / 8 = 0.75.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In the same triangle as Q1 (opposite 6, adjacent 8, hypotenuse 10), write adjacent/hypotenuse as a decimal.",
    answer: "0.8", accept: ["0.8 (8/10)", "8/10 = 0.8"],
    hints: [
      "\"Adjacent\" is the leg touching A - which length is that here?",
      "The hypotenuse is in the denominator for two of the three ratios.",
      "8 / 10 = 0.8.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A set of similar right triangles all contain the same acute angle A, in sizes from tiny to huge. As the triangles grow, the ratio opposite/hypotenuse for angle A:",
    choices: ["Grows with the triangle", "Shrinks as the triangle grows", "Stays exactly the same", "Depends on which triangle you pick"], answer: "Stays exactly the same",
    hints: [
      "What did the family picture show when all three sizes were computed?",
      "Both sides scale by the same factor.",
      "The factor cancels - the ratio is a property of the angle.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Two ladders lean against walls at exactly the same angle. The first reaches 1.5 m up the wall with its foot 2 m from the wall. The second reaches 4.5 m up its wall. How far is the second ladder's foot from the wall?",
    answer: "6 m", accept: ["6 metres", "6"],
    hints: [
      "Same angle -> same ratio of height to foot-distance.",
      "Ratio = 1.5/2 = 0.75; the unknown is in the denominator position.",
      "Foot = 4.5 / 0.75 = 6 m.",
    ],
  },
  {
    n: 5, type: "short",
    question: "In a right triangle, angle B has opposite side 12 cm, adjacent side 5 cm and hypotenuse 13 cm. Write opposite/hypotenuse for angle B as a fraction in lowest terms.",
    answer: "12/13", accept: ["12/13 (about 0.923)"],
    hints: [
      "Label the sides FROM B's position - opposite means across from B.",
      "Hypotenuse is the denominator.",
      "12/13, already in lowest terms.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which of the three ratios for an acute angle uses the hypotenuse?",
    choices: ["opposite/adjacent", "adjacent/opposite", "opposite/hypotenuse", "adjacent/adjacent"], answer: "opposite/hypotenuse",
    hints: [
      "Two of the three ratios use the hypotenuse - find one of them among the options.",
      "Options A and B pair the two legs only; D is not a ratio of the triangle.",
      "opposite/hypotenuse (adjacent/hypotenuse also uses it, but is not offered).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A sighting tool builds a small right triangle with opposite side 0.3 m and adjacent side 0.4 m for a fixed angle. A surveyor uses the same angle sighting a tree: the adjacent side (horizontal distance to the tree) is 20 m. How tall is the tree above the sighting point?",
    answer: "15 m", accept: ["15 metres", "15"],
    hints: [
      "The small triangle and the tree triangle share the angle - what carries over?",
      "opposite = (opp/adj ratio) x adjacent.",
      "0.75 x 20 = 15 m.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student studies the family from the lesson (ratios 0.75 for opposite/adjacent) and writes: \"The small triangle's ratio is 0.75, so the triangle twice as large must have ratio 1.5 - the ratio doubles with the triangle.\" Find the error and state the correct ratio for the doubled triangle.",
    answer: "0.75", accept: ["The ratio does NOT scale with the triangle: when the triangle doubles, BOTH the opposite and the adjacent side double, and the factor cancels in the quotient. The doubled triangle's ratio is still 0.75 (e.g., 6/8).", "The ratio stays 0.75"],
    hints: [
      "In 6/8, what happened to the numerator AND the denominator compared with 3/4?",
      "A quotient with both parts multiplied by 2 keeps its value.",
      "6/8 = 0.75 - same ratio.",
    ],
    wrongFeedback:
      "Double the triangle and you double the top AND the bottom of the fraction - the value can't change. That is exactly why one angle can own one ratio, and why a calculator can store it.",
  },
  {
    n: 9, type: "short",
    question: "Complete the family pattern for angle A, whose opposite/adjacent pairs are (3, 4), (6, 8), (9, 12), (__, 20). Find the missing opposite side.",
    answer: "15", accept: ["15 cm"],
    hints: [
      "What is the constant ratio in the given pairs?",
      "opposite = ratio x adjacent.",
      "0.75 x 20 = 15.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For angle A, a measured triangle gives opposite 5 cm and hypotenuse 13 cm, so opposite/hypotenuse = 5/13. (a) A larger triangle with the same angle A has hypotenuse 39 cm. Find its opposite side. (b) Explain in one sentence why the ratio 5/13 still applies.",
    answer: "(a) 15 cm (b) The larger triangle is similar to the measured one (same angles), so its sides are the measured sides times one scale factor, which cancels in the ratio.",
    accept: ["(a) 15 cm (b) Similarity keeps ratios constant", "15 cm; the triangles are similar so the ratio is constant"],
    hints: [
      "Part (a): the hypotenuse grew from 13 to 39 - what is the scale factor, and does the opposite side grow by it too?",
      "Scale factor 3 applies to every side.",
      "(a) 5 x 3 = 15 cm. (b) Similarity means proportional sides, so the ratio stays constant.",
    ],
  },
];

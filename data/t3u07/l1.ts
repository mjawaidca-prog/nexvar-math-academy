// Lesson T3U07 L1 - transcribed from curriculum/content/T3U07-trigonometry.md
import type { PracticeItem } from "../u04";
import type { T3U07LessonData } from "./index";

export const T3U07L1_GOAL =
  "I can show that for one FIXED acute angle, the ratios opposite/adjacent, opposite/hypotenuse and adjacent/hypotenuse are the same in every right triangle that contains that angle - and I can use those constant ratios to predict sides of bigger or smaller triangles in the family.";

export const T3U07L1_VOCAB = [
  { term: "Opposite", def: "the side across from the marked acute angle; it does not touch that angle's vertex." },
  { term: "Adjacent", def: "the leg that touches the marked acute angle (the other leg, not the hypotenuse)." },
  { term: "Hypotenuse", def: "the side opposite the right angle; it never counts as \"adjacent,\" even though it also touches the marked angle." },
  { term: "Ratio (for an angle)", def: "one of the three fixed quotients opposite/adjacent, opposite/hypotenuse, adjacent/hypotenuse belonging to a marked angle." },
];

export const T3U07L1_TEACHING: T3U07LessonData["teaching"] = {
  workedExample:
    "Three right triangles share the acute angle at A, drawn nested: small (opposite 3 cm, adjacent 4 cm, hypotenuse 5 cm), medium (6, 8, 10), large (9, 12, 15). Step 1 (compute the ratio in the small): opposite/adjacent = 3/4 = 0.75. Step 2 (medium): 6/8 = 0.75. Step 3 (large): 9/12 = 0.75. Say it plainly: the triangles grew by scale factors 2 and 3, and BOTH sides in the ratio grew by the same factor - so the ratio cannot change. This quotient, opposite/adjacent for angle A, is a property of the ANGLE, not of the triangle's size. In L2 it gets its name: the tangent of A. Ratio table for angle A: opposite/adjacent - 3/4 = 0.75, 6/8 = 0.75, 9/12 = 0.75.",
  selfExplanation: {
    prompt: "The ratio stayed 0.75 in all three triangles because...",
    choices: [
      "Coincidence - it changes with bigger triangles",
      "Because the ratio is rounded, and the rounding hides the change",
      "The triangles are similar, so both sides scale by the same factor and the factor cancels in the quotient",
    ],
    answer: "The triangles are similar, so both sides scale by the same factor and the factor cancels in the quotient",
  },
  paired: "A fourth triangle in the family has adjacent side 20 cm. Its opposite side? -> 15 cm (0.75 x 20; also 3-4-5 scaled by 5)",
  faded:
    "\"In the family, opposite/adjacent = ___. A triangle with opposite side 24 cm has adjacent side 24 / ___ = ___ cm.\" -> 0.75; 0.75; 32 cm",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [4, 3], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["4 cm", "3 cm", "5 cm"], label: "Small triangle",
      second: {
        legs: [12, 9], rightAngleAt: 1, sideLabels: ["12 cm", "9 cm", "15 cm"], label: "Large triangle",
      },
      caption:
        "Two triangles of the family that shares the acute angle at vertex A, drawn side by side at their true relative sizes — the lesson text pictures them nested, one inside the other, and this drawing sets them apart so every side can be labelled. The small triangle has adjacent side 4 centimetres, opposite side 3 centimetres and hypotenuse 5 centimetres. The large triangle has adjacent side 12 centimetres, opposite side 9 centimetres and hypotenuse 15 centimetres. The medium triangle of the family — opposite 6, adjacent 8, hypotenuse 10 — sits between them in size and is carried in the text. In each triangle the ratio opposite over adjacent is the same: 3/4, 6/8 and 9/12 are all 0.75.",
    },
    paired: {
      kind: "triangle", legs: [20, 15], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["20 cm", "15 cm", "25 cm"], label: "Fourth triangle",
      caption:
        "A fourth triangle in the same family, sharing the acute angle at vertex A. Its adjacent side is 20 centimetres and its opposite side is 15 centimetres, with hypotenuse 25 centimetres — the family's 3-4-5 pattern scaled by 5, and 15 over 20 is the family's constant ratio, 0.75.",
    },
  },
};

export const T3U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the marked angle A in a right triangle, the side opposite A is 8 cm, the side adjacent to A is 15 cm, and the hypotenuse is 17 cm. Write the ratio opposite/adjacent as a decimal, to two decimal places.",
    answer: "0.53", accept: ["0.53 (8/15)", "8/15 ≈ 0.53"],
    hints: ["Which two sides does opposite/adjacent pair?", "Ratio table habit: numerator is the side across from A.", "8 / 15 = 0.533..., about 0.53."],
    wrongFeedback:
      "Opposite/adjacent pairs the side across from A with the leg touching A: 8/15 = 0.533..., about 0.53. The hypotenuse never enters this ratio.",
    visual: {
      kind: "triangle", legs: [15, 8], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["15 cm", "8 cm", "17 cm"],
      caption:
        "The right triangle for the marked angle A: the side opposite A is 8 centimetres, the side adjacent to A is 15 centimetres, and the hypotenuse is 17 centimetres. The ratio asked for pairs the opposite side as the numerator with the adjacent side as the denominator — neither value of the ratio itself is shown.",
    },
  },
  {
    n: 2, type: "short",
    question: "In a right triangle, the side opposite angle A is 6 cm, the side adjacent to A is 8 cm, and the hypotenuse is 10 cm. Write adjacent/hypotenuse as a decimal.",
    answer: "0.8", accept: ["0.8 (8/10)", "8/10 = 0.8"],
    hints: [
      "\"Adjacent\" is the leg touching A - which length is that here?",
      "The hypotenuse is in the denominator for two of the three ratios.",
      "8 / 10 = 0.8.",
    ],
    wrongFeedback:
      "Adjacent/hypotenuse pairs the leg touching A (8) with the hypotenuse (10): 8/10 = 0.8. Do not swap in the opposite side - that builds a different ratio.",
    visual: {
      kind: "triangle", legs: [8, 6], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["8 cm", "6 cm", "10 cm"],
      caption:
        "The right triangle for the marked angle A: opposite side 6 centimetres, adjacent side 8 centimetres, hypotenuse 10 centimetres. This time the ratio pairs the adjacent side with the hypotenuse — check which side 'adjacent' names before you divide.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A set of similar right triangles all contain the same acute angle A, in sizes from tiny to huge. As the triangles grow, the ratio opposite/hypotenuse for angle A:",
    choices: ["Grows with the triangle", "Shrinks as the triangle grows", "Stays exactly the same", "Depends on which triangle you pick"], answer: "Stays exactly the same",
    hints: [
      "What did the worked example's three nested triangles show when all three sizes were computed?",
      "Both sides scale by the same factor.",
      "The factor cancels - the ratio is a property of the angle.",
    ],
    wrongFeedback:
      "The ratio belongs to the angle, not the triangle: both sides scale by the same factor, so opposite/hypotenuse stays exactly the same at every size.",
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
    wrongFeedback:
      "Same angle means the same height-to-distance ratio: 1.5/2 = 0.75. The second ladder's foot distance is 4.5 / 0.75 = 6 m.",
    visual: {
      kind: "triangle", legs: [2, 1.5], sideLabels: ["2 m", null, "1.5 m"], label: "First ladder",
      second: {
        legs: [6, 4.5], sideLabels: ["?", null, "4.5 m"], label: "Second ladder",
      },
      caption:
        "The two ladder triangles, drawn side by side at their true relative sizes. Both ladders lean at exactly the same angle, so the two triangles are similar. The first reaches 1.5 metres up its wall with its foot 2 metres from the wall. The second reaches 4.5 metres up its wall; the distance of its foot from the wall is marked with a question mark.",
    },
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
    wrongFeedback:
      "From B, the opposite side is 12 and the hypotenuse is always the denominator: 12/13. Label the sides from the marked angle before writing the fraction.",
    visual: {
      kind: "triangle", legs: [5, 12], vertexLabels: ["A", "B", "C"],
      sideLabels: ["5 cm", "13 cm", "12 cm"],
      caption:
        "The right triangle labelled from angle B's position: the side opposite B is 12 centimetres, the side adjacent to B is 5 centimetres, and the hypotenuse is 13 centimetres. The ratio asked for puts the opposite side over the hypotenuse — label the sides from B, not from the right angle, before you write the fraction.",
    },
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
    wrongFeedback:
      "Only two of the three ratios use the hypotenuse; opposite/hypotenuse is the one pairing the side across from the angle with it. Opposite/adjacent never touches the hypotenuse.",
  },
  {
    n: 7, type: "short",
    question: "A sighting tool builds a small right triangle with opposite side 0.5 m and adjacent side 1.2 m for a fixed angle. A surveyor uses the same angle sighting a tree: the adjacent side (horizontal distance to the tree) is 24 m. How tall is the tree above the sighting point?",
    answer: "10 m", accept: ["10 metres", "10"],
    hints: ["The small triangle and the tree triangle share the angle - what carries over?", "opposite = (opp/adj ratio) x adjacent.", "Ratio = 0.5/1.2 = 5/12; 5/12 x 24 = 10 m."],
    wrongFeedback:
      "The tool's ratio carries to the tree: opposite/adjacent = 0.5/1.2 = 5/12, so the height is 5/12 x 24 = 10 m. Same angle, same ratio - only the size changes.",
    visual: {
      kind: "triangle", legs: [1.2, 0.5], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["1.2 m", "0.5 m", null], label: "Sighting tool triangle",
      second: {
        legs: [24, 10], rightAngleAt: 1, sideLabels: ["24 m", "?", null], label: "Tree triangle",
      },
      caption:
        "The sighting tool's small triangle and the surveyor's tree triangle, drawn side by side at their true relative sizes — both are built on the same fixed angle at A. The small triangle has opposite side 0.5 metres and adjacent side 1.2 metres. In the tree triangle the adjacent side, the horizontal distance to the tree, is 24 metres, and the opposite side — the tree's height above the sighting point — is marked with a question mark.",
    },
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
    visual: {
      kind: "triangle", legs: [4, 3], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: ["4 cm", "3 cm", "5 cm"], label: "Small triangle",
      second: {
        legs: [8, 6], rightAngleAt: 1, sideLabels: ["8 cm", "6 cm", "10 cm"], label: "Doubled triangle",
      },
      caption:
        "The family's small triangle — adjacent 4 centimetres, opposite 3 centimetres — and the triangle twice as large beside it, with adjacent 8 centimetres and opposite 6 centimetres, drawn at their true relative sizes. No ratio value is printed on either triangle: look at what happened to the top and the bottom of the fraction when the triangle doubled, and judge the student's claim against that.",
    },
  },
  {
    n: 9, type: "short",
    question: "Complete the family pattern for angle A, whose opposite/adjacent pairs are (2, 5), (4, 10), (6, 15), (__, 30). Find the missing opposite side.",
    answer: "12", accept: ["12 cm"],
    hints: ["What is the constant ratio in the given pairs?", "opposite = ratio x adjacent.", "Ratio = 2/5 = 0.4; 0.4 x 30 = 12."],
    wrongFeedback:
      "Each pair shares one ratio: 2/5 = 0.4. The missing opposite side is 0.4 x 30 = 12.",
    visual: {
      kind: "ratioTable", rowLabels: ["Opposite (cm)", "Adjacent (cm)"],
      columns: [
        { top: "2", bottom: "5" },
        { top: "4", bottom: "10" },
        { top: "6", bottom: "15" },
        { top: "?", bottom: "30" },
      ],
      caption:
        "The family's opposite and adjacent pairs in a table: 2 with 5, 4 with 10, 6 with 15, and a missing opposite side paired with an adjacent side of 30. The ratio opposite over adjacent is the same in every complete column — use that constant ratio to fill the hole marked with a question mark.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For angle A, a measured triangle gives opposite 5 cm and hypotenuse 13 cm, so opposite/hypotenuse = 5/13. (a) A larger triangle with the same angle A has hypotenuse 39 cm. Find its opposite side. (b) Explain in one sentence why the ratio 5/13 still applies.",
    answer: "(a) 15 cm (b) The larger triangle is similar to the measured one (same angles), so its sides are the measured sides times one scale factor, which cancels in the ratio.",
    accept: ["(a) 15 cm (b) Similarity keeps ratios constant", "15 cm; the triangles are similar so the ratio is constant", "15 cm - similar triangles keep the ratio"],
    hints: [
      "Part (a): the hypotenuse grew from 13 to 39 - what is the scale factor, and does the opposite side grow by it too?",
      "Scale factor 3 applies to every side.",
      "(a) 5 x 3 = 15 cm. (b) Similarity means proportional sides, so the ratio stays constant.",
    ],
    wrongFeedback:
      "(a) The scale factor is 39 / 13 = 3, so the opposite side is 5 x 3 = 15 cm. (b) The ratio still applies because the larger triangle is similar to the measured one - same angles, so the scale factor cancels in the ratio.",
    visual: {
      kind: "triangle", legs: [12, 5], rightAngleAt: 1, vertexLabels: ["A", "B", "C"],
      sideLabels: [null, "5 cm", "13 cm"], label: "Measured triangle",
      second: {
        legs: [36, 15], rightAngleAt: 1, sideLabels: [null, "?", "39 cm"], label: "Larger triangle",
      },
      caption:
        "The measured triangle and a larger triangle with the same angle A, drawn side by side at their true relative sizes. In the measured triangle the opposite side is 5 centimetres and the hypotenuse is 13 centimetres. In the larger triangle the hypotenuse is 39 centimetres and its opposite side is marked with a question mark. The adjacent sides are deliberately unlabelled — they are neither given nor asked for in this question.",
    },
  },
];

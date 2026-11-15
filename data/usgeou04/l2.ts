// Lesson USGEOU04 L2 - CCSS HSG-SRT.A.2 (similarity through transformations; the AA criterion)
import type { PracticeItem } from "../u04";
import type { USGEOU04LessonData } from "./index";

export const USGEOU04L2_GOAL =
  "I can decide whether two figures are similar by finding a sequence of rigid motions and dilations that carries one figure onto the other (or explaining why no such sequence exists), and I can use the AA similarity criterion: if two angles of one triangle are congruent to two angles of another triangle, the triangles are similar.";

export const USGEOU04L2_VOCAB = [
  { term: "Similar figures", def: "two figures are similar if a sequence of rigid motions and dilations carries one figure exactly onto the other; matching angles are congruent and matching lengths are all scaled by one scale factor." },
  { term: "AA similarity criterion", def: "if two angles of one triangle are congruent to two angles of another triangle, then the two triangles are similar." },
  { term: "Rigid motion", def: "a transformation that preserves all lengths and angle measures: a translation, a rotation, or a reflection." },
  { term: "Corresponding angles", def: "angles in the same relative position in two figures; in similar figures, corresponding angles are congruent." },
];

export const USGEOU04L2_TEACHING: USGEOU04LessonData["teaching"] = {
  workedExample:
    "Two triangles: Triangle P has angles 50 degrees and 60 degrees, so its third angle is 180 - 50 - 60 = 70 degrees. Triangle Q has angles 50 degrees and 60 degrees, so its third angle is also 70 degrees. WHY AA WORKS, from transformations: Step 1 (dilate): dilate Triangle P by the scale factor that makes one of its sides match the corresponding side of Triangle Q - dilations preserve angle measures, so the image still has angles 50, 60 and 70 degrees. Step 2 (rigid motion): a translation and a rotation (a reflection if the orientation is flipped) now carry the dilated triangle exactly onto Triangle Q, because the two triangles have the same angles and a matching side, so they are congruent. Step 3 (conclude): since a dilation followed by rigid motions carries P onto Q, the triangles are SIMILAR, and the scale factor of the similarity is the dilation's scale factor. Worked numbers: if the side of P used in Step 1 has length 4 and the corresponding side of Q has length 8, the scale factor is 8 / 4 = 2. The lesson of AA: you never need the third angle pair - two pairs of congruent angles force the third pair to match as well, because the angles of a triangle add to 180 degrees.",
  selfExplanation: {
    prompt: "Two pairs of congruent angles are enough for AA similarity because...",
    choices: [
      "The third angles must also match, since angles sum to 180 degrees",
      "Any two triangles are similar",
      "The sides of the two triangles must be equal in length, which is guaranteed whenever two of the angle pairs happen to be congruent to each other",
    ],
    answer: "The third angles must also match, since angles sum to 180 degrees",
  },
  paired:
    "Triangle A has angles 40 degrees and 80 degrees. Triangle B has angles 40 degrees and 80 degrees. Are the triangles similar, and by what criterion? -> Yes - two angle pairs are congruent, so the triangles are similar by the AA criterion (both third angles are 180 - 40 - 80 = 60 degrees).",
  faded:
    "\"A side of length 3 in one triangle corresponds to a side of length 9 in a similar triangle. The scale factor is 9 / 3 = ___\" -> 3",
};

export const USGEOU04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the AA similarity criterion say?",
    choices: [
      "If two angles of one triangle are congruent to two angles of another triangle, the triangles are similar",
      "If two sides of one triangle equal two sides of another triangle, the triangles are similar",
      "If one angle of one triangle is congruent to one angle of another triangle, the triangles are similar",
      "If the areas of two triangles are equal, the triangles are similar",
    ], answer: "If two angles of one triangle are congruent to two angles of another triangle, the triangles are similar",
    hints: [
      "AA stands for Angle-Angle: count how many angle pairs the criterion needs.",
      "One pair is not enough; the criterion uses two pairs.",
      "Pick the choice with TWO pairs of congruent ANGLES.",
    ],
    wrongFeedback:
      "AA needs two pairs of congruent angles - that forces the third pair to match too. One angle pair alone is not enough, and side or area conditions are different statements entirely.",
  },
  {
    n: 2, type: "short",
    question: "Triangle A has angles measuring 45 degrees and 55 degrees. Triangle B has angles measuring 45 degrees and 55 degrees. Are the two triangles similar? Answer yes or no, and name the criterion.",
    answer: "Yes - similar by AA", accept: ["Yes", "yes, similar by AA", "Yes, by AA"],
    hints: [
      "Compare the angle pairs: how many pairs are congruent?",
      "Two pairs match: 45 with 45 and 55 with 55.",
      "Two congruent angle pairs is exactly the AA criterion.",
    ],
    wrongFeedback:
      "Both angle pairs are congruent (45 degrees and 55 degrees), so the triangles are similar by AA - their third angles must both be 80 degrees. Matching angle pairs, not matching side lengths, is what AA checks.",
  },
  {
    n: 3, type: "short",
    question: "A triangle has two angles measuring 70 degrees and 60 degrees. What does its third angle measure?",
    answer: "50 degrees", accept: ["50", "50 deg"],
    hints: [
      "The three angles of a triangle add to 180 degrees.",
      "Add the two known angles first: 70 + 60 = 130.",
      "Compute: 180 - 130.",
    ],
    wrongFeedback:
      "The angles of a triangle sum to 180 degrees: 180 - 70 - 60 = 50 degrees. This subtraction is how AA forces the third angle pair to match.",
  },
  {
    n: 4, type: "mc",
    question: "Which sequence of transformations can carry one triangle onto a similar triangle that is larger and in a different position and orientation?",
    choices: [
      "A translation only",
      "A dilation followed by a rotation and a translation",
      "A reflection only",
      "No transformation can change a triangle's size",
    ], answer: "A dilation followed by a rotation and a translation",
    hints: [
      "The target triangle is LARGER, so a size-changing move is required.",
      "Rigid motions alone never change size; exactly one transformation type does.",
      "Pick the choice that includes a dilation plus rigid motions.",
    ],
    wrongFeedback:
      "Similarity allows rigid motions AND dilations: the dilation fixes the size difference, and the rotation and translation fix position and orientation. Translations and reflections alone preserve size, so they can only produce congruent figures.",
  },
  {
    n: 5, type: "short",
    question: "Two similar triangles: a side of length 5 in the first triangle corresponds to a side of length 15 in the second triangle. What is the scale factor from the first triangle to the second?",
    answer: "3", accept: ["k = 3", "3x"],
    hints: [
      "Scale factor = corresponding length in the image divided by length in the original.",
      "Divide 15 by 5.",
      "Check: 5 x 3 = 15.",
    ],
    wrongFeedback:
      "Scale factor = 15 / 5 = 3. Every length in the second triangle is 3 times the corresponding length in the first - the factor comes from a division, not from the difference 15 - 5.",
  },
  {
    n: 6, type: "short",
    question: "Triangle A has angles measuring 50 degrees and 70 degrees. Triangle B has angles measuring 50 degrees and 55 degrees. Are the two triangles similar? Answer yes or no.",
    answer: "No - not similar", accept: ["No", "no, not similar", "Not similar"],
    hints: [
      "Find each triangle's third angle, then compare the full sets of angles.",
      "Triangle A's third angle: 180 - 50 - 70 = 60. Triangle B's third angle: 180 - 50 - 55 = 75.",
      "A's angles are 50, 70, 60 and B's are 50, 55, 75 - how many angles can be paired up as equal?",
    ],
    wrongFeedback:
      "Triangle A's angles are 50, 70 and 60 degrees; Triangle B's are 50, 55 and 75 degrees. Only the 50-degree angles match - AA needs two matching pairs, so the triangles are not similar. One shared angle is never enough.",
  },
  {
    n: 7, type: "mc",
    question: "What do rigid motions - translations, rotations and reflections - preserve?",
    choices: ["Lengths and angle measures", "Only angle measures, never lengths", "Only lengths, never angle measures", "Neither lengths nor angle measures"], answer: "Lengths and angle measures",
    hints: [
      "Rigid means the figure does not stretch or bend.",
      "A rigidly moved figure is congruent to the original.",
      "Pick the choice where nothing about the figure's size or shape changes.",
    ],
    wrongFeedback:
      "Rigid motions preserve both lengths and angle measures - that is exactly why they produce congruent figures, and why a dilation is needed as well when the target figure is a different size.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"Triangle A has angles 40 degrees and 80 degrees, and Triangle B has angles 40 degrees and 70 degrees. They both have a 40-degree angle, so the triangles are similar.\" Find Tom's mistake: are the triangles actually similar? Answer yes or no.",
    answer: "No - not similar", accept: ["No", "no, not similar", "Tom used only one angle pair. A's angles are 40, 80, 60 and B's are 40, 70, 70, so only one pair matches - not similar."],
    hints: [
      "AA requires TWO pairs of congruent angles. How many pairs does Tom actually have?",
      "Compute both third angles: A's is 180 - 40 - 80 = 60; B's is 180 - 40 - 70 = 70.",
      "A's angles are 40, 80, 60 and B's are 40, 70, 70 - only one value appears in both sets.",
    ],
    wrongFeedback:
      "Tom matched only ONE angle pair. AA requires two pairs: A's angles are 40, 80 and 60 degrees while B's are 40, 70 and 70 degrees, so no second pair matches and the triangles are not similar. One shared angle never proves similarity.",
  },
  {
    n: 9, type: "short",
    question: "Two triangles are similar with scale factor 2 from the first to the second. A side of the first triangle has length 7. What is the length of the corresponding side of the second triangle?",
    answer: "14", accept: ["14 units"],
    hints: [
      "Multiply the side length by the scale factor.",
      "Use 7 x 2.",
      "The second triangle is the image, so its sides are larger.",
    ],
    wrongFeedback:
      "Corresponding length = 7 x 2 = 14. Adding the scale factor (7 + 2 = 9) is the slip to avoid - similarity multiplies lengths.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A side of length 4 in one triangle corresponds to a side of length 6 in a similar triangle. What is the scale factor from the first triangle to the second? (b) A triangle has two angles measuring 35 degrees and 95 degrees. What does its third angle measure?",
    answer: "(a) 1.5 (b) 50 degrees", accept: ["1.5; 50", "1.5 and 50 degrees", "(a) 1.5. (b) 50 degrees - 6 / 4 = 1.5, and 180 - 35 - 95 = 50."],
    hints: [
      "For (a): scale factor = image length divided by original length. For (b): the angles of a triangle sum to 180 degrees.",
      "(a) 6 / 4. (b) 180 - 35 - 95.",
      "Write both answers: (a) the scale factor; (b) the third angle.",
    ],
    wrongFeedback:
      "Part (a): 6 / 4 = 1.5. Part (b): 180 - 35 - 95 = 50 degrees. Both skills feed AA: scale factors come from corresponding lengths, and third angles come from the 180-degree sum.",
  },
];

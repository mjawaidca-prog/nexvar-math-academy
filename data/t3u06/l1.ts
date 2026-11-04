// Lesson T3U06 L1 - transcribed from curriculum/content/T3U06-similarity.md (Lesson L1)
import type { PracticeItem } from "../u04";

export const T3U06L1_GOAL =
  "I can decide whether two convex polygons are similar by checking BOTH conditions - corresponding angles equal AND corresponding sides in one common ratio - and I can explain, with a counterexample, why one condition alone is not enough.";

export const T3U06L1_VOCAB = [
  { term: "Similar polygons", def: "same shape, possibly different size: corresponding angles are equal and corresponding sides are all in the same ratio." },
  { term: "Corresponding", def: "matching parts in the same relative position: the side between the two largest angles in one polygon corresponds to the side between the two largest angles in the other." },
  { term: "Scale factor", def: "the single multiplier that takes every side of one polygon to the corresponding side of the other (e.g., scale factor 2 doubles every side)." },
  { term: "Convex polygon", def: "a polygon with no dents: every interior angle is less than 180 degrees. (This course studies convex polygons only.)" },
];

export const T3U06L1_TEACHING = {
  workedExample:
    "Rectangle P is 4 cm by 6 cm. Rectangle Q is 6 cm by 9 cm. Are they similar? Step 1 (ANGLE list): every angle in both rectangles is 90 degrees. Angles match - condition 1 passes. Step 2 (RATIO table): match corresponding sides (short with short, long with long): 4/6 = 0.667 and 6/9 = 0.667. One common ratio: 2/3. Condition 2 passes. Step 3 (verdict): BOTH conditions pass - P and Q are similar. The scale factor from P to Q is 3/2 (each side multiplied by 1.5): 4 x 1.5 = 6, 6 x 1.5 = 9. Say it plainly: angles tell you the corners match; the ratio table tells you the shape was stretched EVENLY. Similar means same shape - corners matching AND even stretching (when the angles are equal, the corresponding sides carry the shape's proportions, and ALL of those ratios must agree).",
  selfExplanation: {
    prompt: "A square and a rectangle both have four 90 degree angles. They are...",
    choices: [
      "Always similar",
      "Similar only if the side ratios also match - a square and a non-square rectangle are NOT similar",
    ],
    answer: "Similar only if the side ratios also match - a square and a non-square rectangle are NOT similar",
  },
  paired: "Triangles: T1 has angles 40°, 60°, 80°. T2 has angles 40°, 60°, 80° and sides exactly double T1's. Similar? -> Yes - angles equal, and every side ratio is 1/2 (scale factor 2).",
  faded:
    "\"Rectangles 5 cm x 10 cm and 10 cm x 20 cm: ratios are 5/10 = ___ and 10/20 = ___. Both equal ___, so the rectangles are ___.\" -> 0.5; 0.5; 0.5; similar",
};

export const T3U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rectangle A is 3 cm by 5 cm. Rectangle B is 6 cm by 10 cm. Are they similar? If yes, give the scale factor from A to B.",
    answer: "Yes - scale factor 2", accept: ["Yes - 3/6 = 5/10 = 0.5, so similar with scale factor 2", "Yes, scale factor 2"],
    hints: [
      "Rectangles: what do you know about the ANGLE list without measuring?",
      "Build the RATIO table: short with short, long with long.",
      "3/6 = 0.5 and 5/10 = 0.5 - one ratio, so similar, and B is A x 2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Triangle T1 has angles 40°, 60°, 80°. Triangle T2 has angles 40°, 70°, 70°. Are they similar?",
    answer: "No", accept: ["No - the angle lists do not match (60° and 80° vs 70° and 70°), so condition 1 already fails", "No, the angles don't match"],
    hints: [
      "For triangles, which list decides first?",
      "Compare the ANGLE lists angle by angle.",
      "T1's set is {40, 60, 80}; T2's is {40, 70, 70} - different shapes.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which pair of polygons is similar?",
    choices: ["A square of side 3 cm and a rectangle 3 cm by 6 cm", "Rectangles 4 cm x 6 cm and 8 cm x 10 cm", "Rectangles 5 cm x 10 cm and 10 cm x 20 cm", "Triangles with angles 30°, 60°, 90° and 40°, 50°, 90°"], answer: "Rectangles 5 cm x 10 cm and 10 cm x 20 cm",
    hints: [
      "Eliminate with the angle list first: which option fails it? (The triangles - the angle sets differ.)",
      "Now run ratio tables on the rectangles.",
      "5/10 = 10/20 = 0.5. (Square vs 2:1 rectangle: ratios differ. 4/8 = 0.5 but 6/10 = 0.6.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "A photo is 10 cm wide and 15 cm tall. It is enlarged so the width becomes 24 cm. How tall is the enlargement (the enlargement is similar to the original)?",
    answer: "36 cm",
    hints: [
      "Widths correspond to widths: what is the scale factor?",
      "Apply the SAME factor to the height - scaling is one multiplier for every side.",
      "Scale factor 24/10 = 2.4; 15 x 2.4 = 36 cm.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Two regular pentagons (all sides equal, all angles equal) have side lengths 4 cm and 10 cm. Are they similar? Explain in one sentence.",
    answer: "Yes", accept: ["Yes - any two regular pentagons have the same angles, and their sides are automatically in one ratio (here 4/10 = 0.4), so both conditions always pass. (All regular polygons with the same number of sides are similar.)", "Yes - all regular polygons with the same number of sides are similar"],
    hints: [
      "What does \"regular\" fix about the angles?",
      "If every side of one is 4 and every side of the other is 10, how many different ratios can the table have?",
      "Exactly one: 0.4. Similar.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Two rectangles have all corresponding angles equal (all 90°). Which extra fact would GUARANTEE they are similar?",
    choices: ["Their perimeters are equal", "Their corresponding sides are in the same ratio", "Both are convex", "Their areas are equal"], answer: "Their corresponding sides are in the same ratio",
    hints: [
      "The angle condition is already given - what is the OTHER condition for similarity?",
      "Similarity = angles equal AND sides proportional.",
      "The second option states the missing condition. (Equal perimeters or areas would force the same size, not just the same shape.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "A scale model of a truck is built at 1 : 24 (model : actual). The model is 18 cm long. How long is the actual truck, in metres?",
    answer: "4.32 m", accept: ["4.32"],
    hints: [
      "A 1 : 24 scale factor means every actual length is the model length x 24.",
      "18 x 24 = 432 - in which unit? Then convert.",
      "432 cm = 4.32 m.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes: \"All rectangles are similar, because every rectangle has four right angles, so the angles always match.\" Find the error and give a counterexample with measurements.",
    answer: "Not all rectangles are similar - matching angles is only one of the two conditions", accept: ["Matching angles is only ONE of the two conditions; the sides must also share one ratio. Counterexample: a 1 cm x 10 cm strip and a 5 cm x 5 cm square: 1/5 = 0.2 but 10/5 = 2 - the ratios disagree, so they are not similar even though every angle is 90°.", "Angles-only error; e.g., 1x10 vs 5x5 are not similar"],
    hints: [
      "How many conditions does similarity have, and which one did the student skip?",
      "Build a ratio table for a long thin rectangle against a square.",
      "1/5 is not 10/5 - the side condition fails, so \"all rectangles\" is false.",
    ],
    wrongFeedback:
      "Angles are only half the test. A square and a long thin rectangle both have four 90° angles and completely different shapes. Always build the ratio table before you say 'similar'.",
  },
  {
    n: 9, type: "short",
    question: "Two triangles are similar. The smaller has sides 4 cm, 6 cm, 8 cm. The scale factor from small to large is 2.5. What is the side of the large triangle that corresponds to the 6 cm side?",
    answer: "15 cm",
    hints: [
      "\"Corresponds to\" means same position in the shape - apply the scale factor to that side only.",
      "One factor for every side: 6 x 2.5.",
      "15 cm.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two rectangular garden plots are similar. The smaller is 8 m by 12 m. The larger has a long side of 30 m. (a) Find the larger plot's short side. (b) A third plot measures 12 m by 18 m. Is it similar to the smaller plot? Show the check.",
    answer: "(a) 20 m (b) Yes", accept: ["(a) 20 m (scale factor 30/12 = 2.5; 8 x 2.5) (b) Yes - 8/12 = 2/3 and 12/18 = 2/3; the ratios agree", "(a) 20 m (b) Yes, ratios agree"],
    hints: [
      "Part (a): the long sides correspond - get the scale factor from them first.",
      "Part (b): build the full ratio table; one disagreeing ratio would sink it.",
      "(a) SF = 2.5 -> 20 m. (b) 0.667 and 0.667 - similar.",
    ],
  },
];

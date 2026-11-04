// Lesson G9U05 L5 - transcribed from curriculum/content/G9U05-triangles.md
import type { PracticeItem } from "../u04";

export const G9U05L5_GOAL =
  "I can look at any fully described pair of triangles in this unit and choose the right verdict and tool without prompting - congruent (SSS/SAS/ASA), similar (AA/SSS/SAS), or neither - and apply the proportionality and altitude theorems in real contexts like shadow measurement, stating correspondence correctly every time.";

export const G9U05L5_VOCAB = [
  { term: "Included", def: "\"between\": the angle between two sides, the side between two angles; the word every criterion hinges on (from L1)." },
  { term: "Corresponding", def: "matched by the statement's positions, the only safe way to pair parts (from L2)." },
  { term: "Proportional", def: "ratios unanimous across all pairs, or the claim fails (from L3)." },
  { term: "Similar but not congruent", def: "same shape, scale factor not equal to 1: the verdict students most often under-report (from L3)." },
];

export const G9U05L5_TEACHING = {
  workedExample:
    "Worked example 1. Triangle ABC has angle A = 60 degrees, AB = 10, angle B = 45 degrees. Triangle DEF has angle D = 60 degrees, DE = 10, angle E = 45 degrees. Two angle pairs equal and the included side equal: congruent by ASA. (Also similar, trivially - congruence is the stronger, reportable verdict.) Worked example 2. One pair of triangles has sides 7, 10, 13; the other has sides 14, 20, 26. Ratios all 1/2: similar by SSS, scale factor 2 - but NOT congruent: the sizes differ. Worked example 3. A third pair shares one pair of equal angles and one pair of equal sides, nothing more. Verdict: NEITHER can be concluded - two facts, no criterion. Say it plainly: sort every problem by its data before computing. Angles only - similarity possible (AA), congruence impossible. Sides only - ratio audit decides similarity; equality audit decides congruence. Mixed data - hunt for a criterion's exact inventory, included-ness included.",
  selfExplanation: {
    prompt: "A pair of triangles is found congruent. A classmate asks for their similarity verdict too. The complete answer is...",
    choices: [
      "Congruent triangles are automatically similar, with scale factor 1 - similarity is the weaker claim",
      "Congruence and similarity are unrelated",
    ],
    answer: "Congruent triangles are automatically similar, with scale factor 1 - similarity is the weaker claim",
  },
  paired: "Triangle ABC has sides 9, 12, 15. Triangle DEF has sides 9, 12, 15. Verdict? -> Congruent by SSS (and hence similar, scale factor 1)",
  faded:
    "\"All angles equal in pairs, sizes different: the verdict is ___ but not ___\" -> similar; congruent",
};

export const G9U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has sides 4, 6, 9. Triangle DEF has sides 8, 12, 18. Verdict: congruent, similar, both, or neither? Justify.",
    answer: "Similar only", accept: ["Similar only - SSS similarity (ratios 4/8 = 6/12 = 9/18 = 1/2), scale factor 2. Not congruent: no side of one equals the corresponding side of the other", "Similar, not congruent"],
    hints: [
      "Side data only: two audits are possible - equality (congruence) and ratios (similarity). Run the ratio audit first.",
      "All three ratios agree at 1/2. But are any corresponding sides EQUAL?",
      "Report both verdicts: the ratio audit's result, and the equality audit's failure.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Triangle ABC has angle A = 80 degrees, angle B = 60 degrees, AB = 12. Triangle DEF has angle D = 80 degrees, angle E = 60 degrees, DE = 12. Verdict? Justify.",
    answer: "Congruent by ASA (and similar, scale factor 1)", accept: ["Congruent by ASA (two angle pairs; DE = AB is the included side in both) - and therefore also similar with scale factor 1", "Both - congruent by ASA"],
    hints: [
      "Inventory: two angle pairs, one side pair. Where does the side sit relative to the angles?",
      "AB joins angle A and angle B; DE joins angle D and angle E - included in both.",
      "Name the criterion, then state the bonus verdict congruence always carries.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A student measures two triangles and finds ONE pair of equal angles and ONE pair of equal sides. What can be concluded?",
    choices: ["The triangles are congruent", "The triangles are similar", "Both", "Neither congruence nor similarity can be concluded"], answer: "Neither congruence nor similarity can be concluded",
    hints: [
      "Count the facts against each criterion's inventory - the cheapest criterion needs how many matching parts, arranged how?",
      "Every criterion needs three matched parts in a specific arrangement. Two facts, however arranged, complete no criterion.",
      "Choose the verdict that respects the missing third fact.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A fence post 1.5 m tall casts a 2 m shadow. At the same time, a tree casts a 26 m shadow. How tall is the tree?",
    answer: "19.5 m", accept: ["19.5", "19.5 m (AA similarity - vertical objects, common sun angle: 1.5/2 = h/26, so h = 26 x 1.5/2 = 19.5)"],
    hints: [
      "Name the similarity first: which two angles match between the post triangle and the tree triangle?",
      "Both stand at right angles to the ground, and the sun's angle is shared - AA. The proportion pairs height with shadow in both.",
      "Set height/shadow for the post equal to height/shadow for the tree, and cross-multiply.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Triangle ABC is congruent to triangle DEF (statement order). AB = 13 and angle C = 40 degrees. Find DE and angle F.",
    answer: "DE = 13 and angle F = 40 degrees", accept: ["DE = 13 (positions 1-2 match 1-2) and angle F = 40 degrees (position 3 matches position 3)", "13; 40 degrees"],
    hints: [
      "No measuring needed - the statement is the matching table. Which positions does DE join?",
      "D and E are 1st and 2nd - the same positions A and B hold. And angle F sits at the position matching C.",
      "Transfer both measures across their positions.",
    ],
  },
  {
    n: 6, type: "short",
    question: "In triangle ABC, DE is parallel to BC (D on AB, E on AC). AD = 7, DB = 3.5, AE = 10. Find EC.",
    answer: "EC = 5", accept: ["5", "EC = 5 (AD/DB = AE/EC: 7/3.5 = 10/EC = 2, so EC = 5)"],
    hints: [
      "Parallel cut: state the proportion in part-to-part form.",
      "AD/DB simplifies to 2 - so AE must be double EC.",
      "Set AE/EC equal to the simplified ratio and solve.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A kite frame is built from two triangular halves. The first half has sides 25 cm, 35 cm, 40 cm; the second half measures 35 cm, 40 cm, 25 cm. Are the halves congruent (so the kite is symmetric)? What is the perimeter of each half?",
    answer: "Yes - congruent by SSS; perimeter 100 cm", accept: ["Yes - congruent by SSS (identical side sets {25, 35, 40}). Perimeter of each half: 25 + 35 + 40 = 100 cm", "Yes; 100 cm"],
    hints: [
      "Congruence from sides alone - compare the two side SETS, ignoring listing order.",
      "Identical sets lock identical triangles; name the criterion.",
      "Add the three lengths for the perimeter - the same for both halves, by the congruence you just proved.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia claims two triangles must be CONGRUENT because all three pairs of angles are equal: \"AAA - three pairs matching, just like SSS.\" Dismantle her claim: explain what AAA actually proves, and give a concrete pair of triangles that satisfies AAA but is not congruent.",
    answer: "AAA proves similarity only, not congruence", accept: ["AAA proves SIMILARITY only. Angles fix a triangle's shape, not its size - SSS locks size because lengths are absolute, but angle data contains no length at all. Counterexample: an equilateral triangle with sides 2 and an equilateral triangle with sides 5 have all angles 60 degrees in both (AAA fully satisfied) and are plainly not congruent. Congruence requires at least one pair of equal corresponding SIDES in the data"],
    hints: [
      "Ask what information angles carry: shape or size? What extra ingredient does congruence demand that AAA never supplies?",
      "Build the simplest possible test case: pick a shape where all angles are forced - equilateral - and instantiate it at two sizes.",
      "State AAA's true verdict, exhibit the two sizes with their angle sets, and name the missing ingredient (an equal side) that congruence requires.",
    ],
    wrongFeedback:
      "Angles are shape information; congruence is a size claim, and angle data contains no size. Two equilaterals, sides 2 and 5, satisfy AAA perfectly and are different sizes. No equal side in the data, no congruence - ever.",
  },
  {
    n: 9, type: "short",
    question: "Two triangular banners are similar. The small banner has sides 30 cm, 40 cm, 50 cm. The large banner is the small one scaled by a factor of 1.5. Find the large banner's perimeter, and how much more trim (perimeter) it needs than the small banner.",
    answer: "Large perimeter 180 cm; extra trim 60 cm", accept: ["Small perimeter: 30 + 40 + 50 = 120 cm. Large sides: 45, 60, 75 cm, perimeter 180 cm. Extra trim: 180 - 120 = 60 cm", "180 cm; 60 cm"],
    hints: [
      "Scale factor multiplies EVERY side - so it multiplies the perimeter too. Two routes: scale each side, or scale the perimeter directly.",
      "Route check: 120 x 1.5 should equal the sum of the scaled sides.",
      "Compute the large perimeter both ways to confirm, then subtract for the difference.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A surveyor measures the width of a river, AB, using two triangles on the near bank: triangle ABC has angle B = 90 degrees, BC = 30 m, angle C = 35 degrees. Triangle EDC has angle D = 90 degrees, DC = 30 m, angle C = 35 degrees - the angles at C in the two triangles are vertical angles (angle ACB and angle ECD, formed by the crossing lines), and ED is measured on land as 22 m. Justify that the river's width AB is 22 m: name the criterion, verify its three requirements, and state the correspondence that makes AB equal to ED.",
    answer: "AB = 22 m, by ASA", accept: ["ASA. Requirements: angle B = angle D = 90 degrees; BC = DC = 30 m, and BC is the included side of angle B and angle C in triangle ABC while DC is the included side of angle D and angle C in triangle EDC; angle C (in ABC) = angle C (in EDC) = 35 degrees, being vertical angles. So triangle ABC is congruent to triangle EDC with correspondence A matches E, B matches D, C matches C. Side AB joins positions 1-2; side ED joins positions 1-2 of the matching name - corresponding sides of congruent triangles are equal, so AB = ED = 22 m"],
    hints: [
      "Inventory the data across both triangles: which parts are equal, and is any side sitting between two equal angles?",
      "The 30 m sides are included - flanked by the right angle and the 35-degree angle in each triangle. Vertical angles explain why the two 35-degree angles are the same angle measure.",
      "Verify the criterion's three requirements one by one, write the correspondence, and read AB's partner off the positions.",
    ],
  },
];

// Lesson G5U06 L5 - transcribed from curriculum/content/G5U06-fraction-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U06L5_GOAL =
  "I can solve word problems with fractions and mixed numbers that share a denominator. I choose the operation from the story, estimate against benchmarks first, and give the result in simplest form.";

export const G5U06L5_VOCAB = [
  { term: "Estimate", def: "a quick benchmark-based guess made before computing (rounding each amount to 0, 1/2, or the next whole) so a wrong answer can be spotted." },
  { term: "Verify", def: "prove an answer afterwards: add a difference back, or recompute with the other strategy." },
  { term: "Operation", def: "the choice the story demands: joining amounts means add; removing or comparing amounts means subtract." },
];

export const G5U06L5_TEACHING = {
  workedExample:
    "Joining story: a jug holds 3/8 L of water. You pour in 2/8 L more. How much is in the jug? The amounts join -> add: 3/8 + 2/8 = 5/8 L. Removing story, same numbers: a jug holds 3/8 L of water. You pour out 2/8 L. How much is left? An amount is removed -> subtract: 3/8 - 2/8 = 1/8 L. Say it plainly: the numbers do not choose the operation - the story does. Estimate first: a tank holds 5 2/6 L. A hose adds 1 3/6 L. Estimate first: 5 2/6 is a little more than 5, and 1 3/6 is exactly 1 1/2, so the total should be a little more than 6 1/2 - near 7, a little under. Exact: wholes 6, parts 5/6 -> 6 5/6 - inside the estimate's promise.",
  selfExplanation: {
    prompt: "Two problems use 3/8 and 2/8 but need different operations. What decides?",
    choices: [
      "What the story does with the amounts - joining or removing",
      "Addition always comes first in a word problem",
    ],
    answer: "What the story does with the amounts - joining or removing",
  },
  paired: "A ribbon is 7/8 m. A 3/8 m piece is joined to it. New length? -> removal is not happening; joining -> 7/8 + 3/8 = 10/8 = 1 1/4 m",
  faded:
    "\"A tank is 9/10 full; 4/10 is drained. The story removes, so subtract: 9/10 - 4/10 = ___/10 = ___/2 in simplest form.\" -> 5/10; 1/2",
  visuals: {
    workedExample: { kind: "fraction", bars: [], line: { max: 7, divisions: 6, points: [{ at: { n: 32, d: 6 }, label: "5 2/6" }, { at: { n: 41, d: 6 }, label: "6 5/6", tone: "result" }], jumps: [{ from: { n: 32, d: 6 }, to: { n: 41, d: 6 }, label: "+ 1 3/6" }] }, caption: "Estimate said about 7. Exactly: 5 2/6 + 1 3/6 = 6 5/6 — just under the estimate." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "7/8 + 3/8 — bar 1", parts: 8, shaded: 7, shadedB: 1 }, { label: "bar 2", parts: 8, shaded: 2, tone: "b" }], line: { divisions: 8, points: [{ at: { n: 10, d: 8 }, label: "10/8", sublabel: "1 1/4", tone: "result" }] }, caption: "7 eighths and 3 more fill the bar and spill 2 into the next: 10/8 = 1 1/4 m." } satisfies VisualSpec,
  },
};

export const G5U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sara uses 3/10 kg of flour for muffins and 4/10 kg for cookies. How much flour does she use in all? Give the answer in simplest form.",
    answer: "7/10 kg", accept: ["7/10"],
    hints: [
      "Two amounts used, total wanted - joining or removing?",
      "On the bar in tenths, shade the muffin flour, then the cookie flour beside it.",
      "Count the shaded tenths and write the total over 10, with the unit kg.",
    ],
    wrongFeedback:
      "Both amounts are spent, so they join: count the tenths, 3 + 4.",
  },
  {
    n: 2, type: "short",
    question: "A tank is 11/12 full. A family uses 4/12 of the tank for cooking. How full is the tank now?",
    answer: "7/12 full", accept: ["7/12"],
    hints: [
      "The amount goes down - which operation?",
      "On the bar in twelfths, cross out the twelfths that were used.",
      "Count the twelfths still shaded and write the amount over 12.",
    ],
    wrongFeedback:
      "Starting amount minus used amount: 11 - 4 twelfths remain.",
  },
  {
    n: 3, type: "mc",
    question: "Which question does 5/6 - 2/6 answer?",
    choices: [
      "A ribbon 5/6 m long and another 2/6 m long are joined. How long are they together?",
      "A rope is 5/6 m long. A piece 2/6 m long is cut off. How much rope is left?",
      "How many sixths are there in 5 wholes?",
      "A baker uses 5/6 cup of flour, then 2/6 cup more. How much flour in all?",
    ], answer: "A rope is 5/6 m long. A piece 2/6 m long is cut off. How much rope is left?",
    hints: [
      "The operation is subtraction - which story takes something away or compares?",
      "Options A and D join amounts (addition stories); option C is a counting question with no second amount.",
      "The subtraction story is the one where a piece leaves the rope - pick it.",
    ],
    wrongFeedback:
      "Read each story for its action: joining means add; a piece leaving means subtract.",
  },
  {
    n: 4, type: "short",
    question: "A tank holds 4 5/6 L of water. A hose adds 2 1/6 L more. (a) Estimate the total: round each amount to the nearest whole number and add. (b) Compute the exact total in simplest form. (c) Is your exact total inside your estimate's promise (within 1 of the estimate)?",
    answer: "(a) About 7 L (5 + 2) (b) 7 L (c) Yes", accept: ["About 7 L; 7 L; yes", "7 L"],
    hints: [
      "Rounding: 5/6 is almost a whole, and 1/6 is close to 0 - round each mixed number to its nearest whole.",
      "Exact: add the wholes, then the sixths - do the parts reach a whole?",
      "Compare: an exact answer far from its estimate means one of them has an error. Which one will you recheck?",
    ],
    wrongFeedback:
      "Estimate first: 4 5/6 rounds to 5 and 2 1/6 rounds to 2, so expect about 7. Exact: wholes 6, parts 6/6 = 1 more whole - 7 L, exactly on the estimate.",
  },
  {
    n: 5, type: "short",
    question: "A ribbon is 4 1/6 m long. A piece 1 5/6 m long is cut off. How much ribbon is left? Give the answer in simplest form.",
    answer: "2 1/3 m", accept: ["2 1/3"],
    hints: [
      "Left = start minus cut. Compare the parts: can 5/6 come out of 1/6?",
      "Trade on the bar: 4 1/6 = 3 7/6. Subtract wholes, then sixths.",
      "Write the result, then simplify the fraction part by dividing by 2.",
    ],
    wrongFeedback:
      "The parts force a trade: 1 whole becomes 6 sixths, giving 3 7/6. Subtract, then simplify 2/6 to 1/3.",
  },
  {
    n: 6, type: "short",
    question: "19/20 - 7/20 = ___ (simplest form)",
    answer: "3/5",
    hints: [
      "Count the twentieths left: 19 - 7.",
      "On the line in twentieths, the landing point is also covered by 3 fifth-parts - each fifth covers 4 twentieths.",
      "Divide the numerator and denominator of the twentieths total by 4 and write the difference.",
    ],
    wrongFeedback:
      "Count the twentieths left first: 19 - 7 = 12/20. Stop and compare: 12 and 20 both divide by 4 - simplify to finish.",
  },
  {
    n: 7, type: "short",
    question: "A recipe needs 7/8 cup of oats. Ben pours in 3/8 cup, then another 4/8 cup. How much has he poured in all, and has he reached the 7/8 cup the recipe needs?",
    answer: "7/8 cup; yes - exactly the amount needed", accept: ["7/8 cup; yes", "7/8 cup, and yes, he has reached it exactly"],
    hints: [
      "Two pours join - which operation, and what size of part?",
      "On the bar in eighths, shade the first pour, then the second pour right after it.",
      "Count the shaded eighths and compare the count with the recipe's target number.",
    ],
    wrongFeedback:
      "3 + 4 = 7 eighths poured, and the target is 7 eighths - a perfect match, not a shortage.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina writes: \"I ran 1 3/4 km on Monday and 1 1/4 km on Tuesday, so I ran 2 4/4 = 2 km in all.\" Find Mina's error and write the correct total distance.",
    answer: "3 km", accept: ["Mina left a whole hiding in the parts: 4/4 = 1, so the parts add a whole kilometre to the wholes: 2 + 1 = 3 km. Her distances total 3 km, not 2 km.", "The total is 3 km"],
    hints: [
      "Add Mina's parts yourself: 3/4 + 1/4. What does that count make?",
      "On the bar, 4 quarter-parts rebuild a full bar - trade it into the wholes column.",
      "Wholes 2 plus the traded whole: write the total distance.",
    ],
    wrongFeedback:
      "4/4 is not a fraction part - it is a whole. Whenever the parts reach the denominator, a whole must be traded in.",
  },
  {
    n: 9, type: "short",
    question: "Three friends each drink a 2/5 L bottle of water at practice. How much water did they drink in all? Give a mixed number.",
    answer: "1 1/5 L", accept: ["1 1/5"],
    hints: [
      "Three equal amounts join - write the addition with all three amounts.",
      "Count the fifths on the line: 2, then 4, then 6 fifths - the count passes 5/5 = 1.",
      "Group the total fifths into a whole and leftovers, and write the mixed number.",
    ],
    wrongFeedback:
      "Add the amounts one at a time: 2/5 + 2/5 = 4/5, then + 2/5. The total passes one whole - rename it as a mixed number.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rain barrel held 5 3/6 L of water. During a storm, 2 4/6 L more flowed in. (a) How much water was in the barrel after the storm? Then 1 5/6 L was used on the garden. (b) How much water is in the barrel now? Give the answer to (b) in simplest form.",
    answer: "6 1/3 L", accept: ["6 1/3 L. (Step 1: 5 3/6 + 2 4/6 = 7 7/6 = 8 1/6 L. Step 2: trade - 8 1/6 = 7 7/6; 7 7/6 - 1 5/6 = 6 2/6 = 6 1/3 L.)", "6 1/3"],
    hints: [
      "The story has two moves: a gain, then a use. Which operations, in which order?",
      "Step 1 on the line in sixths: the parts overflow - regroup before Step 2. Step 2: the parts are too small again - what trade fixes that?",
      "After Step 2, simplify the fraction part by dividing by 2 and write the final amount.",
    ],
    wrongFeedback:
      "Work in the story's order and finish each step fully: 5 3/6 + 2 4/6 = 8 1/6 after regrouping; then trade a whole (7 7/6) to subtract 1 5/6.",
  },
];

// Lesson G9U04 L4 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";

export const G9U04L4_GOAL =
  "I can represent the solution set of a linear inequality three ways - as a number-line graph described in words, as an inequality, and in set-builder notation - and I can solve inequalities with negative coefficients, reversing the symbol when multiplying or dividing by a negative, and prove the reversal was needed by testing values.";

export const G9U04L4_VOCAB = [
  { term: "Open circle", def: "the hollow dot on a number-line graph marking a boundary that is NOT included (used for < and >)." },
  { term: "Closed circle", def: "the filled dot marking a boundary that IS included (used for ≤ and ≥)." },
  { term: "Set-builder notation", def: "the compact set description {x | x ≤ -2, x ∈ R}, read \"the set of all x such that x is less than or equal to -2, with x a real number\" (built in G9U01, now applied to solution sets)." },
  { term: "Ray", def: "the arrowed half-line on the graph: from the boundary dot, it runs in the direction of the values that satisfy the inequality." },
];

export const G9U04L4_TEACHING = {
  workedExample:
    "Graph x ≥ -2 (described in words). Dot: the symbol ≥ includes its boundary, so a CLOSED circle at -2. Ray: the solutions are -2 and everything greater, so the arrow runs RIGHT from -2, and the line from -2 rightward is shaded. Say it plainly: the symbol tells you both facts. Its \"equals bar\" (or its absence) chooses the dot; its direction, matched against the values that work, chooses the arrow. Read every graph as a sentence: dot type, position, direction.",
  selfExplanation: {
    prompt: "The graph of x > 5 uses an open circle because...",
    choices: [
      "5 is not itself a solution - the strict symbol excludes the boundary",
      "Open circles are used for all positive boundaries",
    ],
    answer: "5 is not itself a solution - the strict symbol excludes the boundary",
  },
  paired: "Describe the graph of x > 5 in words -> Open circle at 5; arrow (ray) running to the right",
  faded:
    "\"Graph of x ≤ 0: a ___ circle at 0, with the arrow running to the ___\" -> closed; left",
};

export const G9U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe, in words, the number-line graph of x > -4: the dot type, its position, and the direction of the arrow.",
    answer: "Open circle at -4; arrow (ray) running to the right",
    accept: ["Open circle at -4, arrow to the right"],
    hints: [
      "Two decisions: does -4 itself belong (dot), and which side holds the solutions (arrow)?",
      "The strict symbol excludes its boundary; values greater than -4 lie to its right.",
      "Name the hollow dot for an excluded boundary, place it at -4, and point the ray toward the greater values.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A number-line graph shows a closed circle at 2 with the arrow running to the left. Write the inequality it represents.",
    answer: "x ≤ 2",
    hints: [
      "Read the graph as a sentence: what does the filled dot claim about 2 itself?",
      "Filled dot = boundary included; arrow left = values less than 2 (and equal to it).",
      "Choose the symbol that includes equality and points at the smaller values.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which set-builder notation describes \"all integers greater than -3\"?",
    choices: ["{x | x > -3, x ∈ R}", "{x | x > -3, x ∈ Z}", "{x | x ≥ -3, x ∈ Z}", "{x | x < -3, x ∈ Z}"],
    answer: "{x | x > -3, x ∈ Z}",
    hints: [
      "Two filters: the symbol (strict or not?) and the number family (integers or all reals?).",
      "\"Greater than\" is strict - no equality. The family named is the integers, symbol Z. R would smuggle in non-integers like -2.5.",
      "Pick the option pairing the strict symbol with the integer family.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve -5x ≤ 20. Describe the graph of the solution set in words.",
    answer: "x ≥ -4; closed circle at -4, arrow to the right",
    accept: ["x ≥ -4", "x ≥ -4 (check: boundary -4 gives -5(-4) = 20 ≤ 20)"],
    hints: [
      "The coefficient is negative - what extra event happens when you divide?",
      "Dividing by -5 reverses ≤ to ≥. The new boundary decides the dot: ≥ includes it.",
      "Divide 20 by -5, write the reversed inequality, then read off dot type and arrow direction from the new symbol.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Solve x/3 > 2 and write the solution set in set-builder notation.",
    answer: "x > 6; {x | x > 6, x ∈ R}",
    accept: ["x > 6", "{x | x > 6, x ∈ R}"],
    hints: [
      "x is divided by 3 - the inverse operation multiplies. Is 3 positive or negative, and why does that matter here?",
      "Positive multiplier: no reversal. The boundary is strict.",
      "Multiply 2 by 3 for the boundary, then package the range with braces, the \"such that\" bar, and the real-number family.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A freezer must keep food at a temperature BELOW -18°C to be safe. Let t be the freezer's temperature in °C. Write the safety inequality, and describe its number-line graph in words.",
    answer: "t < -18; open circle at -18, arrow running to the left",
    accept: ["t < -18", "t < -18; open circle at -18, arrow left"],
    hints: [
      "\"Below -18\" - strict or inclusive? Can exactly -18 be called \"below\"?",
      "Strictly less: -18 itself fails the wording, so the dot is open, and safer (colder) values lie further left.",
      "Write the strict inequality, then describe dot and direction from it.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve -x + 3 ≤ 8 and write the solution set in set-builder notation.",
    answer: "-x ≤ 5, so x ≥ -5; {x | x ≥ -5, x ∈ R}",
    accept: ["x ≥ -5", "{x | x ≥ -5, x ∈ R}"],
    hints: [
      "First isolate the x-term: undo the +3. What is -x compared to then?",
      "-x ≤ 5 means x is at least...? Dividing (or multiplying) by -1 reverses the symbol.",
      "Subtract 3 from 8, then divide by -1 with the reversal, and package the result in set-builder form.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar solves -4x > 12 and writes \"x > -3\". Find his mistake, solve correctly, and prove your answer by testing a value Omar's set wrongly includes.",
    answer: "Omar divided by -4 without reversing the symbol. Correct: x < -3. Proof: x = -4 belongs to the corrected set and satisfies the original: -4(-4) = 16 > 12. Omar's set includes 0, but -4(0) = 0 > 12 is false.",
    accept: ["x < -3", "Omar forgot to reverse the symbol; x < -3"],
    hints: [
      "Don't re-solve yet - test Omar's set: does 0 satisfy the ORIGINAL inequality?",
      "0 fails, so his set is wrong somewhere. Replay his division: what rule applies when the divisor is negative?",
      "Divide 12 by -4 and attach the reversed symbol; then confirm with a test value from your set and one from his.",
    ],
    wrongFeedback:
      "Dividing by a negative flips the number line: 6 > 2 but -6 < -2, so the symbol must flip too. Don't take it on faith - test 0 in the original. If your set excludes a value that works, the flip was missed.",
  },
  {
    n: 9, type: "short",
    question: "An elevator has a maximum load of 600 kg. The operator weighs 75 kg. Crates weigh 25 kg each. Let c be the number of crates. Write and solve an inequality for c.",
    answer: "25c + 75 ≤ 600, so 25c ≤ 525, so c ≤ 21 crates",
    accept: ["c ≤ 21", "21 crates"],
    hints: [
      "Total load = crates + operator, capped at the maximum. \"Maximum\" - inclusive symbol or strict?",
      "25c + 75 ≤ 600. Undo in reverse order, as with equations.",
      "Subtract 75 from 600, then divide by 25 - the quotient is the largest whole number of crates.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve 6 - 2x ≥ 2. Then (a) describe the number-line graph in words, and (b) write the solution set in set-builder notation. Verify with the boundary value and one non-member.",
    answer: "-2x ≥ -4, so x ≤ 2 (reversal on dividing by -2). (a) Closed circle at 2, arrow running to the left. (b) {x | x ≤ 2, x ∈ R}. Verification: boundary x = 2: 6 - 2(2) = 2 ≥ 2. Non-member x = 3: 6 - 6 = 0 ≥ 2 is false.",
    accept: ["x ≤ 2; closed circle at 2, arrow left; {x | x ≤ 2, x ∈ R}", "x ≤ 2"],
    hints: [
      "Isolate the x-term first: what does -2x have to beat after the 6 moves?",
      "-2x ≥ -4. Now the divisor is negative - the symbol's fate is decided here. The final symbol then fixes the dot type.",
      "Divide -4 by -2 with the reversal applied; read the graph (dot, direction) off the final symbol, and package the same set in braces with the real-number family.",
    ],
  },
];

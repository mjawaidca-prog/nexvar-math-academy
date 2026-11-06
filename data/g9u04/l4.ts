// Lesson G9U04 L4 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Because open circles are used whenever the boundary is negative",
    ],
    answer: "5 is not itself a solution - the strict symbol excludes the boundary",
  },
  paired: "Describe the graph of x > 5 in words -> Open circle at 5; arrow (ray) running to the right",
  faded:
    "\"Graph of x ≤ 0: a ___ circle at 0, with the arrow running to the ___\" -> closed; left",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -5, max: 3, step: 1,
      ray: { from: -2, filled: true, direction: "right", label: "x ≥ -2" },
      caption:
        "The graph of x ≥ -2: a CLOSED circle at -2 — filled, because ≥ includes its boundary — with the ray running RIGHT, through every value greater than -2. Read every graph as a sentence: dot type, position, direction.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 1, max: 9, step: 1,
      ray: { from: 5, filled: false, direction: "right", label: "x > 5" },
      caption:
        "The graph of x > 5: an OPEN circle at 5 — hollow, because the strict symbol excludes its boundary — with the ray running RIGHT, through every value greater than 5.",
    } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "x > -4 is strict, so the boundary gets an open circle at -4, and 'greater than' runs the arrow to the right.",
  },
  {
    n: 2, type: "short",
    question: "A number-line graph shows a closed circle at 2 with the arrow running to the left. Write the inequality it represents.",
    answer: "x ≤ 2",
    visual: {
      kind: "numberLine",
      min: -4, max: 4, step: 1,
      ray: { from: 2, filled: true, direction: "left" },
      caption:
        "The graph the question describes: a closed circle at 2 — filled, so 2 itself is included — with the arrow running LEFT, through the values below 2. Write the inequality this sentence says.",
    },
    hints: [
      "Read the graph as a sentence: what does the filled dot claim about 2 itself?",
      "Filled dot = boundary included; arrow left = values less than 2 (and equal to it).",
      "Choose the symbol that includes equality and points at the smaller values.",
    ],
    wrongFeedback:
      "Closed circle means the boundary is included (≤ or ≥); arrow left means smaller values: x ≤ 2.",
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
    wrongFeedback:
      "Integers means x ∈ Z, and 'greater than -3' is strict: {x | x > -3, x ∈ Z} - not R, and not ≥.",
  },
  {
    n: 4, type: "short",
    question: "Solve -5x ≤ 20. Describe the graph of the solution set in words.",
    answer: "x ≥ -4; closed circle at -4, arrow to the right",
    accept: ["x ≥ -4 (check: boundary -4 gives -5(-4) = 20 ≤ 20)"],
    hints: [
      "The coefficient is negative - what extra event happens when you divide?",
      "Dividing by -5 reverses ≤ to ≥. The new boundary decides the dot: ≥ includes it.",
      "Divide 20 by -5, write the reversed inequality, then read off dot type and arrow direction from the new symbol.",
    ],
    wrongFeedback:
      "Divide by -5 and reverse: x ≥ -4. The ≥ symbol includes its boundary, so the graph is a closed circle at -4 with the arrow to the right - both the solution and the graph description are required.",
  },
  {
    n: 5, type: "short",
    question: "Solve x/3 > 2 and write the solution set in set-builder notation.",
    answer: "x > 6; {x | x > 6, x ∈ R}",
    accept: ["{x | x > 6, x ∈ R}"],
    hints: [
      "x is divided by 3 - the inverse operation multiplies. Is 3 positive or negative, and why does that matter here?",
      "Positive multiplier: no reversal. The boundary is strict.",
      "Multiply 2 by 3 for the boundary, then package the range with braces, the \"such that\" bar, and the real-number family.",
    ],
    wrongFeedback:
      "Multiply by 3: x > 6. In set-builder over the reals: {x | x > 6, x ∈ R} - both parts are required.",
  },
  {
    n: 6, type: "short",
    question: "A freezer must keep food at a temperature BELOW -18°C to be safe. Let t be the freezer's temperature in °C. Write the safety inequality, and describe its number-line graph in words.",
    answer: "t < -18; open circle at -18, arrow running to the left",
    accept: ["t < -18; open circle at -18, arrow left"],
    hints: [
      "\"Below -18\" - strict or inclusive? Can exactly -18 be called \"below\"?",
      "Strictly less: -18 itself fails the wording, so the dot is open, and safer (colder) values lie further left.",
      "Write the strict inequality, then describe dot and direction from it.",
    ],
    wrongFeedback:
      "BELOW -18 is strict: t < -18, graphed with an open circle at -18 and the arrow running left (toward colder temperatures).",
  },
  {
    n: 7, type: "short",
    question: "Solve -x + 3 ≤ 8 and write the solution set in set-builder notation.",
    answer: "-x ≤ 5, so x ≥ -5; {x | x ≥ -5, x ∈ R}",
    accept: ["{x | x ≥ -5, x ∈ R}"],
    hints: [
      "First isolate the x-term: undo the +3. What is -x compared to then?",
      "-x ≤ 5 means x is at least...? Dividing (or multiplying) by -1 reverses the symbol.",
      "Subtract 3 from 8, then divide by -1 with the reversal, and package the result in set-builder form.",
    ],
    wrongFeedback:
      "Isolate: -x ≤ 5; divide by -1 and reverse: x ≥ -5, i.e. {x | x ≥ -5, x ∈ R}. The reversal on the negative divisor is the step most often dropped.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar solves -4x > 12 and writes \"x > -3\". Find his mistake, solve correctly, and prove your answer by testing a value Omar's set wrongly includes.",
    answer: "x < -3",
    accept: ["Omar forgot to reverse the symbol; x < -3", "x < -3"],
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
    wrongFeedback:
      "25c + 75 ≤ 600 gives 25c ≤ 525, so c ≤ 21 crates. The operator's 75 kg comes off the limit first.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve 6 - 2x ≥ 2. Then (a) describe the number-line graph in words, and (b) write the solution set in set-builder notation.",
    answer: "x ≤ 2; closed circle at 2, arrow left; {x | x ≤ 2, x ∈ R}",
    accept: ["x ≤ 2; closed circle at 2, arrow left; {x | x ≤ 2, x ∈ R}"],
    hints: [
      "Isolate the x-term first: what does -2x have to beat after the 6 moves?",
      "-2x ≥ -4. Now the divisor is negative - the symbol's fate is decided here. The final symbol then fixes the dot type.",
      "Divide -4 by -2 with the reversal applied; read the graph (dot, direction) off the final symbol, and package the same set in braces with the real-number family.",
    ],
    wrongFeedback:
      "Isolate: 6 - 2x ≥ 2 gives -2x ≥ -4; dividing by -2 reverses the symbol: x ≤ 2. The ≥-turned-≤ symbol includes its boundary (closed circle at 2) and points left; in set-builder: {x | x ≤ 2, x ∈ R}. Check: x = 2 gives 2 ≥ 2 ✓; x = 3 gives 0 ≥ 2, false.",
  },
];

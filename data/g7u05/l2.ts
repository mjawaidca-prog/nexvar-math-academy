// Lesson G7U05 L2 - transcribed from curriculum/content/G7U05-L2-equivalent-linear-relations.md
import type { PracticeItem } from "../u04";

export const G7U05L2_GOAL =
  "I can tell whether two linear relations are equivalent - they give the same value for every input - and I can prove it with values, not by how the relations look.";

export const G7U05L2_VOCAB = [
  { term: "Equivalent relations", def: "two relations that produce the same value for every input (e.g. 2n + 3 and 3 + 2n)." },
  { term: "Expression", def: "a mathematical phrase built from numbers, variables and operations, with no equals sign (e.g. 5n + 2)." },
  { term: "Substitute", def: "replace the variable in an expression with a number to find its value at that input." },
  { term: "Constant", def: "the part of a relation that does not change as the input changes (the start value, e.g. the +10 in 5w + 10)." },
];

export const G7U05L2_TEACHING = {
  workedExample:
    "A counter pattern: Figure 1 has 5 counters, Figure 2 has 7, Figure 3 has 9. Writer 1 uses L1's method - growth 2, test the constant: c = 2n + 3. Writer 2 describes the build: \"3 counters sit in the middle, and each figure adds a pair of 2\": c = 3 + 2n. Step 1: They LOOK different. Looks prove nothing - substitute. Step 2: Substitute n = 1, 2, 3 into both: 2n + 3 gives 5, 7, 9. 3 + 2n gives 5, 7, 9. Step 3: Same values at every tested input, and the reason is real: addition can be done in either order, so 2n + 3 and 3 + 2n are the same expression written two ways. Say it plainly: equivalent relations are two descriptions of ONE pattern. To prove equivalence, substitute the same inputs into both and compare - at least two inputs, because one matching value can be luck.",
  selfExplanation: {
    prompt: "Why does matching at ONE input not prove two relations are equivalent?",
    choices: [
      "Two different relations can agree at a single input by accident; equivalence means agreeing at EVERY input",
      "Because you must always use n = 1",
    ],
    answer: "Two different relations can agree at a single input by accident; equivalence means agreeing at EVERY input",
  },
  paired: "Is 4n + 1 equivalent to 1 + 4n? Substitute n = 1 and n = 2 into both. -> Yes: both give 5 at n = 1 and 9 at n = 2.",
  faded:
    "\"6n + 2 is equivalent to 2 + ___\" -> 6n",
};

export const G7U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Deshawn starts with $3 in his jar and adds $2 each week, so after w weeks he has 3 + 2w dollars. Maya writes the relation A = 2w + 3 for the same jar. What value does each writing give at w = 4, and are the two writings equivalent?",
    answer: "Both give $11; yes, they are equivalent",
    accept: ["Both give 11; yes, equivalent", "11; yes", "Both give $11 and yes"],
    hints: [
      "Substitute w = 4 into both writings, carefully.",
      "3 + 2(4) = 3 + 8 = 11. 2(4) + 3 = 8 + 3 = 11.",
      "Same value - and since the two expressions are the same parts added in a different order, they agree at every w. Equivalent.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Relation P is a = 4n + 2. Relation Q is a = 2 + 4n. Are they equivalent? Show the values at n = 1 and n = 3 for both.",
    answer: "Yes. At n = 1 both give 6; at n = 3 both give 14",
    accept: ["Yes; 6 and 14", "Yes - both give 6 at n = 1 and 14 at n = 3"],
    hints: [
      "What operation lets you compare two relations honestly?",
      "Substitute: P at n = 1: 4 + 2 = 6; Q at n = 1: 2 + 4 = 6. Repeat at n = 3: 14 and 14.",
      "Same values - the expressions are the same parts in a different order, so they are equivalent.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which expression is equivalent to 3 + 5n?",
    choices: ["5n + 3", "8n", "3 x 5n", "5 + 3n"], answer: "5n + 3",
    hints: [
      "Substitute n = 2 into the original: 3 + 10 = 13. Which options also give 13?",
      "A gives 13. B gives 16, C gives 30, D gives 11.",
      "Only A matches - it is the same parts, added in the other order.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A pattern has 7 counters in Figure 1, 12 in Figure 2, 17 in Figure 3. Ben writes c = 5n + 2 and Ana writes c = 2 + 5n. Who is right?",
    answer: "Both - the two relations are equivalent, and both fit the pattern",
    accept: ["Both", "Both are right", "Both - they are equivalent"],
    hints: [
      "Instead of arguing about looks, what test settles it?",
      "Substitute n = 1, 2, 3 into Ben's: 7, 12, 17. Now Ana's: 7, 12, 17.",
      "Identical values - both are right; the relations are equivalent.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Plan A costs C = 20 + 5g dollars for g gigabytes. Plan B's table shows: 1 GB -> $25, 2 GB -> $30, 3 GB -> $35. Do the two plans cost the same for 4 GB?",
    answer: "Yes - both cost $40",
    accept: ["Yes, $40", "Yes - both $40", "Yes"],
    hints: [
      "Find Plan B's charge at 4 GB by extending its pattern, and Plan A's by substituting g = 4.",
      "Plan B grows by $5 per GB: 35 + 5 = $40 at 4 GB. Plan A: 20 + 5(4) = $40.",
      "Same cost: $40. The plans are equivalent.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which table of values belongs to the relation y = 3x + 1?",
    choices: [
      "x: 1, 2, 3 -> y: 4, 8, 12",
      "x: 1, 2, 3 -> y: 4, 7, 10",
      "x: 1, 2, 3 -> y: 3, 6, 9",
      "x: 1, 2, 3 -> y: 5, 8, 11",
    ],
    answer: "x: 1, 2, 3 -> y: 4, 7, 10",
    hints: [
      "Substitute x = 1 into y = 3x + 1. Which tables even start with that value?",
      "y = 4 at x = 1 - tables A and B survive. Now test x = 2: the relation gives 7.",
      "Table B (4, 7, 10) matches at every x. Table A is y = 4x - a different relation.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A pattern rule says \"start at 4 and add 6 each term,\" giving 4, 10, 16, ... for terms 1, 2, 3. One student writes v = 6n - 2; another writes v = 4 + 6(n - 1). Evaluate both at n = 5 and state whether they are equivalent.",
    answer: "Both give 28 at n = 5, and yes - they are equivalent",
    accept: ["28; yes", "Both give 28; yes, equivalent"],
    hints: [
      "Substitute n = 5 into each writing, watching the brackets in the second one.",
      "6(5) - 2 = 28. 4 + 6(5 - 1) = 4 + 24 = 28.",
      "Same value - and checking n = 1 to 4 gives 4, 10, 16, 22 both ways, so the writings are equivalent descriptions of one pattern.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya says 2n + 6 and 2(n + 6) are equivalent \"because the same numbers are in both.\" Find her mistake, and prove with a substituted value that the two expressions are NOT equivalent. What does 2(n + 6) actually simplify to?",
    answer: "Not equivalent: 2(n + 6) = 2n + 12; at n = 1, 2n + 6 gives 8 but 2(n + 6) gives 14",
    accept: ["2(n + 6) simplifies to 2n + 12, not 2n + 6 - at n = 1 they give 14 and 8", "Not equivalent - 2n + 12"],
    hints: [
      "\"Same numbers\" is about looks. What test proves or disproves equivalence?",
      "Substitute n = 1 into both and compare.",
      "2(1) + 6 = 8; 2(1 + 6) = 2 x 7 = 14. Different values - not equivalent. Doubling everything inside the brackets gives 2n + 12.",
    ],
    wrongFeedback:
      "2(n + 6) doubles everything inside the brackets: it is 2n + 12. Brackets are instructions, not decoration.",
  },
  {
    n: 9, type: "short",
    question: "Gym A charges C = 30 + 10m dollars for m months. Gym B's table shows: Month 1 -> $40, Month 2 -> $50, Month 3 -> $60. After 6 months, do the two gyms cost the same?",
    answer: "Yes - both cost $90",
    accept: ["Yes, $90", "Yes - both $90", "Yes"],
    hints: [
      "Gym B's monthly growth is $10 and its start value is $30 (one step back from $40). Write Gym B's relation.",
      "Gym B: C = 10m + 30. At m = 6: Gym A: 30 + 60 = 90; Gym B: 60 + 30 = 90.",
      "$90 each - equivalent relations, so they agree at every month, not just month 6.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - equivalence with a decreasing pattern",
    question: "Pattern P is described in words: \"Start at 9 and subtract 2 each term,\" giving 9, 7, 5 for terms 1, 2, 3. Pattern Q has the relation v = 11 - 2n. Are P and Q equivalent? Prove it, and give the 6th term.",
    answer: "Yes, equivalent: Q gives 9, 7, 5 for n = 1, 2, 3, exactly P's terms; the 6th term is -1",
    accept: ["Yes; the 6th term is -1", "Yes, equivalent; -1", "Yes - equivalent, and the 6th term is -1"],
    hints: [
      "Write out P's terms beyond the third by continuing \"subtract 2,\" and Q's terms by substituting.",
      "P: 9, 7, 5, 3, 1, -1. Q at n = 4, 5, 6: 3, 1, -1. They match at every n.",
      "Equivalent - and the 6th term is -1 either way.",
    ],
  },
];

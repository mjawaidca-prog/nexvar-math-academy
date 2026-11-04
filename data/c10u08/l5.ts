// Lesson C10U08 L5 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08L5_GOAL =
  "I can model a real situation as a system of two linear equations (with a let statement and any domain restrictions), choose an efficient method - graphing, substitution, or elimination - and justify the choice, then state what the solution MEANS in the situation, not just its coordinates.";

export const C10U08L5_VOCAB = [
  { term: "Model", def: "a system of equations that represents a situation; the equations are the situation, translated." },
  { term: "Let statement", def: "the sentence that declares what each variable stands for, with units: \"Let v = the number of visits.\"" },
  { term: "Break-even point", def: "the solution of a cost-comparison system: the usage level where two options cost exactly the same." },
  { term: "Restriction", def: "a limit the context places on a variable (e.g. gigabytes >= 0, tickets are whole numbers); a mathematical solution outside the restriction is not an answer to the problem." },
];

export const C10U08L5_TEACHING = {
  workedExample:
    "Two gyms, with C the total cost in dollars for v visits: Gym A: C = 30 + 8v (a $30 sign-up fee, then $8 per visit). Gym B: C = 10v + 10 (a $10 sign-up fee, then $10 per visit). Step 1: Both equations are already solved for C, so the efficient move is to set them equal (substitution in its simplest dress): 30 + 8v = 10v + 10. Step 2: Solve: 20 = 2v -> v = 10; then C = 30 + 8(10) = 110. Step 3: Verify: 30 + 8(10) = 110 ✓ and 10(10) + 10 = 110 ✓. Step 4: INTERPRET. (10, 110) means: at 10 visits the gyms cost the same, $110. Under 10 visits, Gym B is cheaper (lower fee); over 10 visits, Gym A is cheaper (lower per-visit rate). The coordinates are not the answer - the recommendation is. Say it plainly: in context, a solution has a first coordinate you can count and a second you can spend. Report both, plus which side of the crossing favours which option.",
  selfExplanation: {
    prompt: "Why is reporting just '(10, 110)' an incomplete answer to the gym problem?",
    choices: [
      "Because the problem asks for a decision - the point only matters once you say what each coordinate means and which gym wins on each side of it",
      "Because solutions must always be written as fractions",
    ],
    answer: "Because the problem asks for a decision - the point only matters once you say what each coordinate means and which gym wins on each side of it",
  },
  paired:
    "Two phone plans: Plan P: C = 25 + 3g; Plan Q: C = 15 + 5g, where g is gigabytes of data. Find the break-even point and interpret it. -> 25 + 3g = 15 + 5g -> 10 = 2g -> g = 5; C = 25 + 3(5) = 40. Break-even (5, 40): at 5 GB both plans cost $40; below 5 GB, Plan Q (lower fee) is cheaper; above 5 GB, Plan P (lower per-GB rate) is cheaper. Check: 25 + 15 = 40 ✓ and 15 + 25 = 40 ✓",
  faded:
    "\"Taxi X: C = 4 + 2.5d; Taxi Y: C = 2 + 3d (d in km). Setting them equal: 4 + 2.5d = 2 + 3d gives 2 = ___d, so the trips tie at d = ___ km, costing $___.\" -> 0.5; 4; 14",
};

export const C10U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two internet plans: Plan A: C = 40 + 4g dollars for g gigabytes; Plan B: C = 64 + 2g. Find the break-even point and state what it means for a customer choosing between the plans.",
    answer: "(12, 88): at 12 GB both plans cost $88. Below 12 GB, Plan A is cheaper (lower monthly fee); above 12 GB, Plan B is cheaper (lower per-GB rate). Work: 40 + 4g = 64 + 2g -> 2g = 24 -> g = 12; C = 40 + 4(12) = 88. Verification: 40 + 4(12) = 88 ✓ and 64 + 2(12) = 88 ✓.",
    accept: ["(12, 88) - at 12 GB both cost $88", "(12, 88)"],
    hints: [
      "Both models are solved for C - the break-even is where the two expressions are equal.",
      "Set 40 + 4g equal to 64 + 2g and collect the g terms on one side.",
      "2g = 24 gives g = 12; the shared cost is 40 + 4(12) = $88.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "For the system y = 3x - 2 and 2x + y = 13, the most efficient first method, and the reason, is: (Then solve the system.)",
    choices: [
      "Substitution - one equation is already solved for y, so it drops straight into the other",
      "Elimination - the y-coefficients are opposites",
      "Graphing - because graphs are always the most precise method",
    ],
    answer: "Substitution - one equation is already solved for y, so it drops straight into the other; solution (3, 7). Work: 2x + (3x - 2) = 13 -> 5x = 15 -> x = 3; y = 3(3) - 2 = 7. Verification: 7 = 3(3) - 2 ✓ and 2(3) + 7 = 13 ✓.",
    accept: ["Substitution; (3, 7)", "(3, 7)"],
    hints: [
      "Method choice reads the system's SHAPE: is a variable isolated? Are coefficients opposite? Neither?",
      "y is sitting isolated in the first equation - that is a substitution invitation. (Elimination is wrong here: the y-coefficients are +1 and +1, not opposites. Graphing is the least precise of the three.)",
      "Substituting: 2x + (3x - 2) = 13 gives 5x = 15, so x = 3; then y = 3(3) - 2 = 7.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A bakery sells muffins for $3 and cookies for $2. One morning it sells 50 items for a total of $126. Model the situation as a system (with a let statement) and solve it.",
    answer: "Let m = muffins sold, c = cookies sold. System: m + c = 50 and 3m + 2c = 126. Work: scale the count equation by -2 -> -2m - 2c = -100; add -> m = 26; c = 50 - 26 = 24. The bakery sold 26 muffins and 24 cookies. Verification: 26 + 24 = 50 ✓ and 3(26) + 2(24) = 78 + 48 = 126 ✓.",
    accept: ["26 muffins and 24 cookies", "m = 26, c = 24"],
    hints: [
      "Two unknowns, two facts: how many items, and how much money. Write one equation per fact.",
      "Elimination fits: scale the count equation so the c-terms oppose the money equation's 2c.",
      "Scaling m + c = 50 by -2 and adding gives m = 126 - 100 = 26; then c = 50 - 26 = 24.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve x = y + 4 and 2x - y = 11 with the method the system's shape invites, and verify.",
    answer: "Substitution (x is already isolated): 2(y + 4) - y = 11 -> y + 8 = 11 -> y = 3; x = 3 + 4 = 7. Solution (7, 3). Verification: 7 = 3 + 4 ✓ and 2(7) - 3 = 11 ✓.",
    accept: ["(7, 3)", "x = 7, y = 3"],
    hints: [
      "The first equation is a substitution gift - use it rather than rearranging anything.",
      "Replace x with (y + 4) in the second equation: 2(y + 4) - y = 11. Expand the bracket.",
      "y + 8 = 11 gives y = 3; then x = y + 4 = 7.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Printer 1 costs $120 to buy plus $0.05 per page: C = 120 + 0.05p. Printer 2 costs $60 plus $0.09 per page: C = 60 + 0.09p. At how many pages do the total costs tie, and what does the tie mean for someone printing more than that?",
    answer: "(1500, 195): the costs tie at 1500 pages, $195 each. Beyond 1500 pages, Printer 1 is cheaper overall (its higher purchase price is repaid by the lower per-page cost). Work: 120 + 0.05p = 60 + 0.09p -> 60 = 0.04p -> p = 1500; C = 120 + 0.05(1500) = 195. Verification: 120 + 75 = 195 ✓ and 60 + 135 = 195 ✓.",
    accept: ["(1500, 195) - tie at 1500 pages, $195", "(1500, 195)"],
    hints: [
      "\"Tie\" means equal total cost - set the two C expressions equal.",
      "Collect the p terms: 0.05p on one side, 0.09p on the other; the constants differ by 60.",
      "60 = 0.04p gives p = 1500 pages; the tied cost is 120 + 0.05(1500) = $195.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve 2x + 3y = 21 and 2x - 3y = 3 with the method the system's shape invites, and verify.",
    answer: "Elimination (y-coefficients are opposites, +3 and -3): add -> 4x = 24 -> x = 6; 2(6) + 3y = 21 -> 3y = 9 -> y = 3. Solution (6, 3). Verification: 2(6) + 3(3) = 21 ✓ and 2(6) - 3(3) = 3 ✓.",
    accept: ["(6, 3)", "x = 6, y = 3"],
    hints: [
      "Scan the columns before solving: one column is already dressed for cancellation.",
      "+3y and -3y cancel on addition - no scaling, no isolating. Add the equations.",
      "4x = 24 gives x = 6; then 12 + 3y = 21 gives y = 3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Service S charges a flat $14 per month: C = 14. Service T charges $8 per month plus $1.50 per movie: C = 8 + 1.5m. Treating these as a system, at how many movies do the services cost the same, and what is that cost?",
    answer: "(4, 14): at 4 movies, Service T costs 8 + 1.5(4) = $14 - the same as Service S's flat fee. Work: 8 + 1.5m = 14 -> 1.5m = 6 -> m = 4. Verification: C = 14 ✓ and 8 + 1.5(4) = 14 ✓.",
    accept: ["(4, 14) - 4 movies, $14", "(4, 14)"],
    hints: [
      "One model is a constant - its graph is a horizontal line, and the system still solves the same way: where does the other model reach 14?",
      "Set 8 + 1.5m equal to 14 and undo: subtract 8 first.",
      "1.5m = 6 gives m = 4 movies; the shared cost is $14.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Two data plans: Plan A: C = 5g + 55; Plan B: C = 2g + 46, for g gigabytes. Jae sets the expressions equal, solves, and reports: \"The plans break even at g = -3, where both cost $40.\" His algebra is correct. Find his error and give the correct conclusion for a customer.",
    answer: "Jae ignored the restriction: gigabytes cannot be negative (g >= 0), so the intersection at g = -3 is outside the problem's world. Worse for Plan A: at g = 0, Plan B is already cheaper ($46 < $55) AND Plan B's per-GB rate is lower ($2 < $5), so Plan B stays cheaper at every realistic usage. Correct conclusion: the plans never break even for an actual customer - Plan B is always the cheaper plan. (Jae should also have stated the restriction when modelling.)",
    accept: ["g = -3 violates g >= 0; Plan B is always cheaper", "The plans never break even - Plan B is always cheaper"],
    hints: [
      "Verify Jae's algebra first - is (-3, 40) really on both lines? (5(-3) + 55 = 40 ✓ and 2(-3) + 46 = 40 ✓.) So the error is not in the solving. Where else can it live?",
      "Look at the first coordinate: g = -3. What does g count, and can it be negative?",
      "With g >= 0, the crossing never happens in the real situation; compare the plans at g = 0 ($46 vs $55) and compare their rates ($2 vs $5) - Plan B is cheaper now and never falls behind.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A jar holds 25 coins, all quarters and dimes, worth $4.60 in total. Model the jar as a system and solve it. (The faded completion in Chunk B started this model.)",
    answer: "System: q + d = 25 and 0.25q + 0.10d = 4.60. Work: multiply the money equation by 100 -> 25q + 10d = 460, i.e. 5q + 2d = 92; scale the count equation by -2 -> -2q - 2d = -50; add -> 3q = 42 -> q = 14; d = 25 - 14 = 11. The jar holds 14 quarters and 11 dimes. Verification: 14 + 11 = 25 ✓ and 0.25(14) + 0.10(11) = 3.50 + 1.10 = 4.60 ✓.",
    accept: ["14 quarters and 11 dimes", "q = 14, d = 11"],
    hints: [
      "Decimals in a system are legal but clumsy - clearing them (x100 on the money equation) is a scaling move, and scaling is always legal.",
      "After clearing and simplifying, eliminate d: scale the count equation so its d-term opposes +2d.",
      "The elimination leaves 3q = 42, so q = 14 quarters; then d = 25 - 14 = 11.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A theatre sells adult tickets for $14 and child tickets for $9. For one show, 200 tickets were sold and the revenue was $2205. (a) Model the situation with a let statement and a system. (b) Solve it with an efficient method, justifying your choice in one sentence. (c) Verify the solution in both original equations. (d) State the answer in context.",
    answer: "(a) Let a = adult tickets, c = child tickets (both >= 0, whole). System: a + c = 200 and 14a + 9c = 2205. (b) Elimination: the count equation scales cleanly - scale it by -9 -> -9a - 9c = -1800; add -> 5a = 405 -> a = 81; c = 200 - 81 = 119. (c) Verification: 81 + 119 = 200 ✓ and 14(81) + 9(119) = 1134 + 1071 = 2205 ✓. (d) The show sold 81 adult tickets and 119 child tickets.",
    accept: ["81 adult tickets and 119 child tickets", "a = 81, c = 119"],
    hints: [
      "Two facts (how many tickets; how much money) become two equations. Decide the method by the system's shape: nothing is isolated, but one equation has all-1 coefficients - a scaling invitation.",
      "Scale a + c = 200 by -9 so the c-terms cancel against 9c; add the equations.",
      "5a = 2205 - 1800 = 405, so a = 81 adult tickets; then c = 200 - 81 = 119.",
    ],
  },
];

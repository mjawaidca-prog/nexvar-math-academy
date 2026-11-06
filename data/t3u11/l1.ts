// Lesson T3U11 L1 - transcribed from curriculum/content/T3U11-spatial-puzzles.md
import type { PracticeItem } from "../u04";

export const T3U11L1_GOAL =
  "I can attack a spatial puzzle with a named strategy instead of random moves: simplify the problem (solve the smaller version first), look for a pattern, work backward from the finished state, make a systematic list, or draw/model the position. I can verify a claimed solution by tracing it step by step, and I can use area counting to prove a tiling is possible or impossible before touching a single piece.";

export const T3U11L1_VOCAB = [
  { term: "Strategy", def: "a named, repeatable plan for solving (e.g., \"work backward\"), as opposed to trying moves at random." },
  { term: "Simplify the problem", def: "solve a smaller or easier version first (fewer discs, smaller board) and let it teach you the full version." },
  { term: "Work backward", def: "start from the finished state and ask what the position just before it must have looked like." },
  { term: "Pattern", def: "a regularity in results (1, 3, 7, 15, ...) that lets you predict the next case without redoing all the work." },
];

export const T3U11L1_TEACHING = {
  workedExample:
    "The puzzle: three discs - Small, Medium, Large - are stacked on the Start peg, largest at the bottom. Move the whole tower to the Target peg. Rules: move one disc at a time, and never place a larger disc on a smaller one. The Spare peg may be used. Simplify first - solve the 2-disc version (Small and Large only, Start -> Target): 1) Small -> Spare. 2) Large -> Target. 3) Small -> Target, on top of Large. Three moves, and the tower stands on Target. Now the 3-disc version: work backward from the finish. The LAST move puts Large onto Target, and Large can only move when nothing sits on it and Target is clear for it - so just before that move, Small and Medium must both be stacked on the single remaining peg (Spare). Getting that 2-disc tower onto Spare is exactly the smaller problem, solved the same way. The full optimal solution: 1) Small -> Target. 2) Medium -> Spare. 3) Small -> Spare (onto Medium). 4) Large -> Target. 5) Small -> Start. 6) Medium -> Target (onto Large). 7) Small -> Target (onto Medium). Seven moves. Look for the pattern: minimum moves: 1 disc -> 1; 2 discs -> 3; 3 discs -> 7. Each step: double the previous count and add 1 (1 x 2 + 1 = 3; 3 x 2 + 1 = 7), so 4 discs need 7 x 2 + 1 = 15 moves. Say it plainly: the winning move in hard puzzles is usually made BEFORE the puzzle - shrink it, solve the small one, and let the pattern carry you up.",
  selfExplanation: {
    prompt: "Solving the 2-disc version first is the strategy called 'simplify the problem' because...",
    choices: [
      "The smaller version has the same rules and structure, so its solution becomes the moving parts of the bigger solution",
      "Because the 2-disc version uses different moving rules from the 3-disc version",
      "Because the bigger puzzle's rules change once the small one is solved",
    ],
    answer: "The smaller version has the same rules and structure, so its solution becomes the moving parts of the bigger solution",
  },
  paired: "In the 7-move solution above, which disc moves on move 6, and where does it land? -> Medium - onto Large on the Target peg",
  faded:
    "\"Minimum moves: 1 disc -> 1, 2 discs -> 3, 3 discs -> 7. Each added disc ___ the previous minimum and adds ___.\" -> Doubles; 1",
};

export const T3U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the minimum 2-disc Towers of Hanoi solution, how many times does the Small disc move?",
    choices: ["1", "2", "3", "4"], answer: "2",
    hints: ["Replay the 2-disc solution: Small moves off, Large moves, Small lands on top.", "Count only the moves made by the Small disc, not the total.", "Small moves first and last - that is 2 of the 3 moves."],
    wrongFeedback:
      "Replay the 2-disc solution: Small moves off Large, Large moves to Target, Small lands on top. Small moves twice - moves 1 and 3 of the 3.",
  },
  {
    n: 2, type: "short",
    question: "Minimum moves for 1, 2, 3 and 4 discs are 1, 3, 7 and 15. Following the pattern, what is the minimum for 6 discs?",
    answer: "63", accept: ["63 moves"],
    hints: ["How did 7 become 15, and 3 become 7? Find the rule connecting neighbours.", "Each value is the previous value doubled, plus 1. You will need the rule twice.", "First get 5 discs: 15 x 2 + 1 = 31. Then apply the rule once more to 31."],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Discs", "Minimum moves"],
      columns: [{ top: "1", bottom: "1" }, { top: "2", bottom: "3" }, { top: "3", bottom: "7" }, { top: "4", bottom: "15" }, { top: "6", bottom: "?" }],
      highlightCol: 4,
      caption: "The pattern so far: 1 disc takes 1 move, 2 discs take 3 moves, 3 discs take 7 moves, and 4 discs take 15 moves. The highlighted column asks the minimum for 6 discs — find the rule that links each count to the one before it, and apply it twice.",
    },
    wrongFeedback:
      "The rule is double-and-add-1: 15 x 2 + 1 = 31 for 5 discs, then 31 x 2 + 1 = 63 for 6 discs. Apply the rule once per added disc.",
  },
  {
    n: 3, type: "short",
    question: "Work backward: in the 4-disc puzzle, the last move places the largest disc onto the Target peg. Just before that move, where must the other three discs be?",
    answer: "Stacked together as a tower of three on the Spare peg, largest of the three at the bottom and smallest on top",
    accept: ["Stacked together as a tower of three on the Spare peg (largest of the three at the bottom, smallest on top)", "All three on the Spare peg, stacked largest to smallest"],
    hints: ["The largest disc can move only when nothing sits on it AND its destination is clear. What does that force on the other three discs?", "All three must sit on the single peg that is neither Start nor Target - stacked legally, larger under smaller.", "Name the peg and the stacking order the backward step forces."],
    wrongFeedback:
      "Before the largest disc can move, nothing may sit on it and its landing peg must be clear - so all three smaller discs must be stacked as one legal tower on the single remaining peg, the Spare.",
  },
  {
    n: 4, type: "mc",
    question: "To solve the 4-disc Towers of Hanoi, Jax first completely solves the 2-disc and 3-disc versions. Which strategy is Jax using?",
    choices: ["Guess and check", "Simplify the original problem", "Eliminate possibilities", "Work backward"],
    answer: "Simplify the original problem",
    hints: [
      "What did Jax change about the problem before attacking the full version?",
      "He shrank it - same rules, fewer discs - and used the small solutions as building blocks.",
      "Shrinking a problem to a same-structure smaller case is the named strategy here.",
    ],
    wrongFeedback:
      "Jax shrinks the problem first and lets the small solutions supply the moving parts - that is simplifying the original problem, not working backward or guessing.",
  },
  {
    n: 5, type: "short",
    question: "A tangram square has area 32 cm2. Each large triangle is 1/4 of the whole square. What is the area of one large triangle?",
    answer: "8 cm2", accept: ["8 cm²", "8"],
    hints: [
      "\"1/4 of the whole\" - what operation finds a quarter of 32?",
      "A quarter means divide the whole into 4 equal parts and take one.",
      "Divide the whole area by 4.",
    ],
    visual: {
      kind: "fraction",
      bars: [{ label: "1/4 of the tangram square", parts: 4, shaded: 1 }],
      caption: "The whole bar is the tangram square, in 4 equal parts. One shaded part is one large triangle — the question gives the whole square's area as 32 square centimetres, so find the value of one part.",
    },
    wrongFeedback:
      "One large triangle is 1/4 of the whole square: 32 / 4 = 8 cm2.",
  },
  {
    n: 6, type: "short",
    question: "A board of 60 unit squares is to be tiled exactly by pentominoes, with no overlaps or gaps. How many pentominoes are needed?",
    answer: "12", accept: ["12 pentominoes"],
    hints: [
      "Each pentomino covers how many unit squares?",
      "The count of pieces is the board's total squares divided by one piece's coverage.",
      "Divide 60 by the squares in one pentomino.",
    ],
    visual: {
      kind: "array",
      layout: "grid", rows: 6, cols: 10, cell: "tile",
      caption: "The board as unit squares: 6 rows of 10 squares, 60 squares in all. Each pentomino covers 5 squares — grouping the board's squares into lots of 5 is your count to make.",
    },
    wrongFeedback:
      "Each pentomino covers 5 unit squares, so the count is 60 / 5 = 12 pentominoes.",
  },
  {
    n: 7, type: "short",
    question: "A 3-disc solution must finish with the tower on the SPARE peg. Its first moves are: 1) Small -> Spare. 2) Medium -> Target. Which disc moves third, and where does it go?",
    answer: "The Small disc moves onto the Medium disc on the Target peg",
    accept: ["Small -> Target, onto Medium", "Small onto Medium on the Target peg"],
    hints: ["After move 2, Large is still on Start, covered by nothing. What must be true before Large can move to Spare?", "Small and Medium must be stacked together on the one peg that is neither Start nor Spare.", "The disc that moved to Spare on move 1 relocates onto the disc now on Target."],
    wrongFeedback:
      "Small and Medium must end up stacked together on the peg that is neither Start nor Spare - the Target peg - before Large can move. So move 3 takes Small from Spare onto Medium on Target.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ren claims to solve the 3-disc puzzle in 6 moves: 1) Small -> Target. 2) Medium -> Spare. 3) Small -> Spare (onto Medium). 4) Large -> Target. 5) Small -> Start. 6) Medium -> Target (onto Large). \"Done in 6!\" Find Ren's error.",
    answer: "Small is left on Start; 7 moves are needed",
    accept: ["Small is left on Start; 7 moves are needed", "The tower is not complete: Small is still on the Start peg - a 7th move is needed, and the minimum is 7", "The tower is not complete after move 6: the Small disc is still sitting alone on the Start peg. Medium landing on Large (move 6) is legal, but a seventh move - Small -> Target, onto Medium - is required. The minimum is 7 moves; Ren's list stops one move early."],
    hints: [
      "Don't count moves - trace POSITIONS. After move 6, write down where each disc sits.",
      "Large and Medium are on Target, but which peg holds Small? It was sent to Start on move 5 and never moved again.",
      "A solution claim is verified by the final position of EVERY piece; find the disc that isn't home.",
    ],
    wrongFeedback:
      "Count what is left, not just what landed: after move 6 the Small disc is still alone on the Start peg, so the tower is NOT complete. One more move (Small -> Target) finishes it - the minimum for 3 discs is 7 moves.",
  },
  {
    n: 9, type: "short",
    question: "In a tangram set, the square piece covers 1/8 of the whole figure and each small triangle covers 1/16. How many small triangles cover the same area as the square piece?",
    answer: "2", accept: ["2 small triangles"],
    hints: [
      "Compare the fractions with a common denominator: write 1/8 in sixteenths.",
      "1/8 = 2/16, and each small triangle is 1/16.",
      "Count how many 1/16 pieces make 2/16.",
    ],
    visual: {
      kind: "fraction",
      bars: [{ label: "1/8 of the whole — the square piece", parts: 8, shaded: 1 }, { label: "1/16 of the whole — one small triangle", parts: 16, shaded: 1 }],
      caption: "Two pieces measured against the same whole figure: the top bar shows the square piece as 1 of 8 equal parts, and the bottom bar shows one small triangle as 1 of 16 equal parts. Compare the two shaded parts to decide how many small triangles match the square piece.",
    },
    wrongFeedback:
      "The square piece (1/8) is worth two small triangles (2 x 1/16 = 1/8), so 2 small triangles cover the same area.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A 3 x 5 rectangle (15 unit squares) is to be tiled by pentominoes with no overlaps or gaps. (a) How many pentominoes are needed? (b) A classmate insists 4 pentominoes can tile it \"if they're placed cleverly.\" Explain why that is impossible.",
    answer: "(a) 3 (b) Impossible - 4 pentominoes cover 20 unit squares, not 15",
    accept: ["3; impossible, 20 is not equal to 15", "(a) 3 (b) 20 squares cannot fit 15", "(a) 3 (15 / 5). (b) Four pentominoes cover 4 x 5 = 20 unit squares, but the rectangle only has 15. Placement cannot change the total area the pieces cover - 20 is not 15, so no arrangement, however clever, can tile it exactly."],
    hints: [
      "(a) Divide the board's squares by one piece's squares. (b) Compare the total coverage of 4 pieces with the board's area - can rearranging pieces change a total?",
      "(b) Totals are invariant under rearrangement: 4 pieces always cover 20 squares, and the board holds 15.",
      "(a) 15 grouped by 5s. (b) Set the two totals side by side: the mismatch itself is the proof.",
    ],
    visual: {
      kind: "array",
      layout: "grid", rows: 3, cols: 5, cell: "tile",
      caption: "The rectangle as unit squares: 3 rows of 5 squares, 15 squares in all. Each pentomino covers 5 squares — the counts in this question are decided by these totals, not by how cleverly pieces are placed.",
    },
    wrongFeedback:
      "(a) Area decides: 15 unit squares / 5 squares per pentomino = 3 pentominoes. (b) Impossible - 4 pentominoes always cover 4 x 5 = 20 unit squares, and 20 cannot equal the rectangle's 15, however the pieces are placed.",
  },
];

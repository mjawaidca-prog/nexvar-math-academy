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
      "Smaller puzzles are worth fewer marks",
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
    question: "The minimum number of moves to solve Towers of Hanoi with 2 discs is:",
    choices: ["2", "3", "4", "7"], answer: "3",
    hints: [
      "Replay the worked example: Small moves off, Large moves, Small lands on top. How many moves was that?",
      "The small disc must move twice (off, then on) and the large disc once, with no wasted moves.",
      "Count the moves in the minimal sequence: small, large, small.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Minimum moves for 1, 2 and 3 discs are 1, 3 and 7. Following the pattern, what is the minimum for 4 discs?",
    answer: "15", accept: ["15 moves"],
    hints: [
      "How did 3 become 7, and 1 become 3? Find the rule connecting neighbours.",
      "Each value is the previous value doubled, plus 1.",
      "Apply the double-and-add-1 step to the 3-disc count, 7.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Work backward: in the 3-disc puzzle, the last move places Large onto the Target peg. Just before that move, where must Small and Medium be?",
    answer: "Stacked together on the Spare peg, Medium on the bottom and Small on top",
    accept: ["Stacked together as a tower of two on the Spare peg (Medium on the bottom, Small on top)", "Both on the Spare peg, Medium under Small"],
    hints: [
      "Large can move only when nothing is on top of it AND its destination is ready. What does that force on the other two discs?",
      "Both must sit on the single peg that is neither Start nor Target - and stacked legally, larger under smaller.",
      "Name the peg and the stacking order the backward step forces.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "Optimal 3-disc solution, first moves: 1) Small -> Target. 2) Medium -> Spare. Which disc moves third, and where does it go?",
    answer: "The Small disc moves onto the Medium disc on the Spare peg",
    accept: ["Small -> Spare, onto Medium", "Small onto Medium on the Spare peg"],
    hints: [
      "After move 2, which disc is free to move and would continue building the tower on Spare?",
      "Large is still covered by nothing but moving it now strands the tower; the small disc shuttles onto Medium to free Large. Check the worked solution's move 3.",
      "The disc that just moved to Target relocates onto the disc on Spare.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ren claims to solve the 3-disc puzzle in 6 moves: 1) Small -> Target. 2) Medium -> Spare. 3) Small -> Spare (onto Medium). 4) Large -> Target. 5) Small -> Start. 6) Medium -> Target (onto Large). \"Done in 6!\" Find Ren's error.",
    answer: "The tower is not complete: Small is still on the Start peg - a 7th move is needed, and the minimum is 7",
    accept: ["The tower is not complete after move 6: the Small disc is still sitting alone on the Start peg. Medium landing on Large (move 6) is legal, but a seventh move - Small -> Target, onto Medium - is required. The minimum is 7 moves; Ren's list stops one move early.", "Small is left on Start; 7 moves are needed"],
    hints: [
      "Don't count moves - trace POSITIONS. After move 6, write down where each disc sits.",
      "Large and Medium are on Target, but which peg holds Small? It was sent to Start on move 5 and never moved again.",
      "A solution claim is verified by the final position of EVERY piece; find the disc that isn't home.",
    ],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A 3 x 5 rectangle (15 unit squares) is to be tiled by pentominoes with no overlaps or gaps. (a) How many pentominoes are needed? (b) A classmate insists 4 pentominoes can tile it \"if they're placed cleverly.\" Explain why that is impossible.",
    answer: "(a) 3 (b) Impossible - 4 pentominoes cover 20 unit squares, but the rectangle has only 15, and placement cannot change the total area covered",
    accept: ["(a) 3 (15 / 5). (b) Four pentominoes cover 4 x 5 = 20 unit squares, but the rectangle only has 15. Placement cannot change the total area the pieces cover - 20 is not 15, so no arrangement, however clever, can tile it exactly.", "3; impossible, 20 is not equal to 15"],
    hints: [
      "(a) Divide the board's squares by one piece's squares. (b) Compare the total coverage of 4 pieces with the board's area - can rearranging pieces change a total?",
      "(b) Totals are invariant under rearrangement: 4 pieces always cover 20 squares, and the board holds 15.",
      "(a) 15 grouped by 5s. (b) Set the two totals side by side: the mismatch itself is the proof.",
    ],
  },
];

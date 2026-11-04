// Lesson T3U11 L2 - transcribed from curriculum/content/T3U11-spatial-puzzles.md
import type { PracticeItem } from "../u04";

export const T3U11L2_GOAL =
  "I can audit someone else's puzzle work like a referee: verify a claimed solution move by move, find illegal moves and impossible claims, and explain the error precisely. I can also design a fair variation of a puzzle - changing exactly one rule, piece or goal - and describe the strategy the variation calls for, including predicting its new solution counts.";

export const T3U11L2_VOCAB = [
  { term: "Variation", def: "a new version of a puzzle made by changing exactly one thing: a rule, a piece, or the goal - everything else stays the same." },
  { term: "Eliminate possibilities", def: "ruling out options with reasons (e.g., an area mismatch) so the surviving options are the only ones worth trying." },
  { term: "Systematic list", def: "writing out options or moves in a complete, ordered way so nothing is tried twice and nothing is skipped." },
  { term: "Verify", def: "to check a claim against the rules and the final position, step by step, rather than trusting it." },
];

export const T3U11L2_TEACHING = {
  workedExample:
    "Worked example 1 - the count catches it: a claimed tiling covers a 6 x 4 board (24 unit squares) \"using 5 pentominoes.\" Count first: 5 pentominoes cover 5 x 5 = 25 squares, which is not 24. The claim is dead before a single placement is examined - eliminate it and move on. Worked example 2 - the illegal move: a Hanoi move list contains \"...4) Large -> Spare, landing on Small.\" Illegal: a larger disc may never sit on a smaller one. One illegal move invalidates the whole claimed solution, wherever it occurs. Worked example 3 - the piece that must flip: the tangram parallelogram is the one piece whose mirror image cannot be matched by rotating it in the plane - its slant leans the \"wrong\" way. In several silhouettes it fits only when flipped OVER (turned out of the plane). A solver who only rotates it will wrongly conclude the silhouette is impossible. Say it plainly: refereeing is a skill with an order - count the totals, check every move's legality, and only then judge the placements.",
  selfExplanation: {
    prompt: "The counting check is run FIRST because...",
    choices: [
      "It can kill an impossible claim using arithmetic alone, before any time is spent tracing placements",
      "Counting is easier than thinking",
    ],
    answer: "It can kill an impossible claim using arithmetic alone, before any time is spent tracing placements",
  },
  paired: "A claim: tile a 3 x 6 board (18 squares) with pentominoes. Verdict, with reason? -> Impossible - 18 is not a multiple of 5, so no whole number of 5-square pieces can cover it exactly",
  faded:
    "\"To audit a claimed solution: 1) check the ___ totals; 2) check every move is ___; 3) trace the ___ position of every piece.\" -> Area/count; legal; final",
};

export const T3U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A claimed pentomino tiling of a 5 x 4 board uses 5 pentominoes. Without examining any placement, you know the claim is wrong because:",
    choices: ["5 pentominoes cover 25 unit squares, but the board has only 20", "Pentominoes can never tile rectangles", "Odd numbers of pieces are not allowed", "The board is too small to see properly"],
    answer: "5 pentominoes cover 25 unit squares, but the board has only 20",
    hints: [
      "Run the counting check: what do the pieces cover, and what does the board hold?",
      "Pieces: 5 x 5 squares. Board: 5 x 4 squares. Compare the two totals.",
      "One total exceeds the other by 5 squares - name the mismatch.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A 6 x 5 board (30 unit squares) has 5 squares blocked off. How many squares remain, and does the area check allow an exact pentomino tiling of the rest?",
    answer: "25 squares remain, and yes - 25 / 5 = 5, so the area check passes: exactly 5 pentominoes' worth",
    accept: ["25 squares remain (30 - 5), and 25 / 5 = 5, so the area check passes: exactly 5 pentominoes' worth - area permits it (fitting is still to be shown).", "25; yes, 5 pentominoes"],
    hints: [
      "Subtract the blocked squares first - what is the new board area?",
      "Now test the new total against one piece's coverage: must divide exactly.",
      "Divide the remaining squares by 5 and read the verdict.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A move list for the 2-disc Hanoi reads: \"1) Large -> Middle peg. 2) Small -> onto Large...\" What rule is broken at move 1, before anything else goes wrong?",
    answer: "Only the top disc of a peg can be moved - Large cannot move first because Small is sitting on it; the first move must move Small",
    accept: ["The Large disc cannot move first because the Small disc is sitting ON it - only the top disc of a peg can be moved. The first move of any Hanoi solution must move the Small disc.", "Large is covered by Small; only the top disc moves"],
    hints: [
      "Picture the starting stack: which disc is on top, and which discs are free to move?",
      "Only the topmost disc on a peg is movable; the large disc starts buried under the small one.",
      "Name the rule about which disc may move from a peg.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "Which tangram piece sometimes has to be flipped over (turned out of the plane) to fit a silhouette, because no in-plane rotation matches its mirror image?",
    choices: ["Large triangle", "Square piece", "Parallelogram", "Small triangle"],
    answer: "Parallelogram",
    hints: [
      "Which piece is slanted so that its mirror image leans the opposite way?",
      "Triangles and the square look the same in a mirror; the slanted four-sided piece does not.",
      "The piece whose slant reverses in the mirror is the one that must be turned over.",
    ],
  },
  {
    n: 5, type: "short",
    question: "You design a variation: the standard 3-disc Towers of Hanoi, but with FOUR pegs, tower to finish on the last peg. State how the minimum number of moves changes compared with 3 pegs, and explain why.",
    answer: "The minimum drops from 7 to 5 - with a fourth peg, Small and Medium can wait on separate pegs while Large moves, so the moves once spent stacking and unstacking the small tower are saved",
    accept: ["The minimum drops from 7 to 5. With a fourth peg, Small and Medium can wait on separate pegs while Large moves, so the moves once spent stacking the small tower (and later unstacking it) are saved: e.g., Small -> peg 2, Medium -> peg 3, Large -> peg 4, Medium -> peg 4, Small -> peg 4.", "7 to 5, because each smaller disc waits on its own peg"],
    hints: [
      "In the 3-peg game, what must happen to Small and Medium before Large can move - and what does that cost?",
      "They must be stacked on ONE spare peg (the bottleneck). A fourth peg removes it: each waits alone.",
      "Rebuild the solution with the bottleneck gone and count the moves: Large moves once, Medium twice, Small twice.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A tangram variation uses only 5 of the 7 pieces: the two large triangles, the medium triangle, the square piece, and one small triangle. What fraction of the full square's area does this set cover?",
    answer: "13/16",
    accept: ["13/16 of the whole"],
    hints: [
      "List each piece's fraction from L1, and give them a common denominator.",
      "In sixteenths: large triangles are 4/16 each, medium and square are 2/16 each, the small triangle is 1/16.",
      "Add the five sixteenth-fractions.",
    ],
  },
  {
    n: 7, type: "short",
    question: "In Dots and Boxes, it is your turn and one box already has three of its four sides drawn. What should you do, and why?",
    answer: "Draw the fourth side and claim the box - completing a box scores it for you and earns another turn; leaving it hands the point and the extra turn to your opponent",
    accept: ["Draw the fourth side and claim the box: completing a box scores it for you and earns another turn. Leaving a three-sided box hands the point (and the extra turn) to your opponent.", "Claim the box and take the extra turn"],
    hints: [
      "A box is claimed by whoever draws its LAST side. What does a three-sided box offer the player to move?",
      "One move finishes it - and finishing a box grants a bonus turn, so the gain is the box plus momentum.",
      "Name the move and both parts of the payoff.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noor tries for ten minutes to fit the tangram parallelogram into a silhouette corner, rotating it on the table every way she can. She concludes the silhouette is impossible. Find Noor's error.",
    answer: "She never flipped the piece over - the parallelogram's mirror image cannot be matched by any in-plane rotation, so rotations alone cannot prove the silhouette impossible",
    accept: ["Noor never flipped the piece over. The parallelogram is the one tangram piece whose mirror image cannot be matched by any rotation in the plane - its slant leans the other way. Turned over, it presents the mirror slant and may fit; the silhouette is not proven impossible by rotations alone.", "She only rotated it; the parallelogram must be flipped"],
    hints: [
      "Which piece is involved, and what is special about its mirror image?",
      "Every other piece matches its mirror image by rotating; this one leans the opposite way in the mirror, so rotation can never present the needed slant.",
      "The missing move is a flip out of the plane - after that, the impossibility conclusion needs re-testing.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A variation of the 3-disc Hanoi keeps 3 pegs and the same rules, but the tower must finish on the MIDDLE peg instead of the far peg. Does the minimum number of moves change? Explain.",
    answer: "No - the minimum is still 7; the pegs are symmetric, so naming a different target peg only relabels the same solution structure",
    accept: ["No - the minimum is still 7. The three pegs are interchangeable (symmetric): renaming which peg is the target relabels the same solution structure, so the optimal move list has the same length; only the destinations written in it change.", "No, still 7 by symmetry"],
    hints: [
      "Does the puzzle's STRUCTURE change when a different peg is named the target, or only its label?",
      "The rules never mention a specific peg - Start is wherever the tower begins, and any other peg can play the Target role with the identical move pattern.",
      "Symmetry means the count is a property of the structure, not of the peg's name.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The goal: solve the 3-disc Hanoi onto the TARGET peg. A claimed solution reads: 1) Small: Start -> Middle. 2) Medium: Start -> Target. 3) Small: Middle -> Target. 4) Large: Start -> Middle. 5) Small: Target -> Start. 6) Medium: Target -> Middle. 7) Small: Start -> Middle. (a) Is every move legal? (b) Is the puzzle solved as specified?",
    answer: "(a) Yes - every move is legal (b) No - the complete tower ends on the MIDDLE peg, not the Target peg",
    accept: ["(a) Yes - every move moves the top disc of its peg and lands it on an empty peg or a larger disc. (b) No - after move 7 the complete tower stands on the MIDDLE peg, not the Target peg. The solution is a genuine 7-move solution to the wrong destination; as specified (finish on Target), the claim fails.", "(a) Yes (b) No - tower is on Middle, not Target"],
    hints: [
      "(a) Trace peg by peg: after each move, is any larger disc sitting on a smaller one? (b) Ignore the move count - where does each disc END?",
      "(a) Check the three landings onto other discs: moves 3, 6, 7. (b) The final positions are the verdict; compare them with the stated goal peg.",
      "(a) Confirm each landing is smaller-onto-larger. (b) Name the peg holding the finished tower and set it beside the goal.",
    ],
  },
];

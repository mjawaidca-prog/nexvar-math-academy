// Lesson T3U11 L2 - transcribed from curriculum/content/T3U11-spatial-puzzles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
    "Worked example 1 - the count catches it: a claimed tiling covers a 6 x 4 board (24 unit squares) \"using 5 pentominoes.\" Count first: 5 pentominoes cover 5 x 5 = 25 squares, which is not 24. The claim is dead before a single placement is examined - eliminate it and move on. Worked example 2 - the illegal move: a Hanoi move list contains \"...4) Large -> Spare, landing on Small.\" Illegal: a larger disc may never sit on a smaller one. One illegal move invalidates the whole claimed solution, wherever it occurs. Worked example 3 - the piece that must flip: the tangram parallelogram is the one piece whose mirror image cannot be matched by rotating it in the plane - its slant leans the \"wrong\" way. In several silhouettes it fits only when flipped OVER (turned out of the plane). A solver who only rotates it will wrongly conclude the silhouette is impossible. Say it plainly: refereeing is a skill with an order - count the totals, check every move's legality, and only then judge the placements. Worked example 4 - the free box: in Dots and Boxes, a box is claimed by the player who draws its FOURTH side, and claiming a box earns that player another turn. So a box standing at three sides is a gift to whoever moves next: take it, and keep the turn.",
  selfExplanation: {
    prompt: "The counting check is run FIRST because...",
    choices: [
      "It can kill an impossible claim using arithmetic alone, before any time is spent tracing placements",
      "Because tracing moves can never disprove a claim on its own",
      "Because a solution with the right count is always legal",
    ],
    answer: "It can kill an impossible claim using arithmetic alone, before any time is spent tracing placements",
  },
  paired: "A claim: tile a 3 x 6 board (18 squares) with pentominoes. Verdict, with reason? -> Impossible - 18 is not a multiple of 5, so no whole number of 5-square pieces can cover it exactly",
  faded:
    "\"To audit a claimed solution: 1) check the ___ totals; 2) check every move is ___; 3) trace the ___ position of every piece.\" -> Area/count; legal; final",
  visuals: {
    paired: {
      kind: "array",
      layout: "grid", rows: 3, cols: 6, cell: "tile",
      caption: "The claimed board as unit squares: 3 rows of 6 squares, 18 squares in all. Eighteen cannot be split into whole lots of 5, so no whole number of pentominoes can tile it exactly — the claim fails the counting check.",
    } satisfies VisualSpec,
  },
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
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 4, cell: "tile",
      caption: "The board as unit squares: 5 rows of 4 squares, 20 squares in all. Run the counting check the lesson teaches: compare what the board holds with what the claimed pieces cover, then match the mismatch to a choice.",
    },
    wrongFeedback:
      "Count before placing: 5 pentominoes always cover 5 x 5 = 25 unit squares, whatever their shapes - and 25 cannot equal the board's 20.",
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
    wrongFeedback:
      "Blocked squares leave 30 - 5 = 25 squares, and 25 / 5 = 5 exactly, so the area check passes - exactly 5 pentominoes' worth. The check allows the tiling; placement still has to work.",
  },
  {
    n: 3, type: "short",
    question: "A move list for the 2-disc Hanoi reads: \"1) Large -> Middle peg. 2) Small -> onto Large...\" What rule is broken at move 1, before anything else goes wrong?",
    answer: "Only the top disc of a peg can be moved - Large cannot move first because Small is sitting on it; the first move must move Small",
    accept: ["The Large disc cannot move first because the Small disc is sitting ON it - only the top disc of a peg can be moved. The first move of any Hanoi solution must move the Small disc.", "Large is covered by Small; only the top disc moves", "Only the top disc can move"],
    hints: [
      "Picture the starting stack: which disc is on top, and which discs are free to move?",
      "Only the topmost disc on a peg is movable; the large disc starts buried under the small one.",
      "Name the rule about which disc may move from a peg.",
    ],
    wrongFeedback:
      "Only the top disc of a peg can ever move. Small starts on top of Large, so Large cannot move first - the list is illegal from move 1.",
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
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rightTriangle", label: "Large triangle" }, { preset: "square", label: "Square piece" }, { preset: "parallelogram", label: "Parallelogram" }, { preset: "rightTriangle", label: "Small triangle" }],
      caption: "The four pieces named in the choices, in choice order: a large triangle, the square piece, a parallelogram, and a small triangle. The shapes are drawn schematically — the question is about each piece's mirror image, not its size: which one leans the opposite way in a mirror?",
    },
    wrongFeedback:
      "The parallelogram is the one tangram piece whose mirror image leans the other way - no rotation in the plane matches it, so it must be flipped over.",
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
    wrongFeedback:
      "With four pegs, Small and Medium can wait on SEPARATE pegs while Large moves once - nobody has to stack and restack them. The minimum falls from 7 to 5 moves.",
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
    visual: {
      kind: "fraction",
      bars: [{ label: "1/4 of the whole — large triangle 1", parts: 4, shaded: 1 }, { label: "1/4 of the whole — large triangle 2", parts: 4, shaded: 1 }, { label: "1/8 of the whole — medium triangle", parts: 8, shaded: 1 }, { label: "1/8 of the whole — square piece", parts: 8, shaded: 1 }, { label: "1/16 of the whole — one small triangle", parts: 16, shaded: 1 }],
      caption: "The five pieces of the variation set, each measured against the full tangram square: two large triangles at one quarter each, a medium triangle and the square piece at one eighth each, and one small triangle at one sixteenth. Add the five shaded parts — give them a common denominator first.",
    },
    wrongFeedback:
      "Add the piece fractions: the two large triangles give 2 x 4/16 = 8/16, and the medium triangle, square and small triangle give 2/16 + 2/16 + 1/16 = 5/16. Total 13/16 of the whole figure.",
  },
  {
    n: 7, type: "short",
    question: "In Dots and Boxes, it is your turn and one box already has three of its four sides drawn. What should you do, and why?",
    answer: "Draw the fourth side and claim the box - completing a box scores it for you and earns another turn; leaving it hands the point and the extra turn to your opponent",
    accept: ["Draw the fourth side and claim the box: completing a box scores it for you and earns another turn. Leaving a three-sided box hands the point (and the extra turn) to your opponent.", "Claim the box and take the extra turn", "Draw the fourth side and claim the box"],
    hints: [
      "A box is claimed by whoever draws its LAST side. What does a three-sided box offer the player to move?",
      "One move finishes it - and finishing a box grants a bonus turn, so the gain is the box plus momentum.",
      "Name the move and both parts of the payoff.",
    ],
    wrongFeedback:
      "A box is claimed by whoever draws its FOURTH side - and claiming it earns another turn. Take the free box now; leaving it hands the point, and the extra turn, to your opponent.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A claimed 3-disc solution reads: 1) Small -> Target. 2) Medium -> Spare. 3) Large -> Target. \"Solved - Large is home in 3 moves!\" Find the error in this claim.",
    answer: "Move 3 is illegal: Large would land on Small, and a larger disc may never sit on a smaller one - the claim fails at move 3",
    accept: ["Move 3 is illegal - Large lands on the Small disc already on Target, and a larger disc may never sit on a smaller one. The claimed solution is invalid from move 3.", "Large cannot land on Small; move 3 is illegal"],
    hints: ["Trace the position after each move. Who is already sitting on Target when Large tries to land there?", "Small moved to Target on move 1 and never left. Check the size order of the landing at move 3.", "A move can reach the right peg and still break the size rule - name the rule move 3 breaks."],
    wrongFeedback:
      "Trace each move's landing: after move 1, Small sits on Target. Move 3 tries to land Large on top of Small - a larger disc may never sit on a smaller one, so the claim fails at move 3, however tidy the count looks.",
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
    wrongFeedback:
      "Renaming the target peg only relabels the puzzle - the pegs are symmetric, so the minimum stays 7 moves. The count depends on the discs and pegs, not on the peg's name.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The goal: solve the 3-disc Hanoi onto the TARGET peg. A claimed solution reads: 1) Small: Start -> Middle. 2) Medium: Start -> Target. 3) Small: Middle -> Target. 4) Large: Start -> Middle. 5) Small: Target -> Start. 6) Medium: Target -> Middle. 7) Small: Start -> Middle. (a) Is every move legal? (b) Is the puzzle solved as specified?",
    answer: "(a) Yes (b) No - tower is on Middle, not Target",
    accept: ["(a) Yes (b) No - tower is on Middle, not Target", "(a) Yes - every move is legal (b) No - the complete tower ends on the MIDDLE peg, not the Target peg", "(a) Yes - every move moves the top disc of its peg and lands it on an empty peg or a larger disc. (b) No - after move 7 the complete tower stands on the MIDDLE peg, not the Target peg. The solution is a genuine 7-move solution to the wrong destination; as specified (finish on Target), the claim fails."],
    hints: [
      "(a) Trace peg by peg: after each move, is any larger disc sitting on a smaller one? (b) Ignore the move count - where does each disc END?",
      "(a) Check the three landings onto other discs: moves 3, 6, 7. (b) The final positions are the verdict; compare them with the stated goal peg.",
      "(a) Confirm each landing is smaller-onto-larger. (b) Name the peg holding the finished tower and set it beside the goal.",
    ],
    wrongFeedback:
      "(a) Yes - every move is legal: each disc lands on an empty peg or a larger disc. (b) No - trace the END position: after move 7 the complete tower stands on the MIDDLE peg, but the goal named the TARGET peg. Legal moves to the wrong destination still fail the claim.",
  },
];

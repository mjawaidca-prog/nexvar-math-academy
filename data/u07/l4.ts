// Lesson U07 L4 - transcribed from curriculum/content/U07-L4-congruence.md
import type { PracticeItem } from "../u04";
import type { U07LessonData } from "./index";

export const U07L4_GOAL =
  "I can decide whether two shapes are congruent by superimposing them - placing one exactly on the other, turning or flipping if needed - and I can explain how congruent differs from merely similar or merely equal in area.";

export const U07L4_VOCAB = [
  { term: "Congruent", def: "two shapes are congruent when they have exactly the same size and the same shape." },
  { term: "Superimpose", def: "to place one shape directly on top of another to check whether they coincide." },
  { term: "Corresponding", def: "matching in position: the side or angle of one shape that lines up with the side or angle of the other when superimposed." },
  { term: "Similar", def: "same shape but possibly different size (used only to contrast with congruent)." },
];

export const U07L4_TEACHING: U07LessonData["teaching"] = {
  workedExample:
    "Shape P is the triangle with vertices (1, 1), (4, 1), (1, 3). Shape Q is the triangle with vertices (6, 2), (9, 2), (9, 4). Are they congruent? Step 1: Measure P by grid counting. From (1, 1) to (4, 1) is 3 units; from (1, 1) to (1, 3) is 2 units; the slanted side joins (4, 1) to (1, 3). Step 2: Measure Q. From (6, 2) to (9, 2) is 3 units; from (9, 2) to (9, 4) is 2 units; the slanted side joins (6, 2) to (9, 4) - the same slant (3 across, 2 up) as P's. Step 3: Trace P, lift it, and flip it over. The flipped tracing lands exactly on Q - every side and every angle coincides. So P and Q ARE congruent. The flip was allowed: superimposing includes sliding, turning, and flipping, just like picking up a paper cut-out.",
  selfExplanation: {
    prompt: "When you superimpose two shapes to test congruence, you are allowed to...",
    choices: [
      "Slide, turn, or flip one shape, then check it lands exactly on the other",
      "Stretch one shape until it fits",
      "Measure one shape and copy its measurements onto the other",
    ],
    answer: "Slide, turn, or flip one shape, then check it lands exactly on the other",
  },
  paired:
    "Shape R is the triangle (2, 5), (6, 5), (2, 8) - legs 4 and 3. Shape S is the triangle (3, 1), (7, 1), (7, 4) - legs 4 and 3, right angle at (7, 1). Congruent to R? -> Yes - same legs (4 and 3) with the right angle, so a slide and a flip superimpose R exactly on S.",
  faded:
    "\"Two rectangles both measure 5 units by 3 units. Slide one onto the other: every side and angle coincides, so the rectangles are ___\" -> congruent",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          points: [
            [1, 7],
            [4, 9],
            [1, 9],
          ],
          label: "P",
        },
        {
          preset: "scaleneTriangle",
          points: [
            [9, 6],
            [9, 8],
            [6, 8],
          ],
          label: "Q",
        },
      ],
      sharedScale: true,
      caption: "Triangles P and Q at true relative size. P's legs run 3 across and 2 up; Q's legs run 3 across and 2 up too, with its right angle in the opposite corner — Q is P flipped. Same legs, same slant: a flipped tracing of P lands exactly on Q.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          points: [
            [2, 2],
            [6, 5],
            [2, 5],
          ],
          label: "R",
        },
        {
          preset: "scaleneTriangle",
          points: [
            [7, 6],
            [7, 9],
            [3, 9],
          ],
          label: "S",
        },
      ],
      sharedScale: true,
      caption: "Triangles R and S at true relative size: both have legs 4 and 3 with a right angle, S standing flipped against R. Slide and flip R and it covers S exactly — same size, same shape.",
    },
  },
};

export const U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Two paper triangles can be placed one on top of the other so that every edge and corner matches exactly. Are the triangles congruent? Answer Yes or No.",
    answer: "Yes",
    hints: [
      "What is the superimpose test asking?",
      "Every side coincides and every angle coincides - that is the definition in action.",
      "Exact cover means same size and same shape - Yes, congruent.",
    ],
    wrongFeedback:
      "Exact cover is the test: every edge and corner matches, so the triangles are the same size and shape - Yes, congruent.",
  },
  {
    n: 2, type: "mc",
    question: "Which pair of shapes is congruent?",
    choices: [
      "A 3 by 3 square and a 4 by 4 square",
      "A 3 by 5 rectangle and a 5 by 3 rectangle",
      "A 2 by 6 rectangle and a 3 by 4 rectangle",
      "A circle of radius 2 and a circle of radius 3",
    ],
    answer: "A 3 by 5 rectangle and a 5 by 3 rectangle",
    hints: [
      "Congruent needs the SAME two measures, in any order - turn the shape if needed.",
      "One choice is 3 by 5 turned on its side: 5 by 3. Two choices differ in size; one has different side lengths (both area 12, different shape).",
      "The 3 by 5 rectangle and the 5 by 3 rectangle - the second choice.",
    ],
    wrongFeedback:
      "Congruence needs the same two measures in any order: only the 3 by 5 and 5 by 3 rectangles match (one turned on its side). The two area-12 rectangles have different side lengths.",
  },
  {
    n: 3, type: "short",
    question:
      "A triangle has sides of length 5, 5 and 8. A second triangle has sides 8, 5 and 5. Are they congruent? Answer Yes or No, and say why in a few words.",
    answer:
      "Yes - the three side lengths are the same set (5, 5, 8), so one triangle superimposes on the other.",
    hints: [
      "Does the order the sides are listed in matter, or the set of lengths?",
      "Match longest to longest: 8 to 8, then 5 to 5 and 5 to 5.",
      "All three sides correspond - Yes.",
    ],
    wrongFeedback:
      "Order does not matter - match the sets: 5, 5, 8 against 8, 5, 5. All three sides correspond, so Yes, congruent.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: ["5", "8", "5"],
          equalSideGroups: [
            [0, 2],
          ],
          label: "sides 5, 5, 8",
        },
        {
          preset: "isoscelesTriangle",
          sideLabels: ["5", "8", "5"],
          equalSideGroups: [
            [0, 2],
          ],
          label: "sides 8, 5, 5",
        },
      ],
      caption: "Both triangles drawn from their side lists: each carries the same SET of measures — two sides of 5 (ticked equal) and one side of 8 — even though the second list names the 8 first. The order a list is read in does not change the triangle.",
    },
  },
  {
    n: 4, type: "mc",
    question:
      "Shape X is an L-shape made of 5 unit squares. Shape Y is the mirror image of X, also made of 5 unit squares. Are X and Y congruent?",
    choices: [
      "No, because a mirror image faces the other way",
      "Yes, because flipping Y over superimposes it exactly on X",
      "No, because they are not in the same position",
      "No, because an L-shape and its mirror image always have different areas",
    ],
    answer: "Yes, because flipping Y over superimposes it exactly on X",
    hints: [
      "Superimposing lets you pick the shape up - are you allowed to flip it over?",
      "A paper cut-out of Y, flipped, lands exactly on X, square for square.",
      "Mirror images are congruent - the second choice.",
    ],
    wrongFeedback:
      "A mirror image is the same size and shape facing the other way. Pick it up, flip it over, and it superimposes exactly - mirror images are congruent.",
  },
  {
    n: 5, type: "short",
    question:
      "A carpenter cuts two shelf boards. Each board is a rectangle 60 cm by 20 cm. She places one board on the other and every edge lines up. Are the boards congruent? What test did she use?",
    answer:
      "Yes - congruent: she superimposed them (placed one exactly on the other) and they coincided: same size, same shape.",
    accept: ["Yes, congruent - by superimposing"],
    hints: [
      "What did lining up every edge prove about sides and angles?",
      "Both boards are 60 by 20, and the placement check confirms no cutting error.",
      "Yes - congruent, by superimposing.",
    ],
    wrongFeedback:
      "She used the superimpose test: one board placed exactly on the other, every edge lining up - Yes, congruent.",
  },
  {
    n: 6, type: "short",
    question:
      "Rectangle M measures 6 units by 2 units. Rectangle K measures 4 units by 3 units. Both have area 12 square units. Are M and K congruent? Answer Yes or No, and say why.",
    answer:
      "No - same area is not enough: the side lengths differ (6 and 2 vs 4 and 3), so K cannot cover M exactly; it sticks out in one direction and falls short in the other.",
    hints: [
      "Congruence compares sides and angles, not area - list both pairs of sides.",
      "Superimpose K on M corner to corner: K is 2 units shorter along the long side and 1 unit taller.",
      "Sides do not correspond - No.",
    ],
    wrongFeedback:
      "Area is one number; congruence is every side and every angle. A 6 by 2 and a 4 by 3 rectangle both have area 12, but neither can cover the other. Check the sides.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 2,
          sideLabels: ["6 units", "2 units", "6 units", "2 units"],
          label: "M — 6 by 2",
        },
        {
          preset: "rectangle",
          w: 4,
          h: 3,
          sideLabels: ["4 units", "3 units", "4 units", "3 units"],
          label: "K — 4 by 3",
        },
      ],
      sharedScale: true,
      caption: "Rectangles M and K at true relative size: both cover 12 square units, but M is longer and flatter while K is shorter and taller. Lay K over M in your mind — it falls short along the long side and sticks out along the short side.",
    },
  },
  {
    n: 7, type: "short",
    question:
      "Triangle P on a grid has vertices (2, 3), (5, 3), (2, 5). Triangle W has vertices (5, 5), (5, 8), (7, 5). Count grid units to get each triangle's two legs (the sides along the grid lines), and say whether P and W are congruent.",
    answer: "P's legs are 3 and 2; W's legs are 3 and 2; Yes, P and W are congruent.",
    accept: ["Yes - legs 3 and 2 for both", "3 and 2; 3 and 2; Yes"],
    hints: [
      "For P: (2, 3) to (5, 3) is a horizontal count; (2, 3) to (2, 5) is a vertical count.",
      "For W: (5, 5) to (5, 8) is vertical - count it; (5, 5) to (7, 5) is horizontal - count it.",
      "P: 3 and 2. W: 3 and 2, with the same slanted third side (3 across, 2 up) - congruent.",
    ],
    wrongFeedback:
      "Count the legs: P runs 3 across and 2 up; W runs 3 up and 2 across, with the same slant (3 across, 2 up) - legs 3 and 2 for both, so Yes, congruent.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          points: [
            [2, 5],
            [5, 7],
            [2, 7],
          ],
          label: "P",
        },
        {
          preset: "scaleneTriangle",
          points: [
            [5, 2],
            [7, 5],
            [5, 5],
          ],
          label: "W",
        },
      ],
      sharedScale: true,
      caption: "Triangles P and W at true relative size. Count each one's legs along the grid: P's legs and W's legs are for you to count — if both pairs count the same and the slants match (3 across, 2 up), the triangles superimpose.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"These two triangles are congruent because all their angles are the same: 90°, 60° and 30°.\" One triangle's longest side is 10 cm; the other's longest side is 6 cm. Find Ben's mistake and state whether the triangles are congruent.",
    answer:
      "Not congruent - Ben checked only the angles. Equal angles give the same SHAPE, but congruence also needs the same SIZE: the longest sides differ (10 cm vs 6 cm), so the triangles are similar, NOT congruent.",
    accept: ["Not congruent", "No - they are similar, not congruent", "Similar only"],
    hints: [
      "Congruence is same size AND same shape - which half did Ben check?",
      "Superimpose: the 6 cm longest side falls 4 cm short of the 10 cm side.",
      "Angles match but sizes do not - not congruent.",
    ],
    wrongFeedback:
      "Equal angles make two shapes similar - the same shape possibly blown up or shrunk. Congruence also needs one pair of corresponding sides equal; if the sizes differ, they are not congruent.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          points: [
            [1, 9],
            [9, 9],
            [1, 4.4],
          ],
          sideLabels: [null, "10 cm", null],
          label: "longest side 10 cm",
        },
        {
          preset: "scaleneTriangle",
          points: [
            [1, 9],
            [5.8, 9],
            [1, 6.2],
          ],
          sideLabels: [null, "6 cm", null],
          label: "longest side 6 cm",
        },
      ],
      sharedScale: true,
      caption: "The two triangles at true relative size: identical angles — the same shape — but the second is drawn smaller in every direction, its longest side 6 cm against the first one's 10 cm. Ben checked the angles only; lay the small one on the big one and it falls short everywhere.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "Two flags are sewn as right triangles. Flag 1 has legs 90 cm and 120 cm. Flag 2 has legs 120 cm and 90 cm. Are the two flag triangles congruent?",
    answer:
      "Yes - the legs are the same pair of lengths (90 and 120), so one flag superimposes on the other.",
    hints: [
      "Does which leg is listed first matter if the pair is the same?",
      "Match 120 to 120 and 90 to 90; the right angles match too.",
      "Same size, same shape - Yes, congruent.",
    ],
    wrongFeedback:
      "The pair of leg lengths is the same (90 and 120) whichever is listed first - Yes, the flags are congruent.",
    visual: {
      kind: "triangle",
      legs: [90, 120],
      sideLabels: ["90 cm", "150 cm", "120 cm"],
      angleLabels: ["90°", null, null],
      label: "Flag 1",
      second: {
        legs: [120, 90],
        sideLabels: ["120 cm", "150 cm", "90 cm"],
        angleLabels: ["90°", null, null],
        label: "Flag 2",
      },
      caption: "The two flag triangles at true relative scale: Flag 1 has legs 90 cm and 120 cm; Flag 2 has legs 120 cm and 90 cm — the same pair of lengths, swapped between base and height, with the same hypotenuse. One flag laid on the other coincides.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - grid pair test",
    question:
      "Triangle A has vertices (2, 2), (6, 2), (2, 5). Triangle B has vertices (8, 8), (8, 4), (5, 8). Using grid counts for the legs and the slant of the third side, decide: are A and B congruent? Answer Yes or No with the leg lengths.",
    answer:
      "Yes - A's legs are 4 (horizontal) and 3 (vertical); B's legs are 4 (vertical, from (8, 8) down to (8, 4)) and 3 (horizontal, from (8, 8) to (5, 8)), and both slanted sides run 4 across and 3 up/down, so B superimposes on A.",
    accept: ["Yes - legs 4 and 3 for both"],
    hints: [
      "Count A's legs from its right angle at (2, 2): across to (6, 2), up to (2, 5).",
      "Find B's right angle - it is at (8, 8), where the vertical side to (8, 4) and the horizontal side to (5, 8) meet; count both.",
      "A: 4 and 3. B: 4 and 3, slant matching - Yes, congruent.",
    ],
    wrongFeedback:
      "Count the legs from each right angle: A runs 4 across and 3 up; B runs 4 down and 3 across. Same legs, same slant - B superimposes on A, so Yes, they are congruent.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          points: [
            [2, 5],
            [6, 8],
            [2, 8],
          ],
          label: "A",
        },
        {
          preset: "scaleneTriangle",
          points: [
            [5, 2],
            [8, 2],
            [8, 6],
          ],
          label: "B",
        },
      ],
      sharedScale: true,
      caption: "Triangles A and B at true relative size, B standing turned against A. Count the legs from each right angle — A's right angle is at its (2, 2) corner, B's at its (8, 8) corner — and compare the two counts and the slant of the third side.",
    },
  },
];

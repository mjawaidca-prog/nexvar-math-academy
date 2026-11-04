// Lesson G9U06 L3 - transcribed from curriculum/content/G9U06-composite-solids.md
import type { PracticeItem } from "../u04";

export const G9U06L3_GOAL =
  "I can compare solids that hold the SAME volume and explain their surface areas: joining parts hides surface, splitting a solid creates new surface, changing a shape's proportions changes surface area even when the volume does not move - and among rectangular prisms with the same volume, the cube has the smallest surface area.";

export const G9U06L3_VOCAB = [
  { term: "Constant volume", def: "a comparison condition: the solids being compared hold exactly the same volume; only their shape (and so their surface area) varies." },
  { term: "Minimize", def: "to make as small as possible. Packaging designers minimize surface area (material) for a required volume (contents)." },
  { term: "Interior face", def: "a face created INSIDE a solid when it is cut, or hidden inside a composite when parts join. Interior faces are not surface - until a cut exposes them." },
];

export const G9U06L3_TEACHING = {
  workedExample:
    "Three rectangular boxes each hold exactly 64 cm3. Box 1: 8 x 8 x 1. Box 2: 8 x 4 x 2. Box 3: 4 x 4 x 4. Step 1: Confirm the volumes: 8 x 8 x 1 = 64; 8 x 4 x 2 = 64; 4 x 4 x 4 = 64 - same contents for all three. Step 2: Surface areas. Box 1: 2(64 + 8 + 8) = 160 cm2. Box 2: 2(32 + 16 + 8) = 112 cm2. Box 3: 2(16 + 16 + 16) = 96 cm2. Step 3: Read the pattern: as the box gets LESS flat and MORE equal-sided, the surface area falls. The cube - all dimensions equal - has the smallest surface area of any rectangular prism with this volume. That is a curriculum fact worth memorizing as a principle: for a fixed volume, the cube minimizes surface area. Step 4: Why it matters: material costs money and conducts heat. A designer who must hold 64 cm3 spends 160 cm2 of material on the flat box and only 96 cm2 on the cube-shaped one.",
  selfExplanation: {
    prompt: "Two prisms have the same volume. Prism P is long and thin; prism Q is nearly a cube. Which has the larger surface area?",
    choices: [
      "P - spreading the same volume out exposes more surface",
      "Q - cubes are always biggest",
    ],
    answer: "P - spreading the same volume out exposes more surface",
  },
  paired: "Two boxes hold 27 cm3: box X is 9 x 3 x 1, box Y is 3 x 3 x 3. Find both surface areas and say which is smaller. -> X: 2(27 + 9 + 3) = 78 cm2. Y: 6 x 9 = 54 cm2. The cube Y is smaller.",
  faded:
    "\"Two cubes of edge 3 cm stand apart: each has SA = 54, total 108. They are joined face-to-face into a 6 x 3 x 3 prism: SA = 2(18 + 18 + 9) = ___. Joining changed the surface area by 108 - ___ = ___ cm2 (a decrease).\" -> 90; 90; 18",
};

export const G9U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two boxes each hold 36 cm3. Box A is 6 x 3 x 2; box B is 9 x 2 x 2. Find each surface area and state which box uses less material.",
    answer: "Box A: 72 cm2; Box B: 80 cm2 - box A uses less", accept: ["A: 72 cm2; B: 80 cm2; A uses less", "Box A uses less (72 cm2 vs 80 cm2)"],
    hints: [
      "Volumes are already equal - what is left to compute and compare?",
      "SA = 2(lw + lh + wh) for each: A has faces 18, 12, 6; B has faces 18, 18, 4.",
      "A: 2 x 36 = 72 cm2. B: 2 x 40 = 80 cm2. A < B.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Among all rectangular prisms with the SAME volume, the one with the smallest surface area is:",
    choices: ["the longest and thinnest", "the flattest", "the cube", "all are equal"], answer: "the cube",
    hints: [
      "Recall the three 64 cm3 boxes from the worked example: 160, 112, 96. Which shape owned the 96?",
      "The most equal-sided box. Spreading volume out always exposes more surface.",
      "The cube.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Two separate cubes of edge 4 cm are joined face-to-face into one prism. Find the total surface area before joining and after joining, and the decrease.",
    answer: "Before: 192 cm2; after: 160 cm2; decrease: 32 cm2", accept: ["192 cm2; 160 cm2; 32 cm2", "Before 192, after 160, decrease 32 (all cm2)"],
    hints: [
      "Each cube: 6 faces of 16. Joined: one prism - get its dimensions.",
      "Before: 2 x 96 = 192. After: the prism is 8 x 4 x 4.",
      "After: 160; decrease 192 - 160 = 32 = 2 x 16 (the join, twice).",
    ],
  },
  {
    n: 4, type: "short",
    question: "A juice company sells 1 L boxes (volume 1000 cm3) and wants the design that uses the least cardboard. Design A: 10 cm x 10 cm x 10 cm. Design B: 20 cm x 10 cm x 5 cm. Which design should they choose, and how much cardboard does each use?",
    answer: "Design A: 600 cm2; design B: 700 cm2 - choose A", accept: ["Choose design A (600 cm2 vs 700 cm2)", "A: 600 cm2; B: 700 cm2; choose A (the cube)"],
    hints: [
      "First check both boxes really hold 1000 cm3. Then the decision is a surface-area comparison.",
      "A: 6 x 100 = 600. B: 2(200 + 100 + 50) = 700.",
      "A uses 100 cm2 less per box - and it is the cube, as the principle predicts.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A prism is enlarged so that EVERY dimension is doubled. By what factor does its volume grow, and by what factor does its surface area grow?",
    answer: "Volume x8; surface area x4", accept: ["Volume grows by a factor of 8; surface area by a factor of 4", "x8 and x4"],
    hints: [
      "Test it on a cube: edge 1 to edge 2. Volumes 1 and 8; surface areas 6 and 24.",
      "Each face is a product of TWO dimensions (each doubled gives x4); volume is a product of THREE (each doubled gives x8).",
      "Volume x8, surface area x4.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A cube of edge 6 cm is sawn into two equal prisms, each 6 cm x 6 cm x 3 cm. Find the total surface area of the two pieces and the increase over the original cube.",
    answer: "288 cm2; increase 72 cm2", accept: ["Total 288 cm2; increase 72 cm2", "288; 72 (cm2)"],
    hints: [
      "The saw creates new surface - how many new faces, and how big is each?",
      "Two new faces, each 6 x 6 = 36: expect the total to be 216 + 72. Verify by computing one piece: 2(36 + 18 + 18) = 144.",
      "2 x 144 = 288; increase 72 cm2.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "A small cube is cut cleanly off one CORNER of a large wooden block by three flat cuts. The corner region of the original surface - three square patches of 9 cm2 each, 27 cm2 in total - is removed with the piece, and the cut exposes three new square faces of 9 cm2 each where the corner used to be. Compared with the original block, the total surface area is:",
    choices: ["smaller by 27 cm2", "unchanged", "larger by 27 cm2", "larger by 54 cm2"], answer: "unchanged",
    hints: [
      "Count what the cut REMOVES from the surface and what it ADDS - separately.",
      "Removed: 27 cm2 of outer surface. Added: 27 cm2 of new interior-turned-surface, in the same total area.",
      "Removed = added, so the surface area is unchanged. (Removing a portion does NOT necessarily decrease surface area.)",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"If you cut a solid into two pieces, the total surface area doubles, because now there are two solids.\" Test her claim on the cube of edge 6 cm cut into two 6 x 6 x 3 prisms (surface areas: original 216 cm2; pieces total 288 cm2). Explain her mistake and state exactly where the extra surface area came from.",
    answer: "The claim is false - the total rose by only 72 cm2, from the two new cut faces", accept: ["The total did not double (that would be 432 cm2); it rose by only 72 cm2. Cutting creates exactly TWO new faces - the two sides of the cut, each 6 x 6 = 36 cm2 - and leaves every other face unchanged. Priya's error: a second solid is not a second copy of the surface; only the cut faces are new"],
    hints: [
      "What would \"doubles\" predict? Compare with 288.",
      "Difference: 288 - 216 = 72. Which faces in the two pieces did not exist on the cube? Only the faces the saw made - count them and measure one.",
      "Two new faces x 36 = 72 cm2 exactly. The claim fails; only cut faces are added.",
    ],
    wrongFeedback:
      "Only the faces the cut CREATES are new. Every other face was already surface. Count the new faces - there are exactly two, one on each piece.",
  },
  {
    n: 9, type: "short",
    question: "Two storage tanks (closed) each hold 48 m3. Tank A is 6 m x 4 m x 2 m; tank B is 8 m x 3 m x 2 m. The tanks are built from steel sheet. Which tank needs less steel?",
    answer: "Tank A: 88 m2; tank B: 92 m2 - tank A", accept: ["Tank A (88 m2 vs 92 m2)", "A: 88 m2; B: 92 m2; tank A needs less steel"],
    hints: [
      "Steel = surface area. Volumes are already equal (check: 48 and 48).",
      "A's three face areas: 24, 12, 8. B's: 24, 16, 6.",
      "A: 2 x 44 = 88 m2; B: 2 x 46 = 92 m2. A wins - it is closer to a cube.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A company needs a rectangular box with volume exactly 125 cm3, built with whole-centimetre dimensions. Three proposals: (i) 5 x 5 x 5, (ii) 25 x 5 x 1, (iii) 125 x 1 x 1. Compute all three surface areas, name the best design, and state the principle it illustrates.",
    answer: "(i) 150 cm2; (ii) 310 cm2; (iii) 502 cm2 - best is (i), the cube", accept: ["(i) 150 cm2; (ii) 310 cm2; (iii) 502 cm2. Best: (i), the cube - among rectangular prisms with the same volume, the cube has the smallest surface area", "150; 310; 502; the cube"],
    hints: [
      "Verify each proposal's volume first: 125, 125, 125. Then SA = 2(lw + lh + wh) three times.",
      "(i) 6 x 25 = 150. (ii) faces 125, 25, 5 gives 2 x 155 = 310. (iii) faces 125, 125, 1 gives 2 x 251 = 502.",
      "Ranking 150 < 310 < 502: the more stretched the box, the more surface it carries; the cube wins.",
    ],
  },
];

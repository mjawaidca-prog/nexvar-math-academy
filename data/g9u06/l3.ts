// Lesson G9U06 L3 - transcribed from curriculum/content/G9U06-composite-solids.md
import type { PracticeItem } from "../u04";
import type { G9U06LessonData } from "./index";

export const G9U06L3_GOAL =
  "I can compare solids that hold the SAME volume and explain their surface areas: joining parts hides surface, splitting a solid creates new surface, changing a shape's proportions changes surface area even when the volume does not move - and among rectangular prisms with the same volume, the cube has the smallest surface area.";

export const G9U06L3_VOCAB = [
  { term: "Constant volume", def: "a comparison condition: the solids being compared hold exactly the same volume; only their shape (and so their surface area) varies." },
  { term: "Minimize", def: "to make as small as possible. Packaging designers minimize surface area (material) for a required volume (contents)." },
  { term: "Interior face", def: "a face created INSIDE a solid when it is cut, or hidden inside a composite when parts join. Interior faces are not surface - until a cut exposes them." },
];

export const G9U06L3_TEACHING: G9U06LessonData["teaching"] = {
  workedExample:
    "Three rectangular boxes each hold exactly 64 cm3. Box 1: 8 x 8 x 1. Box 2: 8 x 4 x 2. Box 3: 4 x 4 x 4. Step 1: Confirm the volumes: 8 x 8 x 1 = 64; 8 x 4 x 2 = 64; 4 x 4 x 4 = 64 - same contents for all three. Step 2: Surface areas. Box 1: 2(64 + 8 + 8) = 160 cm2. Box 2: 2(32 + 16 + 8) = 112 cm2. Box 3: 2(16 + 16 + 16) = 96 cm2. Step 3: Read the pattern: as the box gets LESS flat and MORE equal-sided, the surface area falls. The cube - all dimensions equal - has the smallest surface area of any rectangular prism with this volume. That is a curriculum fact worth memorizing as a principle: for a fixed volume, the cube minimizes surface area. Step 4: Why it matters: material costs money and conducts heat. A designer who must hold 64 cm3 spends 160 cm2 of material on the flat box and only 96 cm2 on the cube-shaped one.",
  selfExplanation: {
    prompt: "Two prisms have the same volume. Prism P is long and thin; prism Q is nearly a cube. Which has the larger surface area?",
    choices: [
      "P - spreading the same volume out exposes more surface",
      "Q - cubes are always biggest",
      "They are equal - same volume means same surface area",
    ],
    answer: "P - spreading the same volume out exposes more surface",
  },
  paired: "Two boxes hold 27 cm3: box X is 9 x 3 x 1, box Y is 3 x 3 x 3. Find both surface areas and say which is smaller. -> X: 2(27 + 9 + 3) = 78 cm2. Y: 6 x 9 = 54 cm2. The cube Y is smaller.",
  faded:
    "\"Two cubes of edge 3 cm stand apart: each has SA = 54, total 108. They are joined face-to-face into a 6 x 3 x 3 prism: SA = 2(18 + 18 + 9) = ___. Joining changed the surface area by 108 - ___ = ___ cm2 (a decrease).\" -> 90; 90; 18",
  visuals: {
      paired: {"kind": "polygons", "shapes": [{"preset": "rectangle", "w": 9, "h": 3, "sideLabels": ["9 cm", "3 cm", "9 cm", "3 cm"], "label": "Box X: 9 × 3 face — appears twice", "areaLabel": "27 cm²"}, {"preset": "rectangle", "w": 9, "h": 1, "sideLabels": ["9 cm", "1 cm", "9 cm", "1 cm"], "label": "Box X: 9 × 1 face — appears twice", "areaLabel": "9 cm²"}, {"preset": "rectangle", "w": 3, "h": 1, "sideLabels": ["3 cm", "1 cm", "3 cm", "1 cm"], "label": "Box X: 3 × 1 face — appears twice", "areaLabel": "3 cm²"}, {"preset": "square", "sideLabels": ["3 cm", "3 cm", "3 cm", "3 cm"], "label": "Box Y: every face is this 3 × 3 square — 6 of them", "areaLabel": "9 cm²"}], "caption": "The paired comparison as faces: box X (9 × 3 × 1) shows its three distinct faces, each appearing twice — SA = 2 × (27 + 9 + 3) = 78 cm². Box Y is the 3 × 3 × 3 cube: six copies of one 9 cm² square — SA = 54 cm². Same volume (27 cm³); the cube uses less material. Spreading the same volume out exposes more surface."},
  },
};

export const G9U06L3_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "rectangle", "w": 6, "h": 3, "sideLabels": ["6", "3", "6", "3"], "label": "Box A: 6 × 3 face — appears twice"}, {"preset": "rectangle", "w": 6, "h": 2, "sideLabels": ["6", "2", "6", "2"], "label": "Box A: 6 × 2 face — appears twice"}, {"preset": "rectangle", "w": 3, "h": 2, "sideLabels": ["3", "2", "3", "2"], "label": "Box A: 3 × 2 face — appears twice"}, {"preset": "rectangle", "w": 9, "h": 2, "sideLabels": ["9", "2", "9", "2"], "label": "Box B: 9 × 2 face — appears twice"}, {"preset": "rectangle", "w": 9, "h": 2, "sideLabels": ["9", "2", "9", "2"], "label": "Box B: second 9 × 2 face pair"}, {"preset": "rectangle", "w": 2, "h": 2, "sideLabels": ["2", "2", "2", "2"], "label": "Box B: 2 × 2 face — appears twice"}], "caption": "Both boxes' face censuses, drawn separately (dimensions are unitless in the stem). Box A's three faces each appear twice; box B's census is two pairs of 9 × 2 faces and one pair of 2 × 2 ends — B is the longer, thinner box. Compute 2 × (sum of one of each distinct face) for each box, then state which uses less material. The volumes are already equal (36 each) — material is the only contest."},
    n: 1, type: "short",
    question: "Two boxes each hold 36 cm3. Box A is 6 x 3 x 2; box B is 9 x 2 x 2. Find each surface area and state which box uses less material.",
    answer: "Box A: 72 cm2; Box B: 80 cm2 - box A uses less", accept: ["A: 72 cm2; B: 80 cm2; A uses less", "Box A uses less (72 cm2 vs 80 cm2)"],
    hints: [
      "Volumes are already equal - what is left to compute and compare?",
      "SA = 2(lw + lh + wh) for each: A has faces 18, 12, 6; B has faces 18, 18, 4.",
      "A: 2 x 36 = 72 cm2. B: 2 x 40 = 80 cm2. A < B.",
    ],
    wrongFeedback:
      "SA = 2(lw + lh + wh). Box A: 2(18 + 12 + 6) = 72 cm2. Box B: 2(18 + 18 + 4) = 80 cm2. Same volume, different surface - box A, closer to a cube, uses less.",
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
    wrongFeedback:
      "At fixed volume, spreading out adds surface; the most compact shape wins. Among rectangular prisms, that is the cube.",
  },
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "square", "sideLabels": ["4 cm", "4 cm", "4 cm", "4 cm"], "label": "one cube face — and the join, once joined", "areaLabel": "16 cm²"}], "caption": "One 4 cm cube face: 16 cm². Before joining, the two cubes show six of these each — total surface 192 cm². Joined face-to-face, this face becomes the join on BOTH cubes: it disappears from the surface twice, so the after-joining total falls by 2 × 16 = 32 cm². The joined prism itself is gap B-G4; this face is where all the change happens."},
    n: 3, type: "short",
    question: "Two separate cubes of edge 4 cm are joined face-to-face into one prism. Find the total surface area before joining and after joining, and the decrease.",
    answer: "Before: 192 cm2; after: 160 cm2; decrease: 32 cm2", accept: ["192 cm2; 160 cm2; 32 cm2", "Before 192, after 160, decrease 32 (all cm2)"],
    hints: [
      "Each cube: 6 faces of 16. Joined: one prism - get its dimensions.",
      "Before: 2 x 96 = 192. After: the prism is 8 x 4 x 4.",
      "After: 160; decrease 192 - 160 = 32 = 2 x 16 (the join, twice).",
    ],
    wrongFeedback:
      "Each cube: 6 x 16 = 96, so 192 apart. Joined, the 16 cm2 patch hides on BOTH cubes: 192 - 32 = 160, a decrease of 32 cm2.",
  },
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "square", "sideLabels": ["10 cm", "10 cm", "10 cm", "10 cm"], "label": "Design A: every face is this square — 6 of them", "areaLabel": "100 cm²"}, {"preset": "rectangle", "w": 20, "h": 10, "sideLabels": ["20 cm", "10 cm", "20 cm", "10 cm"], "label": "Design B: 20 × 10 face — appears twice"}, {"preset": "rectangle", "w": 20, "h": 5, "sideLabels": ["20 cm", "5 cm", "20 cm", "5 cm"], "label": "Design B: 20 × 5 face — appears twice"}, {"preset": "rectangle", "w": 10, "h": 5, "sideLabels": ["10 cm", "5 cm", "10 cm", "5 cm"], "label": "Design B: 10 × 5 face — appears twice"}], "caption": "The two 1-litre designs as faces. Design A is the cube: six 100 cm² squares. Design B (20 × 10 × 5) shows its three distinct faces, each twice. First verify both volumes really are 1000 cm³ — then the decision is purely which face census sums smaller. The principle from the worked example predicts the winner before you add."},
    n: 4, type: "short",
    question: "A juice company sells 1 L boxes (volume 1000 cm3) and wants the design that uses the least cardboard. Design A: 10 cm x 10 cm x 10 cm. Design B: 20 cm x 10 cm x 5 cm. Which design should they choose, and how much cardboard does each use?",
    answer: "Design A: 600 cm2; design B: 700 cm2 - choose A", accept: ["Choose design A (600 cm2 vs 700 cm2)", "A: 600 cm2; B: 700 cm2; choose A (the cube)"],
    hints: [
      "First check both boxes really hold 1000 cm3. Then the decision is a surface-area comparison.",
      "A: 6 x 100 = 600. B: 2(200 + 100 + 50) = 700.",
      "A uses 100 cm2 less per box - and it is the cube, as the principle predicts.",
    ],
    wrongFeedback:
      "Compute both designs' surface areas at the same 1000 cm3 volume: A is 600 cm2, B is 700 cm2 - choose A, the one closer to a cube.",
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
    wrongFeedback:
      "Doubling every length multiplies volume by 2^3 = 8 and surface area by 2^2 = 4 - area scales with the square, volume with the cube.",
  },
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "square", "sideLabels": ["6 cm", "6 cm", "6 cm", "6 cm"], "label": "one NEW face — the saw creates two of these", "areaLabel": "36 cm²"}], "caption": "The only genuinely new surface in this problem: one 6 × 6 cut face, 36 cm². The saw creates exactly TWO of these — one on each piece — and every other face of the two prisms already existed on the original cube (SA 216 cm²). Predict the total as 216 plus two of these faces, then verify by computing one 6 × 6 × 3 piece at a time."},
    n: 6, type: "short",
    question: "A cube of edge 6 cm is sawn into two equal prisms, each 6 cm x 6 cm x 3 cm. Find the total surface area of the two pieces and the increase over the original cube.",
    answer: "288 cm2; increase 72 cm2", accept: ["Total 288 cm2; increase 72 cm2", "288; 72 (cm2)"],
    hints: [
      "The saw creates new surface - how many new faces, and how big is each?",
      "Two new faces, each 6 x 6 = 36: expect the total to be 216 + 72. Verify by computing one piece: 2(36 + 18 + 18) = 144.",
      "2 x 144 = 288; increase 72 cm2.",
    ],
    wrongFeedback:
      "One cube: 216 cm2. Sawn in two, the cut creates two new 6 x 6 faces: 216 + 72 = 288 cm2 - an increase of 72, not a doubling.",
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
    wrongFeedback:
      "A corner cut removes three small patches but exposes new cut faces of the same total area - the surface area is unchanged.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"If you cut a solid into two pieces, the total surface area doubles, because now there are two solids.\" Test her claim on the cube of edge 6 cm cut into two 6 x 6 x 3 prisms (surface areas: original 216 cm2; pieces total 288 cm2). Explain her mistake and state exactly where the extra surface area came from.",
    answer: "False - the total rose by only 72 cm2, from the two new cut faces", accept: ["False; +72 cm2 from the two cut faces", "The claim is false - the total rose by only 72 cm2, from the two new cut faces"],
    hints: [
      "What would \"doubles\" predict? Compare with 288.",
      "Difference: 288 - 216 = 72. Which faces in the two pieces did not exist on the cube? Only the faces the saw made - count them and measure one.",
      "Two new faces x 36 = 72 cm2 exactly. The claim fails; only cut faces are added.",
    ],
    wrongFeedback:
      "Only the faces the cut CREATES are new. Every other face was already surface. Count the new faces - there are exactly two, one on each piece.",
  },
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "rectangle", "w": 6, "h": 4, "sideLabels": ["6 m", "4 m", "6 m", "4 m"], "label": "Tank A: 6 × 4 face — appears twice"}, {"preset": "rectangle", "w": 6, "h": 2, "sideLabels": ["6 m", "2 m", "6 m", "2 m"], "label": "Tank A: 6 × 2 face — appears twice"}, {"preset": "rectangle", "w": 4, "h": 2, "sideLabels": ["4 m", "2 m", "4 m", "2 m"], "label": "Tank A: 4 × 2 face — appears twice"}, {"preset": "rectangle", "w": 8, "h": 3, "sideLabels": ["8 m", "3 m", "8 m", "3 m"], "label": "Tank B: 8 × 3 face — appears twice"}, {"preset": "rectangle", "w": 8, "h": 2, "sideLabels": ["8 m", "2 m", "8 m", "2 m"], "label": "Tank B: 8 × 2 face — appears twice"}, {"preset": "rectangle", "w": 3, "h": 2, "sideLabels": ["3 m", "2 m", "3 m", "2 m"], "label": "Tank B: 3 × 2 face — appears twice"}], "caption": "Both tanks' face censuses (steel sheet = surface area; both tanks are closed, so every face counts). Each tank's three distinct faces appear twice. The volumes are already equal — 48 m³ each — so compute 2 × (face sum) per tank and name the one needing less steel. The tank closer to a cube shape should win; check that it does."},
    n: 9, type: "short",
    question: "Two storage tanks (closed) each hold 48 m3. Tank A is 6 m x 4 m x 2 m; tank B is 8 m x 3 m x 2 m. The tanks are built from steel sheet. Which tank needs less steel?",
    answer: "Tank A: 88 m2; tank B: 92 m2 - tank A", accept: ["Tank A (88 m2 vs 92 m2)", "A: 88 m2; B: 92 m2; tank A needs less steel"],
    hints: [
      "Steel = surface area. Volumes are already equal (check: 48 and 48).",
      "A's three face areas: 24, 12, 8. B's: 24, 16, 6.",
      "A: 2 x 44 = 88 m2; B: 2 x 46 = 92 m2. A wins - it is closer to a cube.",
    ],
    wrongFeedback:
      "Tank A: 2(24 + 12 + 8) = 88 m2. Tank B: 2(24 + 16 + 6) = 92 m2. Same 48 m3 volume; tank A, closer to a cube, needs less steel.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A company needs a rectangular box with volume exactly 125 cm3, built with whole-centimetre dimensions. Three proposals: (i) 5 x 5 x 5, (ii) 25 x 5 x 1, (iii) 125 x 1 x 1. Compute all three surface areas, name the best design, and state the principle it illustrates.",
    answer: "(i) 150 cm2; (ii) 310 cm2; (iii) 502 cm2 - best is (i), the cube", accept: ["(i) 150 cm2; (ii) 310 cm2; (iii) 502 cm2. Best: (i), the cube - among rectangular prisms with the same volume, the cube has the smallest surface area"],
    hints: [
      "Verify each proposal's volume first: 125, 125, 125. Then SA = 2(lw + lh + wh) three times.",
      "(i) 6 x 25 = 150. (ii) faces 125, 25, 5 gives 2 x 155 = 310. (iii) faces 125, 125, 1 gives 2 x 251 = 502.",
      "Ranking 150 < 310 < 502: the more stretched the box, the more surface it carries; the cube wins.",
    ],
    wrongFeedback:
      "All three hold 125 cm3 - check that first. Surface areas: (i) 6 x 25 = 150; (ii) 2(125 + 25 + 5) = 310; (iii) 2(125 + 125 + 1) = 502. The more stretched the box, the more surface it carries: the cube (i) is best.",
  },
];

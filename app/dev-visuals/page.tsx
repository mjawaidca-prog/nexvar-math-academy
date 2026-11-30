import { notFound } from "next/navigation";
import VisualModel from "@/components/VisualModel";
import type { VisualSpec } from "@/data/visuals";

/**
 * DEV PROOF PAGE — renders every visual component with the panel spec's
 * own §4 example values (at least two variants each). Not linked from the
 * app; it exists so the family can be verified visually before the data
 * pass assigns visuals to lessons.
 */

const SECTIONS: { title: string; note: string; specs: VisualSpec[] }[] = [
  {
    title: "FractionModel — two-tone addition (F5 worked example)",
    note: "One bar, two addends; jumps on the line; green result point.",
    specs: [
      {
        kind: "fraction",
        bars: [{ label: "1/2 + 1/4 = 2/4 + 1/4", parts: 4, shaded: 2, shadedB: 1 }],
        line: {
          divisions: 4,
          jumps: [
            { from: { n: 0, d: 1 }, to: { n: 2, d: 4 }, label: "+ 2/4" },
            { from: { n: 2, d: 4 }, to: { n: 3, d: 4 }, label: "+ 1/4" },
          ],
          points: [{ at: { n: 3, d: 4 }, label: "3/4", tone: "result" }],
        },
        caption: "Count the quarters: 2 + 1 = 3. The denominator never gets added.",
      },
    ],
  },
  {
    title: "FractionModel — crossed-out subtraction (F6 worked example)",
    note: "Crossing out is the family's only taken-away mark; the jump runs backwards.",
    specs: [
      {
        kind: "fraction",
        bars: [{ label: "7/8 − 1/4: cross out 2/8", parts: 8, shaded: 7, crossedOut: 2 }],
        line: {
          divisions: 8,
          points: [{ at: { n: 7, d: 8 }, label: "7/8" }],
          jumps: [{ from: { n: 7, d: 8 }, to: { n: 5, d: 8 }, label: "− 2/8" }],
        },
        caption: "Cross out 2 eighths. 5 eighths are left — the parts never changed size.",
      },
    ],
  },
  {
    title: "FractionModel — gap bracket (F8 worked example)",
    note: "Three bars (two batches + what is left) and the gap bracket under the line.",
    specs: [
      {
        kind: "fraction",
        bars: [
          { label: "Batch 1: 3/4 = 9/12", parts: 12, shaded: 9 },
          { label: "Batch 2: 2/3 = 8/12", parts: 12, shaded: 8, tone: "b" },
          { label: "Left over: 7/12", parts: 12, shaded: 7, tone: "result" },
        ],
        line: {
          divisions: 12,
          points: [{ at: { n: 17, d: 12 }, label: "17/12 used" }],
          gap: { from: { n: 17, d: 12 }, to: { n: 2, d: 1 }, label: "7/12 left" },
        },
        caption: "Used 17/12 of the 2 cups. The gap up to 2 is what is left: 7/12.",
      },
    ],
  },
  {
    title: "FractionModel — line-only with hops (F9 worked example)",
    note: "No bars; equal hop arcs with landing dots; sublabelled result point.",
    specs: [
      {
        kind: "fraction",
        bars: [],
        line: {
          divisions: 4,
          jumps: [{ from: { n: 0, d: 1 }, to: { n: 2, d: 4 }, label: "1/4 hops", hops: 2 }],
          points: [{ at: { n: 2, d: 4 }, label: "2/4", sublabel: "= 1/2", tone: "result" }],
        },
        caption: "Two hops of 1/4 land on 2/4 — the same point as 1/2.",
      },
    ],
  },
  {
    title: "PlaceValueChart — values variant with expanded form (G3 U01 L1)",
    note: "Highlighted ten-thousands column; value row; expanded-form strip.",
    specs: [
      {
        kind: "placeValue",
        variant: "values",
        number: "63,245",
        highlightPlace: "tenThousands",
        showExpanded: true,
        caption: "Place first, digit second: the 6 sits in the ten-thousands place, so it is worth 60,000.",
      },
    ],
  },
  {
    title: "PlaceValueChart — compare variant (G3 U01 L5)",
    note: "Two rows, one chart; the first differing column is ringed automatically.",
    specs: [
      {
        kind: "placeValue",
        variant: "compare",
        numbers: ["56,483", "56,438"],
        highlightFirstDifference: true,
        caption: "Walk the places: they agree until the tens place — 8 tens beat 3 tens. The ones digits never get a vote.",
      },
    ],
  },
  {
    title: "PlaceValueChart — read variant with split (G3 U01 L3)",
    note: "Gold divider after the thousands column, with the two-part reading under it.",
    specs: [
      {
        kind: "placeValue",
        variant: "read",
        number: "48,306",
        splitAfterPlace: "thousands",
        caption: "Read in two parts: 48 thousand | 306. The zero in the tens place is not said — but it is written.",
      },
    ],
  },
  {
    title: "PlaceValueChart — algorithm, addition with carries (G6 U01 L7)",
    note: "Carry digits as gold-soft chips above their columns.",
    specs: [
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: { op: "add", top: "8476", bottom: "5389", carriesAbove: { 1: 1, 2: 1 }, result: "13865" },
        caption: "Regrouping is trading: 10 ones for 1 ten, 10 tens for 1 hundred. The small gold digits are the trades.",
      },
    ],
  },
  {
    title: "PlaceValueChart — algorithm, subtraction across zeros (G6 U01 L8)",
    note: "Regrouped top digits: struck original with the override chip before it.",
    specs: [
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: {
          op: "sub",
          top: "5203",
          bottom: "2847",
          digitOverrides: { 0: "13", 1: "9", 2: "11", 3: "4" },
          result: "2356",
        },
        caption: "A zero in the way is not a dead end: trade from the nearest place that has something — thousands → hundreds → tens → ones — one step at a time.",
      },
    ],
  },
  {
    title: "TenFrame — count mode with numerals (G1 U01 L1)",
    note: "Counting numbers printed under each filled cell.",
    specs: [
      {
        kind: "tenFrame",
        filledA: 7,
        numerals: true,
        caption: "Count the dots: 5 on top, then 6, 7. The last word said is how many: 7.",
      },
    ],
  },
  {
    title: "TenFrame — teen mode (G1 U04 L1)",
    note: "A full frame plus extras beside it: ten and some more.",
    specs: [
      {
        kind: "tenFrame",
        filledA: 10,
        extras: 3,
        caption: "The full frame is one whole ten. 10 and 3 more makes 13.",
      },
    ],
  },
  {
    title: "TenFrame — two-tone part–whole (G1 U04 L2)",
    note: "Second part of the whole continues the fill in blue.",
    specs: [
      {
        kind: "tenFrame",
        filledA: 5,
        filledB: 3,
        caption: "The whole is 8: 5 red and 3 blue. 5 and 3 make 8.",
      },
    ],
  },
  {
    title: "TenFrame — make-a-ten, moved counter ringed (G1 U04 L3)",
    note: "The gold ring is the moved-in counter; extras are what is left over.",
    specs: [
      {
        kind: "tenFrame",
        filledA: 10,
        moved: 1,
        extras: 3,
        caption: "Move 1 counter over — the gold ring — and the frame is full. Now it is 10 + 3 = 13.",
      },
    ],
  },
  {
    title: "TenFrame — the empty frame is zero (G1 U01 L3)",
    note: "An empty frame is a valid, important render — the picture of zero.",
    specs: [
      {
        kind: "tenFrame",
        filledA: 0,
        caption: "An empty frame. There is nothing to count — and 'none' has a number: 0.",
      },
    ],
  },
  {
    title: "NumberLineJumps — adding a negative (G7 U04 L1)",
    note: "Sign wash either side of zero; a leftward jump in blue.",
    specs: [
      {
        kind: "numberLine",
        min: -60,
        max: 0,
        start: -38,
        jumps: [{ from: -38, to: -55, label: "+ (−17)" }],
        caption: "Adding a negative moves LEFT. From −38, seventeen more left lands on −55.",
      },
    ],
  },
  {
    title: "NumberLineJumps — counting on with hops (G1 U05 L2)",
    note: "Equal hop arcs, a dot at each landing, the start in ink.",
    specs: [
      {
        kind: "numberLine",
        min: 0,
        max: 12,
        start: 8,
        jumps: [{ from: 8, to: 11, label: "+ 3", hops: 3 }],
        caption: "Stand on 8. Hop 3 times: 9, 10, 11.",
      },
    ],
  },
  {
    title: "NumberLineJumps — points with a distance bracket (G7 U04 L2)",
    note: "Points mode: no jumps; the bracket states the (always positive) distance.",
    specs: [
      {
        kind: "numberLine",
        min: -12,
        max: -2,
        points: [
          { value: -11, label: "low: −11°C" },
          { value: -3, label: "high: −3°C" },
        ],
        bracket: { from: -11, to: -3, label: "8 degrees apart" },
        caption: "Distance is always positive: the high was 8 degrees warmer than the low.",
      },
    ],
  },
  {
    title: "NumberLineJumps — vertical thermometer (G6 U01 L1)",
    note: "The vertical variant: same data, rotated renderer; no thermometer graphic.",
    specs: [
      {
        kind: "numberLine",
        orientation: "vertical",
        min: -10,
        max: 10,
        points: [
          { value: 7, label: "7°C — above zero" },
          { value: -4, label: "−4°C — below zero", tone: "b" },
        ],
        caption: "Zero is the reference point. The sign tells the side; the number tells how far.",
      },
    ],
  },
  {
    title: "NumberLineJumps — vertical with bracket (G7 U04 L2, item 9)",
    note: "Vertical distance: the bracket label runs along the bracket.",
    specs: [
      {
        kind: "numberLine",
        orientation: "vertical",
        min: -20,
        max: 70,
        step: 10,
        points: [
          { value: 64, label: "hawk: +64 m" },
          { value: -18, label: "fish: −18 m" },
        ],
        bracket: { from: -18, to: 64, label: "82 m apart" },
        caption: "64 m above the surface and 18 m below it: 82 m of vertical distance.",
      },
    ],
  },
  {
    title: "ArrayGrid — plain array (G3 U04 L1)",
    note: "Rows × columns of dots: the array IS the quantity.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 4,
        cols: 6,
        caption: "4 groups of 6: 4 × 6 = 24 marbles.",
      },
    ],
  },
  {
    title: "ArrayGrid — partition split (G3 U05 L1)",
    note: "Gold divider after the 10th column; cells past it turn blue. No dots were lost.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 6,
        cols: 14,
        splitCol: 10,
        caption: "The array splits after the 10th column: 6 × 10 = 60 and 6 × 4 = 24. No dots were lost: 60 + 24 = 84.",
      },
    ],
  },
  {
    title: "ArrayGrid — row split on the anchor fact (G3 U05 L5)",
    note: "The same partition idea, split by rows instead of columns.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 6,
        cols: 7,
        splitRow: 5,
        caption: "Split after the 5th row: 5 × 7 = 35 — the anchor — plus 1 more row of 7: 42.",
      },
    ],
  },
  {
    title: "ArrayGrid — division with a leftover box (G3 U04 L6)",
    note: "The dashed gold box is the family's only left-over mark.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 3,
        cols: 5,
        leftover: 2,
        caption: "3 full rounds of 5 deal out 15 cookies. The 2 in the gold box are left over: 17 ÷ 5 = 3 r 2 — and 2 < 5, so no more rounds fit.",
      },
    ],
  },
  {
    title: "ArrayGrid — sharing plates with row labels (G3 U04 L4)",
    note: "One labelled row per friend: dealing out, made visible.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 3,
        cols: 4,
        rowLabels: ["Friend 1", "Friend 2", "Friend 3"],
        caption: "Dealt out fairly, each friend's row holds 4: 12 ÷ 3 = 4. Check by the inverse: 3 × 4 = 12.",
      },
    ],
  },
  {
    title: "ArrayGrid — the turned array (G3 U04 L3, item 10)",
    note: "Same tiles, turned: commutativity as a picture.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 3,
        cols: 7,
        turnWith: { rows: 7, cols: 3 },
        caption: "3 rows of 7, turned: 7 rows of 3. Same 21 tiles — 3 × 7 = 7 × 3 = 21.",
      },
    ],
  },
  {
    title: "ArrayGrid — fraction of a set, shaded rows (G6 F10, item 4)",
    note: "Rows past shadeRows are present and counted — just not taken (neutral).",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 4,
        cols: 7,
        shadeRows: 1,
        caption: "28 students in 4 equal rows. One row — 1/4 of the class — is 7 students.",
      },
    ],
  },
  {
    title: "ArrayGrid — ragged rows of counters (G1 U01 L1, item 2)",
    note: "rowCounts: rows that do not line up into an array yet.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rowCounts: [4, 3],
        caption: "4 apples on top, 3 below — count them all: 7.",
      },
    ],
  },
  {
    title: "ArrayGrid — joining two groups (G1 U05 L1)",
    note: "Groups layout: loose counter clusters with the joiner between them.",
    specs: [
      {
        kind: "array",
        layout: "groups",
        clusters: [{ dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "b", count: 5 }] }],
        joiner: "+",
        caption: "6 red counters and 5 blue counters, joined: 11 in all.",
      },
    ],
  },
  {
    title: "ArrayGrid — equal sums, two-tone clusters (G1 U05 L4)",
    note: "Groups layout with '=': both sides counted, the balance idea without a scale.",
    specs: [
      {
        kind: "array",
        layout: "groups",
        clusters: [
          { dots: [{ tone: "a", count: 6 }, { tone: "b", count: 4 }] },
          { dots: [{ tone: "result", count: 10 }] },
        ],
        joiner: "=",
        caption: "Left side: 6 + 4 = 10. Right side: 10. The two sides are equal — the balance stays level.",
      },
    ],
  },
  /* ------------------------------------------------------------------ */
  /* Phase 2 (panel-visual-design-phase2.md §4 values and captions).     */
  /* ------------------------------------------------------------------ */
  {
    title: "Phase 2 · CoordinateGraph — system with ringed solution (C10 U08 L1)",
    note: "Two quantity lines, equation labels at the upper ends, the crossing as a result point with the gold attention ring.",
    specs: [
      {
        kind: "graph",
        xRange: [0, 8],
        yRange: [0, 8],
        lines: [
          { p1: [0, 1], p2: [3, 7], tone: "a", label: "y = 2x + 1" },
          { p1: [0, 7], p2: [7, 0], tone: "b", label: "y = −x + 7" },
        ],
        points: [{ at: [2, 5], label: "(2, 5)", tone: "result", ring: true }],
        caption: "The lines cross at (2, 5) — the one point that sits on both lines, so x = 2, y = 5 solves the system.",
      },
    ],
  },
  {
    title: "Phase 2 · CoordinateGraph — coincident lines (C10 U08 L6)",
    note: "The second line is dashed in its tone over the solid first — one line drawn twice; its label drops to the free end.",
    specs: [
      {
        kind: "graph",
        xRange: [0, 5],
        yRange: [0, 14],
        lines: [
          { p1: [0, 2], p2: [4, 14], tone: "a", label: "y = 3x + 2" },
          { p1: [0, 2], p2: [4, 14], tone: "b", label: "y = 3x + 2", coincident: true },
        ],
        caption: "Not two lines — one line drawn twice. Every point on it is a solution: infinitely many.",
      },
    ],
  },
  {
    title: "Phase 2 · CoordinateGraph — parallel lines, negative window (C10 U08 L2)",
    note: "Same slope, different intercepts; the window carries negatives because the mathematics needs them (P2-4).",
    specs: [
      {
        kind: "graph",
        xRange: [0, 6],
        yRange: [-6, 12],
        lines: [
          { p1: [0, 3], p2: [4, 11], tone: "a", label: "y = 2x + 3" },
          { p1: [0, -5], p2: [4, 3], tone: "b", label: "y = 2x − 5" },
        ],
        caption: "Same slope, different intercepts: the lines run side by side and never meet — no solution.",
      },
    ],
  },
  {
    title: "Phase 2 · CoordinateGraph — bars with a levelled mean line (G7 U09 L1)",
    note: "Bars mode: categories replace the x scale; the dashed gold level line is the mean.",
    specs: [
      {
        kind: "graph",
        xRange: [0, 5],
        yRange: [0, 7],
        axisLabels: { y: "goals" },
        bars: [
          { label: "Game 1", value: 2, tone: "a" },
          { label: "Game 2", value: 4, tone: "a" },
          { label: "Game 3", value: 3, tone: "a" },
          { label: "Game 4", value: 5, tone: "a" },
          { label: "Game 5", value: 6, tone: "a" },
        ],
        levelLine: { value: 4, label: "mean = 4 — levelled" },
        caption: "Level the five stacks to the dashed line and every game holds 4: the mean is the levelled height, 20 ÷ 5 = 4.",
      },
    ],
  },
  {
    title: "Phase 2 · CoordinateGraph — dilation with rays (G8 U07 L3)",
    note: "Original in tone a, image in tone b, dashed ink rays from the origin through each vertex pair.",
    specs: [
      {
        kind: "graph",
        xRange: [0, 7],
        yRange: [0, 11],
        polygons: [
          { points: [[1, 2], [3, 2], [1, 5]], tone: "a", vertexLabels: ["A", "B", "C"] },
          { points: [[2, 4], [6, 4], [2, 10]], tone: "b", vertexLabels: ["A′", "B′", "C′"] },
        ],
        rays: [{ to: [2, 4] }, { to: [6, 4] }, { to: [2, 10] }],
        caption: "Every vertex doubled its coordinates — A(1, 2) → A′(2, 4) — and each dashed ray from the origin passes through a vertex and its image: the straight-line test.",
      },
    ],
  },
  {
    title: "Phase 2 · CircleDiagram — named parts (G7 U07 L1)",
    note: "Radius at −40° in maple, diameter horizontal in mblue, labels in ink beside their segments.",
    specs: [
      {
        kind: "circle",
        centreLabel: "O",
        radius: { label: "r = 6 cm" },
        diameter: { label: "d = 12 cm" },
        caption: "The diameter is two radii in a straight line through the centre: d = 2 × 6 = 12 cm.",
      },
    ],
  },
  {
    title: "Phase 2 · CircleDiagram — sectors (G7 U07 L3)",
    note: "Four equal sectors clockwise from the top; boundaries are ink radii, fills neutral.",
    specs: [
      {
        kind: "circle",
        sectors: [
          { angle: 90, label: "90°" },
          { angle: 90, label: "90°" },
          { angle: 90, label: "90°" },
          { angle: 90, label: "90°" },
        ],
        caption: "Four equal slices: the angles around the centre fill one whole turn — 360 ÷ 4 = 90° each.",
      },
    ],
  },
  {
    title: "Phase 2 · CircleDiagram — circle graph (G7 U09 L4)",
    note: "Sectors carry data labels (name + percent + angle); the 36° sector still labels inside (outside labels start under 28°).",
    specs: [
      {
        kind: "circle",
        sectors: [
          { angle: 90, label: "Spring 25% — 90°" },
          { angle: 180, label: "Summer 50% — 180°" },
          { angle: 54, label: "Fall 15% — 54°" },
          { angle: 36, label: "Winter 10% — 36°" },
        ],
        caption: "Each angle is the percent OF 360°: 25% → 90°, 50% → 180°, 15% → 54°, 10% → 36°. The angles sum to 360° — check passed.",
      },
    ],
  },
  {
    title: "Phase 2 · CircleDiagram — the square on the radius (G7 U07 L5)",
    note: "radiusSquare: gold-soft square built outward on the radius, side ticks, area label derived from the radius (5² = 25 cm²).",
    specs: [
      {
        kind: "circle",
        radius: { label: "r = 5 cm" },
        radiusSquare: true,
        caption: "The square on the radius is 5 × 5 = 25 cm². The circle's area is π of those squares: 3.14 × 25 = 78.5 cm².",
      },
    ],
  },
  {
    title: "Phase 2 · CircleDiagram — circumference label (G7 U07 L1 gate)",
    note: "The circumference label sits above the circle, joined to the rim by the thin arc arrow.",
    specs: [
      {
        kind: "circle",
        radius: { label: "r = 7 cm" },
        diameter: { label: "d = 14 cm" },
        circumferenceLabel: "C ≈ 44 cm",
        caption: "d = 14 cm, and the trip around the rim is a little more than 3 diameters — about 44 cm.",
      },
    ],
  },
  {
    title: "Phase 2 · LabelledTriangle — Pythagoras squares (G8 U08 L1)",
    note: "Squares built outward: legs in maple-soft / mblue-soft, the hypotenuse square in mgreen-soft, areas in ink.",
    specs: [
      {
        kind: "triangle",
        legs: [3, 4],
        sideLabels: ["3 cm", "5 cm", "4 cm"],
        showSquares: true,
        squareLabels: ["9", "25", "16"],
        caption: "Square the legs: 9 + 16 = 25. The hypotenuse's square is 25, so the hypotenuse is √25 = 5 cm.",
      },
    ],
  },
  {
    title: "Phase 2 · LabelledTriangle — angles with equal sides (G8 U08 L3)",
    note: "Angles mode on a 10-unit base; one ink tick on each equal side — equality is a mark, not a colour.",
    specs: [
      {
        kind: "triangle",
        angles: [72, 36, 72],
        sideLabels: [null, null, null],
        angleLabels: ["72°", "?", "72°"],
        equalSides: [0, 1],
        caption: "The two base angles are equal — the ticks mark the equal sides opposite them. Two 72° angles leave how much for the vertex?",
      },
    ],
  },
  {
    title: "Phase 2 · LabelledTriangle — similar pair at true scale (G8 U07 L1)",
    note: "Pair mode: one shared scale, baselines aligned — Q is drawn exactly twice P (P2-9).",
    specs: [
      {
        kind: "triangle",
        sides: [12, 13, 5],
        sideLabels: ["12 cm", "13 cm", "5 cm"],
        label: "Triangle P",
        second: {
          sides: [24, 26, 10],
          sideLabels: ["24 cm", "26 cm", "10 cm"],
          label: "Triangle Q",
        },
        caption: "Side by side at true scale: Q is P stretched by the same factor on every side. Find it, then verify it three times.",
      },
    ],
  },
  {
    title: "Phase 2 · LabelledTriangle — right angle at B (G8 U08 L1)",
    note: "Sides mode: C placed by the law of cosines; the square corner sits at B, so AC is the hypotenuse.",
    specs: [
      {
        kind: "triangle",
        sides: [4, 3, 5],
        sideLabels: ["AB = 4 cm", "BC = 3 cm", "AC = 5 cm"],
        vertexLabels: ["A", "B", "C"],
        rightAngleAt: 1,
        caption: "The right angle sits at B, so the side opposite it — AC, the side that never touches B — is the hypotenuse.",
      },
    ],
  },
  {
    title: "Phase 2 · RatioTable — equivalent ratios (G6 U05 L2)",
    note: "A real table; the deciding column (the ×4 landing) carries the gold-soft fill and gold outline.",
    specs: [
      {
        kind: "ratioTable",
        rowLabels: ["Concentrate (cups)", "Water (cups)"],
        columns: [
          { top: "2", bottom: "3" },
          { top: "4", bottom: "6" },
          { top: "6", bottom: "9" },
          { top: "8", bottom: "12" },
        ],
        highlightCol: 3,
        caption: "Multiply BOTH terms by the same number and the taste never changes: 2 : 3 = 8 : 12.",
      },
    ],
  },
  {
    title: "Phase 2 · RatioTable — unit price (G6 U05 L5)",
    note: "Scaling DOWN to the unit column; the highlight marks where the table lands.",
    specs: [
      {
        kind: "ratioTable",
        rowLabels: ["Potatoes (kg)", "Cost ($)"],
        columns: [
          { top: "3", bottom: "6.75" },
          { top: "1", bottom: "2.25" },
        ],
        highlightCol: 1,
        caption: "Scale down by 3 until the second term is 1: the unit price is $2.25 per kg. Deals are judged per 1 unit — never by the sticker.",
      },
    ],
  },
  {
    title: "Phase 2 · DoubleNumberLine — unit rate (G6 U05 L4)",
    note: "Every aligned pair joins with a gold connector; the ringed pair above 1 is the unit rate.",
    specs: [
      {
        kind: "doubleLine",
        top: {
          label: "hours",
          max: 4,
          marks: [
            { value: 0, text: "0" },
            { value: 1, text: "1", emphasis: true },
            { value: 2, text: "2" },
            { value: 3, text: "3" },
            { value: 4, text: "4" },
          ],
        },
        bottom: {
          label: "km",
          max: 240,
          marks: [
            { value: 0, text: "0" },
            { value: 60, text: "60", emphasis: true },
            { value: 120, text: "120" },
            { value: 180, text: "180" },
            { value: 240, text: "240" },
          ],
        },
        caption: "The ringed pair is the unit rate: above 1 hour sits 60 km. The car travels 60 km per hour.",
      },
    ],
  },
  {
    title: "Phase 2 · DoubleNumberLine — two counts, one shared zero (G6 U05 L1)",
    note: "Only the 0 marks align, so only one connector draws — the counts are not claimed equivalent.",
    specs: [
      {
        kind: "doubleLine",
        top: { label: "apples", max: 8, marks: [{ value: 0, text: "0" }, { value: 4, text: "4" }] },
        bottom: { label: "oranges", max: 8, marks: [{ value: 0, text: "0" }, { value: 6, text: "6" }] },
        caption: "One line counts apples, the other oranges. Both start at 0 — the order you name them in is the ratio: apples to oranges is 4 : 6.",
      },
    ],
  },
  {
    title: "Phase 2 · PolygonSet — rectangle with parallel pairs (G3 U08 L1)",
    note: "Single arrows on the first parallel pair, double on the second; square corners on all four right angles.",
    specs: [
      {
        kind: "polygons",
        shapes: [
          {
            preset: "rectangle",
            w: 6,
            h: 3,
            parallelPairs: [[0, 2], [1, 3]],
            rightAngles: [0, 1, 2, 3],
            label: "rectangle",
          },
        ],
        caption: "Matching arrows mark the parallel pairs: top with bottom, left with right — same distance apart, never meeting. The little squares mark right angles.",
      },
    ],
  },
  {
    title: "Phase 2 · PolygonSet — parallelogram cut and height (G7 U07 L6)",
    note: "The left end's triangle is filled tone b with a dashed cut edge; the dashed height drops from the top side to the base.",
    specs: [
      {
        kind: "polygons",
        shapes: [
          {
            preset: "parallelogram",
            w: 9,
            h: 5,
            sideLabels: ["b = 9 cm", "6 cm", null, null],
            dashedHeight: { label: "h = 5 cm" },
            cutRegion: "left",
          },
        ],
        caption: "Cut the blue triangle off the left and it slides to the right end: a 9 by 5 rectangle. A = b × h = 45 cm² — the slanted 6 cm is never multiplied.",
      },
    ],
  },
  {
    title: "Phase 2 · PolygonSet — the sort set (G3 U08 L4)",
    note: "Four shapes wrap into the two-row layout; each gets an equal slot and its name underneath.",
    specs: [
      {
        kind: "polygons",
        shapes: [
          { preset: "equilateralTriangle", label: "A" },
          { preset: "square", label: "B" },
          { preset: "regularPentagon", label: "C" },
          { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], label: "D" },
        ],
        caption: "Rule: all sides equal. A — in. B — in. C — in. D's sides go 6, 4, 6, 4: out. The rule never changes mid-sort.",
      },
    ],
  },
  {
    title: "Phase 2 · PolygonSet — flipped right triangle (G3 U08 L5)",
    note: "Transform variant: the flip mirrors the positions; the right-angle marker and label re-render upright.",
    specs: [
      {
        kind: "polygons",
        shapes: [
          { preset: "rightTriangle", flip: true, rightAngles: [2], label: "the same right triangle, flipped" },
        ],
        caption: "Flipped over, the right angle sits on the left now. It is still a right angle — the book corner still fits it exactly.",
      },
    ],
  },
  {
    title: "Phase 2 · PolygonSet — similar pair at shared scale (G8 U07 L1)",
    note: "sharedScale: one scale serves the whole set (P2-9), so the enlargement renders at its true 1.4× size beside the original — in the default per-slot fit each shape would fill its own slot and the pair would look the same size.",
    specs: [
      {
        kind: "polygons",
        sharedScale: true,
        shapes: [
          { preset: "rectangle", w: 10, h: 15, sideLabels: ["10 cm", "15 cm", null, null], label: "original photo" },
          { preset: "rectangle", w: 14, h: 21, sideLabels: ["14 cm", "21 cm", null, null], label: "enlargement" },
        ],
        caption: "Check BOTH pairs: 14 ÷ 10 = 1.4 and 21 ÷ 15 = 1.4. One multiplier for every corresponding length — that is what makes the figures similar.",
      },
    ],
  },
  {
    title: "Phase 2 · BalanceScale — the fair move, after the move (G3 U07 L3)",
    note: "Level state; crossed counters on BOTH pans are the 4 taken off — one picture, one state (P2-6).",
    specs: [
      {
        kind: "balance",
        left: {
          groups: [{ boxes: 1, boxLabel: "□" }, { count: 4, tone: "a", crossed: 4 }],
          label: "□ + 4",
        },
        right: { groups: [{ count: 11, tone: "a", crossed: 4 }], label: "11" },
        tilt: "level",
        caption: "Take 4 off BOTH pans — the crossed counters — and the beam stays level: the box alone balances the 7 that remain. □ = 7.",
      },
    ],
  },
  {
    title: "Phase 2 · BalanceScale — two addends, two tones (G3 U07 L1)",
    note: "First group tone a, second group tone b — the family's two-addend convention on a new surface.",
    specs: [
      {
        kind: "balance",
        left: { groups: [{ count: 6, tone: "a" }, { count: 4, tone: "b" }], label: "6 + 4" },
        right: { groups: [{ count: 5, tone: "a" }, { count: 5, tone: "b" }], label: "5 + 5" },
        caption: "Left pan: 6 + 4 = 10. Right pan: 5 + 5 = 10. Same value on both pans — the beam sits level, and the equation is true.",
      },
    ],
  },
  {
    title: "Phase 2 · BalanceScale — moved-in rings (G4 U07 L4)",
    note: "The gold-ringed groups are the +3 added to both pans — moved in, the closed set's attention mark.",
    specs: [
      {
        kind: "balance",
        left: {
          groups: [{ count: 6, tone: "a" }, { count: 4, tone: "b" }, { count: 3, tone: "a", moved: true }],
          label: "9 + 4",
        },
        right: {
          groups: [{ count: 10, tone: "a" }, { count: 3, tone: "a", moved: true }],
          label: "13",
        },
        caption: "The ringed counters are the +3 — added to BOTH pans. 9 + 4 = 13 and the beam never tipped: whatever you do to one side, do to the other.",
      },
    ],
  },
  {
    title: "Phase 2 · BalanceScale — the 20-counter cap, stack rendering (G4 U07 L4)",
    note: "28 beads exceed the per-pan cap: the group draws as a stack of 10 plus its numeral (§3.6).",
    specs: [
      {
        kind: "balance",
        left: { groups: [{ boxes: 4, boxLabel: "n" }], label: "4 × n" },
        right: { groups: [{ count: 28, tone: "a" }], label: "28" },
        caption: "Four identical bags balance 28 loose beads. Split the 28 into 4 equal groups — that is dividing both sides by 4.",
      },
    ],
  },
  {
    title: "Phase 2 · BalanceScale — tipped state (component completeness only)",
    note: "tilt is specified in §3.6 but assigned NOWHERE in Phase 2 (§4.12) — rendered here only to prove the state exists: beam at 7°, low pan 26px lower, verdict in the aria.",
    specs: [
      {
        kind: "balance",
        left: { groups: [{ count: 7, tone: "a" }], label: "7" },
        right: { groups: [{ count: 4, tone: "a" }], label: "4" },
        tilt: "leftDown",
        caption: "Seven against four is not an equation — the beam tips toward the heavier pan.",
      },
    ],
  },
  {
    title: "Phase 2 · FractionModel — benchmark rule (G5 U05 L3)",
    note: "§1.3a extension: the gold rule cuts the bar at 6/12 with its label under the bar in ink.",
    specs: [
      {
        kind: "fraction",
        bars: [{ label: "5/12", parts: 12, shaded: 5, benchmark: { at: { n: 6, d: 12 }, label: "1/2" } }],
        line: {
          divisions: 12,
          points: [
            { at: { n: 1, d: 2 }, label: "1/2" },
            { at: { n: 5, d: 12 }, label: "5/12" },
          ],
        },
        caption: "Half of 12 parts is 6 parts. 5/12 stops one part short of the halfway line — so 5/12 < 1/2.",
      },
    ],
  },
  {
    title: "Phase 2 · ArrayGrid — hundred grid, filledCells (G4 U05 L4)",
    note: "§1.3c extension: the first 5 cells of the hundred grid shaded, the rest empty line2 tiles — hundredths, which no bar may draw (parts cap 24).",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 10,
        cols: 10,
        cell: "tile",
        filledCells: 5,
        caption: "5 cells of the hundred are shaded: 5/100 = 0.05 — not 0.5, which would shade 50.",
      },
    ],
  },
  {
    title: "Phase 2 · ArrayGrid — crossedRows, compensation (g3u05-6)",
    note: "§1.3b extension: the friendly array built whole, its last row crossed out — tone a under the cross.",
    specs: [
      {
        kind: "array",
        layout: "grid",
        rows: 10,
        cols: 6,
        crossedRows: 1,
        caption: "Build the friendly array: 10 groups of 6 = 60. Cross out the one group too many: 60 − 6 = 54. So 9 × 6 = 54.",
      },
    ],
  },
  {
    title: "Phase 2 · NumberLineJumps — duplicate points stack (G7 U09 L3)",
    note: "P2-3: the second point at 4 stacks above the first instead of overlapping — the count of points is data.",
    specs: [
      {
        kind: "numberLine",
        min: 0,
        max: 45,
        step: 5,
        points: [
          { value: 3, label: "3", tone: "ink" },
          { value: 4, label: "4", tone: "ink" },
          { value: 4, label: "4", tone: "ink" },
          { value: 5, label: "5", tone: "ink" },
          { value: 6, label: "6", tone: "ink" },
          { value: 40, label: "40 — the outlier", tone: "attention" },
        ],
        caption: "Before the 40-point game: mean 4.4, median 4, mode 4. After: the mean leaps to about 10.3 — the other two stay with the pack.",
      },
    ],
  },
  {
    title: "Wave 2 · MoneySet — count-up scaffold (G2 U02 L3 worked example + paired)",
    note: "The touch-and-count scaffold exists only on worked examples: the cumulative value prints under each dime — never on items, and the total is never printed as a total.",
    specs: [
      {
        kind: "moneySet",
        groups: [{ kind: "dime", count: 4 }],
        showCountUp: true,
        caption: "One dime is worth 10¢, so count by 10s — one count for each coin: 10, 20, 30, 40. 4 dimes are worth 40¢.",
      },
      {
        kind: "moneySet",
        groups: [{ kind: "dime", count: 5 }],
        showCountUp: true,
        caption: "5 dimes, counted by 10s: 10, 20, 30, 40, 50 — 50¢.",
      },
    ],
  },
  {
    title: "Wave 2 · MoneySet — item groups, no count-up (G2 U02 L3 #2, #6, #7)",
    note: "Item style: the coins are the givens and the count is the student's work — no scaffold, no total. Schematic ink-rim faces at true relative size (dime 0.80, quarter 1.00, loonie 1.10, toonie 1.18 with its double ring, bill a 2.2 × 1 rectangle); no palette tone ever colours a denomination.",
    specs: [
      {
        kind: "moneySet",
        groups: [{ kind: "quarter", count: 3 }],
        caption: "3 quarters. Quarters say \"count by 25s.\"",
      },
      {
        kind: "moneySet",
        groups: [{ kind: "toonie", count: 5 }],
        caption: "5 toonies. Count by 2s in dollars.",
      },
      {
        kind: "moneySet",
        groups: [{ kind: "bill10", count: 3 }],
        caption: "3 ten-dollar bills. Count by 10s in dollars.",
      },
    ],
  },
  {
    title: "Wave 3 · MoneySet — nickel & $5/$20 bills (G3 U02 L1/L2, G-1)",
    note: "The Wave 3 denominations: the nickel at true relative size 0.89 (between dime 0.80 and quarter 1.00), and $5/$20 bills on the bill10 frame. Count-up accumulates across mixed groups in spec order.",
    specs: [
      {
        kind: "moneySet",
        groups: [
          { kind: "quarter", count: 3 },
          { kind: "dime", count: 2 },
          { kind: "nickel", count: 1 },
        ],
        showCountUp: true,
        caption: "Count the quarters by 25s, then the dimes by 10s, then the nickel: 25, 50, 75, 85, 95, 100 — 100¢ in all.",
      },
      {
        kind: "moneySet",
        groups: [{ kind: "nickel", count: 7 }],
        showCountUp: true,
        caption: "7 nickels, counted by 5s: 5, 10, 15, 20, 25, 30, 35 — 35¢.",
      },
      {
        kind: "moneySet",
        groups: [
          { kind: "bill20", count: 2 },
          { kind: "bill10", count: 1 },
          { kind: "bill5", count: 1 },
        ],
        caption: "Two $20 bills, one $10 bill and one $5 bill. The bills are the givens — the total is your work.",
      },
    ],
  },
  {
    title: "Wave 3 · ClockFace — hour-hand creep (G3 U12 L2/L3, G-2)",
    note: "The hour hand is computed from hour + minute: just past 7 at 7:15, halfway between 10 and 11 at 10:30, almost at 5 at 4:40. The last face withholds the numerals (ticks only).",
    specs: [
      {
        kind: "clock",
        hour: 7,
        minute: 15,
        caption: "The minute hand points at the 3 — 15 minutes. The hour hand has just left the 7: 7:15.",
      },
      {
        kind: "clock",
        hour: 10,
        minute: 30,
        caption: "Half past: the minute hand points straight down at the 6, and the hour hand sits halfway between 10 and 11 — 10:30.",
      },
      {
        kind: "clock",
        hour: 4,
        minute: 40,
        caption: "The hour hand is almost at the 5, but it has not arrived — the hour is still 4. The minute hand at the 8 means 40 minutes: 4:40.",
      },
      {
        kind: "clock",
        hour: 8,
        minute: 0,
        showNumerals: false,
        caption: "No numerals — read the ticks. The long hand points straight up and the short hand points at the eighth hour tick: 8:00.",
      },
    ],
  },
  {
    title: "Wave 3 · AngleFigure — acute / right / obtuse / reflex (G3 U10, G-3)",
    note: "One base arm to the right; the opening arm turns counterclockwise. 90° draws the square corner marker; past 180° the gold arc sweeps the long way around.",
    specs: [
      {
        kind: "angle",
        degrees: 40,
        caption: "This opening is narrower than a square corner — an acute angle of 40°.",
      },
      {
        kind: "angle",
        degrees: 90,
        caption: "A square corner: the small square marks a right angle of exactly 90°.",
      },
      {
        kind: "angle",
        degrees: 130,
        vertexLabel: "B",
        armLabels: ["A", "C"],
        caption: "Wider than a square corner — an obtuse angle of 130°, with its vertex at B.",
      },
      {
        kind: "angle",
        degrees: 250,
        caption: "The opening goes the long way around past a straight line — a reflex angle of 250°.",
      },
      {
        kind: "angle",
        degrees: 65,
        rays: true,
        caption: "The same arms drawn as rays, with arrowheads — the form ray diagrams use.",
      },
    ],
  },
  {
    title: "Wave 3 · DotPlot — one dot per answer (G3 U13 L3, G-4)",
    note: "Dots stack above the value they answer for; the individual values stay visible instead of being totalled into bars.",
    specs: [
      {
        kind: "dotPlot",
        min: 0,
        max: 10,
        stacks: [
          { value: 3, count: 2 },
          { value: 4, count: 3 },
          { value: 5, count: 5 },
          { value: 6, count: 2 },
          { value: 7, count: 1 },
        ],
        axisLabel: "Number of pets",
        caption: "Each dot is one student's answer. The tallest stack stands above 5 — five students answered 5.",
      },
    ],
  },
  {
    title: "Wave 3 · Pictograph — symbol rows with a key (G4 U12, G-5)",
    note: "Whole symbols only at this band. The key is part of the figure: each row's value is symbols × the key.",
    specs: [
      {
        kind: "pictograph",
        symbol: "★",
        symbolName: "star",
        keyText: "each ★ stands for 10 books",
        rows: [
          { label: "Aspen", count: 6 },
          { label: "Cedar", count: 4 },
          { label: "Maple", count: 5 },
        ],
        caption: "Count the stars, then use the key: Aspen's 6 stars × 10 books = 60 books read.",
      },
      {
        kind: "pictograph",
        symbol: "●",
        symbolName: "circle",
        keyText: "each ● stands for 1 student",
        rows: [
          { label: "Walk", count: 8 },
          { label: "Bus", count: 5 },
        ],
        caption: "A key of 1 makes the pictograph a one-to-one count: 8 circles, 8 students walk.",
      },
    ],
  },
  {
    title: "Wave 3 · PlaceValue — decimal columns (G4 U01 L1/L2, G-6)",
    note: "A decimal point in the number adds a narrow point column plus Tenths and Hundredths columns. Whole-number charts render exactly as before (see the earlier sections).",
    specs: [
      {
        kind: "placeValue",
        variant: "read",
        number: "46,275.38",
        highlightPlace: "hundredths",
        caption: "The 8 sits in the hundredths place — the second column past the decimal point.",
      },
      {
        kind: "placeValue",
        variant: "values",
        number: "4,382.56",
        showExpanded: true,
        caption: "Past the point the places shrink by tens: 5 tenths is 0.5 and 6 hundredths is 0.06.",
      },
      {
        kind: "placeValue",
        variant: "compare",
        numbers: ["4,382.56", "4,382.65"],
        highlightFirstDifference: true,
        caption: "The whole parts match column for column; the first difference is in the tenths place — 5 tenths against 6 tenths.",
      },
    ],
  },
  {
    title: "Wave 3 · PlaceValue algorithm — decimal point & × (G4 U02, G4 U04 L3, G-7)",
    note: "Algorithm rows align ON the decimal point (Dev's misalignment in G4 U02 L1 is now drawable), and op \"mul\" renders the × sign with carries above the columns they are written over.",
    specs: [
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: { op: "add", top: "3.4", bottom: "2.75", result: "6.15" },
        caption: "Line up the decimal points and the tenths land under the tenths: 3.4 + 2.75 = 6.15.",
      },
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: {
          op: "sub",
          top: "7.2",
          bottom: "3.47",
          result: "3.73",
          digitOverrides: { 0: "6", "-1": "12" },
        },
        caption: "Regroup 1 one as 10 tenths: the 7 becomes 6 and the 2 tenths become 12 tenths — 7.2 − 3.47 = 3.73.",
      },
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: {
          op: "mul",
          top: "247",
          bottom: "3",
          result: "741",
          carriesAbove: { 1: 2, 2: 1 },
        },
        caption: "247 × 3: 7 × 3 = 21 (write 1, carry 2), 4 × 3 + 2 = 14 (write 4, carry 1), 2 × 3 + 1 = 7 — 741.",
      },
    ],
  },
  {
    title: "Wave 4 · PlaceValue — millions & thousandths",
    note: "W4-G5: a 7th whole digit activates the Millions column and a 3rd decimal digit activates the Thousandths column. Numbers with fewer digits render exactly as before (see the earlier PlaceValue sections). The algorithm path needed no new code — its place indices are powers of ten (6 = millions, −3 = thousandths).",
    specs: [
      {
        kind: "placeValue",
        variant: "values",
        number: "2,463,508",
        highlightPlace: "millions",
        showExpanded: true,
        caption: "Seven digits need the seventh column: the 2 sits in the millions place, so it is worth 2,000,000.",
      },
      {
        kind: "placeValue",
        variant: "values",
        number: "5,382.647",
        highlightPlace: "thousandths",
        showExpanded: true,
        caption: "Past the hundredths the places keep shrinking by tens: 6 tenths is 0.6, 4 hundredths is 0.04, and 7 thousandths is 0.007.",
      },
      {
        kind: "placeValue",
        variant: "compare",
        numbers: ["4,382.567", "4,382.568"],
        highlightFirstDifference: true,
        caption: "The two numbers agree through the hundredths place; the first difference is in the thousandths place — 7 thousandths against 8 thousandths.",
      },
      {
        kind: "placeValue",
        variant: "algorithm",
        algorithm: {
          op: "add",
          top: "1250000.375",
          bottom: "250000.125",
          result: "1500000.500",
          carriesAbove: { 5: 1, "-1": 1, "-2": 1 },
        },
        caption: "The thousandths carry first: 5 + 5 thousandths makes 10 thousandths — trade for 1 hundredth. The ten-thousands carry too: 5 + 5 ten-thousands trades for 1 hundred-thousand.",
      },
    ],
  },
  {
    title: "Wave 5 · NumberLine — rays for inequalities",
    note: "W5-G5: the numberLine kind gains an optional ray — a dot at the boundary value with an arrow running from it to one end of the line. A filled (closed) dot includes the boundary (≥ / ≤); an open dot excludes it (> / <). Specs without a ray render exactly as before (see the earlier NumberLine sections). The screen-reader sentence states the inequality in words, derived from the dot and the direction so it can never disagree with the drawing.",
    specs: [
      {
        kind: "numberLine",
        min: 0,
        max: 6,
        step: 1,
        ray: { from: 3, filled: true, label: "x ≥ 3" },
        caption: "The filled dot at 3 says 3 itself rides: x ≥ 3 includes its boundary, and the arrow runs right over every value past it.",
      },
      {
        kind: "numberLine",
        min: -5,
        max: 1,
        step: 1,
        ray: { from: -2, filled: false, direction: "left", label: "x < −2" },
        caption: "The open dot at −2 says the boundary stays out: x < −2 excludes −2 itself, and the arrow runs left over every value below it.",
      },
      {
        kind: "numberLine",
        min: 0,
        max: 70,
        step: 10,
        points: [
          { value: 45, label: "45" },
          { value: 61, label: "61" },
        ],
        ray: { from: 60, filled: true, direction: "left", label: "x ≤ 60" },
        caption: "At most 60: the filled dot at 60 with the arrow running left. The checked counts ride as plain points beside the ray — 45 is on it, 61 is past the boundary and off it.",
      },
      {
        kind: "numberLine",
        min: -4,
        max: 2,
        step: 1,
        ray: { from: -1.5, filled: false, direction: "right", label: "x > −1.5" },
        caption: "A boundary need not be a whole number: the open dot sits at −1.5, halfway between −2 and −1, and every value greater than −1.5 rides.",
      },
    ],
  },
  {
    title: "Wave 6 · BoxPlot & Venn",
    note: "W6-G4 + W6-G1: two NEW kinds, appended to the VisualSpec union — every earlier section on this page renders exactly as before. BoxPlot positions the five summary numbers it is GIVEN (the data computes them under the median-of-halves convention; the renderer never computes quartiles) and states all five in its screen-reader sentence. Venn draws two overlapping sets inside a universal-set frame; its region fields are text — a count or an element list — read back verbatim in the aria. Overlap only: a nested containment chain is not this kind. R16 extension: a boxPlot may carry a second dataset (label + its own five numbers) and render both as labelled rows — maple above, blue below — on one shared axis, the comparison G9 U08 L4 teaches; the aria then states both summaries under their labels. Single-plot specs render exactly as the base build left them.",
    specs: [
      {
        kind: "boxPlot",
        min: 2,
        q1: 5,
        median: 7,
        q3: 11,
        max: 19,
        axisLabel: "Test score",
        caption: "The whiskers are not symmetric: the left reaches only 3 below the box (5 down to 2), while the right stretches 8 above it (11 up to 19) — the top scores trail off, the bottom scores bunch up.",
      },
      {
        kind: "boxPlot",
        min: 3,
        q1: 6,
        median: 11,
        q3: 13,
        max: 16,
        axisLabel: "Snowfall (cm)",
        caption: "The median line is NOT in the middle of its box: the box runs from 6 to 13 (middle 9.5), but the median sits at 11, close to Q3 — the lower half of the middle 50% is spread wider than the upper half.",
      },
      {
        kind: "boxPlot",
        label: "P",
        min: 10,
        q1: 14,
        median: 17,
        q3: 20,
        max: 24,
        second: { label: "Q", min: 4, q1: 15, median: 17, q3: 19, max: 31 },
        axisMin: 0,
        axisMax: 35,
        step: 5,
        caption: "P and Q have the same median, 17, but Q spreads much wider overall: its whiskers run from 4 to 31, while P stays between 10 and 24. P's middle half is the wider box, though — 14 to 20 against Q's 15 to 19.",
      },
      {
        kind: "venn",
        frameLabel: "Numbers 1 to 30",
        leftLabel: "Multiples of 2",
        rightLabel: "Multiples of 3",
        leftOnly: "10",
        overlap: "5",
        rightOnly: "5",
        outside: "10",
        caption: "Count each region once: 10 multiples of 2 only, 5 multiples of 3 only, and 5 in the overlap — the multiples of 6, shared by both sets and counted a single time. 10 + 5 + 5 = 20 numbers are in at least one set; the other 10 are in neither.",
      },
      {
        kind: "venn",
        leftLabel: "Even numbers",
        rightLabel: "Multiples of 3",
        leftOnly: "2, 4, 8, 10",
        overlap: "6, 12",
        rightOnly: "3, 9, 15",
        caption: "Labels, not counts: each region names its own numbers. 6 and 12 are even AND multiples of 3, so they live in the overlap — every number sits in exactly one region.",
      },
    ],
  },
];

export default function DevVisualsPage() {
  // Dev-only proof page: in production it does not exist (404), so the
  // visual test surface is never exposed on the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="min-h-screen bg-cream py-10 px-4">
      <div className="max-w-[780px] mx-auto">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple">
          Dev proof page — not linked from the app
        </div>
        <h1 className="font-display font-extrabold text-[30px] mt-2">
          Visual component family
        </h1>
        <p className="text-ink2 text-[15px] mt-2 leading-relaxed">
          Every component rendered from panel-spec §4 example values. Each visual carries its
          caption and a generated screen-reader description. Static final state only — nothing
          here is interactive.
        </p>
        <div className="space-y-6 mt-8">
          {SECTIONS.map((s) => (
            <section key={s.title} className="bg-white border border-line rounded-[20px] p-7">
              <h2 className="font-display font-bold text-[17.5px]">{s.title}</h2>
              <p className="text-[13.5px] text-ink2 mt-1">{s.note}</p>
              <div className="mt-5 space-y-6">
                {s.specs.map((spec, i) => (
                  <VisualModel key={i} spec={spec} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

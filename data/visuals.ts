// Visual-model data types — the contract for the visual component family
// (panel spec §3, panel/panel-visual-design.md). Data files describe a
// visual with one of these specs; components in components/visuals/ render
// it. Colours are semantic Tones, never hex strings (spec rule D1).
// Fraction values are always rationals { n, d } with d > 0 — never floats.

export type Tone = "a" | "b" | "result" | "attention" | "ink" | "neutral";

export interface Rational {
  n: number;
  d: number;
}

// ---------------------------------------------------------------- FractionModel

export interface FractionBarSpec {
  label: string; // rendered above the bar; MUST contain the fraction as text, e.g. "3/4".
  // Continuation bars of the same mixed number (2nd whole onwards) may
  // carry a short continuation label instead: "whole", "bar 2", "and 2 quarters".
  parts: number; // equal segments, 2..24
  shaded: number; // segments filled with the bar's tone, from the left; 0..parts
  shadedB?: number; // next segments filled with tone "b" (second addend on one bar)
  crossedOut?: number; // the LAST crossedOut filled segments (of shaded+shadedB) are crossed
  tone?: Tone; // fill for `shaded`; default "a"
  benchmark?: { at: Rational; label: string }; // Phase 2 (§1.3a): a gold vertical
  // rule across the bar at this position, with `label` printed under the bar in
  // ink — the closed set's "deciding element" mark. At most one per bar.
}

export interface FractionLinePoint {
  at: Rational;
  label: string; // e.g. "3/4"
  sublabel?: string; // second name for the same point, e.g. "0.75" or "= 4/6"
  tone?: Tone; // marker colour; default "a"; labels follow §2.1 text rules
  labelSide?: "above" | "below"; // default "above"; use "below" to avoid a collision
}

export interface FractionLineJump {
  from: Rational;
  to: Rational;
  label?: string; // e.g. "+ 2/4"
  hops?: number; // if set, render `hops` equal arcs of size (to-from)/hops instead of one arc
}

export interface FractionModelSpec {
  kind: "fraction";
  bars: FractionBarSpec[]; // 1..6 bars, stacked in spec order (mixed numbers need up to 5–6)
  line?: {
    max?: number; // default 2. MUST stay 2 unless a value exceeds 2 (§5 rule 3)
    divisions: number; // segments per whole, 2..24
    points?: FractionLinePoint[];
    jumps?: FractionLineJump[];
    gap?: { from: Rational; to: Rational; label: string }; // bracket under the line: "the gap is 1/12"
  };
  caption: string;
}

// ---------------------------------------------------------------- PlaceValueChart

export type PlaceName =
  | "ones"
  | "tens"
  | "hundreds"
  | "thousands"
  | "tenThousands"
  | "hundredThousands"
  | "millions" // Wave 4 (W4-G5): 7-digit whole numbers activate this column
  | "tenths" // Wave 3 (G-6): decimal columns — the chart renders a decimal
  | "hundredths" // point column when the number string carries one
  | "thousandths"; // Wave 4 (W4-G5): a 3rd decimal digit activates this one

export interface PlaceValueChartSpec {
  kind: "placeValue";
  variant: "read" | "values" | "compare" | "algorithm";
  number?: string; // read/values: the number, WITH commas, e.g. "63,245".
  // Wave 3 (G-6): a decimal point is allowed, e.g. "46,275.38" — the chart
  // then adds a narrow point column plus tenths/hundredths columns.
  // Wave 4 (W4-G5): up to 7 whole digits ("2,463,508" adds a millions
  // column) and up to 3 decimal digits ("5,382.647" adds a thousandths
  // column); shorter numbers render exactly as before.
  numbers?: string[]; // compare: 2..4 numbers, stacked as rows in one chart;
  // decimal points allowed (rows align ON the point, not on string length)
  highlightPlace?: PlaceName; // the column that matters (ring + gold-soft fill)
  highlightFirstDifference?: boolean; // compare: auto-ring the first column (from the left) where rows differ
  showExpanded?: boolean; // values: render the expanded-form strip under the chart
  splitAfterPlace?: PlaceName; // read: a divider + part labels after this column ("48 thousand | 306")
  algorithm?: {
    // algorithm variant only
    op: "add" | "sub" | "mul"; // Wave 3 (G-7): "mul" renders the × sign
    top: string;
    bottom: string; // digit strings, no commas, e.g. top "8476", bottom "5389".
    // Wave 3 (G-7): a decimal point is allowed in top/bottom/result, e.g.
    // top "3.4", bottom "2.75" — it renders as its own narrow column and
    // the rows align ON the point. carriesAbove / digitOverrides keys are
    // PLACE indices — the power of ten: 0 = ones, 1 = tens, 6 = millions,
    // −1 = tenths, −2 = hundredths, −3 = thousandths (Wave 4, W4-G5);
    // the point column is never keyed.
    carriesAbove?: Record<number, number>; // placeIndex (0 = ones) -> carry digit written above that column
    digitOverrides?: Record<number, string>; // placeIndex -> regrouped value shown for `top`'s digit
    result: string;
  };
  caption: string;
}

// ---------------------------------------------------------------- TenFrame

export interface TenFrameSpec {
  kind: "tenFrame";
  filledA: number; // maple counters, 0..10, filled in reading order
  filledB?: number; // mblue counters continuing the fill (second part of a whole); filledA+filledB <= 10
  extras?: number; // counters drawn beside the frame (the "and N more" of 11..20)
  extrasTone?: Tone; // default "a"
  moved?: number; // the last `moved` counters inside the frame get a gold ring: "this one moved in"
  numerals?: boolean; // print the counting number (1,2,3…) under each filled cell
  caption: string;
}

// ---------------------------------------------------------------- NumberLineJumps

export interface NumberLineJumpsSpec {
  kind: "numberLine";
  orientation?: "horizontal" | "vertical"; // default horizontal; vertical = thermometer/elevation
  min: number;
  max: number; // range; bracket every value with >= 2 units of margin
  step?: number; // tick step; default by span rule in the component
  points?: { value: number; label: string; tone?: Tone; labelSide?: "above" | "below" }[];
  start?: number; // the start point: filled ink circle, labelled with its value
  jumps?: { from: number; to: number; label?: string; dashed?: boolean; hops?: number }[];
  bracket?: { from: number; to: number; label: string }; // distance/gap bracket under the axis
  // Wave 5 (W5-G5): the inequality ray — a dot at the boundary value with
  // an arrow running from it to one end of the line. filled = the closed
  // dot (the boundary itself is included: ≥ / ≤); an open dot excludes it
  // (> / <). direction defaults to "right". label is the inequality as
  // text, e.g. "x ≥ 3" — spoken in the aria description, never drawn (the
  // caption carries the visible words). Opt-in: specs without a ray
  // render exactly as before.
  ray?: { from: number; filled: boolean; direction?: "right" | "left"; label?: string };
  caption: string;
}

// ---------------------------------------------------------------- ArrayGrid

export interface ArrayGridSpec {
  kind: "array";
  layout: "grid" | "groups";
  // layout "grid"
  rows?: number;
  cols?: number; // rows x cols cells; rows*cols <= 100
  rowCounts?: number[]; // ragged alternative: dots per row, e.g. [4, 3]
  cell?: "dot" | "tile"; // default "dot"; "tile" = squares (area feel)
  splitCol?: number; // gold divider AFTER this column; cells past it use tone "b"
  splitRow?: number; // gold divider AFTER this row; cells past it use tone "b"
  crossedRows?: number; // Phase 2 (§1.3b): the LAST crossedRows rows render crossed
  // out (taken away — the compensation take-back). Cells keep tone "a" under the
  // cross. Mutually exclusive with splitRow (a grid is split OR crossed).
  filledCells?: number; // Phase 2 (§1.3c): grid layout only — the first
  // filledCells cells in reading order render tone "a"; the rest render empty.
  // The hundred grid (rows*cols = 100) for hundredths, which bars/lines cannot
  // draw (parts cap 24, §5 rule 12).
  shadeRows?: number; // first N rows tone "a", remaining rows "neutral" (fraction of a set)
  leftover?: number; // loose counters in a dashed gold-outline box beside the grid
  rowLabels?: string[]; // one label per row, e.g. ["Friend 1","Friend 2","Friend 3"]
  turnWith?: { rows: number; cols: number }; // render a second, smaller grid after an "=" (the turned array)
  // layout "groups"
  clusters?: { dots: { tone: Tone; count: number }[] }[]; // each cluster = one group of counters
  joiner?: "+" | "="; // symbol rendered between clusters
  caption: string;
}

// ---------------------------------------------------------------- CoordinateGraph
// Phase 2 (§3.1): points, lines, polygons and bars on a coordinate grid —
// systems of equations, dilations, and categorical bar graphs with a
// levelled mean line. At most two quantity lines ("a" and "b"); a third
// drawn element is structural (ink / dashed / attention ring), never a
// third quantity colour (§2 pressure point 1).

export interface CoordinateGraphSpec {
  kind: "graph";
  xRange: [number, number]; // bars mode: unused (categories replace the x scale)
  yRange: [number, number]; // bars mode: [0, max bar value + headroom]
  xStep?: number; // gridline/tick step; default: span/8 rounded to 1/2/5 × 10^k
  yStep?: number;
  axisLabels?: { x?: string; y?: string }; // e.g. { x: "visits", y: "cost ($)" }
  lines?: {
    p1: [number, number];
    p2: [number, number]; // the line is drawn through these two points, clipped
    tone?: Tone; // "a" for line 1, "b" for line 2; default "a"
    label?: string; // equation text, e.g. "y = 2x + 1", at the line's upper end
    coincident?: boolean; // lies exactly on the previous line: dashed over it
  }[];
  points?: {
    at: [number, number];
    label?: string; // e.g. "(2, 5)"
    tone?: Tone; // default "ink"; the solution point is "result"
    ring?: boolean; // gold ring around the marker (attention pairing)
  }[];
  polygons?: {
    points: [number, number][];
    tone?: Tone; // outline tone; fill is that tone's soft tint at 35%
    dashed?: boolean;
    vertexLabels?: string[]; // one per point, e.g. ["A", "B", "C"] / ["A′", "B′", "C′"]
  }[];
  rays?: { to: [number, number] }[]; // dashed ink segments from the origin (0,0)
  bars?: { label: string; value: number; tone?: Tone }[]; // one series only;
  // default tone "neutral"; the singled-out bar takes "a"
  levelLine?: { value: number; label: string }; // dashed gold horizontal (the
  // mean, levelled) with an ink label at the right end
  caption: string;
}

// ---------------------------------------------------------------- CircleDiagram
// Phase 2 (§3.2): one circle, its named parts, and its sectors — circle
// vocabulary, central angles, circle graphs, and the radius-square area
// picture. Sectors render neutral with ink labels; a singled-out sector may
// take tone "a" (§2 pressure point 2 — no rainbow pie).

export interface CircleDiagramSpec {
  kind: "circle";
  centreLabel?: string; // "O" — printed beside the centre dot
  radius?: { label: string }; // e.g. "r = 6 cm" — centre to rim at −40°; tone "a"
  diameter?: { label: string }; // e.g. "d = 12 cm" — horizontal through the
  // centre, rim to rim; tone "b"; label centred below the segment
  chord?: { label?: string }; // one chord, endpoints fixed at 150° and 30° on
  // the rim (upper chord, never through the centre); ink
  circumferenceLabel?: string; // e.g. "C = 31.4 cm" — above the circle, joined
  // to the rim by a thin ink arc arrow following the top of the rim
  sectors?: {
    // drawn from 12 o'clock, clockwise, in spec order
    angle: number; // degrees; a full set must sum to 360 (P2-5)
    label?: string; // name + percent and/or angle, per the assignment
    tone?: Tone; // default "neutral"; "a" only for a singled-out sector
  }[];
  radiusSquare?: boolean; // build the r × r square outward on the radius
  // segment: gold-soft fill, ink border, ink area label inside
  caption: string;
}

// ---------------------------------------------------------------- LabelledTriangle
// Phase 2 (§3.3): one triangle with named sides and angles (+ paired similar
// mode). Geometry is COMPUTED from the data — specified by sides, legs, or
// angles, never by freehand points (P2-8) — so the drawing is always the
// true shape of the numbers. Vertices: A bottom-left, B bottom-right, C top.

export interface TriangleGeometry {
  sides?: [number, number, number]; // [AB, BC, CA] — C placed by the law of cosines
  legs?: [number, number]; // right triangle: [base, height]; hypotenuse computed;
  // the right angle sits at A (or at B when rightAngleAt = 1)
  angles?: [number, number, number]; // [at A, at B, at C], must sum to 180;
  // drawn on a 10-unit base
  rightAngleAt?: 0 | 1 | 2; // vertex index of the right-angle marker; implied 0
  // (or per legs) in legs mode; required in sides/angles mode when true
}

export interface LabelledTriangleSpec extends TriangleGeometry {
  kind: "triangle";
  sideLabels: [string | null, string | null, string | null]; // [AB, BC, CA];
  // "?" is a label like any other (the unknown is named, not hidden)
  angleLabels?: [string | null, string | null, string | null]; // inside each vertex
  vertexLabels?: [string, string, string]; // "A", "B", "C"
  equalSides?: number[]; // side indices carrying one ink tick mark each
  showSquares?: boolean; // Pythagoras: a square built outward on each side —
  // leg squares maple-soft / mblue-soft, hypotenuse square mgreen-soft
  squareLabels?: [string, string, string]; // area text inside each square, [AB, BC, CA]
  areaLabel?: string; // centred inside the triangle, e.g. "15 cm²"
  label?: string; // name under the triangle, e.g. "Triangle P"
  second?: TriangleGeometry & {
    // paired similar-figures mode: a second triangle beside the first, at its
    // own scale, same orientation — drawn at true relative scale (P2-9)
    sideLabels: [string | null, string | null, string | null];
    angleLabels?: [string | null, string | null, string | null];
    areaLabel?: string;
    label?: string; // e.g. "Triangle Q"
  };
  caption: string;
}

// ---------------------------------------------------------------- RatioTable
// Phase 2 (§3.4): a REAL <table> (native semantics beat role="img"). Two
// components, not one "RatioModel" — the table is where you compute, the
// double line is where you see (decision P2-D1).

export interface RatioTableSpec {
  kind: "ratioTable";
  rowLabels: [string, string]; // e.g. ["Concentrate (cups)", "Water (cups)"]
  columns: { top: string; bottom: string }[]; // 2..5 columns, in scale order;
  // a missing term is the string "?" — the table shows the hole, not the answer
  highlightCol?: number; // the deciding column: gold-soft fill + gold outline
  caption: string;
}

// ---------------------------------------------------------------- DoubleNumberLine

export interface DoubleNumberLineSpec {
  kind: "doubleLine";
  top: {
    label: string;
    max: number;
    marks: { value: number; text: string; emphasis?: boolean }[];
  };
  bottom: {
    label: string;
    max: number;
    marks: { value: number; text: string; emphasis?: boolean }[];
  };
  caption: string;
}

// ---------------------------------------------------------------- PolygonSet
// Phase 2 (§3.5): drawn 2D shapes with labelable sides and angles. Shapes
// are preset + proportions, never freehand points, so a "regular pentagon"
// is always truly regular. Vertex order (binding): clockwise from the
// topmost — triangles: apex, bottom-right, bottom-left; quadrilaterals:
// top-left, top-right, bottom-right, bottom-left (rectangle sides are
// 0 top, 1 right, 2 bottom, 3 left). Side i runs vertex i → vertex i+1.

export type PolygonPreset =
  | "rectangle"
  | "square"
  | "parallelogram"
  | "rhombus"
  | "rightTriangle"
  | "equilateralTriangle"
  | "isoscelesTriangle"
  | "scaleneTriangle"
  | "regularPentagon"
  | "housePentagon"
  | "regularHexagon"
  | "regularOctagon";

export interface PolygonShapeSpec {
  preset: PolygonPreset;
  w?: number;
  h?: number; // proportions (unitless); only the RATIO matters
  points?: [number, number][]; // explicit vertices instead of a preset, in a
  // 10×10 local box, y down, clockwise from the topmost vertex (escape hatch)
  label?: string; // name under the shape, e.g. "Shape 1 — square", "A"
  sideLabels?: (string | null)[]; // one per side, in vertex order
  angleLabels?: (string | null)[]; // one per vertex, same order
  equalSideGroups?: number[][]; // groups of side indices: group 1 sides get one
  // ink tick, group 2 gets two — equality is a mark, not a colour
  parallelPairs?: [number, number][]; // pairs of side indices: matching ink
  // arrowheads — first pair single arrow, second pair double arrow
  rightAngles?: number[]; // vertex indices carrying the square marker
  vertexDots?: boolean; // ink dots on every vertex (counting vertices)
  areaLabel?: string; // centred inside the shape, e.g. "36 cm²"
  rotate?: number; // degrees clockwise (transformations)
  flip?: boolean; // mirror horizontally (reflection)
  dashedHeight?: { label: string }; // a dashed ink perpendicular (parallelogram
  // altitude / triangle altitude from the apex); label beside its top end
  cutRegion?: "left" | "right"; // parallelogram only: that end's triangle is
  // filled tone "b", its cut edge dashed — the piece that slides
  ghostParallelogram?: boolean; // triangle only: the dashed ink outline of the
  // matching parallelogram the triangle is half of
}

export interface PolygonSetSpec {
  kind: "polygons";
  shapes: PolygonShapeSpec[]; // 1..6; a row, wrapping to two rows above 3 shapes
  sharedScale?: boolean; // true relative scale across the set (P2-9): ONE
  // scale serves every shape — the largest shape fits its slot and the rest
  // render proportionally smaller, so a similar-figures pair shows its true
  // size ratio on screen. Default off: each shape fills its own slot.
  caption: string;
}

// ---------------------------------------------------------------- BalanceScale
// Phase 2 (§3.6): the balance, in the family language — the family's own
// counters, the closed set's marks (crossed = taken away, gold ring = moved
// in), the unknown a labelled ink box. Tilt is a STATE, not a mark, and its
// aria states the verdict in words (never angle-alone).

export interface BalanceGroup {
  count?: number; // loose counters in this group (tone per `tone`)
  boxes?: number; // covered boxes in this group (ink outline, boxLabel inside)
  boxLabel?: string; // "□" (Grade 3) or "n" (Grade 4); default "□"
  tone?: Tone; // counters only; default "a" for a pan's first counter group,
  // "b" for its second — set explicitly in data, as with fraction bars
  crossed?: number; // the last `crossed` counters of this group are crossed out
  moved?: boolean; // the whole group is gold-ringed (moved in — added to this
  // pan in the step the visual pictures)
}

export interface BalanceScaleSpec {
  kind: "balance";
  left: { groups: BalanceGroup[]; label: string }; // label = the expression
  right: { groups: BalanceGroup[]; label: string }; // text under the pan, "□ + 4"
  tilt?: "level" | "leftDown" | "rightDown"; // default "level". A tilted scale
  // is a FALSE equation — one state per visual (P2-6)
  caption: string;
}

// ---------------------------------------------------------------- MoneySet
// Wave 2 (§2): a group of same-kind Canadian coins (or bills) — the
// coins ARE the givens of the skip-counting-by-value lessons, and no other
// kind draws money. Schematic pieces: ink rim, neutral fill, denomination
// text on the face. Coins are objects, not quantities — palette tones stay
// out of this component entirely (never colour-code a denomination).
// Wave 3 (G-1): nickel + $5 / $20 bills complete the denominations the
// Grades 3–4 money lessons name. US variants add the penny and the
// $1 bill (the US dollar is paper; loonie/toonie remain Canadian-only).

export type CoinKind =
  | "nickel"
  | "dime"
  | "quarter"
  | "loonie"
  | "toonie"
  | "penny"
  | "bill1"
  | "bill5"
  | "bill10"
  | "bill20";

export interface MoneySetSpec {
  kind: "moneySet";
  caption: string;
  groups: { kind: CoinKind; count: number }[]; // 1..3 groups, spec order;
  // count 1..12 each; total pieces <= 20
  showCountUp?: boolean; // WE scaffold only: the cumulative value printed
  // under each piece (the touch-and-count scaffold). Items never set it —
  // in an item the count is the student's work. The total is never printed.
}

// ---------------------------------------------------------------- ClockFace
// Wave 3 (G-2): an analog clock face — the hour hand's creep between
// numerals and the minute hand's numeral ARE the data of the telling-time
// lessons, and no other kind draws hands. A clock is a tool face, drawn
// like the MoneySet pieces: ink on neutral, no palette tones. The hour
// hand's position is computed FROM hour+minute (at 7:15 it has moved a
// quarter of the way from 7 toward 8) — never drawn at the bare hour.

export interface ClockFaceSpec {
  kind: "clock";
  hour: number; // 1..12, as read on the face
  minute: number; // 0..59
  showNumerals?: boolean; // default true: the 1..12 labels; false = tick
  // marks only (the numerals themselves become the student's work)
  caption: string;
}

// ---------------------------------------------------------------- AngleFigure
// Wave 3 (G-3): a general two-arm angle — two arms from one vertex with
// the opening arc. Circle sectors and in-shape angle labels are closed
// objects; this is the free opening the angle lessons teach. One arm is
// the base (to the right); the second opens counterclockwise by
// `degrees`. 90° draws the square corner marker instead of an arc;
// > 180° is a reflex angle and the arc sweeps the long way around.

export interface AngleFigureSpec {
  kind: "angle";
  degrees: number; // the opening, 1..359
  label?: string; // degree label beside the arc; default `${degrees}°`
  vertexLabel?: string; // e.g. "B" — printed under the vertex
  armLabels?: [string | null, string | null]; // end labels for the
  // [base arm, opening arm]; null = unlabelled end
  rays?: boolean; // arrowheads on both arm ends (ray diagrams)
  caption: string;
}

// ---------------------------------------------------------------- DotPlot
// Wave 3 (G-4): dots stacked above a number line — one dot per answer, so
// the individual values stay visible (bar graphs aggregate them away,
// which is exactly the property the statistics lessons teach).

export interface DotPlotSpec {
  kind: "dotPlot";
  min: number;
  max: number; // axis range; every stack value must sit inside it
  step?: number; // tick step; default by the numberLine span rule
  stacks: { value: number; count: number }[]; // dots above each value
  axisLabel?: string; // e.g. "Number of pets" — printed under the axis
  caption: string;
}

// ---------------------------------------------------------------- Pictograph
// Wave 3 (G-5): rows of a repeated symbol glyph scaled by a printed key.
// Wave 3 band: WHOLE symbols only — no half symbols in this build.

export interface PictographSpec {
  kind: "pictograph";
  symbol: string; // one glyph, e.g. "★" — drawn as text, never clip-art
  symbolName?: string; // aria name for the glyph, e.g. "star";
  // default "symbol"
  rows: { label: string; count: number; tone?: Tone }[]; // count = whole
  // symbols in the row; default tone "a" (the family's counter colour)
  keyText: string; // the key's words after "Key:", glyph included, e.g.
  // "each ★ stands for 10 books"
  caption: string;
}

// ---------------------------------------------------------------- BoxPlot
// Wave 6 (W6-G4): a box-and-whisker plot of a five-number summary — the
// title skill of G9 U08, and a display no other kind can fake (a dot plot
// shows the raw values, a bar graph aggregates them; neither IS the
// summary). The five numbers are GIVEN values, computed by the DATA
// author under the median-of-halves convention (G9 ruling): the renderer
// NEVER computes quartiles — it only positions what the spec carries.
// min/max are the whisker ends (the most extreme non-outlier values);
// a separate outlier point is deliberately not a v1 field. Because
// min/max name data here, the axis bounds take their own names
// (DotPlot's min/max ARE its axis bounds — same convention, no clash).
// R16 extension: an optional `second` dataset renders a comparison plot —
// two labelled rows on one shared axis; single-plot specs are unchanged.

export interface BoxPlotSpec {
  kind: "boxPlot";
  label?: string; // the first dataset's name — comparison plots only
  // (R16 extension); a single plot needs no name
  min: number; // left whisker end
  q1: number; // the box's left edge (first quartile)
  median: number; // the line inside the box
  q3: number; // the box's right edge (third quartile)
  max: number; // right whisker end
  second?: {
    // R16 extension: a second dataset drawn as its own row on the SAME
    // axis (stacked rows, each labelled) — comparing two distributions
    // is G9 U08 L4's skill, and one spec must carry both summaries.
    // First dataset renders maple (tone "a"), second blue (tone "b");
    // the axis bounds widen to cover both datasets.
    label: string; // the second dataset's name
    min: number;
    q1: number;
    median: number;
    q3: number;
    max: number;
  };
  axisMin?: number; // axis bounds; default: the whisker span padded by
  axisMax?: number; // 10% at each end (floored / ceiled to whole numbers)
  step?: number; // tick step; default by the component's span rule
  axisLabel?: string; // e.g. "Score out of 50" — printed under the axis
  caption: string;
}

// ---------------------------------------------------------------- VennDiagram
// Wave 6 (W6-G1): two overlapping circles inside a universal-set frame —
// the overlap lens IS the intersection, the region no single `circle`
// can draw and no bar chart can show without double-counting it (the
// exact misconception G9 U09 teaches against). Region fields are TEXT:
// a count ("8") or an element list ("2, 4, 8") — the data carries what
// the lesson states, and the aria reads the fields verbatim, so speech
// can never disagree with the drawing. Set A (left) is tone "a", set B
// (right) is tone "b" — the family's two-quantity convention. A nested
// (containment) chain is NOT this kind: v1 draws overlap only.

export interface VennDiagramSpec {
  kind: "venn";
  leftLabel: string; // set A's name, printed over the left circle
  rightLabel: string; // set B's name, printed over the right circle
  leftOnly?: string; // text in the A-only region (count or elements)
  overlap?: string; // text in the overlap (A ∩ B)
  rightOnly?: string; // text in the B-only region
  outside?: string; // text outside both circles, inside the frame
  frameLabel?: string; // the universal set's name, e.g. "Universal set"
  caption: string;
}

// ---------------------------------------------------------------- The union

export type VisualSpec =
  | FractionModelSpec
  | PlaceValueChartSpec
  | TenFrameSpec
  | NumberLineJumpsSpec
  | ArrayGridSpec
  | CoordinateGraphSpec
  | CircleDiagramSpec
  | LabelledTriangleSpec
  | RatioTableSpec
  | DoubleNumberLineSpec
  | PolygonSetSpec
  | BalanceScaleSpec
  | MoneySetSpec
  | ClockFaceSpec
  | AngleFigureSpec
  | DotPlotSpec
  | PictographSpec
  | BoxPlotSpec
  | VennDiagramSpec;

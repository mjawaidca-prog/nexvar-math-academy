// Lesson G4U08 L4 - transcribed from curriculum/content/G4U08-shape-properties.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U08L4_GOAL =
  "I can tell whether two angles are complementary (they compose 90°) or supplementary (they compose 180°), and I can find a missing angle partner.";

export const G4U08L4_VOCAB = [
  { term: "Angle", def: "the amount of turn between two sides that meet at a corner, measured in degrees (°)." },
  { term: "Complementary angles", def: "two angles that compose 90° - together they make exactly a right angle." },
  { term: "Supplementary angles", def: "two angles that compose 180° - together they make exactly a straight angle (a straight line)." },
];

export const G4U08L4_TEACHING = {
  workedExample:
    "Picture the corner of a page - a right angle, 90°. A line drawn from the corner splits it into two angles: 30° and 60°. Step 1: Add the pair: 30 + 60 = 90. Step 2: Two angles that compose 90° are called complementary angles. These two are complementary. Step 3 (finding a missing partner): If one angle is 48°, its complementary partner is 90 - 48 = 42°. Check: 48 + 42 = 90. Say it plainly: complementary is a claim about a SUM. You cannot call a single angle complementary, and you cannot decide without adding.",
  selfExplanation: {
    prompt: "Why must you ADD the two angles before calling them complementary?",
    choices: [
      "Complementary is defined by the sum composing 90° - only the sum can prove it",
      "Adding is the first step of every geometry question",
    ],
    answer: "Complementary is defined by the sum composing 90° - only the sum can prove it",
  },
  paired: "Are 35° and 55° complementary? -> Yes: 35 + 55 = 90",
  faded:
    "\"The complementary partner of 25° is 90 - 25 = ___°\" -> 65°",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [{ angle: 30, label: "30°", tone: "a" }, { angle: 60, label: "60°", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "The two sectors together fill exactly one quarter of the circle: 30° + 60° = 90°, so the angles are complementary.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [{ angle: 35, label: "35°", tone: "a" }, { angle: 55, label: "55°", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "35° and 55° fill the quarter circle exactly: 35 + 55 = 90 — complementary.",
    } satisfies VisualSpec,
  },
};

export const G4U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Angles of 25° and 65° are placed together at one corner. Are they complementary, supplementary, or neither? Show the sum.",
    answer: "Complementary: 25 + 65 = 90°", accept: ["Complementary"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 25, label: "25°", tone: "a" }, { angle: 65, label: "65°", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "Add before you name: the pair fills the quarter circle, so the sum is 90°.",
    },
    hints: [
      "What must you calculate before any name can be given?",
      "Add the pair: 25 + 65. Compare the result with the two magic sums, 90 and 180.",
      "Your sum lands exactly on one of the magic sums - name the pair by that sum.",
    ],
    wrongFeedback: "Names come from sums. If your sum is 90, the pair is complementary - never judge by whether the angles \"look small.\"",
  },
  {
    n: 2, type: "short",
    question: "One angle measures 36°. Find its complementary partner.",
    answer: "54°",
    visual: {
      kind: "circle",
      sectors: [{ angle: 36, label: "36°", tone: "a" }, { angle: 54, label: "?", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "The two sectors must fill the quarter circle exactly — the ? sector is whatever 36° needs to reach 90°.",
    },
    hints: [
      "Complementary partners compose which total?",
      "The total is 90, and one part is 36 - a subtraction finds the other part.",
      "Calculate 90 - 36.",
    ],
    wrongFeedback: "If you subtracted from 180, you used the supplementary total. Complementary partners live inside a right angle: 90.",
  },
  {
    n: 3, type: "mc",
    question: "Which pair of angles is supplementary?",
    choices: ["40° and 50°", "90° and 90°", "60° and 60°", "30° and 140°"], answer: "90° and 90°",
    hints: [
      "Supplementary pairs must sum to exactly which number?",
      "Add each pair: one pair sums to 90 (that is the complementary trap), two pairs miss 180 entirely.",
      "Only one pair sums to exactly 180 - find it by adding all four.",
    ],
    wrongFeedback: "Option A is the trap: it sums to 90, which is complementary. Supplementary means 180, exactly.",
  },
  {
    n: 4, type: "short",
    question: "One angle on a straight line measures 125°. Find its partner on the line.",
    answer: "55°",
    visual: {
      kind: "circle",
      sectors: [{ angle: 125, label: "125°", tone: "a" }, { angle: 55, label: "?", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "The pair fills exactly half the circle — a straight angle — so the ? sector is whatever 125° needs to reach 180°.",
    },
    hints: [
      "Angles on a straight line compose which total?",
      "The total is 180 and one part is 125.",
      "Calculate 180 - 125.",
    ],
    wrongFeedback: "A straight line is a straight angle: 180°. Subtracting from 90 would squeeze the pair into a page corner - wrong picture.",
  },
  {
    n: 5, type: "short",
    question: "Two angles together fill the corner of a book exactly (a right angle). One of them measures 38°. How big is the other angle, and are the two angles complementary or supplementary?",
    answer: "52°, and the pair is complementary", accept: ["52°; complementary"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 38, label: "38°", tone: "a" }, { angle: 52, label: "?", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "A book corner is a quarter circle: the two angles inside it must compose 90°.",
    },
    hints: [
      "A book corner is which benchmark angle, and what total does that set?",
      "The total is 90. The missing part is 90 - 38.",
      "Calculate it, then name the pair by its total.",
    ],
    wrongFeedback: "Two answers were asked: the size AND the name. A pair composing 90° is complementary - supplementary pairs need a straight line's 180°.",
  },
  {
    n: 6, type: "short",
    question: "Two angles sit side by side on a straight line. One measures 112°. How big is the other?",
    answer: "68°",
    visual: {
      kind: "circle",
      sectors: [{ angle: 112, label: "112°", tone: "a" }, { angle: 68, label: "?", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "Side by side on a straight line, the pair fills half the circle: the ? sector completes 180°.",
    },
    hints: [
      "What total do angles on a straight line always compose?",
      "180, with one part known: 112.",
      "Calculate 180 - 112.",
    ],
    wrongFeedback: "If you got a negative or tiny answer, the total was wrong. Straight line = straight angle = 180°, every time.",
  },
  {
    n: 7, type: "short",
    question: "Are 75° and 105° complementary, supplementary, or neither? Show the sum.",
    answer: "Supplementary: 75 + 105 = 180°", accept: ["Supplementary"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 75, label: "75°", tone: "a" }, { angle: 105, label: "105°", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "Together the two sectors fill exactly half the circle: 75 + 105 = 180 — supplementary.",
    },
    hints: [
      "Add first, name second - what is the sum?",
      "75 + 105: add the tens carefully (75 + 100 = 175, plus 5 more).",
      "Your sum is one of the magic totals - name the pair by it.",
    ],
    wrongFeedback: "75 and 105 are each \"medium\" angles, which tempts a guess. The sum - 180 - is the only evidence that counts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says 80° and 100° are complementary \"because they are both big angles.\" What is the correct name for this pair?",
    answer: "Supplementary", accept: ["80 + 100 = 180°, not 90°. Complementary pairs must compose exactly 90° - size impressions prove nothing. This pair composes 180°, so the angles are supplementary."],
    visual: {
      kind: "circle",
      sectors: [{ angle: 80, label: "80°", tone: "a" }, { angle: 100, label: "100°", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "Leo judged by size; the picture judges by sum — the pair fills half the circle, not a quarter: 80 + 100 = 180.",
    },
    hints: [
      "What is the only test for these names? Do it: add the pair.",
      "The sum is 180. Compare it against both magic totals before concluding.",
      "The pair matches the 180 total, so its correct name is...",
    ],
    wrongFeedback: "\"Both big\" is a look, not a sum. Big angles can compose 180 - and that is exactly what happened here.",
  },
  {
    n: 9, type: "short",
    question: "A straight angle is split into two EQUAL angles. How big is each angle, what is each angle called on its own, and are the two angles complementary or supplementary to each other?",
    answer: "Each is 90° - a right angle; the two angles are supplementary to each other", accept: ["Each is 90° - a right angle. The pair composes 180°, so the two angles are supplementary to each other.", "90° each - right angles; supplementary", "Each is 90° (a right angle); the pair is supplementary", "90°; right angle; supplementary"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 90, label: "90°", tone: "a" }, { angle: 90, label: "90°", tone: "b" }, { angle: 180, label: "rest of the circle" }],
      caption: "A straight angle split in two equal parts gives two right angles — and together they still compose 180°, so the pair is supplementary.",
    },
    hints: [
      "A straight angle split equally: divide its measure by 2.",
      "180 / 2 = 90 for each. Then judge the PAIR by its sum: 90 + 90.",
      "Each angle alone has the square-corner name; the pair's sum names their relationship.",
    ],
    wrongFeedback: "Do not let the 90s trick you into \"complementary\": complementary describes a pair composing 90 TOGETHER. This pair composes 180 together.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two angles are complementary. One of them measures 63°. Find the other angle.",
    answer: "27°", accept: ["27°, with proof: 63 + 27 = 90°, and two angles composing 90° are complementary by definition"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 63, label: "63°", tone: "a" }, { angle: 27, label: "?", tone: "b" }, { angle: 270, label: "rest of the circle" }],
      caption: "Complementary means the pair fills the quarter circle: find the ? sector, then prove it by adding.",
    },
    hints: [
      "Complementary sets the total - subtract the known angle from that total.",
      "The partner is 90 - 63. Calculate it.",
      "Now prove the name: add your partner to 63 and state what the sum shows.",
    ],
    wrongFeedback: "Complementary partners compose 90°: 90 - 63 = 27°. Check the proof: 63 + 27 = 90°.",
  },
];

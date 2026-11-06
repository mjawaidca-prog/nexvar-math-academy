// Lesson G5U10 L3 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U10L3_GOAL =
  "I can read the coordinates of a point on a map, I can describe one point's location in relation to another using positional language (left, right, up, down) with unit counts, and I can find a new point described in relation to a known one.";

export const G5U10L3_VOCAB = [
  { term: "Positional language", def: "the words left, right, up and down, used with unit counts to describe where a point is compared with another point." },
  { term: "Units apart", def: "the distance between two points counted in grid units, measured across or up/down (never diagonally in this unit)." },
  { term: "Directly above", def: "in the same column: two points are directly above/below each other when their first numbers are equal." },
  { term: "Directly beside", def: "in the same row: two points are directly beside each other when their second numbers are equal." },
];

export const G5U10L3_TEACHING = {
  workedExample:
    "Read the fountain's coordinates from the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)), then work backwards from a pair to a landmark. Step 1: The fountain sits 4 units from the vertical axis and 6 units from the horizontal axis. Vertical-axis distance first: the fountain is at (4, 6). Step 2: Backwards: which landmark is at (7, 2)? First number 7 - find the column 7 units from the vertical axis. Second number 2 - climb 2. That is the swings. Step 3: Notice the picnic tables at (7, 6): same first number as the swings, so the tables are in the same column - directly above the swings, higher up. Say it plainly: reading a map runs the L2 walk in reverse. Distances -> pair, pair -> distances, either direction, same fixed order.",
  selfExplanation: {
    prompt: "To find which landmark is at (7, 2), you first use the 7 to…",
    choices: [
      "Climb 7 units up",
      "Find the column 7 units from the vertical axis",
      "Find the row 7 units from the horizontal axis",
    ],
    answer: "Find the column 7 units from the vertical axis",
  },
  paired: "Write the coordinates of the pond, using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)). -> (2, 4) (2 from the vertical axis, 4 from the horizontal axis).",
  faded:
    "\"The entrance is 1 unit from the vertical axis and 1 unit from the horizontal axis: ( ___, ___ )\" -> (1, 1)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)", tone: "a" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map: Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6). The fountain sits 4 units from the vertical axis and 6 units from the horizontal axis — vertical-axis distance first: (4, 6). Run it backwards and (7, 2) is the swings.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)", tone: "a" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map again. The pond is 2 units from the vertical axis and 4 units from the horizontal axis — its coordinates are (2, 4).",
    } satisfies VisualSpec,
  },
};

export const G5U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6), Library (5, 3)), write the coordinates of the library.",
    answer: "(5, 3)", accept: ["(5,3)", "5, 3"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }, { at: [5, 3], label: "Library (5, 3)", tone: "a" }],
      caption:
        "The park map. Find the library's marked point and read its two distances off the grid — from the vertical axis first, then from the horizontal axis.",
    },
    hints: [
      "Read the library's two distances off the map - from the vertical axis first.",
      "Library: 5 from the vertical axis, 3 from the horizontal axis.",
      "Vertical first - (5, 3).",
    ],
    wrongFeedback:
      "Read the pair in the fixed order: distance from the vertical axis first (5), then distance from the horizontal axis (3). (3, 5) would swap the library's distances.",
  },
  {
    n: 2, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6), Bench (6, 4)), which landmark is located at (6, 4)?",
    answer: "The bench", accept: ["Bench"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }, { at: [6, 4], label: "Bench (6, 4)", tone: "a" }],
      caption:
        "The park map. Run the walk backwards from the pair: the column 6 units from the vertical axis and the row 4 units from the horizontal axis hold the bench — match both numbers, in order.",
    },
    hints: [
      "Run the walk backwards: column 6 from the vertical axis, then 4 up - which landmark sits there?",
      "Check the list: the bench is listed at (6, 4) - match the pair exactly, first number then second number.",
      "Second number 4 - the bench.",
    ],
    wrongFeedback:
      "Match both numbers, in order: first number 6 fixes the column, second number 4 fixes the height. Only the bench sits at (6, 4).",
  },
  {
    n: 3, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)), is the pond (2, 4) directly above the entrance (1, 1)? Answer Yes or No, and say why in a few words.",
    answer: "No - directly above needs the same first number, and the pond's first number is 2 while the entrance's is 1", accept: ["No - the first numbers are different (2 and 1), so they are in different columns", "No, different first numbers"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)", tone: "b" }, { at: [2, 4], label: "Pond (2, 4)", tone: "a" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map, with the pond and the entrance singled out. \"Directly above\" means the same column — the same first number. Compare the pond's first number with the entrance's first number.",
    },
    hints: [
      "\"Directly above\" means the same first number, with a larger second number. Compare the pond's and entrance's first numbers.",
      "Pond's first number is 2; entrance's is 1. Different first numbers mean different columns.",
      "No - directly above needs matching first numbers.",
    ],
    wrongFeedback:
      "\"Directly above\" is a same-column test: the first numbers must match. The pond's first number is 2 and the entrance's is 1 - different columns, so the pond is not directly above the entrance, even though it is higher.",
  },
  {
    n: 4, type: "short",
    question: "How many units apart are the fountain (4, 6) and the picnic tables (7, 6), measured across?",
    answer: "3 units", accept: ["3"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)", tone: "a" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)", tone: "a" }],
      caption:
        "The park map. The fountain and the picnic tables sit in the same row — both second numbers are 6 — so the gap between them is purely across: compare their first numbers.",
    },
    hints: [
      "The heights are equal (both second numbers are 6), so the gap is purely across - compare the first numbers.",
      "7 - 4 = ?",
      "7 - 4 = 3 units apart.",
    ],
    wrongFeedback:
      "Both points have second number 6 - same height - so the across gap is the difference of the first numbers: 7 - 4 = 3 units. Do not add the numbers or compare the heights.",
  },
  {
    n: 5, type: "mc",
    question: "The pond is at (2, 4) and the entrance is at (1, 1). The pond is:",
    choices: ["1 unit right of and 3 units up from the entrance", "3 units right of and 1 unit up from the entrance", "1 unit left of and 3 units down from the entrance"], answer: "1 unit right of and 3 units up from the entrance",
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)", tone: "b" }, { at: [2, 4], label: "Pond (2, 4)", tone: "a" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map, with the entrance and the pond singled out. Compare their pairs: the first numbers grow from 1 to 2 — right — and the second numbers grow from 1 to 4 — up. Match the two changes, with their counts, to one of the choices.",
    },
    hints: [
      "Compare the pairs: first numbers 1 -> 2, second numbers 1 -> 4. Which grew by 1, and which by 3?",
      "First number grew by 1 = 1 unit RIGHT. Second number grew by 3 = 3 units UP.",
      "1 right, 3 up.",
    ],
    wrongFeedback:
      "Compare number by number: first numbers 1 -> 2 grew by 1 (1 unit RIGHT); second numbers 1 -> 4 grew by 3 (3 units UP). Right and up - not left or down.",
  },
  {
    n: 6, type: "short",
    question: "A new landmark, the snack stand, is 2 units right of and 1 unit down from the fountain (4, 6). Write the snack stand's coordinates.",
    answer: "(6, 5)", accept: ["(6,5)", "6, 5"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)", ring: true }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map, with the fountain ringed. The snack stand is NOT marked — it is yours to place: right moves change the first number, down moves change the second. Apply both moves to the fountain's pair.",
    },
    hints: [
      "Start from the fountain's pair and apply the two moves: right changes the first number; down changes the second.",
      "First number: 4 + 2 = 6. Second number: 6 - 1 = 5.",
      "(6, 5).",
    ],
    wrongFeedback:
      "Apply each move to its own number: right adds to the FIRST number (4 + 2 = 6); down subtracts from the SECOND number (6 - 1 = 5). The snack stand is (6, 5).",
  },
  {
    n: 7, type: "short",
    question: "Describe the location of the swings (7, 2) in relation to the fountain (4, 6), using positional language with unit counts.",
    answer: "The swings are 3 units to the right of and 4 units down from the fountain", accept: ["3 units right and 4 units down from the fountain", "3 right, 4 down"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)", tone: "b" }, { at: [7, 2], label: "Swings (7, 2)", tone: "a" }, { at: [7, 6], label: "Picnic tables (7, 6)" }],
      caption:
        "The park map, with the fountain and the swings singled out. Compare their pairs in order: the first numbers change one way, the second numbers change the other. Describe the swings' position from the fountain, with unit counts.",
    },
    hints: [
      "Compare the pairs in order: first numbers first, then second numbers.",
      "First: 4 -> 7 is +3, and growing first numbers mean RIGHT. Second: 6 -> 2 is -4, and shrinking second numbers mean DOWN.",
      "3 right, 4 down.",
    ],
    wrongFeedback:
      "First numbers 4 -> 7: +3 means 3 units RIGHT. Second numbers 6 -> 2: -4 means 4 units DOWN. A shrinking second number is down, never up.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya describes the point (5, 8) as \"8 units from the vertical axis and 5 units from the horizontal axis.\" Find Priya's mistake and give the correct description.",
    answer: "Priya attached the numbers to the wrong axes: (5, 8) is 5 units from the vertical axis and 8 units from the horizontal axis", accept: ["Priya's mistake: she attached the numbers to the wrong axes. In (5, 8), the FIRST number belongs to the vertical axis: the point is 5 units from the vertical axis and 8 units from the horizontal axis.", "5 from the vertical axis; 8 from the horizontal axis", "5 from vertical; 8 from horizontal"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [5, 8], label: "(5, 8)", tone: "a" }],
      caption:
        "The marked point is (5, 8): its column is 5 units from the vertical axis, its row 8 units from the horizontal axis. Priya attached the numbers to the wrong axes — the FIRST number always belongs to the vertical axis.",
    },
    hints: [
      "In an ordered pair, which number is read first, and which axis does it belong to?",
      "First number 5 -> vertical axis. Priya read the pair backwards, as if it were (8, 5).",
      "5 from the vertical axis; 8 from the horizontal axis.",
    ],
    wrongFeedback:
      "The first number ALWAYS belongs to the vertical axis. If your description gives the bigger distance to the wrong axis, you have read the pair backwards.",
  },
  {
    n: 9, type: "short",
    question: "Point A is at (3, 9) and point B is at (8, 9). Describe B in relation to A, and state how many units apart they are.",
    answer: "B is 5 units to the right of A, at the same height; they are 5 units apart", accept: ["B is 5 units right of A, same height; 5 units apart", "5 units to the right, same height, 5 apart"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [3, 9], label: "A (3, 9)", tone: "a" }, { at: [8, 9], label: "B (8, 9)", tone: "b" }],
      caption:
        "Points A and B are marked in the same row — their second numbers are equal, so they sit at the same height and the gap between them is all across. Describe B from A, and state how many units apart they are.",
    },
    hints: [
      "Compare the pairs: the second numbers are equal - what does that say about height and about the kind of gap?",
      "Same height, so the gap is all across: 8 - 3.",
      "8 - 3 = 5 - B is 5 units right of A; 5 units apart.",
    ],
    wrongFeedback:
      "The second numbers are equal (9 and 9), so B is at the SAME height as A - the gap is purely across: 8 - 3 = 5 units to the right, and 5 units apart in total.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A path on the park map starts at the entrance (1, 1), goes straight UP to (1, 6), then straight RIGHT to the picnic tables (7, 6). How many grid units long is the whole path?",
    answer: "11 grid units", accept: ["11", "11 units (5 up + 6 right)"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 7], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Entrance (1, 1)" }, { at: [2, 4], label: "Pond (2, 4)" }, { at: [4, 6], label: "Fountain (4, 6)" }, { at: [7, 2], label: "Swings (7, 2)" }, { at: [7, 6], label: "Picnic tables (7, 6)" }], lines: [{ p1: [1, 1], p2: [1, 6], tone: "a" }, { p1: [1, 6], p2: [7, 6], tone: "a" }],
      caption:
        "The park map with the path drawn: straight up the entrance's column to the picnic tables' row, then straight right to the tables. Measure each leg by the number that changes along it, then add the legs.",
    },
    hints: [
      "Split the path into its two straight legs and measure each with the number that changes.",
      "Up leg: second number 1 -> 6, so 6 - 1 = 5 units. Right leg: first number 1 -> 7, so 7 - 1 = 6 units.",
      "Add the legs: 5 + 6 = 11 units.",
    ],
    wrongFeedback:
      "Measure each straight leg with the number that changes. Up: 1 -> 6 in the second number = 5 units. Right: 1 -> 7 in the first number = 6 units. The whole path is 5 + 6 = 11 grid units.",
  },
];

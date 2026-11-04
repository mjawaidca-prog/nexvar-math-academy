// Lesson G5U10 L3 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Find the column 7 units from the vertical axis",
  },
  paired: "Write the coordinates of the pond, using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)). -> (2, 4) (2 from the vertical axis, 4 from the horizontal axis).",
  faded:
    "\"The entrance is 1 unit from the vertical axis and 1 unit from the horizontal axis: ( ___, ___ )\" -> (1, 1)",
};

export const G5U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)), write the coordinates of the fountain.",
    answer: "(4, 6)", accept: ["(4,6)", "4, 6"],
    hints: [
      "Read the fountain's two distances off the map - from the vertical axis first.",
      "Fountain: 4 from the vertical axis, 6 from the horizontal axis.",
      "Vertical first - (4, 6).",
    ],
  },
  {
    n: 2, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)), which landmark is located at (7, 2)?",
    answer: "The swings", accept: ["Swings"],
    hints: [
      "Run the walk backwards: column 7 from the vertical axis, then 2 up - which landmark sits there?",
      "Check the list: the two landmarks with first number 7 are the swings (7, 2) and the picnic tables (7, 6); the second number decides.",
      "Second number 2 - the swings.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Using the park map (Entrance (1, 1), Pond (2, 4), Fountain (4, 6), Swings (7, 2), Picnic tables (7, 6)), the picnic tables (7, 6) are directly above which landmark?",
    answer: "The swings (7, 2)", accept: ["The swings", "Swings"],
    hints: [
      "\"Directly above\" means the same first number, with a larger second number. Which landmark shares the tables' first number, 7?",
      "The swings - first number 7, second number 2, directly below the tables in the same column.",
      "The swings.",
    ],
  },
  {
    n: 4, type: "short",
    question: "How many units apart are the fountain (4, 6) and the picnic tables (7, 6), measured across?",
    answer: "3 units", accept: ["3"],
    hints: [
      "The heights are equal (both second numbers are 6), so the gap is purely across - compare the first numbers.",
      "7 - 4 = ?",
      "7 - 4 = 3 units apart.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "The pond is at (2, 4) and the entrance is at (1, 1). The pond is:",
    choices: ["1 unit right of and 3 units up from the entrance", "3 units right of and 1 unit up from the entrance", "1 unit left of and 3 units down from the entrance"], answer: "1 unit right of and 3 units up from the entrance",
    hints: [
      "Compare the pairs: first numbers 1 -> 2, second numbers 1 -> 4. Which grew by 1, and which by 3?",
      "First number grew by 1 = 1 unit RIGHT. Second number grew by 3 = 3 units UP.",
      "1 right, 3 up.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A new landmark, the snack stand, is 2 units right of and 1 unit down from the fountain (4, 6). Write the snack stand's coordinates.",
    answer: "(6, 5)", accept: ["(6,5)", "6, 5"],
    hints: [
      "Start from the fountain's pair and apply the two moves: right changes the first number; down changes the second.",
      "First number: 4 + 2 = 6. Second number: 6 - 1 = 5.",
      "(6, 5).",
    ],
  },
  {
    n: 7, type: "short",
    question: "Describe the location of the swings (7, 2) in relation to the fountain (4, 6), using positional language with unit counts.",
    answer: "The swings are 3 units to the right of and 4 units down from the fountain", accept: ["3 units right and 4 units down from the fountain", "3 right, 4 down"],
    hints: [
      "Compare the pairs in order: first numbers first, then second numbers.",
      "First: 4 -> 7 is +3, and growing first numbers mean RIGHT. Second: 6 -> 2 is -4, and shrinking second numbers mean DOWN.",
      "3 right, 4 down.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya describes the point (5, 8) as \"8 units from the vertical axis and 5 units from the horizontal axis.\" Find Priya's mistake and give the correct description.",
    answer: "Priya attached the numbers to the wrong axes: (5, 8) is 5 units from the vertical axis and 8 units from the horizontal axis", accept: ["Priya's mistake: she attached the numbers to the wrong axes. In (5, 8), the FIRST number belongs to the vertical axis: the point is 5 units from the vertical axis and 8 units from the horizontal axis.", "5 from the vertical axis; 8 from the horizontal axis"],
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
    hints: [
      "Compare the pairs: the second numbers are equal - what does that say about height and about the kind of gap?",
      "Same height, so the gap is all across: 8 - 3.",
      "8 - 3 = 5 - B is 5 units right of A; 5 units apart.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A path on the park map starts at the entrance (1, 1), goes straight UP to (1, 6), then straight RIGHT to the picnic tables (7, 6). How many grid units long is the whole path?",
    answer: "11 grid units", accept: ["11", "11 units (5 up + 6 right)"],
    hints: [
      "Split the path into its two straight legs and measure each with the number that changes.",
      "Up leg: second number 1 -> 6, so 6 - 1 = 5 units. Right leg: first number 1 -> 7, so 7 - 1 = 6 units.",
      "Add the legs: 5 + 6 = 11 units.",
    ],
  },
];

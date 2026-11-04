// Lesson T3U05 L3 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L3)
import type { PracticeItem } from "../u04";

export const T3U05L3_GOAL =
  "I can use the theorem the way it is used at work: the 3:4:5 layout check for square corners, diagonals of rectangular sheets and frames, ladder and guy-wire problems - in any orientation - and I can judge whether an answer is reasonable.";

export const T3U05L3_VOCAB = [
  { term: "Diagonal", def: "the straight line across a rectangle from one corner to the opposite corner; it is the hypotenuse of the right triangle formed by two sides of the rectangle." },
  { term: "Square corner", def: "job-site language for a true 90 degree corner; \"the frame is in square\" means its corners are right angles." },
  { term: "Brace", def: "a diagonal board or strap fitted across a frame; its length is found with the theorem." },
  { term: "Guy wire", def: "a cable anchored to the ground that holds a pole or tower upright; pole, ground and wire form a right triangle when the pole is plumb." },
];

export const T3U05L3_TEACHING = {
  workedExample:
    "A framer squares a wall corner. She measures 90 cm along one plate and 120 cm along the other, then measures between the marks. Step 1 (recognize the family): 90-120-? is 3:4:5 scaled by 30 - IF the corner is square, the diagonal must be 5 x 30 = 150 cm. Step 2 (use the reading): her tape reads 150 cm exactly. The corner is square. Step 3 (if it doesn't read 150): the corner is not square - nudge the longer side until it does. A reading of 148 cm means the angle is slightly less than 90 degrees; 152 cm means slightly more. Say it plainly: any multiple of 3:4:5 works - 30-40-50 on a small frame, 90-120-150 on a wall, 3 m-4 m-5 m on a foundation. The same check proves a PARALLELOGRAM is a rectangle: mark 3 and 4 along adjacent sides of the frame; if the diagonal between the marks is 5, that corner is 90 degrees, and a parallelogram with one right angle is a rectangle.",
  selfExplanation: {
    prompt: "A checker marks 60 cm and 80 cm and the diagonal reads 103 cm. The corner is...",
    choices: [
      "Square - close enough",
      "Not square - it must read exactly 100 cm",
    ],
    answer: "Not square - it must read exactly 100 cm",
  },
  paired: "Marks at 45 cm and 60 cm. What diagonal proves the corner is square? -> 75 cm (45-60-75 is 3:4:5 x 15; check: 2025 + 3600 = 5625 = 75^2)",
  faded:
    "\"A foundation crew marks 6 m and 8 m. For a square corner the diagonal must read ___ m.\" -> 10 m",
};

export const T3U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "To square a small frame, a woodworker marks 30 cm along one side and 40 cm along the next. What must the diagonal between the marks measure?",
    answer: "50 cm",
    hints: [
      "30 and 40 belong to which family?",
      "Scale 3:4:5 by 10 - the third number scales too.",
      "50 cm (check: 900 + 1600 = 2500 = 50^2).",
    ],
  },
  {
    n: 2, type: "short",
    question: "A 5 m ladder leans against a wall with its foot 3 m out. How high up the wall does the ladder reach (assuming the wall is plumb and the ground level)?",
    answer: "4 m",
    hints: [
      "Which side is the hypotenuse - the ladder, the wall height, or the ground distance?",
      "The height is a leg: square, subtract, root.",
      "h^2 = 25 - 9 = 16, h = 4 m.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a Pythagorean triple (three whole numbers that can be the sides of a right triangle)?",
    choices: ["5, 11, 12", "9, 12, 15", "4, 7, 9", "8, 14, 17"], answer: "9, 12, 15",
    hints: [
      "Run the balance test on each - three of them fail fast.",
      "One option is a familiar family scaled: 3:4:5 x 3.",
      "81 + 144 = 225 = 15^2. (The others: 146 vs 144, 65 vs 81, 260 vs 289.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Builders square a deck foundation by marking 1.2 m along one side and 1.6 m along the adjacent side. What diagonal measurement proves the corner is square?",
    answer: "2.0 m", accept: ["2 m"],
    hints: [
      "Scale 3:4:5 so that 3-parts = 1.2 m: what is one part?",
      "One part = 0.4 m, so the diagonal is 5 x 0.4.",
      "2.0 m exactly (1.44 + 2.56 = 4.00).",
    ],
  },
  {
    n: 5, type: "short",
    question: "A rectangular panel has a diagonal of 2.5 m and one side of 1.5 m. Find the other side. (A1)",
    answer: "2.0 m", accept: ["2 m"],
    hints: [
      "The diagonal is c. The unknown is a leg - set up the isolation.",
      "s^2 = c^2 - (known side)^2.",
      "s^2 = 6.25 - 2.25 = 4.00, s = 2.0 m.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A triangular sail has sides 11 m, 60 m and 61 m. Which statement is correct?",
    choices: ["It is a right triangle, because 11^2 + 60^2 = 61^2", "It is not a right triangle, because 11 + 60 is not 61", "It is a right triangle, because all sides are whole numbers", "Side lengths alone can never prove a right angle"], answer: "It is a right triangle, because 11^2 + 60^2 = 61^2",
    hints: [
      "Ignore the slogans - run the one test that decides.",
      "Square all three sides.",
      "121 + 3600 = 3721 = 61^2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A guy wire is anchored 9 m from the base of a plumb pole. The wire is 15 m long. How high up the pole is the wire attached? (A1)",
    answer: "12 m",
    hints: [
      "Pole, ground, wire: which is opposite the right angle?",
      "Height is a leg: isolate by subtracting the ground leg-square.",
      "h^2 = 225 - 81 = 144, h = 12 m.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Checking a triangle with sides 6 cm, 8 cm and 10.5 cm, a student writes: \"6^2 + 8^2 = 100 and 10.5^2 = 110.25. That's close enough - it's a right triangle.\" Find the error and give the correct verdict.",
    answer: "Not a right triangle", accept: ["The test is exact equality of the AREAS, not closeness: 100 is not 110.25, so the triangle is NOT a right triangle. (\"Close\" would mean accepting a corner that is visibly out of square - the whole point of the check is the exact balance.)", "100 is not 110.25, so not right"],
    hints: [
      "What exactly must be equal for a right triangle?",
      "Compare the two computed squares digit by digit.",
      "100 is not 110.25 - no balance - not right.",
    ],
    wrongFeedback:
      "On a tape measure, 'close' is how out-of-square corners happen. The theorem is an exact balance of areas: equal means right, not equal means not right. There is no third answer.",
  },
  {
    n: 9, type: "short",
    question: "A rectangular picture frame measures 45 cm by 28 cm. How long is its diagonal?",
    answer: "53 cm",
    hints: [
      "The diagonal is the hypotenuse of the triangle made by the two sides.",
      "Square, add, root.",
      "d^2 = 2025 + 784 = 2809, d = 53 cm.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A roof rafter spans a horizontal run of 4.8 m with a vertical rise of 1.4 m. (a) How long is the rafter? (b) A coworker says the same 5.0 m rafter will work on a second roof with a run of 3.0 m and a rise of 4.5 m. Verify or reject the claim.",
    answer: "(a) 5.0 m (b) Reject - the second roof needs about 5.4 m", accept: ["(a) 5.0 m (r^2 = 23.04 + 1.96 = 25.00) (b) Reject: 9 + 20.25 = 29.25, not 25 - that roof would need a rafter of about 5.4 m. The 5.0 m rafter does not fit.", "(a) 5 m (b) Reject"],
    hints: [
      "Both parts are the same test: does run^2 + rise^2 equal rafter^2?",
      "(a) add the squares, then root. (b) compute the needed square and compare with 25.",
      "(a) 25.00 -> 5.0 m. (b) 29.25 is not 25 -> reject.",
    ],
  },
];

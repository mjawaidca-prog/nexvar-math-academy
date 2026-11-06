// Lesson T3U05 L3 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L3)
import type { PracticeItem } from "../u04";
import type { T3U05LessonData } from "./index";

export const T3U05L3_GOAL =
  "I can use the theorem the way it is used at work: the 3:4:5 layout check for square corners, diagonals of rectangular sheets and frames, ladder and guy-wire problems - in any orientation - and I can judge whether an answer is reasonable.";

export const T3U05L3_VOCAB = [
  { term: "Diagonal", def: "the straight line across a rectangle from one corner to the opposite corner; it is the hypotenuse of the right triangle formed by two sides of the rectangle." },
  { term: "Square corner", def: "job-site language for a true 90 degree corner; \"the frame is in square\" means its corners are right angles." },
  { term: "Brace", def: "a diagonal board or strap fitted across a frame; its length is found with the theorem." },
  { term: "Guy wire", def: "a cable anchored to the ground that holds a pole or tower upright; pole, ground and wire form a right triangle when the pole is plumb." },
];

export const T3U05L3_TEACHING: T3U05LessonData["teaching"] = {
  workedExample:
    "A framer squares a wall corner. She measures 90 cm along one plate and 120 cm along the other, then measures between the marks. Step 1 (recognize the family): 90-120-? is 3:4:5 scaled by 30 - IF the corner is square, the diagonal must be 5 x 30 = 150 cm. Step 2 (use the reading): her tape reads 150 cm exactly. The corner is square. Step 3 (if it doesn't read 150): the corner is not square - nudge the longer side until it does. A reading of 148 cm means the angle is slightly less than 90 degrees; 152 cm means slightly more. Say it plainly: any multiple of 3:4:5 works - 30-40-50 on a small frame, 90-120-150 on a wall, 3 m-4 m-5 m on a foundation. The same check proves a PARALLELOGRAM is a rectangle: mark 3 and 4 along adjacent sides of the frame; if the diagonal between the marks is 5, that corner is 90 degrees, and a parallelogram with one right angle is a rectangle.",
  selfExplanation: {
    prompt: "A checker marks 60 cm and 80 cm and the diagonal reads 103 cm. The corner is...",
    choices: [
      "Square - close enough",
      "Not square - it must read exactly 100 cm",
      "Square if the diagonal is within 5 cm of the exact value",
    ],
    answer: "Not square - it must read exactly 100 cm",
  },
  paired: "Marks at 45 cm and 60 cm. What diagonal proves the corner is square? -> 75 cm (45-60-75 is 3:4:5 x 15; check: 2025 + 3600 = 5625 = 75^2)",
  faded:
    "\"A foundation crew marks 6 m and 8 m. For a square corner the diagonal must read ___ m.\" -> 10 m",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [90, 120], sideLabels: ["90 cm", "150 cm", "120 cm"],
      caption:
        "The framer's check drawn as a right triangle: 90 centimetres along one plate, 120 centimetres up the other, and the tape measure reading of 150 centimetres across between the marks. Because 90, 120 and 150 are 3, 4, 5 scaled by 30, that exact reading proves the corner is square.",
    },
    paired: {
      kind: "triangle", legs: [45, 60], sideLabels: ["45 cm", "75 cm", "60 cm"],
      caption:
        "Marks at 45 centimetres and 60 centimetres along the two sides, with the diagonal between them measuring 75 centimetres. The three lengths are 3, 4, 5 scaled by 15, so a reading of exactly 75 centimetres proves the corner is square.",
    },
  },
};

export const T3U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "To square a small frame, a woodworker marks 36 cm along one side and 48 cm along the next. What must the diagonal between the marks measure?",
    answer: "60 cm",
    hints: [
      "36 and 48 belong to which family?",
      "Scale 3:4:5 by 12 - the third number scales too.",
      "60 cm (check: 1296 + 2304 = 3600 = 60^2).",
    ],
    wrongFeedback:
      "36-48-60 is 3:4:5 scaled by 12, so the diagonal scales too: 5 x 12 = 60 cm. Check: 1296 + 2304 = 3600 = 60^2.",
    visual: {
      kind: "triangle", legs: [36, 48], sideLabels: ["36 cm", "?", "48 cm"],
      caption:
        "The woodworker's frame check: marks 36 centimetres along one side and 48 centimetres along the next. The diagonal between the marks is marked with a question mark — 36 and 48 belong to a familiar family, and the third length scales with them.",
    },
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
    wrongFeedback:
      "The ladder is the hypotenuse; the height is a leg: h^2 = 5^2 - 3^2 = 25 - 9 = 16, h = 4 m. Adding the squares would find a hypotenuse, not a height.",
    visual: {
      kind: "triangle", legs: [3, 4], sideLabels: ["3 m", "5 m", "?"],
      caption:
        "The ladder, wall and ground as a right triangle: the ladder itself is the 5 metre hypotenuse, its foot sits 3 metres from the wall along the ground, and the height it reaches up the wall is marked with a question mark.",
    },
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
    wrongFeedback:
      "Balance-test every set: only 9, 12, 15 works (81 + 144 = 225 = 15^2) - it is 3:4:5 scaled by 3. The near miss is 5, 11, 12: 146 against 144.",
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
    wrongFeedback:
      "1.2-1.6-2.0 is 3:4:5 scaled by 0.4: 1.44 + 2.56 = 4.00 = 2.0^2. The diagonal must read EXACTLY 2.0 m - close is not square.",
    visual: {
      kind: "triangle", legs: [1.2, 1.6], sideLabels: ["1.2 m", "?", "1.6 m"],
      caption:
        "The deck foundation check: 1.2 metres marked along one side and 1.6 metres along the adjacent side. The diagonal measurement that would prove the corner square is marked with a question mark.",
    },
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
    wrongFeedback:
      "The diagonal is the hypotenuse, so the unknown side is a leg: s^2 = 2.5^2 - 1.5^2 = 6.25 - 2.25 = 4.00, s = 2.0 m.",
    visual: {
      kind: "triangle", legs: [2, 1.5], sideLabels: ["?", "2.5 m", "1.5 m"],
      caption:
        "The rectangular panel's diagonal drawn as the hypotenuse: the diagonal is 2.5 metres and one side is 1.5 metres. The other side, along the base, is marked with a question mark — it is a leg, so its square is the diagonal's square minus the known side's square.",
    },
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
    wrongFeedback:
      "Run the one test that decides: 11^2 + 60^2 = 121 + 3600 = 3721 = 61^2 - exact. Slogans prove nothing; side lengths CAN prove a right angle when the squares balance.",
  },
  {
    n: 7, type: "short",
    question: "A guy wire is anchored 12 m from the base of a plumb pole. The wire is 37 m long. How high up the pole is the wire attached? (A1)",
    answer: "35 m",
    hints: [
      "Pole, ground, wire: which is opposite the right angle?",
      "Height is a leg: isolate by subtracting the ground leg-square.",
      "h^2 = 1369 - 144 = 1225, h = 35 m.",
    ],
    wrongFeedback:
      "The wire is the hypotenuse; the height is a leg: h^2 = 37^2 - 12^2 = 1369 - 144 = 1225, h = 35 m.",
    visual: {
      kind: "triangle", legs: [12, 35], sideLabels: ["12 m", "37 m", "?"],
      caption:
        "Pole, ground and guy wire as a right triangle: the wire is the 37 metre hypotenuse, anchored 12 metres from the base of the pole, and the height up the pole where the wire is attached is marked with a question mark.",
    },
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
    wrongFeedback:
      "The diagonal is the hypotenuse of the triangle formed by the frame's two sides: d^2 = 45^2 + 28^2 = 2025 + 784 = 2809, d = 53 cm.",
    visual: {
      kind: "triangle", legs: [45, 28], sideLabels: ["45 cm", "?", "28 cm"],
      caption:
        "The picture frame as a right triangle: the frame measures 45 centimetres along the base and 28 centimetres up the side. Its diagonal, the hypotenuse of this triangle, is marked with a question mark.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A roof rafter spans a horizontal run of 4.8 m with a vertical rise of 1.4 m. (a) How long is the rafter? (b) A coworker says the same 5.0 m rafter will work on a second roof with a run of 3.0 m and a rise of 4.5 m. Verify or reject the claim.",
    answer: "(a) 5.0 m (b) Reject - the second roof needs about 5.4 m", accept: ["(a) 5.0 m (r^2 = 23.04 + 1.96 = 25.00) (b) Reject: 9 + 20.25 = 29.25, not 25 - that roof would need a rafter of about 5.4 m. The 5.0 m rafter does not fit."],
    hints: [
      "Both parts are the same test: does run^2 + rise^2 equal rafter^2?",
      "(a) add the squares, then root. (b) compute the needed square and compare with 25.",
      "(a) 25.00 -> 5.0 m. (b) 29.25 is not 25 -> reject.",
    ],
    wrongFeedback:
      "(a) r^2 = 4.8^2 + 1.4^2 = 23.04 + 1.96 = 25, so the rafter is 5.0 m. (b) Reject the claim: 3.0^2 + 4.5^2 = 9 + 20.25 = 29.25, and √29.25 ≈ 5.4 m - the second roof needs a longer rafter than 5.0 m.",
    visual: {
      kind: "triangle", legs: [4.8, 1.4], sideLabels: ["4.8 m", "?", "1.4 m"],
      caption:
        "The first roof drawn as a right triangle: a horizontal run of 4.8 metres and a vertical rise of 1.4 metres, with the rafter — the sloped side — marked with a question mark. The coworker's second roof in part (b) is not drawn; testing that claim means running the same square-add-and-compare check on its own run and rise.",
    },
  },
];

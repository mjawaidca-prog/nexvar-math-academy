// Lesson T3U07 L2 - transcribed from curriculum/content/T3U07-trigonometry.md
import type { PracticeItem } from "../u04";
import type { T3U07LessonData } from "./index";

export const T3U07L2_GOAL =
  "I can name the three ratios - sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent - choose the ratio that matches the sides I know and want, and rearrange the equation to isolate the unknown side, including when the unknown sits in the denominator (the A1 move).";

export const T3U07L2_VOCAB = [
  { term: "Sine (sin)", def: "for a marked acute angle: opposite/hypotenuse. From L1's family: sin A = 0.6." },
  { term: "Cosine (cos)", def: "adjacent/hypotenuse. From L1's family: cos A = 0.8." },
  { term: "Tangent (tan)", def: "opposite/adjacent. From L1's family: tan A = 0.75." },
  { term: "Isolate (A1)", def: "rearrange an equation so the unknown stands alone, using the same operation on both sides: if sin = opp/hyp and hyp is unknown, divide opp by sin." },
];

export const T3U07L2_TEACHING: T3U07LessonData["teaching"] = {
  workedExample:
    "A flagpole cable is anchored 20 m of cable (hypotenuse) long, making a 35° angle with the ground. How high up the pole is the cable attached? A calculator gives sin 35° ≈ 0.574. Step 1 (label from the angle): marked angle is at the ground. Known: hypotenuse 20 m. Wanted: the side across from the angle - the height - which is the OPPOSITE side. Step 2 (choose): opposite + hypotenuse = SINE. (Memory hook: SOH CAH TOA - Sin = Opp/Hyp, Cos = Adj/Hyp, Tan = Opp/Adj.) Step 3 (set up and solve): sin 35° = height/20, so height = 20 x 0.574 = 11.48, about 11.5 m. Step 4 (reasonableness): the height must be less than the 20 m cable, and more than half of it (sin 35° > 0.5). Say it plainly: choosing the ratio is the skill; the calculator supplies its value. Wrong ratio = wrong answer with perfect arithmetic.",
  selfExplanation: {
    prompt: "You know the adjacent side and the hypotenuse and want nothing else. The ratio that connects exactly those two sides is...",
    choices: ["Sine", "Cosine", "Tangent"],
    answer: "Cosine",
  },
  paired: "A ladder 10 m long leans at 60° to the ground. cos 60° = 0.5. How far is its foot from the wall? -> 5 m (adjacent = 10 x 0.5)",
  faded:
    "\"sin 48° ≈ 0.743. Hypotenuse 12 m. Opposite = 12 x ___ = ___ m.\" -> 0.743; 8.916, about 8.9 m",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [16.38, 11.48],
      sideLabels: ["adjacent", "hypotenuse = 20 m", "opposite ≈ 11.5 m"],
      angleLabels: [null, "35°", null],
      caption:
        "The flagpole cable as a right triangle. The marked angle at the ground is 35 degrees. The cable itself is the hypotenuse, 20 metres; the side opposite the 35 degree angle is the height up the pole, which the worked example finds to be about 11.5 metres; the side along the ground is the adjacent side, and its length is not needed. Opposite plus hypotenuse is the sine pairing.",
    },
    paired: {
      kind: "triangle", legs: [5, 8.66],
      sideLabels: ["adjacent = 5 m", "hypotenuse = 10 m", "opposite"],
      angleLabels: [null, "60°", null],
      caption:
        "The ladder as a right triangle, leaning at 60 degrees to the ground. The ladder is the hypotenuse, 10 metres. The foot's distance from the wall is the adjacent side, found in the paired example to be 5 metres — exactly half the hypotenuse, because cosine of 60 degrees is 0.5. The opposite side, the height up the wall, is labelled by its role only; it is not asked for.",
    },
  },
};

export const T3U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "sin 35° ≈ 0.574. A right triangle has this angle and a hypotenuse of 10 m. Find the opposite side.",
    answer: "5.74 m", accept: ["5.74"],
    hints: [
      "Opposite is the numerator of sine - known hypotenuse multiplies.",
      "opposite = hyp x sin.",
      "10 x 0.574 = 5.74 m.",
    ],
    wrongFeedback:
      "Opposite = hypotenuse x sin: 10 x 0.574 = 5.74 m. Sine pairs the hypotenuse with the opposite side - multiply, because the unknown is a leg, not the ratio.",
    visual: {
      kind: "triangle", legs: [8.19, 5.74],
      sideLabels: ["adjacent", "hypotenuse = 10 m", "opposite = ?"],
      angleLabels: [null, "35°", null],
      caption:
        "A right triangle with a 35 degree angle and a hypotenuse of 10 metres. The side opposite the 35 degree angle is marked with a question mark; the side along the ground is the adjacent side. Sine of 35 degrees, about 0.574, is given in the question — choose the set-up that pairs the opposite side with the hypotenuse.",
    },
  },
  {
    n: 2, type: "short",
    question: "cos 60° = 0.5 exactly. A right triangle has a 60° angle and a hypotenuse of 14 m. Find the adjacent side.",
    answer: "7 m", accept: ["7"],
    hints: [
      "Adjacent pairs with hypotenuse in which ratio?",
      "adjacent = hyp x cos.",
      "14 x 0.5 = 7 m.",
    ],
    wrongFeedback:
      "Adjacent = hypotenuse x cos: 14 x 0.5 = 7 m. Cosine is the ratio that pairs the hypotenuse with the adjacent side.",
    visual: {
      kind: "triangle", legs: [7, 12.12],
      sideLabels: ["adjacent = ?", "hypotenuse = 14 m", "opposite"],
      angleLabels: [null, "60°", null],
      caption:
        "A right triangle with a 60 degree angle and a hypotenuse of 14 metres. The adjacent side, along the ground from the marked angle, is marked with a question mark; the upright side is the opposite side, labelled by its role only. Cosine of 60 degrees is exactly 0.5, and cosine is the ratio that pairs the adjacent side with the hypotenuse.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A right triangle has a 28° angle and a hypotenuse of 25 m. Which expression gives the side opposite the 28° angle?",
    choices: ["25 x sin 28°", "25 x cos 28°", "25 / sin 28°", "28 x sin 25°"], answer: "25 x sin 28°",
    hints: [
      "Wanted side: opposite. Known side: hypotenuse. Which ratio owns that pair?",
      "Sine - and the unknown is in the numerator, so it multiplies out.",
      "25 x sin 28° (25 / sin 28° would apply if the opposite were known and the hypotenuse wanted).",
    ],
    wrongFeedback:
      "The opposite side is a leg reached from the hypotenuse, so it is hypotenuse x sine: 25 x sin 28°. Cosine would give the adjacent side instead.",
    visual: {
      kind: "triangle", legs: [22.07, 11.74],
      sideLabels: ["adjacent", "hypotenuse = 25 m", "opposite = ?"],
      angleLabels: [null, "28°", null],
      caption:
        "A right triangle with a 28 degree angle and a hypotenuse of 25 metres. The side opposite the 28 degree angle is marked with a question mark, and the remaining side is the adjacent side. The four options are four different expressions — the triangle shows only which side is known and which is wanted.",
    },
  },
  {
    n: 4, type: "short",
    question: "A roof rises at 30° over a horizontal run of 6 m. tan 30° ≈ 0.577. How high does the roof rise?",
    answer: "About 3.5 m", accept: ["3.5 m", "3.462 m", "≈ 3.5 m"],
    hints: [
      "Rise is opposite, run is adjacent - name the ratio.",
      "opposite = adjacent x tan.",
      "6 x 0.577 = 3.462, about 3.5 m.",
    ],
    wrongFeedback:
      "Rise = run x tan: 6 x 0.577 = 3.462, about 3.5 m. Tangent pairs opposite (the rise) with adjacent (the run).",
    visual: {
      kind: "triangle", legs: [6, 3.46],
      sideLabels: ["adjacent = 6 m", "hypotenuse", "opposite = ?"],
      angleLabels: [null, "30°", null],
      caption:
        "The roof as a right triangle, rising at 30 degrees over a horizontal run of 6 metres. The run is the adjacent side; the rise, the upright side opposite the 30 degree angle, is marked with a question mark; the sloped side is the hypotenuse, labelled by its role only. Rise over run is the tangent pairing.",
    },
  },
  {
    n: 5, type: "short",
    question: "tan 25° ≈ 0.466. In a right triangle with a 25° angle, the opposite side is 4.2 m. Find the adjacent side. (A1)",
    answer: "About 9.0 m", accept: ["9.0 m", "9.01 m", "≈ 9.0 m"],
    hints: [
      "The unknown sits in the denominator of tan = opp/adj. Multiply or divide?",
      "Isolate: adjacent = opposite / tan (preservation of equality).",
      "4.2 / 0.466 = about 9.0 m.",
    ],
    wrongFeedback:
      "Tangent has the adjacent side in its denominator, so isolate it by dividing: 4.2 / 0.466 = 9.013, about 9.0 m. Multiplying would shrink the side below the opposite side, which this angle forbids.",
    visual: {
      kind: "triangle", legs: [9.01, 4.2],
      sideLabels: ["adjacent = ?", "hypotenuse", "opposite = 4.2 m"],
      angleLabels: [null, "25°", null],
      caption:
        "A right triangle with a 25 degree angle and an opposite side of 4.2 metres. The adjacent side, along the ground, is marked with a question mark — and in the tangent ratio the unknown sits in the denominator, so isolating it means dividing, not multiplying. Tangent of 25 degrees, about 0.466, is given in the question.",
    },
  },
  {
    n: 6, type: "mc",
    question: "For an acute angle, cos = adjacent/hypotenuse. If the adjacent side is 9 cm and the hypotenuse is 15 cm, cos equals:",
    choices: ["0.6", "1.67", "0.75", "24"], answer: "0.6",
    hints: [
      "Cosine must be less than 1 - cross out anything bigger first.",
      "9 / 15.",
      "0.6 (1.67 is the flipped ratio 15/9).",
    ],
    wrongFeedback:
      "Cos = adjacent/hypotenuse = 9/15 = 0.6. The flipped 15/9 is greater than 1, which the cosine of an acute angle can never be.",
    visual: {
      kind: "triangle", legs: [9, 12],
      sideLabels: ["adjacent = 9 cm", "hypotenuse = 15 cm", "opposite"],
      caption:
        "A right triangle with an adjacent side of 9 centimetres and a hypotenuse of 15 centimetres; the upright side is the opposite side, labelled by its role only, and no angle measure is given or asked for. Cosine pairs exactly these two labelled sides — the value of the ratio itself is not shown.",
    },
  },
  {
    n: 7, type: "short",
    question: "A ladder 8 m long leans against a wall at 70° to the ground. sin 70° ≈ 0.940. How high up the wall does the ladder reach?",
    answer: "About 7.5 m", accept: ["7.5 m", "7.52 m", "≈ 7.5 m"],
    hints: [
      "The reach is opposite the ground angle; the ladder is the hypotenuse. Ratio?",
      "opposite = hyp x sin.",
      "8 x 0.940 = 7.52, about 7.5 m - and it must be under 8 m.",
    ],
    wrongFeedback:
      "Height = ladder length x sin: 8 x 0.940 = 7.52, about 7.5 m. The ladder is the hypotenuse and the wall height is the side opposite the 70° angle.",
    visual: {
      kind: "triangle", legs: [2.74, 7.52],
      sideLabels: ["adjacent", "hypotenuse = 8 m", "opposite = ?"],
      angleLabels: [null, "70°", null],
      caption:
        "The ladder as a right triangle, leaning at 70 degrees to the ground. The ladder is the hypotenuse, 8 metres. The height it reaches up the wall — the side opposite the 70 degree angle — is marked with a question mark, and it must come out under 8 metres. Sine of 70 degrees, about 0.940, is given in the question.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia finds the opposite side for a 30° angle with hypotenuse 20 m. She writes: \"sin = opp/hyp, so opp = hyp / sin = 20 / 0.5 = 40 m.\" Find Mia's error and the correct opposite side.",
    answer: "10 m", accept: ["Mia rearranged wrongly: from sin = opp/hyp, isolating the numerator gives opp = hyp x sin = 20 x 0.5 = 10 m. Her 40 m also fails the size check - a leg can never be longer than the 20 m hypotenuse.", "opp = 20 x 0.5 = 10 m"],
    hints: [
      "Sanity first: can any leg be 40 m when the hypotenuse is 20 m?",
      "Solve sin = opp/hyp for opp carefully - which operation undoes \"divided by hyp\"?",
      "opp = 20 x 0.5 = 10 m.",
    ],
    wrongFeedback:
      "Look at where the unknown SITS. sin = opp/hyp with opp unknown means opp = hyp x sin - multiply. Division is for when the unknown is underneath (the denominator) or is the hypotenuse itself. Position first, operation second.",
    visual: {
      kind: "triangle", legs: [17.32, 10],
      sideLabels: ["adjacent", "hypotenuse = 20 m", "opposite = ?"],
      angleLabels: [null, "30°", null],
      caption:
        "Mia's triangle: a 30 degree angle with a hypotenuse of 20 metres, and the opposite side marked with a question mark. Mia's own written set-up and her 40 metre answer are not drawn — hold them against this picture: no side of this triangle can be longer than its 20 metre hypotenuse.",
    },
  },
  {
    n: 9, type: "short",
    question: "tan 55° ≈ 1.428. A right triangle has a 55° angle and an adjacent side of 3.5 m. Find the opposite side.",
    answer: "About 5.0 m", accept: ["5.0 m", "4.998 m", "5 m", "≈ 5.0 m"],
    hints: [
      "Tangent past 45° exceeds 1 - expect the opposite to beat the adjacent here.",
      "opposite = adjacent x tan.",
      "3.5 x 1.428 = 4.998, about 5.0 m.",
    ],
    wrongFeedback:
      "Opposite = adjacent x tan: 3.5 x 1.428 = 4.998, about 5.0 m. A tangent above 1 means the opposite side is the longer leg, so the answer should top 3.5 m.",
    visual: {
      kind: "triangle", legs: [3.5, 5],
      sideLabels: ["adjacent = 3.5 m", "hypotenuse", "opposite = ?"],
      angleLabels: [null, "55°", null],
      caption:
        "A right triangle with a 55 degree angle and an adjacent side of 3.5 metres. The opposite side is marked with a question mark. Because 55 degrees is past 45 degrees, the tangent given in the question is greater than 1 — expect the opposite side to come out longer than the adjacent side.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A conveyor belt rises at 20° to the horizontal. The belt is 45 m long. sin 20° ≈ 0.342 and tan 20° ≈ 0.364. (a) How high does the conveyor lift its load (vertical rise)? (b) Using the tangent ratio and your rise from (a), find the conveyor's horizontal footprint. (A1)",
    answer: "(a) About 15.4 m (b) About 42.3 m",
    accept: ["(a) rise = 45 x 0.342 = 15.39, about 15.4 m. (b) footprint = 15.39 / 0.364 = about 42.3 m (the A1 step is dividing because the footprint is the denominator of tan = rise/footprint)", "(a) 15.39 m (b) 42.28 m"],
    hints: [
      "Part (a): rise is opposite, belt is hypotenuse - sine, unknown in the numerator. Part (b): rise is now KNOWN; the footprint is tangent's denominator.",
      "(a) multiply. (b) isolate by dividing.",
      "(a) 15.39, about 15.4 m. (b) 15.39 / 0.364 = about 42.3 m.",
    ],
    wrongFeedback:
      "(a) The belt is the hypotenuse, so rise = 45 x sin 20° = 45 x 0.342 = 15.39 ≈ 15.4 m. (b) In tan = rise/footprint the footprint is the denominator, so divide: 15.39 / 0.364 ≈ 42.3 m.",
    visual: {
      kind: "triangle", legs: [42.29, 15.39],
      sideLabels: ["adjacent = ?", "hypotenuse = 45 m", "opposite = ?"],
      angleLabels: [null, "20°", null],
      caption:
        "The conveyor belt as a right triangle, rising at 20 degrees to the horizontal. The belt itself is the hypotenuse, 45 metres. Both other sides are marked with question marks: the upright side is the vertical rise asked for in part (a), and the side along the ground is the horizontal footprint asked for in part (b). Neither answer is printed — part (b) starts from the rise you find in part (a).",
    },
  },
];

// Lesson C10U02 L7 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L7_GOAL =
  "I can find the volumes of the round solids - cylinder V = πr²h, cone V = (1/3)πr²h, sphere V = (4/3)πr³ - using the VERTICAL height for the cone, and I can run a formula backwards to find a missing dimension.";

export const C10U02L7_VOCAB = [
  { term: "Cylinder volume", def: "a prism whose base is a circle: V = (area of circular base) x height = πr²h. Lesson L6's formula, with B = πr²." },
  { term: "Cone volume", def: "the pyramid of the round family: exactly 1/3 of the cylinder with the same base and height, V = (1/3)πr²h." },
  { term: "Sphere volume", def: "V = (4/3)πr³. Note the r³: the radius is used three times, matching the three dimensions of space the sphere fills." },
];

export const C10U02L7_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "Sketch and label first. A right cylinder has radius 3 cm and height 7 cm. Find its volume - then the volume of a cone with the same base and height. Step 1: Cylinder: B = π x 3² = 9π; V = B x h = 9π x 7 = 63π ≈ 197.92 cm3. Step 2: Cone (same base, same height): V = 1/3 x 63π = 21π ≈ 65.97 cm3. Say it plainly: the cone is not a new idea - it is Lesson L6's 1/3 wearing a round base, and it uses the VERTICAL height, never the slant height.",
  selfExplanation: {
    prompt: "A cone problem lists radius 5, vertical height 8, slant height 9.4 (approx.). For the volume you use...",
    choices: [
      "9.4, because it is the cone's most important length",
      "8 - volume fills the inside, so it takes the inside (vertical) height; 9.4 is a surface measurement",
      "Because the slant height measures how much space the cone holds inside",
    ],
    answer: "8 - volume fills the inside, so it takes the inside (vertical) height; 9.4 is a surface measurement",
  },
  paired: "Cylinder, r = 2 cm, h = 9 cm -> V = π x 4 x 9 = 36π ≈ 113.10 cm3",
  faded:
    "\"Cone, r = 6 cm, vertical height 5 cm: V = 1/3 x π x 36 x 5 = 1/3 x ___π = ___π ≈ ___ cm3\" -> 180π; 60π ≈ 188.50 cm3",
  visuals: {
    workedExample: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "The cylinder's circular base, radius 3 cm: B = π × 3² = 9π cm². Stack it through the height, 7 cm: V = 9π × 7 = 63π ≈ 197.92 cm³. The cone on the same base and height holds exactly one third of that: 21π ≈ 65.97 cm³.",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 2 cm" },
      caption:
        "The cylinder's base, radius 2 cm: B = 4π cm². Stacked through 9 cm: V = 36π ≈ 113.10 cm³.",
    },
  },
};

export const C10U02L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the volume of a right cylinder with radius 5 cm and height 4 cm.",
    answer: "314.16 cm3", accept: ["314.16 cm³", "100π", "100pi"],
    hints: [
      "A cylinder is a prism with a round base: B first.",
      "B = π x 25 = 25π; stack it 4 high.",
      "V = 25π x 4 = 100π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "B = π(25) = 25π, stacked 4 high: V = 100π ≈ 314.16 cm3. Forgetting to square 5 gives 20π - the base was treated as a circumference-scale number.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The cylinder's base, radius 5 cm. Volume stacks this base through the height, 4 cm: V = π × 25 × 4 = ?.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the volume of a right cone with radius 4 cm and vertical height 9 cm.",
    answer: "150.80 cm3", accept: ["150.80 cm³", "48π", "48pi"],
    hints: [
      "Cone = cylinder's third. Build the cylinder first, mentally.",
      "Cylinder would be π x 16 x 9 = 144π; take 1/3.",
      "V = 1/3 x 144π = 48π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Cone = a third of its cylinder: cylinder π(16)(9) = 144π, cone 48π ≈ 150.80 cm3. Reporting 144π fills the cylinder itself - the 1/3 was dropped.",
    visual: {
      kind: "circle",
      radius: { label: "r = 4 cm" },
      caption:
        "The cone's base, radius 4 cm. A cone holds one third of its cylinder: V = ⅓ × π × 16 × the VERTICAL height, 9 cm. The vertical height — never a slant height — is what volume uses.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The volume of a sphere with radius 3 cm is:",
    choices: ["113.10 cm3", "37.70 cm3", "84.82 cm3", "339.29 cm3"], answer: "113.10 cm3",
    hints: [
      "The formula is (4/3)πr³ - both the fraction AND the cube matter. Compute r³ first.",
      "r³ = 27. Option C (84.82 = 27π) skipped the (4/3); option B used r² (9) where r³ belongs: (4/3)π x 9 = 12π ≈ 37.70; option D tripled the correct value.",
      "V = (4/3) x 27π = 36π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Cube first: r cubed = 27, then V = (4/3)π(27) = 36π ≈ 113.10 cm3. Option B (37.70) used r squared (9) where r cubed belongs: (4/3)π x 9 = 12π; option C (84.82) skipped the 4/3.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "The sphere's great circle, radius 3 cm. The sphere's volume is V = (4/3)πr³ — the radius is CUBED here. Compute it, then read it off the choices.",
    },
  },
  {
    n: 4, type: "short",
    question: "A cylindrical water tank has radius 2 m and height 5 m. How many cubic metres of water does it hold when full?",
    answer: "62.83 m3", accept: ["62.83 m³", "20π", "20pi"],
    hints: [
      "\"How much does it hold\" - volume, cylinder family.",
      "V = π x 2² x 5 = π x 4 x 5.",
      "V = 20π ≈ ___ m3.",
    ],
    wrongFeedback:
      "V = π(4)(5) = 20π ≈ 62.83 m3, with the radius squared (2 squared = 4) inside. Using 2 unsquared halves the base and gives only 10π.",
    visual: {
      kind: "circle",
      radius: { label: "r = 2 m" },
      caption:
        "The tank's base, radius 2 m. The water fills layers of this base stacked 5 m tall: V = π × 4 × 5 = ?.",
    },
  },
  {
    n: 5, type: "short",
    question: "A right cylinder and a right cone have the same base (radius 6 cm) and the same height (10 cm). The cylinder's volume is 360π ≈ 1130.97 cm3. Find the cone's volume.",
    answer: "376.99 cm3", accept: ["376.99 cm³", "120π", "120pi"],
    hints: [
      "Same base, same height - what fraction connects a cone to its cylinder?",
      "The cone takes 1/3: 1/3 x 360π.",
      "V = 120π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Same base and height means the cone is exactly the cylinder's third: 1/3 x 360π = 120π ≈ 376.99 cm3. No new substitution is needed - the relationship does the work.",
    visual: {
      kind: "circle",
      radius: { label: "r = 6 cm" },
      caption:
        "The shared base, radius 6 cm. The cylinder on it holds 360π cm³ — the cone on the SAME base and the SAME height, 10 cm, holds exactly one third of that. The cone's volume is ?.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A sphere has diameter 12 cm. Its volume is:",
    choices: ["904.78 cm3", "452.39 cm3", "113.10 cm3", "150.80 cm3"], answer: "904.78 cm3",
    hints: [
      "Halve the diameter before anything else.",
      "r = 6, r³ = 216. Option B (452.39 = 144π) is this sphere's SURFACE area - wrong job.",
      "V = (4/3)π x 216 = 288π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Halve first: r = 6, r cubed = 216, V = (4/3)π(216) = 288π ≈ 904.78 cm3. 452.39 cm3 is this sphere's surface area (144π) - the covering formula answered a filling question.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 12 cm" },
      caption:
        "The sphere's great circle, with its diameter labelled: d = 12 cm. Halve it first — the volume formula (4/3)πr³ takes the radius. Compute, then read it off the choices.",
    },
  },
  {
    n: 7, type: "short",
    question: "A cylindrical can has radius 3 in. and height 10 in. Find its volume.",
    answer: "282.74 in3", accept: ["282.74 in³", "90π", "90pi"],
    hints: [
      "Cylinder: B x h with a round B.",
      "B = π x 9 = 9π; V = 9π x 10.",
      "V = 90π ≈ ___ in3.",
    ],
    wrongFeedback:
      "B = π(9) = 9π, V = 9π x 10 = 90π ≈ 282.74 in3. Leaving 3 unsquared changes the base before the stacking even starts.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3 in" },
      caption:
        "The can's base, radius 3 in. Volume stacks this base through the height, 10 in: V = π × 9 × 10 = ?.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar's problem: \"Find the volume of a right cone with radius 5 cm and vertical height 6 cm.\" Omar writes: V = π(5²)(6) = 150π ≈ 471.24 cm3. Find Omar's mistake and write the correct volume.",
    answer: "157.08 cm3 - Omar used the CYLINDER formula; he omitted the cone's factor of 1/3. Correct: V = 1/3 x π x 25 x 6 = 1/3 x 150π = 50π ≈ 157.08 cm3", accept: ["Omar used the CYLINDER formula - he omitted the cone's factor of 1/3. Correct: V = 1/3 x π x 25 x 6 = 1/3 x 150π = 50π ≈ 157.08 cm3."],
    hints: [
      "Omar's arithmetic is clean - so the error is in the formula choice. What is different about a cone and a cylinder with the same base and height?",
      "Three cone-fulls fill the cylinder (this lesson's one-third relationship). His 150π is the cylinder's volume.",
      "Correct: V = 1/3 x 150π = 50π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "You have filled the CYLINDER around the cone. Three cones fill it - a cone always takes its 1/3, exactly like a pyramid.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The cone's base, radius 5 cm. Omar's 150π is the CYLINDER on this base with height 6 cm — he never applied the cone's one-third. The cone's volume is ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A right cylinder has volume 628.32 cm3 (that is, 200π cm3) and radius 5 cm. Find its height.",
    answer: "8 cm",
    hints: [
      "V = πr²h with V and r known. Substitute first, then free the h.",
      "200π = π x 25 x h -> 200π = 25π x h. Divide both sides by 25π.",
      "h = 200π / 25π = ___ cm. (Check: π x 25 x 8 = 200π.)",
    ],
    wrongFeedback:
      "Substitute then free h: 200π = 25πh, so h = 200π / 25π = 8 cm. Verify forwards: π(25)(8) = 200π. Dividing by π alone leaves the 25 tangled with h.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The cylinder's base, radius 5 cm — its area is 25π cm² — and the volume is given: 200π cm³. Run the stacking backwards: the height is 200π ÷ 25π = ?.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the volume of a sphere with radius 9 cm.",
    answer: "3053.63 cm3", accept: ["3053.63 cm³", "972π", "972pi"],
    hints: [
      "Formula (4/3)πr³ - cube the radius before touching the fraction.",
      "r³ = 729. (4/3) x 729 = 972.",
      "V = 972π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Sphere volume cubes the radius: V = (4/3)π(9³) = (4/3)π(729) = 972π ≈ 3053.63 cm3. If you squared 9 instead, you computed a different solid.",
    visual: {
      kind: "circle",
      radius: { label: "r = 9 cm" },
      caption:
        "The sphere's great circle, radius 9 cm. V = (4/3)π × 9³ — cube the radius first: 9³ = 729. The volume is ?.",
    },
  },
];

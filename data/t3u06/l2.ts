// Lesson T3U06 L2 - transcribed from curriculum/content/T3U06-similarity.md (Lesson L2)
import type { PracticeItem } from "../u04";
import type { T3U06LessonData } from "./index";

export const T3U06L2_GOAL =
  "I can use similar polygons to measure what I cannot reach - heights from shadows, distances from scale drawings - and I can explain why two right triangles that share an acute angle are always similar (the fact trigonometry is built on).";

export const T3U06L2_VOCAB = [
  { term: "Indirect measurement", def: "finding a length you cannot measure directly by measuring a similar, reachable situation and using the common ratio (shadows, scale drawings, sighting triangles)." },
  { term: "Nested right triangles", def: "two right triangles sharing one acute angle, one drawn inside the other with the same vertex at that angle; the smaller is a scaled copy of the larger." },
  { term: "Proportion", def: "a statement that two ratios are equal, e.g., 3/5 = 12/20; used to solve for one unknown length." },
  { term: "Scale drawing", def: "a drawing in which every length is the actual length times one fixed scale (e.g., 1 cm represents 4 m)." },
];

export const T3U06L2_TEACHING: T3U06LessonData["teaching"] = {
  workedExample:
    "A 2 m pole casts a shadow 1.2 m long. At the same moment, a tree casts a shadow 9 m long. How tall is the tree? Step 1 (why similar): the sun's rays hit both at the same angle, and both objects stand at 90 degrees to the ground - the two shadow triangles have matching angles, so they are similar. The RATIO table is legitimate. Step 2 (proportion): height/shadow must match: 2/1.2 = h/9. Step 3 (solve): h = 9 x (2/1.2) = 9 x 1.6667 = 15 m. Step 4 (reasonableness): the tree's shadow (9 m) is much longer than the pole's (1.2 m), so the tree must be much taller than 2 m - 15 m fits. Say it plainly: indirect measurement = build (or spot) a similar triangle you CAN measure, then let the common ratio carry the length across.",
  selfExplanation: {
    prompt: "The shadow method works because...",
    choices: [
      "Shadows are always the same length as the object",
      "At the same moment, the sun makes the same angle with every object, so object-and-shadow triangles are all similar",
      "Because taller objects always cast proportionally shorter shadows",
    ],
    answer: "At the same moment, the sun makes the same angle with every object, so object-and-shadow triangles are all similar",
  },
  paired: "A 1.5 m fence post casts a 1 m shadow. A building casts a 24 m shadow at the same time. Building height? -> 36 m (h = 24 x 1.5/1 = 36)",
  faded:
    "\"Scale drawing, 1 cm represents 4 m. A wall drawn 6.5 cm is actually 6.5 x ___ = ___ m.\" -> 4; 26 m",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [1.2, 2], sideLabels: ["1.2 m", null, "2 m"], label: "Pole triangle",
      second: {
        legs: [9, 15], sideLabels: ["9 m", null, "15 m"], label: "Tree triangle",
      },
      caption:
        "The two shadow triangles, drawn side by side at their true relative sizes — in the field they share the sun's angle rather than sitting inside each other. The pole triangle has a shadow of 1.2 metres along the ground and a height of 2 metres. The tree triangle has a shadow of 9 metres, and its height is solved in the worked example as 15 metres.",
    },
    paired: {
      kind: "triangle", legs: [1, 1.5], sideLabels: ["1 m", null, "1.5 m"], label: "Post triangle",
      second: {
        legs: [24, 36], sideLabels: ["24 m", null, "36 m"], label: "Building triangle",
      },
      caption:
        "The fence post's shadow triangle — shadow 1 metre, height 1.5 metres — and the building's shadow triangle, drawn side by side at their true relative sizes. The building's shadow is 24 metres, and its height works out to 36 metres because both triangles share the same height-to-shadow ratio.",
    },
  },
};

export const T3U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A person 1.6 m tall casts a shadow 2 m long. At the same moment, a flagpole casts a shadow 15 m long. How tall is the flagpole?",
    answer: "12 m",
    hints: [
      "Object/shadow for the person: what is that ratio?",
      "The pole's triangle is similar - its height/shadow must equal the same ratio.",
      "h = 15 x 0.8 = 12 m.",
    ],
    wrongFeedback:
      "Same-moment shadows make similar triangles: the person's height/shadow ratio is 1.6/2 = 0.8, so the pole stands 15 x 0.8 = 12 m tall.",
    visual: {
      kind: "triangle", legs: [2, 1.6], sideLabels: ["2 m", null, "1.6 m"], label: "Person triangle",
      second: {
        legs: [15, 12], sideLabels: ["15 m", null, "?"], label: "Flagpole triangle",
      },
      caption:
        "The person's shadow triangle — shadow 2 metres, height 1.6 metres — and the flagpole's shadow triangle, drawn side by side at their true relative sizes. The flagpole's shadow is 15 metres; its height is marked with a question mark. The two triangles are similar, so the flagpole's height-to-shadow ratio must equal the person's.",
    },
  },
  {
    n: 2, type: "short",
    question: "A scale drawing uses 1 cm to represent 4 m. A wall is drawn 7.5 cm long. What is the wall's actual length?",
    answer: "30 m",
    hints: [
      "Each drawn centimetre is worth how many actual metres?",
      "One multiplier for every drawn length.",
      "7.5 x 4 = 30 m.",
    ],
    wrongFeedback:
      "Every drawn centimetre stands for 4 real metres, so multiply: 7.5 x 4 = 30 m. One scale, one multiplier, every length.",
  },
  {
    n: 3, type: "mc",
    question: "Two right triangles share an acute angle of 35°. They are similar because:",
    choices: ["All right triangles are similar", "They each have a 90° angle and share the 35° angle, so all three angles match", "Their hypotenuses are equal", "They are drawn one inside the other"], answer: "They each have a 90° angle and share the 35° angle, so all three angles match",
    hints: [
      "Which option actually compares ANGLES?",
      "Third angle in each: 180 - 90 - 35 = 55°. Same in both.",
      "Angles all match -> similar. (Position proves nothing; not all right triangles are similar.)",
    ],
    wrongFeedback:
      "Both triangles carry a 90° angle and the shared 35° angle, so their third angles are both 55° - all three angles match, and matching angles make triangles similar.",
  },
  {
    n: 4, type: "short",
    question: "A loading ramp is checked with nested triangles: a small right triangle drawn against the ramp has horizontal leg 0.6 m and vertical leg 0.3 m, sharing the ramp's angle. The full ramp has a horizontal run of 3.6 m. What is the ramp's vertical rise?",
    answer: "1.8 m",
    hints: [
      "The small triangle and the ramp triangle share an angle - what does that make them?",
      "Get the scale factor from the horizontal legs.",
      "SF = 3.6/0.6 = 6 -> rise = 0.3 x 6 = 1.8 m.",
    ],
    wrongFeedback:
      "The nested triangles share the ramp's angle, so they are similar: SF = 3.6/0.6 = 6, and the rise scales by the same factor: 0.3 x 6 = 1.8 m.",
    visual: {
      kind: "triangle", legs: [0.6, 0.3], sideLabels: ["0.6 m", null, "0.3 m"], label: "Small triangle",
      second: {
        legs: [3.6, 1.8], sideLabels: ["3.6 m", null, "?"], label: "Ramp triangle",
      },
      caption:
        "The small check triangle and the full ramp triangle, drawn side by side at their true relative sizes — on the ramp they share the ramp's angle, one against the other. The small triangle has a horizontal leg of 0.6 metres and a vertical leg of 0.3 metres. The ramp's horizontal run is 3.6 metres; its vertical rise is marked with a question mark.",
    },
  },
  {
    n: 5, type: "short",
    question: "Two triangles are similar. In the smaller, sides of 5 cm and 7 cm correspond to sides of 15 cm and (unknown) in the larger. Find the unknown.",
    answer: "21 cm",
    hints: [
      "Find the scale factor from the pair you know completely.",
      "Corresponding sides take the same factor.",
      "SF = 15/5 = 3; 7 x 3 = 21 cm.",
    ],
    wrongFeedback:
      "Get the factor from the pair you know completely: 15/5 = 3. Corresponding sides take the same factor: 7 x 3 = 21 cm.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "scaleneTriangle", sideLabels: ["7 cm", "5 cm", null], label: "Smaller triangle" },
        { preset: "scaleneTriangle", sideLabels: ["?", "15 cm", null], label: "Larger triangle" },
      ],
      caption:
        "The two similar triangles drawn schematically — the side labels carry the numbers, and matching positions on the two drawings are corresponding sides. In the smaller triangle, the labelled sides are 5 centimetres and 7 centimetres. In the larger, the side corresponding to the 5 centimetre side is 15 centimetres, and the side corresponding to the 7 centimetre side is marked with a question mark. The third side of each triangle is not given and is not labelled.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A model room is built at scale 1 : 50. The model room is 8 cm wide. The actual room is:",
    choices: ["0.4 m", "4 m", "40 m", "400 m"], answer: "4 m",
    hints: [
      "Actual = model x 50 - in centimetres first.",
      "8 x 50 = 400 cm. Now convert cm to m.",
      "400 cm = 4 m.",
    ],
    wrongFeedback:
      "Actual = model x 50: 8 x 50 = 400 cm, and 400 cm = 4 m. The wrong choices punish two slips: stopping at centimetres (400) and dividing instead of multiplying (0.4).",
  },
  {
    n: 7, type: "short",
    question: "To measure a river's width without crossing it, a surveyor builds nested right triangles on her bank: a small triangle with legs 4 m (along the bank) and 3 m (the sighting offset), sharing its acute angle with the large triangle whose along-bank leg is 28 m. The large triangle's other leg is the river's width. Find the width.",
    answer: "21 m",
    hints: [
      "Which legs correspond - the along-bank legs, or along-bank with width?",
      "Scale factor from the pair along the bank.",
      "SF = 28/4 = 7 -> width = 3 x 7 = 21 m.",
    ],
    wrongFeedback:
      "The along-bank legs correspond to each other: SF = 28/4 = 7. The width corresponds to the 3 m offset leg: 3 x 7 = 21 m.",
    visual: {
      kind: "triangle", legs: [4, 3], sideLabels: ["4 m", null, "3 m"], label: "Small triangle",
      second: {
        legs: [28, 21], sideLabels: ["28 m", null, "?"], label: "Large triangle",
      },
      caption:
        "The surveyor's two triangles, drawn side by side at their true relative sizes — on the riverbank they share one acute angle, the small one sitting against the large one. The small triangle's leg along the bank is 4 metres and its sighting offset is 3 metres. The large triangle's leg along the bank is 28 metres; its other leg, the river's width, is marked with a question mark.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben measures a tree by shadows: a 3 m pole casts a 2 m shadow; the tree casts a 10 m shadow. Ben sets up h/3 = 2/10 and gets h = 0.6 m. Find Ben's error and the correct height.",
    answer: "15 m", accept: ["Ben flipped one ratio: he paired tree height with the pole's shadow ratio upside down (shadow/object on one side, object/shadow on the other). Correct proportion: h/3 = 10/2, so h = 15 m. His answer also fails the reasonableness check - a tree whose shadow (10 m) dwarfs the pole's (2 m) cannot be shorter than the pole.", "Ben inverted one ratio; correct height 15 m"],
    hints: [
      "Before the algebra: the tree's shadow is 5 times the pole's - roughly how tall should the tree be compared with 3 m?",
      "In a proportion, each side must be the SAME kind of ratio (height/shadow on both sides).",
      "h/3 = 10/2 -> h = 3 x 5 = 15 m.",
    ],
    wrongFeedback:
      "Each side of a proportion must be the same KIND of ratio. Height-over-shadow on the left means height-over-shadow on the right. If one side is upside down, the answer shrinks when it should grow - and your reasonableness check (tree taller than pole) catches it.",
    visual: {
      kind: "triangle", legs: [2, 3], sideLabels: ["2 m", null, "3 m"], label: "Pole triangle",
      second: {
        legs: [10, 15], sideLabels: ["10 m", null, "?"], label: "Tree triangle",
      },
      caption:
        "Ben's two shadow triangles, drawn side by side at their true relative sizes. The pole is 3 metres tall and casts a 2 metre shadow; the tree casts a 10 metre shadow, and its height is marked with a question mark. Ben's own set-up is not drawn — compare the sizes first: the tree's shadow is five times the pole's.",
    },
  },
  {
    n: 9, type: "short",
    question: "A signpost 0.9 m tall casts a shadow 0.6 m long. A sign at the same moment casts a shadow 3.6 m long. How tall is the sign?",
    answer: "5.4 m", accept: ["5.4"],
    hints: [
      "The small triangle you can measure is the post and its shadow.",
      "Height/shadow for the post: 0.9/0.6 = 1.5.",
      "Sign height = 3.6 x 1.5 = 5.4 m.",
    ],
    wrongFeedback:
      "Same sun, same angle - the two object-and-shadow triangles are similar: the post's height/shadow ratio is 0.9/0.6 = 1.5, so the sign stands 3.6 x 1.5 = 5.4 m tall.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A blueprint uses the scale 1 cm represents 2.5 m. A room is drawn 4.8 cm by 3.6 cm. (a) Find the room's actual dimensions. (b) A door is drawn 0.8 cm wide. The builder claims the actual door is 2.0 m wide. Verify the claim using the blueprint scale.",
    answer: "(a) 12 m by 9 m (b) Correct - the door is 2.0 m wide", accept: ["(a) 12 m by 9 m (4.8 x 2.5; 3.6 x 2.5) (b) Correct - 0.8 x 2.5 = 2.0 m, exactly the claim", "(a) 12 m by 9 m (b) Yes, 2.0 m"],
    hints: [
      "One scale factor converts every drawn length - find it in the scale statement.",
      "Multiply each drawn length by 2.5.",
      "(a) 12 m x 9 m. (b) 0.8 x 2.5 = 2.0 - claim holds.",
    ],
    wrongFeedback:
      "(a) One factor converts every drawn length: 4.8 x 2.5 = 12 m and 3.6 x 2.5 = 9 m. (b) The door: 0.8 x 2.5 = 2.0 m exactly - the builder's claim checks out.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 4.8, h: 3.6, sideLabels: ["4.8 cm", "3.6 cm", "4.8 cm", "3.6 cm"], label: "the room on the blueprint" },
      ],
      caption:
        "The room as drawn on the blueprint: a rectangle 4.8 centimetres by 3.6 centimetres. Every length on this drawing converts to an actual length with the same scale — 1 centimetre represents 2.5 metres — including the door in part (b), which is drawn 0.8 centimetres wide and is not shown here.",
    },
  },
];

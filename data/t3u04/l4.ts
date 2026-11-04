// Lesson T3U04 L4 - transcribed from curriculum/content/T3U04-area-surface-area.md
import type { PracticeItem } from "../u04";

export const T3U04L4_GOAL =
  "I can find the surface area of a right cylinder and a right cone from their formulas - every face accounted for - and review the surface area of prisms by adding face areas. I know which faces a real job actually exposes.";

export const T3U04L4_VOCAB = [
  { term: "Surface area", def: "the total area of ALL the faces of a 3-D object: the amount of material that covers it. For 3-D objects in this outcome, \"area\" always means surface area." },
  { term: "Net", def: "the flat pattern a solid unfolds into: a cylinder's net is two circles and a rectangle; a cone's net is a circle and a sector. The formula IS the net, added up." },
  { term: "Slant height (s)", def: "the distance down the SLOPE of a cone, from apex to rim - the length you would measure along the surface. It is not the vertical height." },
  { term: "Lateral surface", def: "the \"side\" of a solid, excluding the top and bottom faces: a can's label is its lateral surface: 2πrh for a cylinder, πrs for a cone." },
];

export const T3U04L4_TEACHING = {
  workedExample:
    "A closed can has radius 5 cm and height 12 cm. Find its surface area. Step 1 (read the formula as a net): SA = 2πr² + 2πrh. The first term is the TWO circular ends; the second is the label-rectangle (length 2πr wrapped around, height h). Step 2: Ends: 2 x 3.14 x 25 = 157 cm². Side: 2 x 3.14 x 5 x 12 = 376.8 cm². Step 3: SA = 157 + 376.8 = 533.8 cm². Sanity: the side alone is bigger than the two ends together - plausible for a tall can.",
  selfExplanation: {
    prompt: "Why does the cylinder formula have TWO terms?",
    choices: [
      "One term covers the two circular ends; the other covers the wrapped-around side",
      "One term is for metric and one for imperial",
    ],
    answer: "One term covers the two circular ends; the other covers the wrapped-around side",
  },
  paired: "Closed cylinder, r = 3 cm, h = 10 cm. -> 244.92 cm² (ends 2 x 3.14 x 9 = 56.52; side 2 x 3.14 x 3 x 10 = 188.4)",
  faded:
    "\"Cylinder, r = 4 cm, h = 9 cm: ends 2πr² = ___ cm²; side 2πrh = ___ cm²; SA = ___ cm².\" -> 100.48; 226.08; 326.56 cm²",
};

export const T3U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a closed cylinder with radius 7 cm and height 10 cm.",
    answer: "747.32 cm2", accept: ["747.32 cm²", "747.32"],
    hints: [
      "Closed cylinder: how many faces, grouped how?",
      "Net = two circles + one rectangle: 2πr² for the ends, 2πrh for the side.",
      "Set it up: ends 2 x 3.14 x 49 = ?; side 2 x 3.14 x 7 x 10 = ?; add them.",
    ],
    wrongFeedback:
      "A CLOSED cylinder has two circular ends. The formula's first term, 2πr², is those ends - leaving it out under-covers the can.",
  },
  {
    n: 2, type: "short",
    question: "Find the surface area of a closed cylinder with radius 2 m and height 5 m.",
    answer: "87.92 m2", accept: ["87.92 m²", "87.92"],
    hints: [
      "Which term do students most often drop - and does this can have those faces?",
      "Both terms, always, for a closed solid: ends 2πr², side 2πrh.",
      "Set it up: (2 x 3.14 x 4) + (2 x 3.14 x 2 x 5) = ? + ? = ? m².",
    ],
    wrongFeedback:
      "That is the label only. Add the two ends: 2 x 3.14 x 2² = 25.12.",
  },
  {
    n: 3, type: "short",
    question: "Find the surface area of a cone with radius 4 cm and slant height 9 cm.",
    answer: "163.28 cm2", accept: ["163.28 cm²", "163.28"],
    hints: [
      "A cone's net has two pieces - name them and their formulas.",
      "Base circle πr²; sloped side πrs (slant height 9, not a vertical height).",
      "Set it up: (3.14 x 16) + (3.14 x 4 x 9) = ? + ? = ? cm².",
    ],
    wrongFeedback:
      "That is only the base circle. A cone's surface includes the sloped side, πrs - usually the bigger part.",
  },
  {
    n: 4, type: "short",
    question: "A label wraps the SIDE of a can (radius 4 cm, height 11 cm) - not the top or bottom. Find the area of the label.",
    answer: "276.32 cm2", accept: ["276.32 cm²", "276.32"],
    hints: [
      "The label covers which faces ONLY?",
      "Lateral surface of a cylinder = circumference x height = 2πrh. No circles.",
      "Set it up: 2 x 3.14 x 4 x 11 = ? cm².",
    ],
    wrongFeedback:
      "The job defines the surface: label = lateral only. Adding the ends (100.48) prices paper that will never be printed. Read which faces the problem exposes.",
  },
  {
    n: 5, type: "short",
    question: "A storage bin is an OPEN-TOP cylinder: radius 6 cm, height 15 cm, with a bottom but no lid. Find the surface area of material.",
    answer: "678.24 cm2", accept: ["678.24 cm²", "678.24"],
    hints: [
      "Open-top: sketch the net - how many circles does it have?",
      "One base (πr²) + side (2πrh).",
      "Set it up: (3.14 x 36) + (2 x 3.14 x 6 x 15) = ? + ? = ? cm².",
    ],
    wrongFeedback:
      "Open-top means ONE circle, not two: the full formula's 2πr² becomes πr². The net of this solid has one circle and one rectangle.",
  },
  {
    n: 6, type: "short",
    question: "A triangular prism has triangular ends with base 6 cm and height 4 cm; the triangle's side lengths are 6 cm, 5 cm, 5 cm, and the prism is 10 cm long. Find its surface area.",
    answer: "184 cm2", accept: ["184 cm²", "184"],
    hints: [
      "Count the faces of a triangular prism on its net: how many triangles, how many rectangles?",
      "Triangles: 2 x (1/2bh). Rectangles: each triangle side x the prism's length.",
      "Set it up: 24 + (60 + 50 + 50) = ? cm².",
    ],
    wrongFeedback:
      "You added only the three rectangles. The two triangular ENDS are faces too: 2 x (1/2 x 6 x 4) = 24. Count faces on the net: five.",
  },
  {
    n: 7, type: "short",
    question: "Find the surface area of a cone with radius 10 cm and slant height 15 cm.",
    answer: "785 cm2", accept: ["785 cm²", "785"],
    hints: [
      "Cone: which two terms?",
      "Base πr² and side πrs, with s = 15.",
      "Set it up: (3.14 x 100) + (3.14 x 10 x 15) = ? + ? = ? cm².",
    ],
    wrongFeedback:
      "Side only. The base circle (πr² = 314) is a face of the solid - include it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dana finds the surface area of a closed cylinder (r = 5 cm, h = 8 cm): \"SA = 2 x 3.14 x 5 x 8 = 251.2 cm².\" Find the error and the correct surface area.",
    answer: "Dana computed only the lateral surface and stopped. The two circular ends add 2πr² = 157 cm². Correct SA = 251.2 + 157 = 408.2 cm2.",
    accept: ["408.2 cm2", "408.2 cm²"],
    hints: [
      "Dana's computation used which term of SA = 2πr² + 2πrh - and which term is absent?",
      "The absent term is the two ends. Compute it for r = 5 and add.",
      "Set it up: missing = 2 x 3.14 x 25 = ?; correct SA = 251.2 + ? = ? cm² - and write the error in one sentence.",
    ],
    wrongFeedback:
      "The gate is the diagnosis: one term of a two-term formula was used. If you cannot say WHICH faces are missing, the same omission returns on the cone items.",
  },
  {
    n: 9, type: "short",
    question: "A silo is a cylinder (radius 3 m, wall height 9 m, open at the top where the roof sits) topped by a cone roof (radius 3 m, slant height 5 m). Only EXPOSED surfaces are painted: the cylinder wall and the cone's sloped side. Find the area to paint.",
    answer: "216.66 m2", accept: ["216.66 m²", "216.66"],
    hints: [
      "List the surfaces RAIN can touch: is the cone's base one of them? Is the cylinder's floor?",
      "Exposed = cylinder wall (2πrh, no ends) + cone side (πrs, no base).",
      "Set it up: (2 x 3.14 x 3 x 9) + (3.14 x 3 x 5) = ? + ? = ? m².",
    ],
    wrongFeedback:
      "Exposed means touchable by weather: the cone's base sits ON the cylinder - it is inside the building, not a surface to paint. Choose faces by the job, not by the formula's default.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the surface area of a closed cylinder with radius 9 cm and height 14 cm. Show both terms separately before adding.",
    answer: "1,299.96 cm2", accept: ["1299.96 cm2", "1,299.96 cm²"],
    hints: [
      "The task demands both terms shown separately - compute the ends first.",
      "Ends: 2πr² with r = 9 (r² = 81). Side: 2πrh.",
      "Set it up: ends = ?; side = ?; SA = ? + ? = ? cm² - check the side is NOT your final answer.",
    ],
    wrongFeedback:
      "That is the side alone - Dana's error from Q8, repeated at gate level. The ends of a fat cylinder are large: 2πr² with r = 9 is over 500 cm². Never submit a one-term cylinder.",
  },
];

// Lesson U08 L6 - transcribed from curriculum/content/U08-L6-volume-of-a-right-rectangular-prism.md
import type { PracticeItem } from "../u04";

export const U08L6_GOAL =
  "I can find the volume of a right rectangular prism by multiplying the area of its base by its height (V = l x w x h) - and I can explain why the formula works with layers.";

export const U08L6_VOCAB = [
  { term: "Right rectangular prism", def: "a box shape with rectangle faces and square corners everywhere (the \"right\" means the sides go straight up from the base)." },
  { term: "Base area", def: "the area of the bottom face, in square units (cm2 or m2)." },
  { term: "Height (of a prism)", def: "how many layers tall the prism is; the distance from the base to the top face." },
  { term: "Volume formula", def: "V = base area x height, which is the same as V = length x width x height." },
];

export const U08L6_TEACHING = {
  workedExample:
    "A box is 5 cm long, 3 cm wide, and 4 cm high. Step 1: The base is a 5 x 3 rectangle. Its area is 5 x 3 = 15 cm2 - so one layer holds 15 cubes. Step 2: The height is 4, so there are 4 layers: 15 x 4 = 60 cubes. Step 3: V = length x width x height = 5 x 3 x 4 = 60 cm3. Say it plainly: base area x height is the layers count from L5, written as a formula.",
  selfExplanation: {
    prompt: "Why do we multiply the base area by the height?",
    choices: [
      "Each layer has the same number of cubes as the base area, and the height says how many layers there are",
      "Formulas always have three numbers in them",
    ],
    answer: "Each layer has the same number of cubes as the base area, and the height says how many layers there are",
  },
  paired: "A prism 6 cm x 2 cm x 3 cm. -> Base area 6 x 2 = 12; V = 12 x 3 = 36 cm3",
  faded:
    "\"Base 7 cm x 2 cm, height 5 cm: base area = ___ cm2; V = ___ x 5 = ___ cm3\" -> 14 cm2; 14; 70 cm3",
};

export const U08L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the volume of a right rectangular prism 6 cm long, 3 cm wide, and 2 cm high.",
    answer: "36 cm3", accept: ["36 cm³", "36", "36 cubic cm"],
    hints: [
      "Start with the base: what is its area?",
      "One layer holds 6 x 3 = 18 cubes; there are 2 layers.",
      "V = 6 x 3 x 2 = 36 cm3.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the volume of a prism 9 cm x 4 cm x 5 cm.",
    answer: "180 cm3", accept: ["180 cm³", "180", "180 cubic cm"],
    hints: [
      "Base area first, then layers.",
      "Base: 9 x 4 = 36 cubes per layer; 5 layers.",
      "V = 36 x 5 = 180 cm3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The volume of a prism 7 cm x 2 cm x 3 cm is:",
    choices: ["12 cm3", "42 cm3", "21 cm3", "28 cm3"], answer: "42 cm3",
    hints: [
      "How many numbers does the volume formula multiply?",
      "Layers: base 7 x 2 = 14 cubes, stacked 3 high.",
      "V = 14 x 3 = 42 cm3. (Option A adds the dimensions; option C multiplies only two of them and mislabels.)",
    ],
    wrongFeedback:
      "Adding lengths can never give a count of cubes - and multiplying only two dimensions gives just the base area, one layer. The layers model multiplies: cubes per layer x number of layers.",
  },
  {
    n: 4, type: "short",
    question: "A cereal box is 20 cm long, 8 cm wide, and 30 cm tall. What is its volume?",
    answer: "4,800 cm3", accept: ["4800 cm3", "4,800", "4800", "4,800 cm³", "4,800 cubic cm"],
    hints: [
      "Which three dimensions, and which is the height?",
      "Base layer: 20 x 8 = 160 cubes; 30 layers.",
      "V = 160 x 30 = 4,800 cm3.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A prism has a base area of 24 cm2 and a height of 6 cm. Find its volume.",
    answer: "144 cm3", accept: ["144 cm³", "144", "144 cubic cm"],
    hints: [
      "Do you need the base's length and width if the base area is given?",
      "Every layer holds 24 cubes; count 6 layers.",
      "V = 24 x 6 = 144 cm3.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which prism has a volume of 96 cm3?",
    choices: ["8 cm x 3 cm x 4 cm", "6 cm x 6 cm x 3 cm", "10 cm x 2 cm x 4 cm", "5 cm x 5 cm x 4 cm"], answer: "8 cm x 3 cm x 4 cm",
    hints: [
      "Compute base area x height for each.",
      "A) 24 x 4 = 96; B) 36 x 3 = 108; C) 20 x 4 = 80; D) 25 x 4 = 100.",
      "Only A equals 96 cm3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A fish tank is 50 cm long, 25 cm wide, and 30 cm high. What is the volume of the tank?",
    answer: "37,500 cm3", accept: ["37500 cm3", "37,500", "37500", "37,500 cm³", "37,500 cubic cm"],
    hints: [
      "Base area first - 50 x 25.",
      "One layer: 1,250 cubes; 30 layers: think 1,250 x 3 = 3,750, then x 10.",
      "V = 1,250 x 30 = 37,500 cm3.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya measures a box 5 cm x 4 cm x 3 cm and says: \"Its volume is 20 cm3, because 5 x 4 = 20.\" Find Priya's mistake and write the correct volume.",
    answer: "60 cm3",
    accept: ["60 cm³", "60", "60 cubic cm", "Priya found only the base area - one layer; V = 20 x 3 = 60 cm3", "5 x 4 x 3 = 60 cm3"],
    hints: [
      "What does 5 x 4 actually measure - a face or the filled space?",
      "Her 20 is the number of cubes in ONE layer. How many layers does a 3 cm height make?",
      "V = 5 x 4 x 3 = 60 cm3.",
    ],
    wrongFeedback:
      "You found the base area - one layer, measured in cm2. Volume needs every layer: multiply the base area by the height.",
  },
  {
    n: 9, type: "short",
    question: "A storage cube (a prism with all sides equal) is 4 cm on each side. Find its volume.",
    answer: "64 cm3", accept: ["64 cm³", "64", "64 cubic cm"],
    hints: [
      "All three dimensions are the same - what are they?",
      "Layers of 4 x 4 = 16 cubes, 4 layers high.",
      "V = 16 x 4 = 64 cm3.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - missing height",
    question:
      "A right rectangular prism has a volume of 240 cm3. Its base is 8 cm by 5 cm. Find its height, and check by multiplying.",
    answer: "6 cm", accept: ["6"],
    hints: [
      "This is the L2 inverse idea with layers: volume = base area x height, so which operation finds the height?",
      "Each layer holds 8 x 5 = 40 cubes; 240 cubes make how many layers?",
      "Height = 240 / 40 = 6 cm.",
    ],
  },
];

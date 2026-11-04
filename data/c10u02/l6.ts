// Lesson C10U02 L6 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L6_GOAL =
  "I can find the volume of any right prism as V = (area of base) x (length), and the volume of a right pyramid with the same base and height as exactly one third of it - V = 1/3 x (area of base) x (vertical height) - and work backwards from a volume to a missing dimension.";

export const C10U02L6_VOCAB = [
  { term: "Volume", def: "the space a solid occupies (or holds), in CUBIC units (cm3, m3, ft3). It answers \"how much fits inside?\"" },
  { term: "Base area (B)", def: "the area of the prism's or pyramid's base polygon, the starting point of every volume formula in this lesson." },
  { term: "Vertical height (of a pyramid)", def: "the straight-down distance from apex to base, through the inside. Volume uses THIS height - the slant height returns to its surface-area job only." },
  { term: "One-third relationship", def: "a pyramid holds exactly 1/3 of a prism with the same base and height; a cone holds exactly 1/3 of its cylinder (Lesson L7). Indicator 3.6 in action." },
];

export const C10U02L6_TEACHING = {
  workedExample:
    "Sketch and label first. A right triangular prism has a triangular base with base 6 cm and height 4 cm; the prism is 10 cm long. Find its volume. Step 1: Base area: B = 1/2 x 6 x 4 = 12 cm2. Step 2: V = B x length = 12 x 10 = 120 cm3. For a rectangular prism this is the familiar l x w x h wearing its general form: B = l x w, then x h.",
  selfExplanation: {
    prompt: "Why does the prism formula multiply the base area by the length?",
    choices: [
      "Each 1 cm slice along the length is a copy of the base - the volume is the base area, stacked length-many times",
      "Because all volume formulas multiply three numbers",
    ],
    answer: "Each 1 cm slice along the length is a copy of the base - the volume is the base area, stacked length-many times",
  },
  paired: "Rectangular prism 8 cm by 3 cm by 5 cm -> B = 24; V = 24 x 5 = 120 cm3",
  faded:
    "\"Triangular prism: triangle base 8 cm, triangle height 5 cm, length 7 cm. B = 1/2 x 8 x 5 = 20 cm2; V = 20 x 7 = ___ cm3\" -> 140 cm3",
};

export const C10U02L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the volume of a rectangular prism measuring 9 cm by 5 cm by 4 cm.",
    answer: "180 cm3", accept: ["180 cm³"],
    hints: [
      "Base area first, then stack it. Which face do you take as the base?",
      "B = 9 x 5 = 45; the remaining dimension is the length.",
      "V = 45 x 4 = ___ cm3.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base edge 5 cm and vertical height 6 cm. Find its volume.",
    answer: "50 cm3", accept: ["50 cm³"],
    hints: [
      "Pyramid - which of the three volume ingredients change compared with a prism?",
      "B = 25; the pyramid takes 1/3 of B x h.",
      "V = 1/3 x 25 x 6 = 1/3 x 150 = ___ cm3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A right pyramid and a right prism have the same base area and the same height. The volume of the pyramid is:",
    choices: [
      "equal to the prism's volume",
      "three times the prism's volume",
      "one third of the prism's volume",
      "one half of the prism's volume",
    ],
    answer: "one third of the prism's volume",
    hints: [
      "Picture the sand experiment from the video: how many pyramid-fulls fill the prism?",
      "Three - so one pyramid is one out of three equal parts of the prism.",
      "The pyramid's volume is ___ of the prism's.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A triangular-prism chocolate package has a triangular end with base 6 cm and height 4 cm, and the package is 20 cm long. Find the volume of the package.",
    answer: "240 cm3", accept: ["240 cm³"],
    hints: [
      "Volume of a prism: B first. The base here is which shape?",
      "B = 1/2 x 6 x 4 = 12 cm2.",
      "V = 12 x 20 = ___ cm3.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A right pyramid has a rectangular base 8 cm by 5 cm and a vertical height of 9 cm. Find its volume.",
    answer: "120 cm3", accept: ["120 cm³"],
    hints: [
      "B for a rectangle, then the pyramid's factor.",
      "B = 40. V = 1/3 x 40 x 9.",
      "V = 1/3 x 360 = ___ cm3.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A right triangular prism has a triangular base with base 10 cm and height 6 cm; the prism is 7 cm long. Its volume is:",
    choices: ["210 cm3", "420 cm3", "600 cm3", "105 cm3"], answer: "210 cm3",
    hints: [
      "B first - and the base is a triangle, so watch for its 1/2.",
      "B = 1/2 x 10 x 6 = 30. Option B (420) skipped the triangle's 1/2; option C multiplied all three numbers raw; option D applied 1/2 twice.",
      "V = 30 x 7 = ___ cm3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A storage bin is a rectangular prism 4 ft long, 3 ft wide, and 2.5 ft tall. How many cubic feet does it hold?",
    answer: "30 ft3", accept: ["30 ft³"],
    hints: [
      "\"How many cubic feet does it hold\" - volume of a box.",
      "V = 4 x 3 x 2.5. Multiply in a friendly order: 4 x 2.5 = 10 first.",
      "V = 10 x 3 = ___ ft3.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nadia's problem: \"Find the volume of a right square pyramid with base edge 7 cm and vertical height 6 cm.\" Nadia writes: V = 49 x 6 = 294 cm3. Find Nadia's mistake and write the correct volume.",
    answer: "98 cm3 - Nadia computed the volume of a PRISM with that base and height; she omitted the pyramid's factor of 1/3. Correct: V = 1/3 x 49 x 6 = 1/3 x 294 = 98 cm3", accept: ["Nadia computed the volume of a PRISM with that base and height - she omitted the pyramid's factor of 1/3. Correct: V = 1/3 x 49 x 6 = 1/3 x 294 = 98 cm3.", "98 cm³"],
    hints: [
      "Nadia's 294 is a perfectly good volume - of which solid? Compare the problem's solid with her formula.",
      "A pyramid holds one third of the matching prism (the sand experiment). Her number needs the 1/3.",
      "Correct: V = 1/3 x 294 = ___ cm3.",
    ],
    wrongFeedback:
      "You have filled the PRISM around the pyramid. Three pyramid-fulls fill it - a pyramid always takes its 1/3, exactly like a cone.",
  },
  {
    n: 9, type: "short",
    question: "A rectangular prism has volume 360 cm3. Its base measures 12 cm by 6 cm. Find its height.",
    answer: "5 cm",
    hints: [
      "Work backwards: V = B x h, and you know V and B. What operation undoes the multiplication?",
      "B = 72 cm2. h = 360 / 72.",
      "h = ___ cm. (Check by multiplying back: 72 x 5 = 360.)",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right pyramid has a triangular base with base 8 cm and height 5 cm, and the pyramid's vertical height is 9 cm. Find its volume.",
    answer: "60 cm3", accept: ["60 cm³"],
    hints: [
      "Three ingredients: B (a triangle - mind its 1/2), the vertical height, and the pyramid factor. Assemble them in that order.",
      "B = 1/2 x 8 x 5 = 20 cm2.",
      "V = 1/3 x 20 x 9 = 1/3 x 180 = ___ cm3.",
    ],
  },
];

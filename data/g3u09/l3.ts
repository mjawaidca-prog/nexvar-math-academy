// Lesson G3U09 L3 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";

export const G3U09L3_GOAL =
  "I can say how inches, feet, and yards fit together, and I can make approximate conversions between metric and imperial lengths - like 2 cm is about 1 inch, and 1 m is about 3 feet.";

export const G3U09L3_VOCAB = [
  { term: "Inch (in)", def: "an imperial unit of length. There are 12 inches in 1 foot." },
  { term: "Foot (ft)", def: "an imperial unit of length. There are 12 inches in a foot and 3 feet in a yard. (More than one foot are called feet.)" },
  { term: "Yard (yd)", def: "an imperial unit of length. A yard is 3 feet, which is 36 inches." },
  { term: "Approximate", def: "close to, but not exactly. We say \"about\" when a conversion is approximate." },
];

export const G3U09L3_TEACHING = {
  workedExample:
    "The imperial units fit together like this: 12 inches = 1 foot and 3 feet = 1 yard. Problem 1: How many inches are in 2 feet? Step 1: Each foot holds 12 inches. Step 2: 2 feet hold 12 + 12 = 24 inches. Problem 2: How many inches are in 1 yard? Step 1: A yard is 3 feet. Step 2: 3 feet hold 12 + 12 + 12 = 36 inches. So 1 yard = 36 inches. Say it plainly: inside the imperial system the relations are exact: 12, 3, and 36.",
  selfExplanation: {
    prompt: "One yard is 36 inches because...",
    choices: [
      "3 feet make a yard, and each foot is 12 inches: 12 + 12 + 12 = 36",
      "Yards are just big, so the number is big",
    ],
    answer: "3 feet make a yard, and each foot is 12 inches: 12 + 12 + 12 = 36",
  },
  paired: "How many inches are in 4 feet? -> 48 inches (4 x 12)",
  faded:
    "\"2 yards = 2 x 3 = ___ feet\" -> 6",
};

export const G3U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many inches are in 1 foot?",
    answer: "12 inches", accept: ["12", "12 in"],
    hints: [
      "Picture a foot ruler filled with inch blocks.",
      "The blocks are counted one by one up the ruler.",
      "Count the inch blocks in one foot - that count is the answer.",
    ],
  },
  {
    n: 2, type: "short",
    question: "How many feet are in 1 yard?",
    answer: "3 feet", accept: ["3", "3 ft"],
    hints: [
      "Picture foot rulers laid along a yard stick.",
      "Each foot ruler takes up one third of the yard.",
      "Count the foot rulers that fit in one yard.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which length is the longest?",
    choices: ["1 foot", "10 inches", "1 yard", "2 feet"], answer: "1 yard",
    hints: [
      "Change every choice into inches so they can be compared.",
      "A is 12 inches; D is 2 x 12 inches; C is 3 feet changed into inches.",
      "Line the four inch numbers up - the biggest one wins.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 3 feet long. How long is it in inches?",
    answer: "36 inches", accept: ["36", "36 in"],
    hints: [
      "Feet change into inches. How many inches hide in each foot?",
      "Three feet hold three groups of 12.",
      "Multiply 3 x 12 - now finish it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "36 inches is the same length as how many feet?",
    answer: "3 feet", accept: ["3", "3 ft"],
    hints: [
      "Inches change back into feet in groups. How many inches make 1 foot?",
      "Make groups of 12 from 36.",
      "Count the groups of 12 in 36 - that count is the answer in feet.",
    ],
  },
  {
    n: 6, type: "short",
    question: "How many inches are in 2 yards?",
    answer: "72 inches", accept: ["72", "72 in"],
    hints: [
      "Go through feet: first change yards into feet.",
      "2 yards = 6 feet, and each foot is 12 inches.",
      "Multiply 6 x 12 to finish.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A book is about 30 cm wide. About how many feet wide is the book?",
    answer: "About 1 foot", accept: ["1 foot", "about 1 ft", "1 ft"],
    hints: [
      "This crosses systems, so the answer will say \"about.\" Which benchmark uses 30 cm?",
      "The benchmark says 30 cm ≈ 1 foot.",
      "Match the book's width to the benchmark and say the answer with \"about.\"",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ria says: \"8 cm is about 8 inches, because the number is the same.\" Find Ria's mistake and say about how many inches 8 cm is.",
    answer: "About 4 inches", accept: ["4 inches", "The same number in different units is not the same length. Centimetres are smaller than inches: every 2 cm is about 1 inch, so 8 cm is about 4 inches."],
    hints: [
      "Are centimetres and inches the same size? Which is smaller?",
      "Use the benchmark: 2 cm ≈ 1 inch. 8 cm makes groups of 2 cm.",
      "Count the 2-cm groups in 8 - that count is the \"about\" answer in inches.",
    ],
    wrongFeedback:
      "8 cm and 8 inches share a number, not a length. Units have sizes: about two centimetres fit in one inch.",
  },
  {
    n: 9, type: "mc",
    question: "A table is about 1 m long. About how many yards long is the table?",
    choices: ["About 1 yard", "About 10 yards", "About 100 yards", "About 3 yards"], answer: "About 1 yard",
    hints: [
      "Which benchmark talks about metres and yards?",
      "D is the FEET benchmark (1 m ≈ 3 feet) - a trap. The yard benchmark has a different number.",
      "Match 1 m to its yard benchmark and pick it.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A rope is 4 m long. About how many feet is the rope?",
    answer: "About 12 feet", accept: ["12 feet", "about 12 ft", "12 ft"],
    hints: [
      "Metres to feet crosses systems. Which benchmark do you need, and what word must the answer carry?",
      "Each metre is about 3 feet. Four metres make four groups.",
      "Multiply 4 x 3 and say the answer with \"about.\"",
    ],
  },
];

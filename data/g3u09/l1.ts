// Lesson G3U09 L1 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";

export const G3U09L1_GOAL =
  "I can say how millimetres, centimetres, and metres fit together - 10 mm in 1 cm, 100 cm in 1 m - and I can choose the best unit for the thing I am measuring.";

export const G3U09L1_VOCAB = [
  { term: "Metre (m)", def: "the basic unit of length. A metre is a big unit, used for long lengths." },
  { term: "Centimetre (cm)", def: "a smaller unit of length. There are 100 centimetres in 1 metre." },
  { term: "Millimetre (mm)", def: "a tiny unit of length. There are 10 millimetres in 1 centimetre." },
  { term: "Length", def: "how long something is from one end to the other. We measure length in units." },
];

export const G3U09L1_TEACHING = {
  workedExample:
    "The three units fit together like this: 10 mm = 1 cm and 100 cm = 1 m. Problem 1: How long is 3 m in centimetres? Step 1: Each metre holds 100 centimetres. Step 2: 3 metres hold 3 x 100 = 300 cm. Problem 2: A mark is at 40 mm. How many centimetres is that? Step 1: Every 10 millimetres make 1 centimetre. Step 2: 40 mm is 4 groups of 10 mm, so 40 mm = 4 cm. Say it plainly: big unit to small unit - the number grows. Small unit to big unit - the number shrinks.",
  selfExplanation: {
    prompt: "There are 100 centimetres in 1 metre because...",
    choices: [
      "Each metre is made of 100 centimetre lengths laid end to end",
      "Metres and centimetres are the same thing",
    ],
    answer: "Each metre is made of 100 centimetre lengths laid end to end",
  },
  paired: "How many millimetres are in 6 cm? -> 60 mm (6 x 10)",
  faded:
    "\"2 m = 2 x 100 = ___ cm\" -> 200",
};

export const G3U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many millimetres are in 1 centimetre?",
    answer: "10 mm", accept: ["10", "10mm"],
    hints: [
      "Think of one centimetre split into tiny parts. How many tiny parts fit?",
      "A centimetre ruler mark is split into 10 small spaces.",
      "Count the small spaces in 1 cm - that count is the answer.",
    ],
  },
  {
    n: 2, type: "short",
    question: "How many centimetres are in 1 metre?",
    answer: "100 cm", accept: ["100", "100cm"],
    hints: [
      "Picture a metre stick filled with centimetre blocks.",
      "The blocks are counted by tens: 10, 20, 30, ... up to the end of the stick.",
      "Count by tens to the end of the metre - the total is the answer.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which unit is the best choice for measuring the length of a playground?",
    choices: ["Millimetres", "Centimetres", "Metres", "It does not matter which unit"], answer: "Metres",
    hints: [
      "A playground is a long length. Which unit is the biggest of the three?",
      "Millimetres would give a huge count; centimetres would too.",
      "Long lengths use the biggest unit - pick it.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 2 m long. How long is the ribbon in centimetres?",
    answer: "200 cm", accept: ["200", "200cm"],
    hints: [
      "You are changing metres into centimetres. How many centimetres hide in each metre?",
      "Each of the 2 metres holds 100 cm.",
      "Multiply 2 x 100 - now finish it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A crayon is 90 mm long. How long is the crayon in centimetres?",
    answer: "9 cm", accept: ["9", "9cm"],
    hints: [
      "Millimetres change into centimetres in groups. How many mm make 1 cm?",
      "Make groups of 10 from 90: 10, 20, 30, ...",
      "Count the groups of 10 in 90 - that count is the answer in cm.",
    ],
  },
  {
    n: 6, type: "short",
    question: "How many millimetres are in 5 centimetres?",
    answer: "50 mm", accept: ["50", "50mm"],
    hints: [
      "Each centimetre holds the same number of millimetres. What is that number?",
      "Five centimetres hold five groups of 10 mm.",
      "Multiply 5 x 10 to finish.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A bookshelf is 1 m tall. A plant is 45 cm tall. Which one is taller?",
    answer: "The bookshelf", accept: ["Bookshelf", "the bookshelf", "The bookshelf is taller"],
    hints: [
      "The two heights use different units. Change them to the same unit first.",
      "Change 1 m into centimetres, then compare with 45 cm.",
      "Compare the two centimetre numbers - the bigger one is the taller object.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"3 m is the same as 30 cm, because 3 and 30 look alike.\" Find Ana's mistake and write 3 m in centimetres.",
    answer: "300 cm", accept: ["300", "Ana used 10 instead of 100. One metre holds 100 centimetres, not 10, so 3 m = 3 x 100 = 300 cm."],
    hints: [
      "How many centimetres are really in 1 metre?",
      "Ana's 30 came from 3 x 10. The true fact is 1 m = 100 cm.",
      "Set up 3 x 100 with the correct fact - then say what Ana did wrong.",
    ],
    wrongFeedback:
      "Only mm and cm trade by 10s. A metre holds 100 centimetres. Say the fact first: 1 m = 100 cm.",
  },
  {
    n: 9, type: "mc",
    question: "Which length is the greatest?",
    choices: ["2 m", "150 cm", "90 cm", "1 m"], answer: "2 m",
    hints: [
      "Change every choice into centimetres so they can be compared.",
      "D is 100 cm; A is 2 x 100 cm. B and C are already in cm.",
      "Line the four centimetre numbers up - the biggest one wins.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A rope measures 400 cm. How many metres is the rope?",
    answer: "4 m", accept: ["4"],
    hints: [
      "Centimetres change back into metres in big groups. How many cm make 1 m?",
      "Make groups of 100 from 400.",
      "Count the groups of 100 in 400 - that count is the answer in metres.",
    ],
  },
];

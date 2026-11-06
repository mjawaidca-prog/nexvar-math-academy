// Lesson G3U09 L1 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
  visuals: {
    workedExample: { kind: "doubleLine", top: { label: "Centimetres (cm)", max: 300, marks: [{ value: 0, text: "0" }, { value: 100, text: "100" }, { value: 200, text: "200" }, { value: 300, text: "300", emphasis: true }] }, bottom: { label: "Metres (m)", max: 3, marks: [{ value: 0, text: "0" }, { value: 1, text: "1" }, { value: 2, text: "2" }, { value: 3, text: "3", emphasis: true }] }, caption: "Each metre lines up with 100 centimetres: 3 m lines up with 300 cm. Big unit to small unit — the number grows." } satisfies VisualSpec,
    paired: { kind: "doubleLine", top: { label: "Millimetres (mm)", max: 60, marks: [{ value: 0, text: "0" }, { value: 10, text: "10" }, { value: 20, text: "20" }, { value: 30, text: "30" }, { value: 40, text: "40" }, { value: 50, text: "50" }, { value: 60, text: "60", emphasis: true }] }, bottom: { label: "Centimetres (cm)", max: 6, marks: [{ value: 0, text: "0" }, { value: 1, text: "1" }, { value: 2, text: "2" }, { value: 3, text: "3" }, { value: 4, text: "4" }, { value: 5, text: "5" }, { value: 6, text: "6", emphasis: true }] }, caption: "Each centimetre lines up with 10 millimetres: 6 cm lines up with 60 mm." } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "Millimetres are the tiny unit. Ten of them fit inside 1 centimetre: 10 mm = 1 cm.",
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
    wrongFeedback:
      "A metre is much bigger than a centimetre. Count by tens along the metre stick: it holds 100 centimetres.",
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
    wrongFeedback:
      "Match the unit to the size of the job. A playground is a long length - millimetres and centimetres would give enormous counts. Long lengths are measured in metres.",
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 2 m long. How long is the ribbon in centimetres?",
    answer: "200 cm", accept: ["200", "200cm"],
    visual: { kind: "doubleLine", top: { label: "Centimetres (cm)", max: 300, marks: [{ value: 0, text: "0" }, { value: 100, text: "100" }, { value: 200, text: "?", emphasis: true }] }, bottom: { label: "Metres (m)", max: 3, marks: [{ value: 0, text: "0" }, { value: 1, text: "1" }, { value: 2, text: "2" }] }, caption: "The ribbon is 2 m. Each metre holds 100 cm — find where 2 m lines up on the centimetre line." },
    hints: [
      "You are changing metres into centimetres. How many centimetres hide in each metre?",
      "Each of the 2 metres holds 100 cm.",
      "Multiply 2 x 100 - now finish it.",
    ],
    wrongFeedback:
      "Each metre holds 100 centimetres. 2 metres hold 2 x 100 = 200 cm - the number grows when you change to the smaller unit.",
  },
  {
    n: 5, type: "short",
    question: "A crayon is 90 mm long. How long is the crayon in centimetres?",
    answer: "9 cm", accept: ["9", "9cm"],
    visual: { kind: "doubleLine", top: { label: "Millimetres (mm)", max: 100, marks: [{ value: 0, text: "0" }, { value: 10, text: "10" }, { value: 20, text: "20" }, { value: 30, text: "30" }, { value: 40, text: "40" }, { value: 50, text: "50" }, { value: 60, text: "60" }, { value: 70, text: "70" }, { value: 80, text: "80" }, { value: 90, text: "90" }] }, bottom: { label: "Centimetres (cm)", max: 10, marks: [{ value: 0, text: "0" }, { value: 9, text: "?", emphasis: true }] }, caption: "The crayon is 90 mm. Millimetres change into centimetres in groups of 10 — count the groups up to 90." },
    hints: [
      "Millimetres change into centimetres in groups. How many mm make 1 cm?",
      "Make groups of 10 from 90: 10, 20, 30, ...",
      "Count the groups of 10 in 90 - that count is the answer in cm.",
    ],
    wrongFeedback:
      "Millimetres group by 10 into centimetres, not by 100. 90 mm is 9 groups of 10 mm: 9 cm.",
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
    wrongFeedback:
      "Each centimetre holds 10 millimetres. Five centimetres hold 5 x 10 = 50 mm.",
  },
  {
    n: 7, type: "short",
    question: "A bookshelf is 1 m tall. A plant is 45 cm tall. Which one is taller?",
    answer: "The bookshelf", accept: ["Bookshelf", "the bookshelf", "The bookshelf is taller"],
    visual: { kind: "doubleLine", top: { label: "Centimetres (cm)", max: 100, marks: [{ value: 0, text: "0" }, { value: 45, text: "plant: 45 cm" }, { value: 100, text: "100", emphasis: true }] }, bottom: { label: "Metres (m)", max: 1, marks: [{ value: 0, text: "0" }, { value: 1, text: "bookshelf: 1 m", emphasis: true }] }, caption: "Change both heights to centimetres first: the bookshelf's 1 m lines up with 100 cm, and the plant is 45 cm." },
    hints: [
      "The two heights use different units. Change them to the same unit first.",
      "Change 1 m into centimetres, then compare with 45 cm.",
      "Compare the two centimetre numbers - the bigger one is the taller object.",
    ],
    wrongFeedback:
      "Compare in the SAME unit before you decide. The bookshelf is 1 m = 100 cm, and 100 cm is taller than 45 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"6 m is the same as 60 cm, because 6 and 60 look alike.\" Find Ana's mistake and write 6 m in centimetres.",
    answer: "600 cm", accept: ["600", "Ana used 10 instead of 100. One metre holds 100 centimetres, not 10, so 6 m = 6 x 100 = 600 cm."],
    visual: { kind: "doubleLine", top: { label: "Centimetres (cm)", max: 600, marks: [{ value: 0, text: "0" }, { value: 60, text: "Ana's 60 cm" }, { value: 100, text: "100" }, { value: 200, text: "200" }, { value: 300, text: "300" }, { value: 400, text: "400" }, { value: 500, text: "500" }, { value: 600, text: "600", emphasis: true }] }, bottom: { label: "Metres (m)", max: 6, marks: [{ value: 0, text: "0" }, { value: 1, text: "1" }, { value: 2, text: "2" }, { value: 3, text: "3" }, { value: 4, text: "4" }, { value: 5, text: "5" }, { value: 6, text: "6", emphasis: true }] }, caption: "Ana multiplied by 10, but a metre holds 100 centimetres — 6 m lines up with 600 cm, far past her 60 cm." },
    hints: [
      "How many centimetres are really in 1 metre?",
      "Ana's 60 came from 6 x 10. The true fact is 1 m = 100 cm.",
      "Set up 6 x 100 with the correct fact - then say what Ana did wrong.",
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
    wrongFeedback:
      "Change every choice into centimetres first: 2 m = 200 cm and 1 m = 100 cm. 200 cm beats 150 cm and 90 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A rope measures 400 cm. How many metres is the rope?",
    answer: "4 m", accept: ["4"],
    visual: { kind: "doubleLine", top: { label: "Centimetres (cm)", max: 400, marks: [{ value: 0, text: "0" }, { value: 100, text: "100" }, { value: 200, text: "200" }, { value: 300, text: "300" }, { value: 400, text: "400" }] }, bottom: { label: "Metres (m)", max: 4, marks: [{ value: 0, text: "0" }, { value: 4, text: "?", emphasis: true }] }, caption: "The rope is 400 cm. Metres are groups of 100 cm — count the groups in 400." },
    hints: [
      "Centimetres change back into metres in big groups. How many cm make 1 m?",
      "Make groups of 100 from 400.",
      "Count the groups of 100 in 400 - that count is the answer in metres.",
    ],
    wrongFeedback:
      "Centimetres go back into metres in groups of 100. 400 cm makes 4 groups of 100, so the rope is 4 m.",
  },
];

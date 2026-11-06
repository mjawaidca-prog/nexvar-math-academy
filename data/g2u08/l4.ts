// Lesson G2U08 L4 - transcribed from curriculum/content/G2U08-measuring-length.md
import type { PracticeItem } from "../u04";

export const G2U08L4_GOAL =
  "I can estimate a length by picturing my 1 cm referent going along it.";

export const G2U08L4_VOCAB = [
  { term: "Referent", def: "a familiar thing you know the length of, used to think about other lengths. The width of your fingernail is a referent for 1 centimetre." },
  { term: "Estimate", def: "a smart guess about a length, made before you measure. An estimate is an \"about\" number." },
  { term: "About", def: "close to a number, but not exactly it. \"About 9 cm\" means near 9 cm." },
  { term: "Visualize", def: "to picture something in your mind, like seeing your fingernail move along a ribbon." },
];

export const G2U08L4_TEACHING = {
  workedExample:
    "Kai needs a referent: a thing he always has with him that is about 1 cm. Step 1: He holds his fingernail beside a centimetre cube. The width of his fingernail matches the cube. Step 2: He says his referent: \"My fingernail is about 1 cm wide.\" Step 3: Now he can think in centimetres anywhere: anything as wide as his fingernail is about 1 cm. Say it plainly: a referent is a known length you carry in your mind. For 1 centimetre, a fingernail width is a good referent. Step 4 - JUDGE AN ESTIMATE: Kai's estimate is close when it is within 2 centimetres of the real measure - a gap of 0, 1, or 2 cm. A bigger gap is not close. Say it plainly: in this unit, 'close' means a gap of 2 cm or less.",
  selfExplanation: {
    prompt: "Why is a fingernail a good referent for 1 centimetre?",
    choices: [
      "It is always with you, and its width is about 1 cm",
      "Because a fingernail is exactly 1 cm for everyone",
      "Fingernails never grow or change",
    ],
    answer: "It is always with you, and its width is about 1 cm",
  },
  paired: "Which is also about 1 cm: the width of a paper clip, or the length of a shoe? -> the width of a paper clip",
  faded:
    "\"A referent is a ___ thing whose length you know. My fingernail is a referent for ___ centimetre.\" -> familiar; 1",
};

export const G2U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Name one thing that is about 1 cm wide, to use as a referent.",
    answer: "The width of a fingernail", accept: ["the width of a paper clip", "a centimetre cube", "fingernail width", "fingernail"],
    hints: [
      "What length must the thing match?",
      "Hold the idea of a centimetre cube beside your hand.",
      "The width of one body part matches the cube almost exactly.",
    ],
    wrongFeedback:
      "A referent must be a known length. A fingernail's width matches a centimetre cube: about 1 cm.",
  },
  {
    n: 2, type: "mc",
    question: "Which is about 1 centimetre long?",
    choices: ["The length of a bus", "The height of a door", "The width of your fingernail", "The length of your arm"], answer: "The width of your fingernail",
    hints: [
      "How big is 1 cm? Picture a centimetre cube.",
      "Cross out the options that are much bigger than a cube.",
      "Only one option is as small as a centimetre cube.",
    ],
    wrongFeedback:
      "Think of a centimetre cube: tiny. Only the fingernail's width is that small.",
  },
  {
    n: 3, type: "short",
    question: "Kai pictures his fingernail going along his pencil. It fits 13 times. About how long is his pencil?",
    answer: "About 13 cm", accept: ["13 cm", "13"],
    hints: [
      "What does one fit of Kai's fingernail stand for?",
      "One fit is about 1 cm; he counted the fits along the pencil.",
      "The number of fits is the estimate, in centimetres.",
    ],
    wrongFeedback:
      "Each fit of the referent is about 1 cm. Count the fits: 13 fits means about 13 cm.",
  },
  {
    n: 4, type: "short",
    question: "An eraser is about as long as 5 fingernail widths. About how many centimetres is the eraser?",
    answer: "About 5 cm", accept: ["5 cm", "5"],
    hints: [
      "How long is one fingernail width, about?",
      "About 1 cm each; 5 of them in a row.",
      "Count: 5 widths of about 1 cm make about how many centimetres?",
    ],
    wrongFeedback:
      "5 widths of about 1 cm each make about 5 cm.",
  },
  {
    n: 5, type: "short",
    question: "Before measuring, Ana guesses a book is about 20 cm. She measures it: 22 cm. Was her guess close?",
    answer: "Yes. Her guess was only 2 cm away from 22 cm, and within 2 cm counts as close.", accept: ["Yes - gap 22 - 20 = 2 cm, within 2 counts as close", "Yes, it was close"],
    hints: [
      "How far apart are the guess (20) and the measure (22)?",
      "The gap is 22 - 20. In this unit, within 2 cm is close.",
      "A gap of exactly 2 cm still counts as close.",
    ],
    wrongFeedback:
      "Compare the guess with the measure: 22 - 20 = 2. Small gaps mean a close estimate.",
  },
  {
    n: 6, type: "mc",
    question: "To estimate a ribbon's length, you first...",
    choices: ["measure it exactly with a ruler", "picture your referent going along it and count the fits in your head", "pick any big number", "close your eyes and point"], answer: "picture your referent going along it and count the fits in your head",
    hints: [
      "Does estimating happen before or after measuring?",
      "Before. You use your mind, not the ruler: picture the referent and count fits.",
      "Pick the option that pictures the referent moving along.",
    ],
    wrongFeedback:
      "Estimating happens BEFORE measuring. You picture the referent iterating along the object and count the fits.",
  },
  {
    n: 7, type: "short",
    question: "A spoon is about 14 fingernail widths long. Each width is about 1 cm. About how long is the spoon?",
    answer: "About 14 cm", accept: ["14 cm", "14"],
    hints: [
      "What does each fingernail width stand for?",
      "About 1 cm per width; the spoon fits 14 widths.",
      "Turn the count of widths into centimetres.",
    ],
    wrongFeedback:
      "The number of referent fits is the estimate in centimetres: 14 fits -> about 14 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says, \"My guess is exact.\" He guesses a string is 30 cm. It measures 19 cm. Why is Sam wrong?",
    answer: "A guess is an estimate - an \"about\" number, never exact. His guess was also far off: 30 cm is 11 cm away from 19 cm, so it was not even close.", accept: ["An estimate is never exact; the gap was 30 - 19 = 11 cm", "A guess is an estimate, never exact", "A guess is never exact", "Estimates are not exact", "He was 11 cm away"],
    hints: [
      "Can an \"about\" number ever be exact?",
      "No - and check the gap: 30 against 19.",
      "Sam is wrong twice: estimates are not exact, and his gap was 30 - 19.",
    ],
    wrongFeedback:
      "Separate the two problems: an estimate can never be \"exact,\" and 30 against 19 is a gap of 11 cm - much more than 2.",
  },
  {
    n: 9, type: "mc",
    question: "Why is the crayon's length an estimate, not an exact measure?",
    choices: ["The referent is only about 1 cm, and the fits were pictured, not measured exactly", "Estimates are always wrong", "Crayons cannot be measured"], answer: "The referent is only about 1 cm, and the fits were pictured, not measured exactly",
    hints: [
      "Is a fingernail width exactly 1 cm, or about 1 cm?",
      "The fits were pictured in the mind, not measured with a ruler.",
      "An \"about\" count from an \"about\" referent gives an estimate, not an exact measure.",
    ],
    wrongFeedback:
      "The referent is only about 1 cm, and the fits were pictured, not measured exactly - so the answer is an estimate, not an exact measure.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Name a referent for 1 centimetre. (b) A crayon is about 9 fingernail widths long. About how many centimetres is the crayon?",
    answer: "(a) The width of a fingernail (b) About 9 cm", accept: ["the width of a fingernail; about 9 cm", "Fingernail; about 9 cm", "Fingernail width; 9 cm"],
    hints: [
      "(a) What is your known 1 cm thing? (b) How many referent fits?",
      "(a) Fingernail width. (b) 9 fits -> about 9 cm.",
      "Put the two parts together: the referent, then the count of fits.",
    ],
    wrongFeedback:
      "(a) A referent is a known, familiar length - a fingernail width is about 1 cm. (b) Each fit counts as about 1 cm: 9 fits -> about 9 cm.",
  },
];

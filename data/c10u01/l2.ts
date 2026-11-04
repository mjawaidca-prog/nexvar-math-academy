// Lesson C10U01 L2 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L2_GOAL =
  "I can use inches, feet, yards, and miles with a personal referent for each; read a measurement in fractions of an inch (halves, quarters, eighths, sixteenths); and convert within the imperial system, keeping imperial answers in fraction form.";

export const C10U01L2_VOCAB = [
  { term: "Imperial system", def: "the inch/foot/yard/mile system, still used daily in Canadian construction, lumber, and cooking, and officially in the US." },
  { term: "Inch (in)", def: "about the width of your thumb at the knuckle; 12 of them make a foot." },
  { term: "Foot (ft)", def: "12 inches; about the length of an adult's foot or a standard ruler." },
  { term: "Yard (yd)", def: "3 feet = 36 inches; about the height of a doorknob - nearly a metre." },
];

export const C10U01L2_TEACHING = {
  workedExample:
    "A bookshelf is measured as 5 ft 8 in. Express it in inches. Feet first: 5 x 12 = 60 in. Then add the extra inches: 60 + 8 = 68 in. Say it plainly: a mixed measure (feet + inches) is two units glued together - convert the big unit, then add the small one. Referents: your thumb (in), your foot (ft), the doorknob (yd), a 20-minute walk (mi).",
  selfExplanation: {
    prompt: "In 5 ft 8 in, why do we multiply the 5 by 12 before adding the 8?",
    choices: [
      "Because each foot contains 12 inches, so the 5 must be counted in inches before the units match",
      "Because multiplication always comes first",
    ],
    answer: "Because each foot contains 12 inches, so the 5 must be counted in inches before the units match",
  },
  paired: "3 ft 4 in -> inches -> 40 in",
  faded:
    "\"2 yd 1 ft: yards to feet is 2 x 3 = 6 ft, then 6 + 1 = ___ ft\" -> 7 ft",
};

export const C10U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A board measures 5 ft 8 in. Express its length in inches.",
    answer: "68 in", accept: ["68 in (5 x 12 + 8)", "68"],
    hints: [
      "Convert the feet part first - how many inches in 5 ft?",
      "5 x 12 = 60 in, then add the loose 8 in.",
      "60 + 8 = 68 in.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "On a tape divided into sixteenths, 3/4 in is the:",
    choices: ["8th mark", "12th mark", "6th mark", "14th mark"], answer: "12th mark",
    hints: [
      "3/4 of 16 marks - what is 3/4 of 16?",
      "16 / 4 = 4 marks per quarter; 3 quarters = 12 marks.",
      "The 12th mark.",
    ],
  },
  {
    n: 3, type: "short",
    question: "Express 2 yd 1 ft in feet.",
    answer: "7 ft", accept: ["7 ft (2 x 3 + 1)", "7"],
    hints: [
      "Yards to feet: multiply by 3.",
      "2 x 3 = 6 ft, then add the extra foot.",
      "7 ft.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is 1 yd long. A piece 14 in long is cut off. How many inches of ribbon remain?",
    answer: "22 in", accept: ["22 in (1 yd = 36 in; 36 - 14 = 22)", "22"],
    hints: [
      "Both lengths must be in the same unit - get the yard into inches first.",
      "36 in - 14 in.",
      "22 in.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "Which is the best personal referent for 1 inch?",
    choices: ["The length of a football field", "The width of your thumb", "The height of a door", "The thickness of a paperclip"], answer: "The width of your thumb",
    hints: [
      "An inch is small - which option is about 2.5 cm?",
      "Your thumb's width is the classic inch referent.",
      "The width of your thumb.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A nail measures 2 5/16 in. Between which two quarter-inch marks does its length fall, and which mark is it closer to?",
    answer: "Between 2 1/4 in and 2 1/2 in, closer to 2 1/4 in", accept: ["Between 2 1/4 in and 2 1/2 in, closer to 2 1/4 in (quarter marks are 4/16 and 8/16; 5/16 sits one mark past 4/16)"],
    hints: [
      "Rewrite the quarter marks as sixteenths.",
      "5/16 lies between 4/16 and 8/16 - and nearer to 4/16.",
      "Between 2 1/4 and 2 1/2, closer to 2 1/4.",
    ],
  },
  {
    n: 7, type: "short",
    question: "How many feet are in 1/2 mile? (Conversion card: 1 mi = 5280 ft.)",
    answer: "2640 ft", accept: ["2,640 ft", "2640"],
    hints: [
      "Half of the provided factor.",
      "5280 / 2.",
      "2640 ft.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom writes: \"2 ft 7 in = 27 in, because 2 ft = 20 in.\" Find Tom's mistake and give the correct length in inches.",
    answer: "31 in - 1 ft = 12 in, so 2 ft = 24 in (Tom used 10 in per foot - the SI ladder leaking into imperial); 24 + 7 = 31 in", accept: ["1 ft = 12 in, so 2 ft = 24 in; 24 + 7 = 31 in", "31 in"],
    hints: [
      "Check Tom's per-foot value against the conversion card.",
      "2 x 12 = 24, not 20.",
      "24 + 7 = 31 in.",
    ],
    wrongFeedback:
      "Imperial is NOT base ten. A foot is 12 inches - check the conversion card before every imperial conversion; the SI ladder does not apply here.",
  },
  {
    n: 9, type: "short",
    question: "One garden hose is 50 ft long. A second hose is 15 yd long. Which hose is longer, and by how many feet?",
    answer: "The 50 ft hose, by 5 ft", accept: ["The 50 ft hose, by 5 ft (15 yd x 3 = 45 ft; 50 - 45 = 5 ft)"],
    hints: [
      "Same unit before comparing - turn the yards into feet.",
      "15 x 3 = 45 ft.",
      "50 ft > 45 ft, difference 5 ft.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A carpenter cuts three boards, each 1 ft 9 in long, from a board that is 6 ft long. How many inches of the original board are left over?",
    answer: "9 in", accept: ["9 in (each board: 12 + 9 = 21 in; three boards: 3 x 21 = 63 in; original: 6 x 12 = 72 in; 72 - 63 = 9 in)"],
    hints: [
      "Get every length into inches first.",
      "Cuts total 3 x 21 = 63 in; the board is 72 in.",
      "72 - 63 = 9 in.",
    ],
  },
];

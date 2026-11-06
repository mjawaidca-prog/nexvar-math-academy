// Lesson C10U01 L2 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L2_GOAL =
  "I can use inches, feet, yards, and miles with a personal referent for each; read a measurement in fractions of an inch (halves, quarters, eighths, sixteenths); and convert within the imperial system, keeping imperial answers in fraction form.";

export const C10U01L2_VOCAB = [
  { term: "Imperial system", def: "the inch/foot/yard/mile system, still used daily in Canadian construction, lumber, and cooking, and officially in the US." },
  { term: "Inch (in)", def: "about the width of your thumb at the knuckle; 12 of them make a foot." },
  { term: "Foot (ft)", def: "12 inches; about the length of an adult's foot or a standard ruler." },
  { term: "Yard (yd)", def: "3 feet = 36 inches; about the height of a doorknob - nearly a metre." },
];

export const C10U01L2_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "A bookshelf is measured as 5 ft 8 in. Express it in inches. Feet first: 5 x 12 = 60 in. Then add the extra inches: 60 + 8 = 68 in. Say it plainly: a mixed measure (feet + inches) is two units glued together - convert the big unit, then add the small one. Referents: your thumb (in), your foot (ft), the doorknob (yd), a 20-minute walk (mi).",
  selfExplanation: {
    prompt: "In 5 ft 8 in, why do we multiply the 5 by 12 before adding the 8?",
    choices: [
      "Because each foot contains 12 inches, so the 5 must be counted in inches before the units match",
      "Because multiplication always comes first",
      "Because the 8 inches must also be multiplied by 12",
    ],
    answer: "Because each foot contains 12 inches, so the 5 must be counted in inches before the units match",
  },
  paired: "3 ft 4 in -> inches -> 40 in",
  faded:
    "\"2 yd 1 ft: yards to feet is 2 x 3 = 6 ft, then 6 + 1 = ___ ft\" -> 7 ft",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Feet", "Inches"],
      columns: [{ top: "1", bottom: "12" }, { top: "5", bottom: "60" }],
      highlightCol: 1,
      caption:
        "The feet part of 5 ft 8 in, converted first: 1 foot is 12 inches, so 5 feet is 60 inches. Then add the extra 8 inches that were already inches: 60 + 8 = 68 in.",
    },
    paired: {
      kind: "ratioTable",
      rowLabels: ["Feet", "Inches"],
      columns: [{ top: "1", bottom: "12" }, { top: "3", bottom: "36" }],
      highlightCol: 1,
      caption:
        "3 feet is 3 × 12 = 36 inches. Add the extra 4 inches: 36 + 4 = 40 in.",
    },
  },
};

export const C10U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A board measures 4 ft 7 in. Express its length in inches.",
    answer: "55 in", accept: ["55 in (4 x 12 + 7)", "55"],
    hints: [
      "Convert the feet part first - how many inches in 4 ft?",
      "4 x 12 = 48 in, then add the loose 7 in.",
      "48 + 7 = 55 in.",
    ],
    wrongFeedback:
      "Feet first: 4 x 12 = 48 in, then add the loose 7 in: 48 + 7 = 55 in. Do not multiply the 7 by 12 - it is already in inches.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Feet", "Inches"],
      columns: [{ top: "1", bottom: "12" }, { top: "4", bottom: "48" }],
      highlightCol: 1,
      caption:
        "Convert the feet first: the table shows 4 feet as 48 inches. The board also has 7 extra inches that need no converting — the total length in inches is 48 + 7, which is ?.",
    },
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
    wrongFeedback:
      "On a sixteenths tape each quarter is 4 marks, so 3/4 in is 3 x 4 = 12 marks. If you counted 8 marks, that is 1/2 in, not 3/4 in.",
  },
  {
    n: 3, type: "short",
    question: "Express 3 yd 2 ft in feet.",
    answer: "11 ft", accept: ["11 ft (3 x 3 + 2)", "11"],
    hints: [
      "Yards to feet: multiply by 3.",
      "3 x 3 = 9 ft, then add the extra 2 ft.",
      "11 ft.",
    ],
    wrongFeedback:
      "Yards to feet is x3: 3 x 3 = 9 ft, then add the extra 2 ft: 11 ft. The 2 ft is already in feet - do not convert it again.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Yards", "Feet"],
      columns: [{ top: "1", bottom: "3" }, { top: "3", bottom: "9" }],
      highlightCol: 1,
      caption:
        "One yard is 3 feet, so 3 yards is 9 feet. The measure also has 2 extra feet — add them: the total in feet is ?.",
    },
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
    wrongFeedback:
      "Convert first: 1 yd = 36 in. Then 36 - 14 = 22 in remain. Subtracting 14 from 1 mixes yards with inches.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 36,
      step: 6,
      points: [{ value: 36, label: "36 in (1 yd)" }],
      bracket: { from: 0, to: 14, label: "cut off: 14 in" },
      caption:
        "The whole ribbon on one line: 1 yard is 36 inches. The bracket marks the 14 inches cut off at the left end. The piece that remains runs from the end of the bracket to 36 — its length is the answer.",
    },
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
    wrongFeedback:
      "An inch is about 2.5 cm - thumb-width size. A door is roughly 80 in tall and a football field is thousands of inches long; neither pictures a single inch.",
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
    wrongFeedback:
      "As sixteenths the quarter marks are 4/16 and 8/16. 5/16 sits one mark past 4/16, so the nail falls just above 2 1/4 in and is closer to 2 1/4 in than to 2 1/2 in.",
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
    wrongFeedback:
      "Use the card as given: half of 5280 ft is 2640 ft. This is a within-imperial halving - no metric factor belongs here.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Miles", "Feet"],
      columns: [{ top: "1", bottom: "5280" }, { top: "1/2", bottom: "?" }],
      highlightCol: 1,
      caption:
        "The conversion card in a table: 1 mile is 5280 feet. Half a mile is the second column — exactly half of 5280, which is ?.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom writes: \"2 ft 7 in = 27 in, because 2 ft = 20 in.\" Find Tom's mistake and give the correct length in inches.",
    answer: "31 in - 1 ft = 12 in, so 2 ft = 24 in (Tom used 10 in per foot - the SI ladder leaking into imperial); 24 + 7 = 31 in", accept: ["1 ft = 12 in, so 2 ft = 24 in; 24 + 7 = 31 in"],
    hints: [
      "Check Tom's per-foot value against the conversion card.",
      "2 x 12 = 24, not 20.",
      "24 + 7 = 31 in.",
    ],
    wrongFeedback:
      "Imperial is NOT base ten. A foot is 12 inches - check the conversion card before every imperial conversion; the SI ladder does not apply here.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Feet", "Inches"],
      columns: [{ top: "1", bottom: "12" }, { top: "2", bottom: "24" }],
      highlightCol: 1,
      caption:
        "The ladder Tom needed: 1 foot is 12 inches, so 2 feet is 24 inches — not the 20 inches Tom used (he borrowed 10 from the SI ladder). Add the extra 7 inches to the table's 24: the correct length is ?.",
    },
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
    wrongFeedback:
      "Turn the yards into feet first: 15 x 3 = 45 ft. So the 50 ft hose is longer, by 50 - 45 = 5 ft. Comparing 50 directly with 15 mixes units.",
    visual: {
      kind: "doubleLine",
      top: { label: "yards", max: 20, marks: [{ value: 0, text: "0" }, { value: 15, text: "15", emphasis: true }] },
      bottom: { label: "feet", max: 60, marks: [{ value: 0, text: "0" }, { value: 45, text: "?" }] },
      caption:
        "The second hose: 15 yards on the top line, its mark on the feet line labelled ?. The first hose is 50 feet. Convert, then compare the two lengths in the same unit and find the difference.",
    },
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
    wrongFeedback:
      "Convert everything to inches first: each board is 12 + 9 = 21 in, three boards take 63 in, and the original is 6 x 12 = 72 in. 72 - 63 = 9 in left.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 72,
      step: 12,
      points: [{ value: 72, label: "72 in (6 ft)" }],
      jumps: [
        { from: 0, to: 21, label: "1 ft 9 in" },
        { from: 21, to: 42, label: "1 ft 9 in" },
        { from: 42, to: 63, label: "1 ft 9 in" },
      ],
      caption:
        "The 6 ft board is 72 inches long. Three jumps mark the three boards cut from it, each 1 ft 9 in (21 in). The stretch of line after the third jump is what is left over — its length is the answer.",
    },
  },
];

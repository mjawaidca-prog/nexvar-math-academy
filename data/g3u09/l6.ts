// Lesson G3U09 L6 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U09L6_GOAL =
  "I can picture a centimetre (about the width of a fingernail) and a metre (about the height of a doorknob), and I can estimate a length by fitting my referent along it again and again.";

export const G3U09L6_VOCAB = [
  { term: "Referent", def: "a familiar length you picture and compare with. A fingernail is a referent for 1 cm." },
  { term: "Benchmark", def: "a known length that other lengths are compared with." },
  { term: "Estimate", def: "a close answer found by comparing, not by exact measuring. Estimates say \"about.\"" },
  { term: "Iteration", def: "fitting the same referent again and again along a length, and counting how many times it fits." },
];

export const G3U09L6_TEACHING = {
  workedExample:
    "Two referents to carry in your head: Step 1: 1 cm ≈ the width of a fingernail. A button about as wide as a fingernail is about 1 cm wide. Step 2: 1 m ≈ the height of a doorknob from the floor - or one big step. Step 3: Use them: a bookshelf is about as tall as two doorknobs stacked. So the bookshelf is about 2 m tall. Say it plainly: a referent is a known length you already own. Compare first, measure later.",
  selfExplanation: {
    prompt: "A referent helps us estimate because...",
    choices: [
      "It is a known length we can compare other lengths with",
      "It is always the exact answer",
    ],
    answer: "It is a known length we can compare other lengths with",
  },
  paired: "A crayon is about as long as 9 fingernail widths laid end to end. About how long is the crayon? -> About 9 cm",
  faded:
    "\"A door is about ___ doorknob heights tall, so a door is about ___ m tall\" -> 2; 2",
  visuals: {
    paired: { kind: "array", layout: "grid", rowCounts: [9], caption: "Nine fits laid end to end, and each fit is one fingernail width — about 1 cm. The crayon is about 9 cm." } satisfies VisualSpec,
  },
};

export const G3U09L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A fingernail is a referent for which unit: the millimetre, the centimetre, or the metre?",
    answer: "The centimetre", accept: ["centimetre", "Centimetre", "cm"],
    hints: [
      "How wide is a fingernail next to a ruler? Which unit sits near that size?",
      "A millimetre is much smaller than a fingernail; a metre is much bigger.",
      "Match the fingernail to the unit it is \"about\" the size of.",
    ],
    wrongFeedback:
      "A fingernail's width matches the centimetre referent - about 1 cm. A millimetre is far smaller, and a metre is doorknob height.",
  },
  {
    n: 2, type: "short",
    question: "A doorknob is about 1 m from the floor. A flagpole is about as tall as five doorknobs stacked. About how tall is the flagpole?",
    answer: "About 5 m", accept: ["5 m", "5 metres", "about 5 metres"],
    visual: { kind: "numberLine", orientation: "vertical", min: 0, max: 6, points: [{ value: 1, label: "one doorknob height ≈ 1 m" }, { value: 5, label: "the flagpole: ?", tone: "attention" }], caption: "One doorknob height stands for about 1 m. The flagpole stacks five of them — add the five metre heights." },
    hints: [
      "What length does one doorknob height stand for?",
      "Five of those heights are stacked.",
      "Add the five metre heights - say the answer with \"about.\"",
    ],
    wrongFeedback:
      "One doorknob height stands for about 1 m. Five of them stacked make about 5 m.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for the length of a new pencil?",
    choices: ["2 cm", "18 cm", "18 m", "2 m"], answer: "18 cm",
    hints: [
      "A pencil is a short length. Which choices are in a sensible unit for it?",
      "C and D use metres - a pencil is far shorter than a doorknob height. A is only two fingernails.",
      "Picture about 18 fingernail widths - pick the matching choice.",
    ],
    wrongFeedback:
      "A pencil is a centimetre-sized object: about 18 fingernail widths. Metres are doorknob heights - far too big - and 2 cm is only two fingernails.",
  },
  {
    n: 4, type: "short",
    question: "A ribbon matches about 30 fingernail widths laid end to end. About how long is the ribbon?",
    answer: "About 30 cm", accept: ["30 cm", "30 centimetres", "about 30 centimetres"],
    visual: { kind: "array", layout: "grid", rowCounts: [10, 10, 10], caption: "Thirty fits of the fingernail referent: 10, 20, 30. Each fit is worth about 1 cm, so the ribbon is about 30 cm." },
    hints: [
      "Each fingernail width stands for what length?",
      "Thirty fits of a 1 cm referent.",
      "Count the fits and name them in centimetres, with \"about.\"",
    ],
    wrongFeedback:
      "Each fingernail width is about 1 cm, so 30 fits make about 30 cm.",
  },
  {
    n: 5, type: "short",
    question: "A teacher crosses the classroom in 9 big steps. Each step is about 1 m. About how wide is the classroom?",
    answer: "About 9 m", accept: ["9 m", "9 metres", "about 9 metres"],
    visual: { kind: "numberLine", min: 0, max: 11, start: 0, jumps: [{ from: 0, to: 9, label: "9 big steps", hops: 9 }], caption: "Nine fits of the metre referent — one big step is about 1 m. Count the steps and name them in metres." },
    hints: [
      "What does each big step stand for?",
      "Nine fits of the metre referent.",
      "Count the steps and name them in metres, with \"about.\"",
    ],
    wrongFeedback:
      "Each big step is about 1 m, so 9 steps cover about 9 m.",
  },
  {
    n: 6, type: "short",
    question: "A paperclip is about 3 units long. Are those units centimetres or metres?",
    answer: "Centimetres", accept: ["centimetres", "cm"],
    hints: [
      "Picture a paperclip beside the two referents: a fingernail and a doorknob height.",
      "Three metres would be taller than a door - far too big for a paperclip.",
      "Match 3 units to the referent that fits a tiny object.",
    ],
    wrongFeedback:
      "Three metres would be taller than a door. A paperclip is fingernail-sized, so its 3 units are centimetres.",
  },
  {
    n: 7, type: "short",
    question: "A book is about 25 cm long. A shelf is about 1 m long. About how many books laid end to end would match the shelf?",
    answer: "About 4 books", accept: ["4 books", "4"],
    visual: { kind: "numberLine", min: 0, max: 120, step: 25, points: [{ value: 25, label: "one book ≈ 25 cm", tone: "a" }, { value: 100, label: "shelf ≈ 1 m = 100 cm" }], bracket: { from: 0, to: 100, label: "how many 25 cm books fit? — ?" }, caption: "In one unit: the shelf is 100 cm and each book covers about 25 cm of it. Count how many books fit along the bracket." },
    hints: [
      "Change the shelf into centimetres so both lengths use one unit.",
      "The shelf is 100 cm; each book covers about 25 cm of it.",
      "Count how many 25 cm books fit into 100 cm - finish the division.",
    ],
    wrongFeedback:
      "The shelf is 1 m = 100 cm. Each book covers about 25 cm: 100 / 25 = about 4 books.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"My desk is about 70 m long, because I counted 70 fingernail widths along it.\" Find Leo's mistake and give a better estimate.",
    answer: "About 70 cm", accept: ["70 cm", "About 70 cm - Leo used the wrong unit", "Leo used the right count with the wrong unit. A fingernail width is about 1 centimetre, not 1 metre, so his desk is about 70 cm long."],
    visual: { kind: "array", layout: "grid", rowCounts: [10, 10, 10, 10, 10, 10, 10], caption: "Leo's count is right: 70 fits. But each fit is a fingernail width — about 1 centimetre, not 1 metre. Keep the count, fix the unit: about 70 cm." },
    hints: [
      "What length does one fingernail width stand for?",
      "Leo matched his desk to the fingernail referent, then named the count in the doorknob unit.",
      "Keep the count, fix the unit - state the better estimate.",
    ],
    wrongFeedback:
      "Leo counted with fingernail widths, so his count belongs in centimetres, not metres. 70 fingernail widths make about 70 cm.",
  },
  {
    n: 9, type: "mc",
    question: "Which is the best estimate for the height of a Grade 3 student?",
    choices: ["13 cm", "130 cm", "13 m", "1 m"], answer: "130 cm",
    hints: [
      "A student is taller than a doorknob (1 m) but nowhere near a house height.",
      "A is only 13 fingernails; C is taller than a classroom is long. D is exactly doorknob height - a bit short.",
      "Pick the choice a bit taller than the metre referent, in centimetres.",
    ],
    wrongFeedback:
      "A Grade 3 student stands taller than a doorknob (1 m) but far below room height. 130 cm is a bit over the metre referent - the sensible estimate.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rope matches about 45 fingernail widths laid end to end. Mia says the rope is about 45 m long. Is she right? Give a better estimate.",
    answer: "About 45 cm", accept: ["45 cm", "No. The count is right but the unit is wrong: each fingernail width is about 1 cm, so the rope is about 45 cm long."],
    visual: { kind: "array", layout: "grid", rowCounts: [10, 10, 10, 10, 5], caption: "45 fits of a 1 cm referent cannot make 45 m. The count belongs to the referent Mia counted with: about 45 cm." },
    hints: [
      "Which referent did Mia count with, and what is each fit worth?",
      "45 fits of a 1 cm referent cannot make 45 m - that would be longer than a classroom.",
      "Keep the count, attach the referent's unit, and say the estimate with \"about.\"",
    ],
    wrongFeedback:
      "The count belongs to the referent you counted with. Fingernail widths are centimetres - 45 of them make about 45 cm, never 45 m.",
  },
];

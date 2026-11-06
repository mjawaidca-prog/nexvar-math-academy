// Lesson G4U01 L4 - transcribed from curriculum/content/G4U01-place-value-decimals.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U01L4_GOAL =
  "I can round whole numbers and decimals to a chosen place - including the tenths place - by looking at the digit next door, and explain why the rounded number is a good 'about' answer.";

export const G4U01L4_VOCAB = [
  { term: "Round", def: "to replace a number with a nearby number that is easier to use (like the nearest ten or hundred)." },
  { term: "Nearest", def: "closest in value. The nearest hundred to 4,382 is 4,400." },
  { term: "Halfway point", def: "the exact middle between two choices (350 is halfway between 300 and 400). Halfway numbers round UP." },
];

export const G4U01L4_TEACHING = {
  workedExample:
    "Round 4,382 to the nearest hundred. The two choices are 4,300 and 4,400. The halfway point is 4,350. Look at the TENS digit (the digit right after the place you are rounding to): it is 8. 4,382 is past the halfway point, so it rounds UP to 4,400. The rule that never fails: find the place, look next door. 5 or more - round up. 4 or less - round down (the digit stays, and everything after becomes zeros).",
  selfExplanation: {
    prompt: "To round 4,382 to the nearest hundred, I look at the tens digit because...",
    choices: [
      "The digit right after the rounding place is the one that tells me which side of halfway I am on",
      "Tens are my favourite place",
    ],
    answer: "The digit right after the rounding place is the one that tells me which side of halfway I am on",
  },
  paired: "Round 6,247 to the nearest hundred -> tens digit 4 -> round down -> 6,200",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 4300,
      max: 4400,
      step: 100,
      points: [
        { value: 4350, label: "halfway: 4,350", tone: "attention", labelSide: "below" },
        { value: 4382, label: "4,382" },
      ],
      bracket: { from: 4300, to: 4400, label: "neighbours: 4,300 and 4,400" },
      caption: "4,382 sits past the halfway point of 4,350, so it rounds UP to 4,400.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 6200,
      max: 6300,
      step: 100,
      points: [
        { value: 6247, label: "6,247" },
        { value: 6250, label: "halfway: 6,250", tone: "attention", labelSide: "below" },
      ],
      caption: "6,247 has not reached halfway — 6,250 — so it rounds DOWN to 6,200.",
    } satisfies VisualSpec,
  },
  faded:
    "\"Round 91,560 to the nearest thousand: choices 91,000 and 92,000; the hundreds digit is ___, so it rounds to ___.\" -> 5; 92,000",
};

export const G4U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Round 5,683 to the nearest hundred.",
    answer: "5,700", accept: ["5700"],
    visual: {
      kind: "numberLine",
      min: 5600,
      max: 5700,
      step: 100,
      points: [
        { value: 5650, label: "halfway: 5,650", tone: "attention", labelSide: "below" },
        { value: 5683, label: "5,683" },
      ],
      caption: "5,683 is past the halfway point, 5,650 — it rounds up to 5,700.",
    },
    hints: [
      "What are the two possible hundreds this number sits between?",
      "The choices are 5,600 and 5,700; the halfway point is 5,650. Is 5,683 above or below it?",
      "Look at the tens digit of 5,683 and compare it with 5.",
    ],
    wrongFeedback:
      "The tens digit is 8 - well past halfway (5,650). The hundreds digit rounds up from 6 to 7, and the rest becomes zeros.",
  },
  {
    n: 2, type: "short",
    question: "Round 12.85 to the nearest tenth.",
    answer: "12.9",
    visual: {
      kind: "numberLine",
      min: 12.8,
      max: 12.9,
      step: 0.1,
      points: [
        { value: 12.8, label: "12.8" },
        { value: 12.85, label: "12.85 — exactly halfway", tone: "attention" },
        { value: 12.9, label: "12.9" },
      ],
      caption:
        "12.85 sits exactly halfway between 12.8 and 12.9 — and a number exactly halfway rounds UP: 12.9.",
    },
    hints: [
      "Which digit is in the tenths place, and which digit sits right next door?",
      "Choices: 12.8 and 12.9. The next-door digit is 5.",
      "The halfway rule: 5 rounds the tenths digit up by one.",
    ],
    wrongFeedback:
      "The hundredths digit is 5 - exactly halfway - and halfway numbers round UP. The tenths digit 8 becomes 9.",
  },
  {
    n: 3, type: "mc",
    question: "Round 346 to the nearest ten.",
    choices: ["300", "340", "350", "400"], answer: "350",
    hints: [
      "The target is the nearest ten. What are the two tens that 346 sits between?",
      "Halfway between them is 345. Is 346 past it?",
      "Look at the ones digit and apply '5 or more, round up.'",
    ],
    wrongFeedback:
      "Rounding to the nearest TEN means the choices are 340 and 350. The ones digit is 6, so it rounds up to 350. A and D are hundreds answers - wrong target place.",
  },
  {
    n: 4, type: "short",
    question: "Round 78,249 to the nearest thousand.",
    answer: "78,000", accept: ["78000"],
    visual: {
      kind: "numberLine",
      min: 78000,
      max: 79000,
      step: 500,
      points: [
        { value: 78249, label: "78,249" },
        { value: 78500, label: "halfway: 78,500", tone: "attention", labelSide: "below" },
      ],
      caption:
        "78,249 stops short of the halfway point, 78,500, so it rounds down to 78,000.",
    },
    hints: [
      "The choices are 78,000 and 79,000. What is the halfway point?",
      "The digit after the thousands place is 2.",
      "A next-door digit under 5 keeps the rounding digit the same.",
    ],
    wrongFeedback:
      "Look next door at the hundreds digit: 2. Two is less than 5, so the thousands digit stays at 8 and the rest becomes zeros: 78,000.",
  },
  {
    n: 5, type: "short",
    question: "A hike is 6.37 km long. About how long is the hike, rounded to the nearest tenth of a kilometre?",
    answer: "About 6.4 km", accept: ["6.4 km", "6.4"],
    visual: {
      kind: "numberLine",
      min: 6.3,
      max: 6.4,
      step: 0.1,
      points: [
        { value: 6.35, label: "halfway: 6.35", tone: "attention", labelSide: "below" },
        { value: 6.37, label: "6.37 km" },
      ],
      caption:
        "6.37 km is just past halfway between 6.3 and 6.4, so the hike is about 6.4 km.",
    },
    hints: [
      "Which place are you rounding to, and which digit decides?",
      "Choices: 6.3 and 6.4. The hundredths digit is 7.",
      "A deciding digit of 7 pushes the tenths digit up by one.",
    ],
    wrongFeedback:
      "Target place: tenths. Look at the hundredths digit - 7 - which is 5 or more, so 6.3 rounds up to 6.4.",
  },
  {
    n: 6, type: "short",
    question: "Round 0.51 to the nearest tenth.",
    answer: "0.5",
    visual: {
      kind: "numberLine",
      min: 0.5,
      max: 0.6,
      step: 0.1,
      points: [
        { value: 0.51, label: "0.51" },
        { value: 0.55, label: "halfway: 0.55", tone: "attention", labelSide: "below" },
      ],
      caption: "0.51 sits just past 0.5 and well before halfway — it rounds down to 0.5.",
    },
    hints: [
      "The choices are 0.5 and 0.6. Which digit decides?",
      "The digit after tenths is 1.",
      "A deciding digit of 1 leaves the tenths digit alone.",
    ],
    wrongFeedback:
      "The hundredths digit is 1 - less than 5 - so the tenths digit stays at 5: 0.5. (0.51 is barely past 0.5, nowhere near 0.6.)",
  },
  {
    n: 7, type: "mc",
    question: "Which number rounds to 9.0 when rounded to the nearest tenth?",
    choices: ["8.94", "8.95", "9.05", "8.85"], answer: "8.95",
    hints: [
      "Round each choice to the nearest tenth, one at a time.",
      "Start with B: the hundredths digit is 5, so the 9 tenths round up - and 9 tenths plus one more tenth makes a whole.",
      "Verify A, C, D miss 9.0 by landing on 8.9 or 9.1.",
    ],
    wrongFeedback:
      "Check each: 8.94 -> 8.9 (4 rounds down); 8.95 -> 9.0 (the halfway 5 rounds the tenths 9 up, carrying into the ones); 9.05 -> 9.1; 8.85 -> 8.9. Only B lands exactly on 9.0.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben rounds 2.5 to the nearest whole number and gets 2. He says: \"5 is at the end, so it is small. I round down.\" Find Ben's mistake and give the correct rounded number.",
    answer: "3", accept: ["Ben's mistake: 2.5 is EXACTLY halfway between 2 and 3, and halfway numbers round UP. The correct rounding is 3.", "2.5 rounds up to 3"],
    visual: {
      kind: "numberLine",
      min: 2,
      max: 3,
      step: 1,
      points: [{ value: 2.5, label: "2.5 — exactly halfway", tone: "attention" }],
      caption:
        "2.5 is not 'small because the 5 is at the end' — it is exactly halfway between 2 and 3, and halfway rounds UP: 3. Ben rounded the wrong way.",
    },
    hints: [
      "Where exactly does 2.5 sit between 2 and 3 - closer to 2, closer to 3, or exactly in the middle?",
      "Halfway numbers follow a set rule in this course. What is the rule from the vocabulary?",
      "Apply the halfway rule to choose between 2 and 3.",
    ],
    wrongFeedback:
      "2.5 sits exactly halfway between 2 and 3. Halfway numbers round UP in this course, so 2.5 rounds to 3, not down to 2.",
  },
  {
    n: 9, type: "short",
    question: "A stadium holds 48,512 people. A news report wants the attendance rounded to the nearest thousand. What number should the report use?",
    answer: "49,000", accept: ["49000"],
    visual: {
      kind: "numberLine",
      min: 48000,
      max: 49000,
      step: 500,
      points: [
        { value: 48500, label: "halfway: 48,500", tone: "attention", labelSide: "below" },
        { value: 48512, label: "48,512" },
      ],
      caption:
        "48,512 creeps just 12 past the halfway point, 48,500 — past halfway rounds up, so the report should say 49,000.",
    },
    hints: [
      "What are the two nearest thousands for 48,512?",
      "The deciding digit is the hundreds digit, 5.",
      "Five means round the thousands digit up by one.",
    ],
    wrongFeedback:
      "The hundreds digit is 5 - halfway or past - so the thousands digit rounds up: 48,000 becomes 49,000.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A watermelon has a mass of 3.48 kg. (a) Round the mass to the nearest tenth of a kilogram. (b) Round the mass to the nearest whole kilogram.",
    answer: "(a) 3.5 kg (b) 3 kg", accept: ["3.5; 3", "(a) 3.5 (b) 3", "3.5 kg, 3 kg"],
    hints: [
      "Name the target place for (a), then the deciding digit for that target.",
      "(a) deciding digit 8; (b) now the target is ones, and the deciding digit is the tenths digit, 4.",
      "Apply '5 or more rounds up; 4 or less stays' separately for each target.",
    ],
    wrongFeedback:
      "For (a) the hundredths digit 8 rounds the tenths up: 3.5. For (b) look at the tenths digit 4 - less than 5 - so 3.48 rounds down to 3. Same number, two different answers, because the targets differ.",
  },
];

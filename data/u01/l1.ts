// Lesson U01 L1 — transcribed from curriculum/content/U01-L1-positive-and-negative-numbers-in-real-life.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L1_GOAL =
  "I can write a positive or negative number for a real-life situation - temperature, debt, and elevation - and I can say what the number means, using zero as the reference point.";

export const U01L1_VOCAB = [
  { term: "Positive number", def: "a number greater than zero, like 5 or +5. Gains, above, and forward are usually positive." },
  { term: "Negative number", def: "a number less than zero, written with a - sign, like -3. Losses, below, and owing are usually negative." },
  { term: "Zero (the reference point)", def: "the starting line a signed number is measured from: 0°C, sea level, a $0 balance, ground floor." },
  { term: "Integer", def: "a whole number that can be positive, negative, or zero: ..., -2, -1, 0, 1, 2, ..." },
];

export const U01L1_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "Reading temperatures as signed numbers. Step 1: Zero is the reference point. On a thermometer, 0°C is where water freezes. Step 2: Above zero is positive: 7°C above zero is written 7 (or +7). Step 3: Below zero is negative: 4°C below zero is written -4. The - sign is not decoration - it tells us which side of zero we are on. The sign tells the direction from zero; the number tells how far from zero.",
  selfExplanation: {
    prompt: "Your friend writes 'the temperature is 4' for a Calgary morning that is 4 degrees BELOW zero. What goes wrong?",
    choices: [
      "Without the - sign, 4 means 4 degrees ABOVE zero - the opposite side of zero, a completely different morning",
      "Nothing goes wrong - below zero is understood from the weather",
      "4 below zero should be written 0 - 4, because negative numbers are subtractions",
    ],
    answer: "Without the - sign, 4 means 4 degrees ABOVE zero - the opposite side of zero, a completely different morning",
  },
  paired: "Write 9 degrees below zero as a signed number: -9",
  faded: "\"Zero is the reference point. 12 degrees above zero is written 12. One degree below zero is written ___.\" -> -1",
  visuals: {
    workedExample: {
      kind: "numberLine", orientation: "vertical", min: -10, max: 10,
      points: [{ value: 7, label: "7°C — above zero" }, { value: -4, label: "−4°C — below zero", tone: "b" }],
      caption: "Zero is the reference point. The sign tells the side; the number tells how far.",
    },
    paired: {
      kind: "numberLine", orientation: "vertical", min: -10, max: 10,
      points: [{ value: -9, label: "−9", tone: "b" }],
      caption: "9 degrees below zero is written −9.",
    },
  },
};

export const U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The temperature is 6 degrees below zero. Write it as a signed number.",
    answer: "-6", accept: ["-6°C"],
    hints: [
      "Is below zero positive or negative?",
      "On the thermometer, start at 0 and move DOWN 6.",
      "Below zero means negative: -6.",
    ],
    wrongFeedback:
      "Writing 6 without the - sign puts the temperature on the wrong side of zero: 6 means 6 degrees ABOVE zero. Below zero is the negative side, 6 steps down from 0, so the temperature is -6.",
  },
  {
    n: 2, type: "short",
    question: "A diver is 15 m below sea level. Write her elevation.",
    answer: "-15 m", accept: ["-15"],
    hints: [
      "What is the reference point for elevation?",
      "Sea level is 0; below sea level goes on the negative side of the line.",
      "15 m below sea level = -15 m.",
    ],
    wrongFeedback:
      "15 on its own means 15 m ABOVE sea level - the opposite side of 0. Sea level is 0 and below it is the negative side, 15 m down, so her elevation is -15 m.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -20, max: 5,
      points: [{ value: -15, label: "−15 m" }],
      caption: "15 m below sea level: −15.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which situation is best represented by -8?",
    choices: ["Earning $8", "A temperature of 8 degrees below zero", "Walking 8 steps forward", "A building 8 m tall"],
    answer: "A temperature of 8 degrees below zero",
    hints: [
      "Which choices describe something above, gained, or forward? Those are positive.",
      "Picture the thermometer: -8 sits below 0.",
      "Only one choice is below the reference point: a temperature 8 degrees below zero.",
    ],
    wrongFeedback:
      "Matching the 8 and ignoring the - sign leads to choices like earning $8, which is a gain on the positive side of 0. -8 sits 8 units below the reference point, so it matches a temperature of 8 degrees below zero.",
  },
  {
    n: 4, type: "short",
    question: "A bank balance shows -$12. What does this mean, in words?",
    answer: "You owe the bank $12", accept: ["You owe $12", "Your balance is $12 in debt", "You owe the bank 12 dollars"],
    hints: [
      "Is a negative balance money you have, or money you owe?",
      "On the number line, -12 is 12 units on the owing side of $0.",
      "It means you owe $12.",
    ],
    wrongFeedback:
      "A balance of $12 would mean money you have, on the having side of $0. -$12 sits 12 units on the owing side of $0, so it means you owe the bank $12.",
  },
  {
    n: 5, type: "short",
    question: "At noon the temperature was 3°C. By midnight it had dropped to 5 degrees below zero. Write the midnight temperature.",
    answer: "-5°C", accept: ["-5"],
    hints: [
      "Forget the noon temperature for a moment - what does \"5 degrees below zero\" look like as a number?",
      "Mark 0 on the thermometer and count 5 steps down.",
      "Five below zero is written -5°C.",
    ],
    wrongFeedback:
      "Using the noon 3, or writing 5 without a sign, describes a temperature above zero. The midnight reading is its own position: 5 steps down from 0 on the thermometer, so it is -5°C.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -10, max: 10,
      points: [{ value: 3, label: "noon: 3°C" }, { value: -5, label: "midnight: −5°C", tone: "b" }],
      caption: "From 3 above zero at noon to 5 below zero at midnight.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Ground level is 0. Which number represents the parking floor 2 levels below ground?",
    choices: ["2", "0", "-2", "20"], answer: "-2",
    hints: [
      "Below ground - which side of zero?",
      "On a vertical line: ground 0, one level down -1, two levels down -2.",
      "Two levels below ground is -2.",
    ],
    wrongFeedback:
      "Choosing 2 matches the count of levels but puts the floor above ground, on the positive side of 0. Ground is 0, one level down is -1 and two levels down is -2, so the parking floor is -2.",
  },
  {
    n: 7, type: "short",
    question: "A submarine is at -40 m. Is it above or below sea level, and by how much?",
    answer: "40 m below sea level", accept: ["Below sea level by 40 m", "40 m below"],
    hints: [
      "What does the - sign tell you about the side of zero?",
      "Sea level is 0; the number 40 tells the distance from 0.",
      "The - means below, and 40 is the distance: 40 m below sea level.",
    ],
    wrongFeedback:
      "Reading only the 40 and ignoring the - sign flips the side of sea level. The - sign puts -40 m below 0, and 40 is the distance from 0, so it is 40 m below sea level.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -50, max: 10,
      points: [{ value: -40, label: "−40 m" }],
      caption: "The submarine sits at −40 m: the minus sign puts it below sea level (0), and 40 tells how far below.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"-6°C is warmer than -2°C, because 6 is bigger than 2.\" Find Jay's mistake and write the correct comparison.",
    answer: "-6°C is colder than -2°C", accept: ["-6°C is colder than -2°C: it is further below zero", "-6 is colder than -2"],
    hints: [
      "Plot both temperatures on the thermometer. Which one is lower down?",
      "Further below zero means colder, not warmer.",
      "-6 is 6 degrees below zero and -2 is only 2 degrees below zero, so -6°C is colder.",
    ],
    wrongFeedback:
      "The number tells how FAR from zero, and the sign tells WHICH SIDE. -6°C is 6 degrees below zero - that is colder than -2°C, which is only 2 degrees below zero.",
  },
  {
    n: 9, type: "short",
    question: "Mia's account balance is -$7. Her brother's balance is $7. Who owes money, and how much? Who has money in the bank?",
    answer: "Mia owes $7. Her brother has $7 in his account.", accept: ["Mia owes $7; her brother has $7", "Mia owes $7 and her brother has $7"],
    hints: [
      "Which balance is negative?",
      "Negative balances sit on the owing side of $0; positive balances sit on the having side.",
      "Mia's -$7 means she owes $7; her brother's $7 means he has $7 saved.",
    ],
    wrongFeedback:
      "Swapping the two balances gives Mia money she does not have: -$7 sits on the owing side of $0, while $7 sits on the having side. Mia owes $7, and her brother has $7 in the bank.",
    visual: {
      kind: "numberLine", min: -8, max: 8,
      points: [{ value: -7, label: "Mia: −$7" }, { value: 7, label: "brother: $7", tone: "b" }],
      caption: "Two balances, mirror sides of $0: Mia's −$7 sits on the owing side, her brother's $7 sits on the having side.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - signed number in a new context",
    question: "A valley floor lies 86 m below sea level. Write its elevation.",
    answer: "-86 m", accept: ["-86"],
    hints: [
      "Below sea level - positive or negative?",
      "Sea level is 0, and this is a big distance below it on the line.",
      "86 m below sea level = -86 m.",
    ],
    wrongFeedback:
      "Writing 86 without the - sign places the valley 86 m ABOVE sea level. Below sea level is the negative side of 0, 86 m down, so its elevation is -86 m.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -90, max: 0, step: 10,
      points: [{ value: -86, label: "−86 m" }],
      caption: "86 m below sea level is written −86.",
    },
  },
];

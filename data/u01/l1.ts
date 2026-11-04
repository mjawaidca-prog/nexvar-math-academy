// Lesson U01 L1 — transcribed from curriculum/content/U01-L1-positive-and-negative-numbers-in-real-life.md
import type { PracticeItem } from "../u04";

export const U01L1_GOAL =
  "I can write a positive or negative number for a real-life situation - temperature, debt, and elevation - and I can say what the number means, using zero as the reference point.";

export const U01L1_VOCAB = [
  { term: "Positive number", def: "a number greater than zero, like 5 or +5. Gains, above, and forward are usually positive." },
  { term: "Negative number", def: "a number less than zero, written with a - sign, like -3. Losses, below, and owing are usually negative." },
  { term: "Zero (the reference point)", def: "the starting line a signed number is measured from: 0°C, sea level, a $0 balance, ground floor." },
  { term: "Integer", def: "a whole number that can be positive, negative, or zero: ..., -2, -1, 0, 1, 2, ..." },
];

export const U01L1_TEACHING = {
  workedExample:
    "Reading temperatures as signed numbers. Step 1: Zero is the reference point. On a thermometer, 0°C is where water freezes. Step 2: Above zero is positive: 7°C above zero is written 7 (or +7). Step 3: Below zero is negative: 4°C below zero is written -4. The - sign is not decoration - it tells us which side of zero we are on. Model both ways, side by side: a thermometer with 7 and -4 marked, AND a vertical number line from -10 to 10 with both points plotted. The sign tells the direction from zero; the number tells how far from zero.",
  selfExplanation: {
    prompt: "Why does '4 degrees below zero' need the - sign?",
    choices: [
      "Without it, 4 would mean 4 degrees ABOVE zero - the opposite meaning",
      "Negative numbers are always written in red",
    ],
    answer: "Without it, 4 would mean 4 degrees ABOVE zero - the opposite meaning",
  },
  paired: "Write 9 degrees below zero as a signed number: -9",
  faded: "\"Zero is the reference point. 12 degrees above zero is written 12. One degree below zero is written ___.\" -> -1",
};

export const U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The temperature is 4 degrees below zero. Write it as a signed number.",
    answer: "-4", accept: ["-4°C"],
    hints: [
      "Is below zero positive or negative?",
      "On the thermometer, start at 0 and move DOWN 4.",
      "Below zero means negative: -4.",
    ],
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
  },
];

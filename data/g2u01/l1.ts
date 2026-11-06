// Lesson G2U01 L1 - transcribed from curriculum/content/G2U01-place-value-1000.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U01L1_GOAL =
  "I can read and write numbers to 1000, using numerals and words.";

export const G2U01L1_VOCAB = [
  { term: "Digit", def: "one of the symbols 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Numbers are built from digits." },
  { term: "Numeral", def: "a number written with digits, like 247." },
  { term: "Hundred", def: "ten tens put together. One hundred is written 100." },
  { term: "Number words", def: "a number written with words, like \"two hundred forty-seven.\"" },
];

export const G2U01L1_TEACHING = {
  workedExample:
    "Read 347 in words. Step 1 (hundreds first): the first digit is 3, so start with \"three hundred.\" Step 2 (then tens and ones): the last two digits are 47, so finish with \"forty-seven.\" Step 3 (say it whole): 347 is \"three hundred forty-seven.\" Say it plainly: read the hundreds part first, then read the last two digits as one number.",
  selfExplanation: {
    prompt: "To read 528, I say the hundreds part first because...",
    choices: [
      "The first digit tells how many hundreds, and hundreds come first",
      "The first digit is always the biggest number word",
      "The hundreds part is the shortest part to say",
    ],
    answer: "The first digit tells how many hundreds, and hundreds come first",
  },
  paired: "Write 619 in words -> six hundred nineteen",
  faded:
    "\"Write 754 in words: seven hundred ___\" -> fifty-four",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "347",
      caption: "Read the places: 3 hundreds, then forty-seven. 347 is \"three hundred forty-seven.\"",
    } satisfies VisualSpec,
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "619",
      caption: "Hundreds first: 619 is \"six hundred nineteen.\"",
    } satisfies VisualSpec,
  },
};

export const G2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write in numerals: three hundred sixty-four.",
    answer: "364",
    hints: [
      "Which part of the words tells the hundreds?",
      "\"Three hundred\" puts 3 in the hundreds place. \"Sixty-four\" is the last two digits.",
      "Build it: 3 in the hundreds place, then 6, then 4 - write the numeral.",
    ],
    wrongFeedback: "Stop and compare the parts: \"three hundred\" is 3 hundreds, and \"sixty-four\" is 64. The numeral is 364.",
  },
  {
    n: 2, type: "short",
    question: "Write 729 in words.",
    answer: "Seven hundred twenty-nine", accept: ["seven hundred twenty-nine", "seven hundred twenty nine", "seven hundred and twenty-nine", "seven hundred and twenty nine"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "729",
      caption: "7 hundreds, then twenty-nine: \"seven hundred twenty-nine.\"",
    },
    hints: [
      "Read the hundreds part first. What is the first digit?",
      "The 7 gives \"seven hundred.\" The last two digits, 29, give one number word.",
      "Say the last two digits as a number: 29 is \"twenty-nine.\" Now write the whole word form.",
    ],
    wrongFeedback: "Read the hundreds first: 7 is \"seven hundred.\" Then read the last two digits as one number: 29 is \"twenty-nine.\" 729 is \"seven hundred twenty-nine.\"",
  },
  {
    n: 3, type: "mc",
    question: "Which numeral shows \"five hundred eighty\"?",
    choices: ["508", "580", "805", "58"], answer: "580",
    hints: [
      "How many hundreds do the words name?",
      "\"Five hundred eighty\" is 500 and then 80 - think of 5 flats and 8 rods, no loose cubes.",
      "The digits are 5, then 8, then 0 - find the numeral with those digits in that order.",
    ],
    wrongFeedback: "\"Five hundred eighty\" is 5 hundreds and then 80 - digits 5, 8, 0. The numeral is 580.",
  },
  {
    n: 4, type: "short",
    question: "Write in numerals: nine hundred twenty.",
    answer: "920",
    hints: [
      "Which digit goes in the hundreds place?",
      "\"Nine hundred\" gives 9 hundreds. \"Twenty\" is 20 - a 2 and a 0.",
      "Write 9, then the two digits of twenty: 2, 0.",
    ],
    wrongFeedback: "Stop and compare the parts: \"nine hundred\" is 9 hundreds, and \"twenty\" is 20 - a 2 and a 0. The numeral is 920.",
  },
  {
    n: 5, type: "short",
    question: "A book has 463 pages. Write 463 in words.",
    answer: "Four hundred sixty-three", accept: ["four hundred sixty-three", "four hundred sixty three", "four hundred and sixty-three", "four hundred and sixty three"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "463",
      caption: "The book's 463 pages in words: \"four hundred sixty-three.\"",
    },
    hints: [
      "Start with the hundreds digit of 463.",
      "The 4 gives \"four hundred.\" The last two digits are 63.",
      "Say 63 in words: \"sixty-three.\" Join the parts and write the word form.",
    ],
    wrongFeedback: "Read the hundreds first: 4 is \"four hundred.\" Then the last two digits: 63 is \"sixty-three.\" 463 is \"four hundred sixty-three.\"",
  },
  {
    n: 6, type: "short",
    question: "Write 850 in words.",
    answer: "Eight hundred fifty", accept: ["eight hundred fifty", "eight hundred and fifty"],
    hints: [
      "What does the first digit, 8, tell you?",
      "8 gives \"eight hundred.\" The last two digits are 50.",
      "Say 50 in words and finish the word form.",
    ],
    wrongFeedback: "Read the hundreds first: 8 is \"eight hundred.\" Then the last two digits: 50 is \"fifty.\" 850 is \"eight hundred fifty.\"",
  },
  {
    n: 7, type: "mc",
    question: "Which words match the numeral 306?",
    choices: ["Thirty-six", "Three hundred sixty", "Three hundred six", "Three sixty"], answer: "Three hundred six",
    hints: [
      "How many hundreds are in 306?",
      "306 is 3 hundreds and then 06 - the last two digits say \"six,\" with no tens.",
      "Pick the words that say 3 hundreds and then just six.",
    ],
    wrongFeedback: "306 is 3 hundreds and then just 6 - there are no tens to name. The words are \"three hundred six.\"",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam writes \"four hundred seventy\" as 407. Is Sam right? Write the correct numeral?",
    answer: "470", accept: ["Sam is wrong. \"Four hundred seventy\" is 470. Sam put the 7 in the ones place, but \"seventy\" means 7 tens, so the 7 belongs in the tens place: 470.", "No, 470", "No - 470", "No, it is 470"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "470",
      highlightPlace: "tens",
      caption: "Four hundred seventy: the 7 sits in the tens place. The number is 470 — Sam's 407 puts the 7 in the ones place.",
    },
    hints: [
      "What does the word \"seventy\" stand for - 7 ones or 7 tens?",
      "Picture the blocks: 4 flats and 7 rods, no loose cubes. Rods sit in the tens place.",
      "Digits in order: 4 hundreds, 7 tens, 0 ones. Now judge Sam's numeral.",
    ],
    wrongFeedback:
      "Seventy means 7 tens, so the 7 belongs in the tens place, not the ones place. The numeral is 470.",
  },
  {
    n: 9, type: "short",
    question: "A gym has 518 seats. Write 518 in words.",
    answer: "Five hundred eighteen", accept: ["five hundred eighteen", "five hundred and eighteen"],
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "518",
      caption: "518 in words: \"five hundred eighteen.\"",
    },
    hints: [
      "Begin with the hundreds part of 518.",
      "The 5 gives \"five hundred.\" The last two digits are 18.",
      "Say 18 in words and join it to the hundreds part.",
    ],
    wrongFeedback: "Read the hundreds first: 5 is \"five hundred.\" Then the last two digits: 18 is \"eighteen.\" 518 is \"five hundred eighteen.\"",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write in numerals: seven hundred forty-three.",
    answer: "743",
    hints: [
      "Break the words into two parts: hundreds, then the rest.",
      "\"Seven hundred\" is 7 in the hundreds place. \"Forty-three\" is 43.",
      "Place the digits: 7, then 4, then 3 - write the numeral.",
    ],
    wrongFeedback: "Stop and compare the parts: 'seven hundred' is 7 hundreds, and 'forty-three' is 43. The numeral is 743.",
  },
];

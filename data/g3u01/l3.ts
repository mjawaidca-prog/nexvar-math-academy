// Lesson G3U01 L3 - transcribed from curriculum/content/G3U01-place-value.md
import type { PracticeItem } from "../u04";
import type { G3U01LessonData } from "./index";

export const G3U01L3_GOAL =
  "I can read and write numbers to 100,000 in words and in numerals, and I can compose the same number in different ways by trading between places.";

export const G3U01L3_VOCAB = [
  { term: "Word form", def: "a number written in words: 48,306 in word form is \"forty-eight thousand, three hundred six.\"" },
  { term: "Numerals (standard form)", def: "a number written with digits: 48,306." },
  { term: "Compose", def: "to build a number up from parts, e.g. 24 thousands and 5 hundreds compose 24,500." },
  { term: "Decompose", def: "to break a number into parts, e.g. decomposing 24,500 into 245 hundreds." },
];

export const G3U01L3_TEACHING: G3U01LessonData["teaching"] = {
  workedExample:
    "Write 48,306 in words, then go back. Step 1 (split at the comma): 48 thousand | 306. Step 2 (say each part): \"forty-eight thousand\" + \"three hundred six.\" The tens digit is 0, so no tens word is said — but the zero still holds its place in the numerals. Step 3 (backwards): \"sixty-two thousand, forty-five\" -> 62 thousands and 45 ones-part: 62,045. The ones part needs three digits, so 45 is written 045 and the hundreds digit is 0. Say it plainly: read in two parts, write in two parts, and let zeros hold the empty places.",
  selfExplanation: {
    prompt: "\"Sixty-two thousand, forty-five\" is written 62,045, not 62,45, because...",
    choices: [
      "The part after the comma must fill hundreds, tens and ones — 45 fills tens and ones, leaving hundreds as 0",
      "Forty-five is a two-digit number, so you write 45 right after the 62",
    ],
    answer: "The part after the comma must fill hundreds, tens and ones — 45 fills tens and ones, leaving hundreds as 0",
  },
  paired: "Write 91,270 in words -> Ninety-one thousand, two hundred seventy",
  faded:
    "\"Seventy thousand, nineteen\" in numerals: 7 in the ten-thousands place, 0 thousands, 0 hundreds, then 19 in tens and ones -> 70,0__\" -> 70,019",
  visuals: {
    workedExample: {
      kind: "placeValue",
      variant: "read",
      number: "48,306",
      splitAfterPlace: "thousands",
      caption: "Read in two parts: 48 thousand | 306. The zero in the tens place is not said — but it is written.",
    },
    paired: {
      kind: "placeValue",
      variant: "read",
      number: "91,270",
      splitAfterPlace: "thousands",
      caption: "91 thousand | 270: ninety-one thousand, two hundred seventy.",
    },
  },
};

export const G3U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 76,048 in words.",
    answer: "Seventy-six thousand, forty-eight", accept: ["seventy-six thousand, forty-eight"],
    hints: [
      "Split the number at the comma: what are the two parts?",
      "76 thousand, then 048 — say the second part as forty-eight (the leading zero is silent, but the hundreds place is empty).",
      "Join the parts: \"___ thousand, ___.\"",
    ],
    wrongFeedback:
      "Say the number in two parts: 76 thousand, then the ones part 048 said as forty-eight. The hundreds place is empty, so no hundred word is said — but the 4 sits in the tens place, so this is not 'four hundred eight' either.",
  },
  {
    n: 2, type: "short",
    question: "Write in numerals: eighty-nine thousand, two hundred five.",
    answer: "89,205", accept: ["89205"],
    hints: [
      "How many thousands? What is the second part, and how many digits must it fill?",
      "89 thousands; the second part, 205, fills hundreds, tens and ones exactly.",
      "Write 89, then the three digits of the second part.",
    ],
    wrongFeedback:
      "Write in two parts: 89 for the thousands, then a three-digit ones part. 'Two hundred five' fills hundreds, tens and ones exactly: 205. The number is 89,205.",
    visual: {
      kind: "placeValue",
      variant: "read",
      number: "89,205",
      splitAfterPlace: "thousands",
      caption: "89 thousand | 205 — the ones part still needs three digits.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which words match the number 40,507?",
    choices: ["Forty thousand, five hundred seven", "Forty thousand, fifty-seven", "Four thousand, five hundred seven", "Forty thousand, five hundred seventy"], answer: "Forty thousand, five hundred seven",
    hints: [
      "Split 40,507 at the comma and say each part quietly to yourself.",
      "The second part is 507 — five hundred seven. Option B's second part is 57, D's is 570, C starts with only four thousand.",
      "Match the option whose two parts are 40 thousand and 507.",
    ],
    wrongFeedback:
      "Match both parts. 40,507 is 40 thousand and 507 — 'five hundred seven'. 'Fifty-seven' names 57, 'five hundred seventy' names 570, and 'four thousand' shrinks the whole number.",
  },
  {
    n: 4, type: "short",
    question: "Write 30,060 in words.",
    answer: "Thirty thousand, sixty", accept: ["thirty thousand, sixty"],
    hints: [
      "Split at the comma: 30 thousand and what second part?",
      "The second part is 060 — hundreds empty, tens 6, ones 0: just \"sixty.\"",
      "Join: \"___ thousand, ___.\"",
    ],
    wrongFeedback:
      "The ones part is 060: hundreds empty, tens 6, ones 0 — said as just 'sixty'. So 30,060 is 'thirty thousand, sixty'. The zeros are silent in words, but they still hold their places in the numeral.",
  },
  {
    n: 5, type: "short",
    question: "A fair had 83,400 visitors in one week. Write 83,400 in words.",
    answer: "Eighty-three thousand, four hundred", accept: ["eighty-three thousand, four hundred"],
    hints: [
      "Split at the comma: how many thousands, and what is the second part?",
      "83 thousands; the second part is 400 — four hundred, with zeros in tens and ones.",
      "Join the two parts in words.",
    ],
    wrongFeedback:
      "Split at the comma: 83 thousand and 400. The second part is four hundred exactly — the zeros in tens and ones say nothing. Join the parts: 'eighty-three thousand, four hundred'.",
  },
  {
    n: 6, type: "short",
    question: "How many hundreds are in 27,400 altogether?",
    answer: "274 hundreds", accept: ["274", "274 hundred"],
    hints: [
      "Counting in hundreds means: how many groups of 100 fit in 27,400?",
      "Each thousand holds 10 hundreds; there are 27 thousands and 4 more hundreds.",
      "27 x 10 + 4 — write the total count of hundreds.",
    ],
    wrongFeedback:
      "Count in hundreds: every thousand holds 10 hundreds. 27 thousands hold 270 hundreds, and the extra 400 adds 4 more — 274 hundreds in all.",
  },
  {
    n: 7, type: "mc",
    question: "Which is another way to write 45,000?",
    choices: ["45 hundreds", "4,500 ones", "45 thousands", "405 hundreds"], answer: "45 thousands",
    hints: [
      "Work out the value of each option — which ones really total 45,000?",
      "A totals 4,500; B totals 4,500; D totals 40,500. Each drops or moves a place.",
      "Count 45,000 in thousands: the number before the comma already counts them.",
    ],
    wrongFeedback:
      "Work out what each option really totals. '45 hundreds' and '4,500 ones' both total only 4,500, and '405 hundreds' totals 40,500. Only '45 thousands' rebuilds 45,000.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben wrote \"sixty thousand, ninety\" as 60,900. Find Ben's mistake and write the number correctly.",
    answer: "60,090", accept: ["60090", "Ninety is 9 tens, so the 9 belongs in the tens place: 60,090. Ben put the 9 in the hundreds place, which makes nine hundred, not ninety."],
    hints: [
      "Say Ben's number back in words: 60,900 is \"sixty thousand, nine hundred.\" Which word changed?",
      "\"Ninety\" fills the tens column. In 60,900 the tens column holds 0 and the 9 sits one place too far left.",
      "Rewrite with the 9 in the tens place and a 0 holding the hundreds place.",
    ],
    wrongFeedback:
      "Ninety is nine TENS. Say the place as you write each digit: sixty thousand, then hundreds 0, tens 9, ones 0 — 60,090.",
  },
  {
    n: 9, type: "short",
    question: "Mia builds a number with 12 thousands, 15 hundreds and 6 ones. What number did she build?",
    answer: "13,506", accept: ["13506"],
    hints: [
      "Turn each part into a value first: 12 thousands = ?, 15 hundreds = ?, 6 ones = ?",
      "12,000 + 1,500 + 6 — the parts overflow their usual columns, and that is fine; values just add.",
      "Add the three values in order and write the total.",
    ],
    wrongFeedback:
      "Turn each part into a value and add: 12,000 + 1,500 + 6. The parts may overflow their usual columns — 15 hundreds is 1,500, not a digit to squeeze into the hundreds place.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "13,506",
      showExpanded: true,
      caption: "12 thousands and 15 hundreds trade into one number: 13,506.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write the number made of 5 ten-thousands, 23 hundreds and 8 tens.",
    answer: "52,380", accept: ["52380"],
    hints: [
      "Turn each part into a value: 5 ten-thousands = ?, 23 hundreds = ?, 8 tens = ?",
      "50,000 + 2,300 + 80. The 23 hundreds carry past the thousands column — 2,300 is 2 thousands and 3 hundreds.",
      "Add the three values and write the total with its comma.",
    ],
    wrongFeedback:
      "Add the values: 50,000 + 2,300 + 80. The 23 hundreds carry past the thousands column — 2,300 is 2 thousands and 3 hundreds. Parts that overflow simply add; they are not squeezed into one column.",
  },
];

// Lesson ONG8U05 L1 - ON G8 E2.1 "represent very large (mega, giga,
// tera) and very small (micro, nano, pico) metric units using models,
// base ten relationships, and exponential notation." Prefix ladder
// used throughout (each step is a factor of 1000 = 10^3):
// tera 10^12, giga 10^9, mega 10^6, base unit 10^0, micro 10^-6,
// nano 10^-9, pico 10^-12. Every conversion below was re-checked
// against that ladder.
import type { PracticeItem } from "../u04";
import type { ONG8U05LessonData } from "./index";

export const ONG8U05L1_GOAL =
  "I can represent very large metric units (mega, giga, tera) and very small ones (micro, nano, pico) using base ten relationships and exponential notation, and convert between them.";

export const ONG8U05L1_VOCAB = [
  { term: "Mega, giga, tera", def: "prefixes for very large amounts: mega = 10^6 (a million), giga = 10^9 (a billion), tera = 10^12 (a trillion) of the base unit." },
  { term: "Micro, nano, pico", def: "prefixes for very small amounts: micro = 10^-6 (a millionth), nano = 10^-9 (a billionth), pico = 10^-12 (a trillionth) of the base unit." },
  { term: "Exponential notation", def: "writing a number as a value times a power of ten, like 4 x 10^9 or 7 x 10^-6." },
  { term: "Prefix ladder", def: "the prefixes in order - tera, giga, mega, base, micro, nano, pico. Each step on the ladder multiplies or divides by 1000 (10^3)." },
];

export const ONG8U05L1_TEACHING: ONG8U05LessonData["teaching"] = {
  workedExample:
    "A server in Waterloo stores 3 terabytes of data. Write that in bytes, then in gigabytes. Step 1: tera means 10^12, so 3 terabytes = 3 x 10^12 bytes. Step 2: use the ladder - tera to giga is ONE step down, and each step divides by 1000, so 3 terabytes = 3 x 1000 = 3000 gigabytes. Check with exponents: 3 x 10^12 bytes / 10^9 bytes per gigabyte = 3 x 10^3 = 3000 gigabytes. The method works because every prefix is a power of ten, so converting is just moving on the ladder and adjusting the exponent.",
  selfExplanation: {
    prompt: "Why does converting from tera to giga change the exponent by exactly 3?",
    choices: [
      "Because there are 3 letters in 'ten'",
      "Because tera (10^12) and giga (10^9) differ by a factor of 10^3, one ladder step",
      "Because computers always count everything in threes, so every conversion has to change by exactly three",
    ],
    answer: "Because tera (10^12) and giga (10^9) differ by a factor of 10^3, one ladder step",
  },
  paired:
    "How many megabytes are in 5 gigabytes? -> 5000 megabytes - giga to mega is one ladder step down, so multiply by 1000: 5 x 1000 = 5000.",
  faded:
    "How many nanoseconds are in 2 microseconds? Micro to nano is one ladder step down, so 2 x 1000 = ___ nanoseconds. -> 2000",
};

export const ONG8U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "One gigabyte is how many bytes?",
    choices: ["1,000,000 bytes", "1,000,000,000 bytes", "1,000 bytes"],
    answer: "1,000,000,000 bytes",
    hints: [
      "Giga means 10^9.",
      "10^9 is a 1 followed by 9 zeros - a billion.",
      "1 gigabyte = 1,000,000,000 bytes.",
    ],
    wrongFeedback:
      "Giga is the prefix for 10^9. Written out, 10^9 = 1,000,000,000, so one gigabyte is 1,000,000,000 bytes. A million (1,000,000) is mega, and 1,000 is kilo.",
  },
  {
    n: 2, type: "short",
    question: "Write 5 terametres in metres using exponential notation, like this pattern: 3 x 10^9 m. (Tera = 10^12.)",
    answer: "5 x 10^12 m", accept: ["5 x 10^12", "5*10^12 m", "5 x 10^12 metres"],
    hints: [
      "Keep the 5, and attach the power of ten for tera.",
      "Tera means 10^12 of the base unit.",
      "5 terametres = 5 x 10^12 m.",
    ],
    wrongFeedback:
      "Tera stands for 10^12, so 5 terametres is 5 x 10^12 metres. The coefficient stays 5; only the power of ten names the prefix.",
  },
  {
    n: 3, type: "short",
    question: "How many megabytes are in 3 gigabytes?",
    answer: "3000 megabytes", accept: ["3000", "3,000 megabytes", "3000 MB"],
    hints: [
      "Giga to mega is one step down the ladder.",
      "One step down means multiply by 1000.",
      "3 x 1000 = 3000 megabytes.",
    ],
    wrongFeedback:
      "On the ladder, mega sits one step below giga, and each step is a factor of 1000. Going to the smaller unit makes the number bigger: 3 x 1000 = 3000 megabytes.",
  },
  {
    n: 4, type: "mc",
    question: "Which is the larger length: 4 nanometres or 4 micrometres?",
    choices: ["4 nanometres", "4 micrometres", "They are equal"],
    answer: "4 micrometres",
    hints: [
      "Compare the prefixes: micro = 10^-6, nano = 10^-9.",
      "10^-6 is a millionth; 10^-9 is a billionth. A millionth is bigger.",
      "Same number 4, bigger prefix unit: 4 micrometres is larger.",
    ],
    wrongFeedback:
      "Micro is 10^-6 and nano is 10^-9. Since 10^-6 > 10^-9, a micrometre is 1000 times a nanometre, so 4 micrometres is much larger than 4 nanometres.",
  },
  {
    n: 5, type: "short",
    question: "How many nanoseconds are in 1 microsecond?",
    answer: "1000 nanoseconds", accept: ["1000", "1,000 nanoseconds", "1000 ns"],
    hints: [
      "Micro to nano is one step down the ladder (10^-6 to 10^-9).",
      "One step toward smaller units multiplies the count by 1000.",
      "1 microsecond = 1000 nanoseconds.",
    ],
    wrongFeedback:
      "Micro (10^-6) and nano (10^-9) are one ladder step apart, a factor of 10^3 = 1000. The smaller unit needs more of them: 1 microsecond = 1000 nanoseconds.",
  },
  {
    n: 6, type: "short",
    question: "Write 2,000,000,000 using exponential notation, like this pattern: 7 x 10^6.",
    answer: "2 x 10^9", accept: ["2*10^9", "2 x 10^9"],
    hints: [
      "Count the zeros: 2,000,000,000 is 2 times a 1 followed by 9 zeros.",
      "A 1 followed by 9 zeros is 10^9.",
      "2,000,000,000 = 2 x 10^9.",
    ],
    wrongFeedback:
      "2,000,000,000 = 2 x 1,000,000,000, and 1,000,000,000 is 10^9 (nine zeros). So the number is 2 x 10^9.",
  },
  {
    n: 7, type: "mc",
    question: "One picometre is equal to...",
    choices: ["10^-6 m", "10^-9 m", "10^-12 m"],
    answer: "10^-12 m",
    hints: [
      "Pico is the smallest prefix in this lesson's ladder.",
      "Micro is 10^-6 and nano is 10^-9; pico is one more step of 10^3 smaller.",
      "Pico = 10^-12, so one picometre is 10^-12 m.",
    ],
    wrongFeedback:
      "The small-prefix ladder runs micro 10^-6, nano 10^-9, pico 10^-12. One picometre is 10^-12 m - a trillionth of a metre.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "How many picoseconds are in 1 nanosecond?",
    answer: "1000 picoseconds", accept: ["1000", "1,000 picoseconds", "1000 ps"],
    hints: [
      "Nano to pico is one step down the ladder (10^-9 to 10^-12).",
      "One step toward smaller units multiplies the count by 1000.",
      "1 nanosecond = 1000 picoseconds.",
    ],
    wrongFeedback:
      "Nano (10^-9) and pico (10^-12) differ by a factor of 10^3. Converting to the smaller unit multiplies by 1000: 1 nanosecond = 1000 picoseconds.",
  },
  {
    n: 9, type: "mc",
    question: "Which list orders the units from smallest to largest?",
    choices: [
      "Picometre, nanometre, micrometre",
      "Micrometre, nanometre, picometre",
      "Nanometre, picometre, micrometre",
    ],
    answer: "Picometre, nanometre, micrometre",
    hints: [
      "Use the exponents: pico 10^-12, nano 10^-9, micro 10^-6.",
      "More negative exponent means a smaller unit.",
      "Smallest to largest: 10^-12, then 10^-9, then 10^-6 - pico, nano, micro.",
    ],
    wrongFeedback:
      "By exponent: pico = 10^-12 (smallest), nano = 10^-9, micro = 10^-6 (largest of the three). Smallest to largest is picometre, nanometre, micrometre.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Convert 4.2 gigametres to megametres. (b) Write 4.2 gigametres in metres using exponential notation, like this pattern: 3.5 x 10^12 m.",
    answer: "(a) 4200 megametres (b) 4.2 x 10^9 m",
    accept: ["4200; 4.2 x 10^9 m", "(a) 4200 (b) 4.2 x 10^9", "4200 megametres and 4.2 x 10^9 m"],
    hints: [
      "(a) Giga to mega is one ladder step down: multiply by 1000. (b) Giga means 10^9.",
      "(a) 4.2 x 1000. (b) Keep 4.2 and attach 10^9.",
      "(a) 4200 megametres. (b) 4.2 x 10^9 m.",
    ],
    wrongFeedback:
      "Part (a): one step down from giga to mega multiplies by 1000, giving 4.2 x 1000 = 4200 megametres. Part (b): giga is 10^9, so 4.2 gigametres = 4.2 x 10^9 m.",
  },
];

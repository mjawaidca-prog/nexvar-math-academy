// Lesson G7U01 L3 - transcribed from curriculum/content/G7U01-L3-divisibility-by-4-6-and-8.md
import type { PracticeItem } from "../u04";

export const G7U01L3_GOAL =
  "I can test divisibility by 4 (last two digits), by 8 (last three digits, or halving three times), and by 6 (passing BOTH the 2-test and the 3-test) - and I can say why each test works.";

export const G7U01L3_VOCAB = [
  { term: "Last two digits", def: "the tens and ones digits: in 5,316 they form the number 16." },
  { term: "Last three digits", def: "the hundreds, tens and ones digits: in 12,340 they form 340." },
  { term: "Halving", def: "dividing by 2. Halving 96 gives 48." },
  { term: "Combined test", def: "a test made of two simpler tests: 6 = 2 x 3, so the 6-test needs both the 2-test and the 3-test." },
];

export const G7U01L3_TEACHING = {
  workedExample:
    "Is 5,316 divisible by 4? Step 1: Split: 5,316 = 5,300 + 16. Every hundred is divisible by 4 (100 = 4 x 25), so the 5,300 part always divides evenly. Only the last two digits can block it. Step 2: Last two digits form 16. 16 / 4 = 4 exactly. Step 3: So 5,316 IS divisible by 4. (Check: 5,316 / 4 = 1,329.) The same idea stretches: every thousand is divisible by 8 (1,000 = 8 x 125), so for the 8-test only the last THREE digits matter. Alternative: halve three times - if you stay on whole numbers all three times, the number is divisible by 8, because 8 = 2 x 2 x 2.",
  selfExplanation: {
    prompt: "For the 8-test we only check the last three digits because...",
    choices: [
      "Three is Maya's lucky number",
      "Every thousand is divisible by 8, so only the last three digits can leave a remainder",
    ],
    answer: "Every thousand is divisible by 8, so only the last three digits can leave a remainder",
  },
  paired: "Is 7,214 divisible by 4? -> Last two digits form 14; 14 / 4 = 3.5 -> No.",
  faded:
    "\"5,120: last three digits form 120; 120 / 8 = ___, so 5,120 ___ divisible by 8\" -> 15; is",
};

export const G7U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 5,316 divisible by 4? Show the part of the number you actually test.",
    answer: "Yes", accept: ["Yes - the last two digits form 16, and 16 / 4 = 4 exactly"],
    hints: [
      "How many digits does the 4-test look at, and why?",
      "Grey out everything except the last two digits on the place-value chart: 16 remains.",
      "16 is a multiple of 4, so the whole number is divisible by 4.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Is 7,214 divisible by 4?",
    answer: "No", accept: ["No - the last two digits form 14, and 14 is not a multiple of 4"],
    hints: [
      "Which two digits decide this?",
      "Multiples of 4 near 14: 12 and 16. Is 14 one of them?",
      "14 is not a multiple of 4, so 7,214 is not divisible by 4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 6?",
    choices: ["3,214", "3,216", "3,215", "3,217"], answer: "3,216",
    hints: [
      "The 6-test has two gates - which gate knocks out 3,215 and 3,217 instantly?",
      "3,216 and 3,214 are both even. Now run gate 2: digit sums - 3,214: 10, 3,216: 12.",
      "Only 3,216's digit sum (12) is a multiple of 3, and it is even, so only it passes both gates.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Run both gates: is 9,432 divisible by 6?",
    answer: "Yes", accept: ["Yes - even (gate 1 passed) and digit sum 18, a multiple of 3 (gate 2 passed)", "Yes, both gates pass"],
    hints: [
      "Gate 1 first: what is the last digit?",
      "Gate 2: add the digits, 9 + 4 + 3 + 2.",
      "Last digit 2 passes gate 1; digit sum 18 passes gate 2; both gates passed, so yes.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Is 12,340 divisible by 8? Use the last-three-digits test OR halving - your choice, but show it.",
    answer: "No", accept: ["No - last three digits form 340, and 340 / 8 = 42.5", "No - halving: 6,170 -> 3,085, which is odd, so the chain breaks"],
    hints: [
      "How many digits does the 8-test check?",
      "Isolate 340 and divide by 8 - or start halving 12,340 and watch for an odd result.",
      "340 is not a multiple of 8 (8 x 42 = 336, 8 x 43 = 344), so no.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Is 5,120 divisible by 8?",
    answer: "Yes", accept: ["Yes - last three digits form 120, and 120 / 8 = 15 exactly"],
    hints: [
      "Which three digits matter here?",
      "120: is it in the counting-by-8s? 8 x 15 = 120.",
      "120 is a multiple of 8, so 5,120 is divisible by 8 (5,120 / 8 = 640).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A warehouse stores 1,248 eggs in cartons of 8. Will the cartons come out exactly even? Test it, don't long-divide the whole number.",
    answer: "Yes", accept: ["Yes - last three digits form 248, and 248 / 8 = 31 exactly (156 cartons)", "Yes, 156 cartons"],
    hints: [
      "Cartons of 8 means which test?",
      "Cover the 1 thousand; test only 248.",
      "248 = 8 x 31, so 1,248 is divisible by 8: exactly even, 156 cartons.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"1,234 is divisible by 6. It's even, so it passes the 2-test, and its digits add to 10 - and 10 is a nice round number, so it passes the 3-test too.\" Find Maya's mistake and give the correct verdict.",
    answer: "NOT divisible by 6", accept: ["Maya invented a 3-test. The 3-test needs the digit sum to be a MULTIPLE of 3; 10 is not a multiple of 3 (multiples near it are 9 and 12). So 1,234 passes gate 1 but fails gate 2 - it is NOT divisible by 6.", "Not divisible by 6"],
    hints: [
      "What exactly must the digit sum be for the 3-test - round, or something else?",
      "List the multiples of 3 around 10: ..., 9, 12, ... Is 10 among them?",
      "10 is not a multiple of 3, so gate 2 fails. One gate out of two is not enough: not divisible by 6.",
    ],
    wrongFeedback:
      "6 = 2 x 3, so the 6-test is two gates, not one. Your number must be even AND have a digit sum that is a multiple of 3. Passing one gate and failing the other means NOT divisible by 6.",
  },
  {
    n: 9, type: "short",
    question: "Is 23,100 divisible by 4? (Careful: what are its last two digits?)",
    answer: "Yes", accept: ["Yes - the last two digits are 00, and 0 is divisible by 4 (0 / 4 = 0)"],
    hints: [
      "Read off the tens and ones digits.",
      "They form the number 0. Does 4 go into 0 exactly?",
      "00 means \"no leftover part at all\" - the rest is all hundreds, which always divide by 4. Yes.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Is 7,536 divisible by 8? Prove it with the last-three-digits test or with three halvings.",
    answer: "Yes", accept: ["Yes - last three digits form 536, and 536 / 8 = 67 exactly", "Yes - halving: 3,768 -> 1,884 -> 942, whole every time"],
    hints: [
      "Set up one of the two methods: isolate three digits, or plan three halvings.",
      "536: 8 x 60 = 480, 8 x 7 = 56, so 8 x 67 = 536. Or halve: 7,536 -> 3,768 -> 1,884 -> 942.",
      "536 is a multiple of 8 (and the halving chain never breaks), so 7,536 is divisible by 8 (quotient 942).",
    ],
  },
];

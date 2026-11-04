// Lesson G3U03 L4 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";

export const G3U03L4_GOAL =
  "I can estimate a sum or difference by rounding both numbers to the nearest hundred. Then I can judge whether an answer is reasonable.";

export const G3U03L4_VOCAB = [
  { term: "Estimate", def: "a quick answer found with rounded numbers. It tells about how big the real answer should be." },
  { term: "Round", def: "to replace a number with the nearest ten or hundred (from G3U01)." },
  { term: "Reasonable", def: "an answer is reasonable if it lands close to a good estimate. Far away means something went wrong." },
  { term: "About", def: "the word that travels with estimates: \"about 700,\" never an exact-looking number." },
];

export const G3U03L4_TEACHING = {
  workedExample:
    "Estimate 384 + 257. Step 1 (round both to the nearest hundred): 384 -> 400. 257 -> 300. Step 2 (add the rounded numbers): 400 + 300 = 700. The sum is about 700. Step 3 (compare with exact): the standard algorithm gives 641 - near 700. Reasonable.",
  selfExplanation: {
    prompt: "We round both numbers before estimating because...",
    choices: [
      "Rounding only one number leaves the other number's full size in the work, so the 'estimate' is barely quicker and leans to one side",
      "Rounded numbers are prettier",
    ],
    answer: "Rounding only one number leaves the other number's full size in the work, so the 'estimate' is barely quicker and leans to one side",
  },
  paired: "Estimate 512 + 378: 512 -> 500; 378 -> 400; estimate -> 900 (exact: 890)",
  faded:
    "\"Estimate 693 + 218: 693 -> 700; 218 -> 200; 700 + 200 = ___\" -> 900 (exact: 911)",
};

export const G3U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 384 + 257 by rounding both numbers to the nearest hundred. Give the estimate.",
    answer: "About 700", accept: ["700", "about 700"],
    hints: [
      "Round each number on its own first. Where does 384 land? Where does 257 land?",
      "384 is nearer 400; 257 is nearer 300. Both estimates end in two zeros.",
      "Add the two rounded numbers.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Estimate 817 - 463 by rounding both numbers to the nearest hundred. Give the estimate.",
    answer: "About 300", accept: ["300", "about 300"],
    hints: [
      "Round both numbers first - do not subtract yet.",
      "817 -> 800. 463 -> 500, because 63 is past the halfway mark of 50.",
      "Subtract the rounded pair.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 512 + 378?",
    choices: ["800", "900", "1000", "890"], answer: "900",
    hints: [
      "Round both to the nearest hundred before looking at the options.",
      "500 + 400. Option D is the EXACT sum - an answer you can only get by doing the full work is not an estimate.",
      "Compute the rounded sum and match.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A student answers 625 - 278 = 447. Use estimation to decide: is this reasonable? Explain.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 600 - 300 = 300. The claimed 447 is about 150 too big - rounding cannot move an answer that far. (Exact difference: 347.)"],
    hints: [
      "Round both numbers to the nearest hundred and subtract. What neighbourhood should the answer live in?",
      "Measure the gap between 447 and your estimate. Is the gap smaller or bigger than 100?",
      "Give the verdict with your estimate as the evidence: \"estimate about ___, claimed ___, so ___.\"",
    ],
  },
  {
    n: 5, type: "short",
    question: "Two classes collected bottles for recycling. One class collected 317 bottles and the other collected 286 bottles. About how many bottles did they collect in all? Estimate by rounding to the nearest hundred.",
    answer: "About 600 bottles", accept: ["About 600", "600", "600 bottles"],
    hints: [
      "The question asks \"about how many\" - estimate, do not run the algorithm. Round each count first.",
      "317 -> 300. 286 -> 300 as well (86 is past halfway).",
      "Add the rounded counts and answer with \"about.\"",
    ],
  },
  {
    n: 6, type: "short",
    question: "A tank held 753 L of water. About how much water is left after 298 L are used? Estimate by rounding to the nearest hundred.",
    answer: "About 500 L", accept: ["About 500", "500", "500 L"],
    hints: [
      "Water used leaves the tank - subtract. First round both numbers.",
      "753 -> 800. 298 -> 300 (98 is very close to the next hundred).",
      "Subtract the rounded pair and answer with \"about.\"",
    ],
  },
  {
    n: 7, type: "short",
    question: "Estimate 693 + 218 by rounding both numbers to the nearest hundred.",
    answer: "About 900", accept: ["900", "about 900"],
    hints: [
      "Round each number separately: 693 sits close to 700; 218 sits close to 200.",
      "Both roundings are quick hops on the number line.",
      "Add the rounded numbers.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco estimates 746 - 389. He rounds 746 to 700 but keeps 389 exact. He writes: \"The answer is about 357.\" Find Marco's mistake and give a proper estimate.",
    answer: "About 300", accept: ["300", "Marco rounded only ONE number, then did the exact subtraction and called the exact answer an estimate. An estimate rounds BOTH numbers first: 746 -> 700 and 389 -> 400, giving about 300. (357 is the exact difference - an estimate wears round numbers.)"],
    hints: [
      "Count Marco's rounded numbers. How many of the two did he round?",
      "His result ends in 57 - exact-looking digits. What does that tell you about the work he really did?",
      "Round 389 the same way he rounded 746, subtract the rounded pair, and say the answer with \"about.\"",
    ],
    wrongFeedback:
      "An estimate rounds BOTH numbers to the same place before computing. One rounded + one exact gives the exact answer wearing a costume - 357 is not an estimate of anything.",
  },
  {
    n: 9, type: "short",
    question: "A library has 864 books on one floor. It has 479 books on another floor. About how many more books are on the first floor? Estimate by rounding to the nearest hundred.",
    answer: "About 400 more books", accept: ["About 400", "400", "400 books"],
    hints: [
      "\"How many more\" compares - subtract. Round both counts first.",
      "864 -> 900. 479 -> 500.",
      "Subtract the rounded values and answer with \"about.\"",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Estimate 924 - 571 by rounding both numbers to the nearest hundred. (b) Now find the exact difference.",
    answer: "About 300; 353", accept: ["300; 353", "About 300 and 353", "about 300, 353"],
    hints: [
      "Part (a) first, both roundings: 924 -> 900; 571 -> 600 (71 is past halfway).",
      "Subtract the rounded pair for the estimate.",
      "Part (b): run the standard algorithm (ones 4 - 1; tens 2 - 7 regroups; hundreds 8 - 5 after lending) and check that your exact answer lives near your estimate.",
    ],
  },
];

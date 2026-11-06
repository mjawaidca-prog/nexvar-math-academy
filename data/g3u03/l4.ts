// Lesson G3U03 L4 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Rounding one number leaves the other full-size, so the estimate leans one way.",
      "Only the bigger number needs rounding, because it changes the answer most.",
    ],
    answer: "Rounding one number leaves the other full-size, so the estimate leans one way.",
  },
  paired: "Estimate 512 + 378: 512 -> 500; 378 -> 400; estimate -> 900 (exact: 890)",
  faded:
    "\"Estimate 693 + 218: 693 -> 700; 218 -> 200; 700 + 200 = ___\" -> 900 (exact: 911)",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 300, max: 400, step: 50,
      points: [
        { value: 384, label: "384" },
        { value: 350, label: "halfway: 350", tone: "attention" },
      ],
      bracket: { from: 300, to: 400, label: "neighbours: 300 and 400" },
      caption: "384 sits past the halfway point 350, so it rounds to 400. Round 257 to 300 the same way, and the sum is about 700.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 500, max: 600, step: 50,
      points: [
        { value: 512, label: "512" },
        { value: 550, label: "halfway: 550", tone: "attention" },
      ],
      bracket: { from: 500, to: 600, label: "neighbours: 500 and 600" },
      caption: "512 has not reached halfway, so it rounds down to 500. With 378 rounded to 400, the estimate is 900.",
    } satisfies VisualSpec,
  },
};

export const G3U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate 472 + 268 by rounding both numbers to the nearest hundred. Give the estimate.",
    answer: "About 800", accept: ["800", "about 800"],
    visual: {
      kind: "numberLine",
      min: 400, max: 500, step: 50,
      points: [
        { value: 472, label: "472" },
        { value: 450, label: "halfway: 450", tone: "attention" },
      ],
      bracket: { from: 400, to: 500, label: "neighbours: 400 and 500" },
      caption: "Round each number on its own first: where does 472 land — and where does 268 land?",
    },
    hints: [
      "Round each number on its own first. Where does 472 land? Where does 268 land?",
      "472 is nearer 500; 268 is nearer 300. Both estimates end in two zeros.",
      "Add the two rounded numbers.",
    ],
    wrongFeedback:
      "Round BOTH numbers first: 472 rounds to 500 and 268 rounds to 300. Then add the rounded pair: 500 + 300 = 800. The estimate is about 800.",
  },
  {
    n: 2, type: "short",
    question: "Estimate 817 - 463 by rounding both numbers to the nearest hundred. Give the estimate.",
    answer: "About 300", accept: ["300", "about 300"],
    visual: {
      kind: "numberLine",
      min: 800, max: 900, step: 50,
      points: [
        { value: 817, label: "817" },
        { value: 850, label: "halfway: 850", tone: "attention" },
      ],
      bracket: { from: 800, to: 900, label: "neighbours: 800 and 900" },
      caption: "817 sits between 800 and the halfway point. Round both numbers before you subtract anything.",
    },
    hints: [
      "Round both numbers first - do not subtract yet.",
      "817 -> 800. 463 -> 500, because 63 is past the halfway mark of 50.",
      "Subtract the rounded pair.",
    ],
    wrongFeedback:
      "Round BOTH numbers first: 817 rounds to 800 and 463 rounds to 500, because 63 is past the halfway mark. Then subtract the rounded pair: 800 - 500 = 300. The estimate is about 300.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the best estimate for 623 + 289?",
    choices: ["800", "900", "1000", "912"], answer: "900",
    hints: [
      "Round both to the nearest hundred before looking at the options.",
      "600 + 300. Option D is the EXACT sum - an answer you can only get by doing the full work is not an estimate.",
      "Compute the rounded sum and match.",
    ],
    wrongFeedback:
      "Round both numbers first: 623 rounds to 600 and 289 rounds to 300, so the estimate is 600 + 300 = 900. 912 is the exact sum — an estimate is built from rounded numbers only.",
  },
  {
    n: 4, type: "short",
    question: "A student answers 625 - 278 = 447. Use estimation to decide: is this reasonable?",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 600 - 300 = 300. The claimed 447 is about 150 too big - rounding cannot move an answer that far. (Exact difference: 347.)"],
    visual: {
      kind: "numberLine",
      min: 600, max: 700, step: 50,
      points: [
        { value: 625, label: "625" },
        { value: 650, label: "halfway: 650", tone: "attention" },
      ],
      bracket: { from: 600, to: 700, label: "neighbours: 600 and 700" },
      caption: "625 rounds to 600, and 278 rounds to 300 — so a reasonable answer lives near 300. Measure how far 447 sits from that neighbourhood.",
    },
    hints: [
      "Round both numbers to the nearest hundred and subtract. What neighbourhood should the answer live in?",
      "Measure the gap between 447 and your estimate. Is the gap smaller or bigger than 100?",
      "Give the verdict with your estimate as the evidence: \"estimate about ___, claimed ___, so ___.\"",
    ],
    wrongFeedback:
      "Round both numbers: 625 rounds to 600 and 278 rounds to 300, so the difference should live near 600 - 300 = 300. The claimed 447 is about 150 too big — rounding cannot move an answer that far. Not reasonable.",
  },
  {
    n: 5, type: "short",
    question: "Two classes collected bottles for recycling. One class collected 317 bottles and the other collected 286 bottles. About how many bottles did they collect in all? Estimate by rounding to the nearest hundred.",
    answer: "About 600 bottles", accept: ["About 600", "600", "600 bottles"],
    visual: {
      kind: "numberLine",
      min: 300, max: 400, step: 50,
      points: [
        { value: 317, label: "317" },
        { value: 350, label: "halfway: 350", tone: "attention" },
      ],
      bracket: { from: 300, to: 400, label: "neighbours: 300 and 400" },
      caption: "317 has not reached halfway — it rounds down. Round 286 the same way, then add the rounded counts and answer with \"about.\"",
    },
    hints: [
      "The question asks \"about how many\" - estimate, do not run the algorithm. Round each count first.",
      "317 -> 300. 286 -> 300 as well (86 is past halfway).",
      "Add the rounded counts and answer with \"about.\"",
    ],
    wrongFeedback:
      "Round each count first: 317 rounds to 300 and 286 rounds to 300, because 86 is past halfway. Add the rounded counts: the classes collected about 600 bottles in all.",
  },
  {
    n: 6, type: "short",
    question: "A tank held 753 L of water. About how much water is left after 298 L are used? Estimate by rounding to the nearest hundred.",
    answer: "About 500 L", accept: ["About 500", "500", "500 L"],
    visual: {
      kind: "numberLine",
      min: 700, max: 800, step: 50,
      points: [
        { value: 753, label: "753" },
        { value: 750, label: "halfway: 750", tone: "attention" },
      ],
      bracket: { from: 700, to: 800, label: "neighbours: 700 and 800" },
      caption: "753 sits just past the halfway point 750, so it rounds up. Round 298 too, subtract the rounded pair, and answer with \"about.\"",
    },
    hints: [
      "Water used leaves the tank - subtract. First round both numbers.",
      "753 -> 800. 298 -> 300 (98 is very close to the next hundred).",
      "Subtract the rounded pair and answer with \"about.\"",
    ],
    wrongFeedback:
      "Round both numbers: 753 rounds to 800 and 298 rounds to 300. Subtract the rounded pair: 800 - 300 = 500. About 500 L of water is left.",
  },
  {
    n: 7, type: "short",
    question: "Estimate 582 + 314 by rounding both numbers to the nearest hundred.",
    answer: "About 900", accept: ["900", "about 900"],
    visual: {
      kind: "numberLine",
      min: 500, max: 600, step: 50,
      points: [
        { value: 582, label: "582" },
        { value: 550, label: "halfway: 550", tone: "attention" },
      ],
      bracket: { from: 500, to: 600, label: "neighbours: 500 and 600" },
      caption: "582 sits close to the top of its hundred. Round it, round 314, then add.",
    },
    hints: [
      "Round each number separately: 582 sits close to 600; 314 sits close to 300.",
      "Both roundings are quick hops on the number line.",
      "Add the rounded numbers.",
    ],
    wrongFeedback:
      "Round both first: 582 rounds to 600 and 314 rounds to 300. Add the rounded pair: 600 + 300 = 900. The estimate is about 900.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco estimates 746 - 389. He rounds 746 to 700 but keeps 389 exact. He writes: \"The answer is about 357.\" Find Marco's mistake and give a proper estimate.",
    answer: "About 300", accept: ["300", "Marco rounded only ONE number, then did the exact subtraction and called the exact answer an estimate. An estimate rounds BOTH numbers first: 746 -> 700 and 389 -> 400, giving about 300. (357 is the exact difference - an estimate wears round numbers.)"],
    visual: {
      kind: "numberLine",
      min: 300, max: 400, step: 50,
      points: [
        { value: 389, label: "389" },
        { value: 350, label: "halfway: 350", tone: "attention" },
      ],
      bracket: { from: 300, to: 400, label: "neighbours: 300 and 400" },
      caption: "This is the rounding Marco never did: 389 sits past halfway, so it rounds to 400. An estimate rounds BOTH numbers first — 746 to 700 and 389 to 400.",
    },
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
    visual: {
      kind: "numberLine",
      min: 800, max: 900, step: 50,
      points: [
        { value: 864, label: "864" },
        { value: 850, label: "halfway: 850", tone: "attention" },
      ],
      bracket: { from: 800, to: 900, label: "neighbours: 800 and 900" },
      caption: "864 sits past halfway, so it rounds up. Round 479 the same way, subtract, and answer with \"about.\"",
    },
    hints: [
      "\"How many more\" compares - subtract. Round both counts first.",
      "864 -> 900. 479 -> 500.",
      "Subtract the rounded values and answer with \"about.\"",
    ],
    wrongFeedback:
      "Round both counts: 864 rounds to 900 and 479 rounds to 500. Subtract: 900 - 500 = 400. The first floor has about 400 more books.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Estimate 924 - 571 by rounding both numbers to the nearest hundred. (b) Now find the exact difference.",
    answer: "About 300; 353", accept: ["300; 353", "About 300 and 353", "about 300, 353"],
    visual: {
      kind: "numberLine",
      min: 900, max: 1000, step: 50,
      points: [
        { value: 924, label: "924" },
        { value: 950, label: "halfway: 950", tone: "attention" },
      ],
      bracket: { from: 900, to: 1000, label: "neighbours: 900 and 1000" },
      caption: "Part (a): 924 has not reached halfway, so it rounds down to 900; 571 rounds to 600. Part (b): check that your exact answer lives near that estimate.",
    },
    hints: [
      "Part (a) first, both roundings: 924 -> 900; 571 -> 600 (71 is past halfway).",
      "Subtract the rounded pair for the estimate.",
      "Part (b): run the standard algorithm (ones 4 - 1; tens 2 - 7 regroups; hundreds 8 - 5 after lending) and check that your exact answer lives near your estimate.",
    ],
    wrongFeedback:
      "Stop and split the two parts: (a) round both numbers — 924 to 900 and 571 to 600 — so the estimate is about 300. (b) The exact difference is 353, which lives near 300.",
  },
];

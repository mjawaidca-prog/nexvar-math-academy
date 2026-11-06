// Lesson G5U05 L2 - transcribed from curriculum/content/G5U05-improper-mixed.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U05L2_GOAL =
  "I can convert an improper fraction to a mixed number and a mixed number to an improper fraction, and I can check each conversion by converting back.";

export const G5U05L2_VOCAB = [
  { term: "Convert", def: "rewrite the same amount in a different form. Converting never changes the amount, only its name." },
  { term: "Equivalent", def: "naming the same amount. 11/4 and 2 3/4 are equivalent: same point on the number line." },
  { term: "Whole-number part", def: "the whole number in a mixed number: in 2 3/4 the whole-number part is 2." },
  { term: "Fraction part", def: "the fraction written after the whole-number part: in 2 3/4 the fraction part is 3/4." },
];

export const G5U05L2_TEACHING = {
  workedExample:
    "Convert 2 3/4 to an improper fraction. Step 1: Each whole is split into quarters, so each whole holds 4 quarter-parts. Step 2: The 2 wholes hold 2 x 4 = 8 quarter-parts. Step 3: Add the fraction part: 8 + 3 = 11 quarter-parts. So 2 3/4 = 11/4. Say it plainly: multiplying the whole-number part by the denominator counts the parts hiding inside the wholes. Nothing is created - the parts were always there.",
  selfExplanation: {
    prompt: "Why do we multiply 2 x 4 when converting 2 3/4?",
    choices: [
      "Each whole contains 4 quarters, so 2 wholes contain 8 quarters",
      "Because the whole-number part is always multiplied by the numerator",
    ],
    answer: "Each whole contains 4 quarters, so 2 wholes contain 8 quarters",
  },
  paired: "Convert 1 2/3 -> 1 whole = 3 thirds, plus 2 -> 5/3",
  faded:
    "\"3 1/5: the 3 wholes hold 3 x 5 = 15 fifths. Add the fraction part: 15 + 1 = ___ fifths, so 3 1/5 = ___/5.\" -> 16; 16/5\n\nWorked example 2 - the other direction: Write 23/6 as a mixed number. Step 1: Each whole holds 6 sixths. Group the 23 sixths into bundles of 6: 6, 12, 18 - three full bundles use 18 sixths. Step 2: Count what is left: 23 - 18 = 5 sixths. Step 3: So 23/6 = 3 5/6. Check by converting back: 3 wholes hold 3 x 6 = 18 sixths, plus 5 more = 23 sixths. ✓ Model both ways: three full bars in sixths plus a 5/6 bar, AND a number line in sixths: 23/6 and 3 5/6 land on exactly the same mark, between 3 and 4. Paired: Write 17/5 as a mixed number. -> Bundles of 5: 15 uses 3 wholes, 2 left over -> 3 2/5. Faded: \"Write 19/4 as a mixed number: bundles of 4 are 4, 8, 12, ___ - that is ___ wholes using ___ quarters, with ___ quarter left over, so 19/4 = ___.\" -> 16; 4; 16; 3; 4 3/4",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "1 whole", parts: 4, shaded: 4 }, { label: "whole", parts: 4, shaded: 4 }, { label: "2 3/4", parts: 4, shaded: 3 }], line: { max: 3, divisions: 4, points: [{ at: { n: 11, d: 4 }, label: "11/4", sublabel: "2 3/4", tone: "result" }] }, caption: "Count every quarter: 4 + 4 + 3 = 11. 2 3/4 and 11/4 are the same point." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "1 whole", parts: 3, shaded: 3 }, { label: "1 2/3", parts: 3, shaded: 2 }], line: { divisions: 3, points: [{ at: { n: 5, d: 3 }, label: "5/3", sublabel: "1 2/3" }] }, caption: "3 thirds in the whole and 2 more: 1 2/3 = 5/3." } satisfies VisualSpec,
  },
};

export const G5U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 1 4/5 as an improper fraction.",
    answer: "9/5",
    hints: [
      "How many fifths are inside the 1 whole?",
      "On the bar: the whole is 5 fifths, and the fraction part adds 4 more fifths.",
      "Count all the fifths - 5 + 4 of them - and write the total over 5.",
    ],
    wrongFeedback:
      "Unpack the whole first: 1 whole = 5 fifths. Then add the 4 extra fifths.",
  },
  {
    n: 2, type: "short",
    question: "Write 23/6 as a mixed number.",
    answer: "3 5/6",
    hints: [
      "How many sixths make one whole? How many full groups of 6 are in 23?",
      "Group on the line: 6, 12, 18 sixths make 3 wholes. Count what remains up to 23.",
      "23 = 18 + 5, so write 3 wholes and the leftover sixths over 6.",
    ],
    wrongFeedback:
      "Make bundles of 6 sixths. Three bundles use 18 sixths - count the leftovers.",
  },
  {
    n: 3, type: "mc",
    question: "3 2/7 = ?",
    choices: ["32/7", "5/7", "23/7", "6/7"], answer: "23/7",
    hints: [
      "How many sevenths are inside each whole? How many wholes are there?",
      "3 wholes = 21 sevenths on the bar; add the fraction part.",
      "21 + 2 sevenths - write that total over 7. (Option A glues the digits together; option B adds the whole number to the numerator; option D multiplies the whole number by the numerator.)",
    ],
    wrongFeedback:
      "First count the parts inside the wholes (3 x 7), then add the extra parts (2).",
  },
  {
    n: 4, type: "short",
    question: "Write 12/4 as a whole number or a mixed number.",
    answer: "3",
    hints: [
      "How many quarters make a whole? How many full groups of 4 are in 12?",
      "Group the quarters: 4, 8, 12 - three full groups, nothing left over.",
      "With no leftover parts, the mixed number is just the count of full groups.",
    ],
    wrongFeedback:
      "12 quarters group into 4s exactly: 4 + 4 + 4 = 12, so there are 3 wholes and no fraction part.",
  },
  {
    n: 5, type: "short",
    question: "Write 4 5/8 as an improper fraction.",
    answer: "37/8",
    hints: [
      "Each whole holds how many eighths?",
      "4 wholes = 4 x 8 eighths on the bar; add the 5 extra eighths.",
      "32 + 5 eighths - write the total over 8.",
    ],
    wrongFeedback:
      "Count the eighths inside the wholes first (4 x 8 = 32), then add the fraction part.",
  },
  {
    n: 6, type: "mc",
    question: "Which mixed number equals 29/8?",
    choices: ["2 5/8", "3 5/8", "3 3/8", "4 1/8"], answer: "3 5/8",
    hints: [
      "How many full groups of 8 are in 29?",
      "8, 16, 24 - three full groups; count the eighths from 24 up to 29.",
      "29 = 24 + 5, so the mixed number has 3 wholes and 5 leftover eighths.",
    ],
    wrongFeedback:
      "Group the 29 eighths into bundles of 8 first. The bundles give the whole-number part; the leftovers give the fraction part.",
  },
  {
    n: 7, type: "short",
    question: "(a) Write 5 1/2 as an improper fraction. (b) Write 7/3 as a mixed number.",
    answer: "(a) 11/2 (b) 2 1/3", accept: ["11/2; 2 1/3"],
    hints: [
      "For (a): how many halves in 5 wholes? For (b): how many full groups of 3 are in 7?",
      "(a) 5 wholes = 10 halves, plus 1 half. (b) 7 thirds = 2 full groups of 3, plus 1 third.",
      "Write (a) as the total halves over 2; write (b) as the wholes plus the leftover third over 3.",
    ],
    wrongFeedback:
      "Both directions use the same idea: count the unit parts. Wholes x denominator counts the hidden parts; grouping counts the wholes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia writes 3 2/5 = 5/5, because \"3 + 2 = 5 and the denominator stays 5.\" Find Nia's mistake and write the correct improper fraction.",
    answer: "17/5", accept: ["Nia added the whole number straight onto the numerator, as if 3 meant 3 fifths. Each whole is 5 fifths, so 3 wholes = 15/5; 15/5 + 2/5 = 17/5. Correct: 3 2/5 = 17/5.", "3 2/5 = 17/5"],
    visual: { kind: "fraction", bars: [{ label: "1 whole", parts: 5, shaded: 5 }, { label: "whole", parts: 5, shaded: 5 }, { label: "whole", parts: 5, shaded: 5 }, { label: "17/5", parts: 5, shaded: 2 }], line: { max: 4, divisions: 5, points: [{ at: { n: 17, d: 5 }, label: "17/5", sublabel: "3 2/5", tone: "result" }] }, caption: "3 whole bars and 2 more fifths: 17/5 = 3 2/5." },
    hints: [
      "In 3 2/5, does the 3 mean 3 wholes or 3 fifths?",
      "On the bar, one whole is 5 fifths. Shade 3 wholes - how many fifths is that before the extra 2 are added?",
      "Count the wholes as fifths (3 x 5), then add the fraction part's fifths.",
    ],
    wrongFeedback:
      "The whole-number part must be unpacked into unit parts before it can join the numerator. 3 wholes is 15 fifths, not 3 fifths.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon is 23/4 m long. The price tag must show the length as a mixed number. Write the length for the tag. Then check your tag length by converting it back to an improper fraction.",
    answer: "5 3/4 m", accept: ["5 3/4"],
    hints: [
      "How many quarter-metres make a whole metre?",
      "Group the 23 quarters into bundles of 4: 4, 8, 12, 16, 20 - count the bundles and the leftovers.",
      "23 = 20 + 3, so write the full metres plus the leftover quarters over 4.",
    ],
    wrongFeedback:
      "Group the quarters into whole metres (bundles of 4). Five bundles use 20 quarters; the rest is the fraction part. Check backwards before you finish: your mixed number's wholes x 4, plus its fraction part, must give back 23.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Ella's training log says she ran 11/4 km. Her friend's log for the very same run says 2 3/4 km. Convert 11/4 to a mixed number. Do the two logs agree?",
    answer: "Yes - the same distance: 11/4 = 2 3/4 km", accept: ["Yes, they are the same distance: 11/4 = 2 3/4 km (11 quarters group into 2 wholes with 3 left over; converting back, 2 3/4 = (2 x 4 + 3)/4 = 11/4)", "2 3/4 - yes, the same distance"],
    hints: [
      "Convert 11/4: how many full groups of 4 quarters does it hold?",
      "11 = 8 + 3 - two full groups and 3 quarters left over. Compare with 2 3/4.",
      "Check the other direction: unpack 2 3/4 into quarters (2 x 4 + 3) and compare the total with 11.",
    ],
    wrongFeedback:
      "Convert before you compare. 11/4 groups into 2 wholes and 3 quarters - that is exactly what the other log says.",
  },
];

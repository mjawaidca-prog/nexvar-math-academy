// Lesson G5U06 L3 - transcribed from curriculum/content/G5U06-fraction-add-subtract.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U06L3_GOAL =
  "I can add mixed numbers with common denominators in two ways - wholes and parts separately, or by converting both to improper fractions - and both ways must agree, because both count the same total. I finish in simplest form, trading a whole out of the fraction part when the parts overflow.";

export const G5U06L3_VOCAB = [
  { term: "Regroup", def: "trade between wholes and parts without changing the amount: when the fraction parts add to a whole or more, trade each whole (denominator-many parts) into the whole-number part." },
  { term: "Strategy", def: "a planned way of computing. This lesson compares two strategies that must agree, because both count the same total." },
  { term: "Mixed number", def: "a whole number and a fraction written together, naming one amount. (Review from G5U05.)" },
  { term: "Improper fraction", def: "a fraction with numerator greater than denominator; the other dress a mixed number can wear. (Review from G5U05.)" },
];

export const G5U06L3_TEACHING = {
  workedExample:
    "2 1/4 + 1 2/4. Strategy 1 - wholes and parts separately: Wholes: 2 + 1 = 3. Parts: 1/4 + 2/4 = 3/4. Total: 3 3/4. Strategy 2 - convert to improper fractions: 2 1/4 = 9/4 and 1 2/4 = 6/4. Add: 9/4 + 6/4 = 15/4. Convert back: 15/4 = 3 3/4. Say it plainly: the strategies MUST agree - both count the same total amount, just grouped differently. If they ever disagree, one of them has a counting error, and the other strategy is your built-in check.",
  selfExplanation: {
    prompt: "Why must Strategy 1 and Strategy 2 give the same answer?",
    choices: [
      "Both count the same total amount, just grouped differently",
      "Strategy 1 only works when the fraction parts do not overflow",
    ],
    answer: "Both count the same total amount, just grouped differently",
  },
  paired: "1 1/6 + 2 3/6, wholes and parts -> wholes 3, parts 4/6 -> 3 4/6 = 3 2/3",
  faded:
    "\"2 2/5 + 1 1/5: wholes 3, parts 3/5, so the sum is 3 and ___ fifths.\" -> 3 (3 3/5)",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "2 1/4 — whole", parts: 4, shaded: 4 }, { label: "whole", parts: 4, shaded: 4 }, { label: "2 1/4 — part", parts: 4, shaded: 1 }, { label: "1 2/4 — whole", parts: 4, shaded: 4, tone: "b" }, { label: "1 2/4 — part", parts: 4, shaded: 2, tone: "b" }], line: { max: 4, divisions: 4, points: [{ at: { n: 9, d: 4 }, label: "2 1/4" }, { at: { n: 15, d: 4 }, label: "3 3/4", tone: "result" }], jumps: [{ from: { n: 9, d: 4 }, to: { n: 13, d: 4 }, label: "+ 1" }, { from: { n: 13, d: 4 }, to: { n: 15, d: 4 }, label: "+ 2/4" }] }, caption: "Wholes jump as wholes, parts as parts: 2 1/4 + 1 2/4 lands on 3 3/4." } satisfies VisualSpec,
  },
};

export const G5U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1 1/5 + 2 2/5 = ___",
    answer: "3 3/5",
    hints: [
      "Add the wholes, then the parts - do the parts reach a whole?",
      "On the bars in fifths: 3 wholes shaded, and 3 fifth-parts beside them.",
      "Write the wholes total, then the parts total over 5.",
    ],
    wrongFeedback:
      "Keep the two jobs separate: wholes first (1 + 2), then fifths (1 + 2). Neither job touches the other's numbers.",
  },
  {
    n: 2, type: "short",
    question: "3 2/8 + 1 3/8 = ___",
    answer: "4 5/8",
    hints: [
      "Wholes: 3 + 1. Parts: 2 eighths + 3 eighths.",
      "On the line in eighths (extended to 5), start at 3 2/8 and jump 1 whole then 3 eighths.",
      "Write the landing amount: total wholes, then leftover eighths over 8.",
    ],
    wrongFeedback:
      "4 wholes and 5 eighths - check that you added the parts to the parts and the wholes to the wholes, nothing crossed.",
  },
  {
    n: 3, type: "mc",
    question: "2 1/3 + 1 1/3 = (give the sum in simplest form)",
    choices: ["3 2/3", "3 2/6", "4", "3 1/3"], answer: "3 2/3",
    hints: [
      "Wholes: 2 + 1 = 3. Parts: 1/3 + 1/3 - do they make a whole?",
      "On the bar in thirds, the parts cover 2 of the 3 thirds of one bar.",
      "Pick the option with 3 wholes and the parts written in their simplest form. (Option B adds the parts' denominators; option C invents a whole the parts never made.)",
    ],
    wrongFeedback:
      "The parts add to 2/3 - less than a whole, so no regrouping. And the denominator of the parts stays 3.",
  },
  {
    n: 4, type: "short",
    question: "2 5/9 + 1 4/9 = ___",
    answer: "4", accept: ["3 9/9 = 4"],
    hints: [
      "Add the parts first: 5 ninths + 4 ninths - what does that count make?",
      "9/9 is a whole bar on the model - trade it into the wholes.",
      "Wholes 3 plus the traded whole: write the total as a whole number.",
    ],
    wrongFeedback:
      "9/9 is not a fraction part - it is a whole. Trade it in: 3 + 1.",
  },
  {
    n: 5, type: "short",
    question: "A board 1 3/4 m long and a board 2 1/4 m long are placed end to end. What is their total length?",
    answer: "4 m", accept: ["3 4/4 = 4 m", "4"],
    hints: [
      "Joining lengths - which operation? Then add wholes, then parts.",
      "On the line in quarters (extended to 4), the parts jump lands exactly on a whole-number post.",
      "The parts make exactly 1 whole - add it to the 3 wholes and write the total in metres.",
    ],
    wrongFeedback:
      "The parts 3/4 + 1/4 = 4/4 make a whole metre of their own. Total: 1 + 2 + 1.",
  },
  {
    n: 6, type: "short",
    question: "4 3/10 + 2 5/10 = ___ (simplest form). Solve by converting both numbers to improper fractions first.",
    answer: "6 4/5",
    hints: [
      "Unpack each mixed number into tenths: wholes x 10, plus the part.",
      "4 3/10 = 43/10 and 2 5/10 = 25/10 on the bar - count all the tenths.",
      "68/10 groups back into wholes and tenths; then simplify the fraction part by dividing by 2.",
    ],
    wrongFeedback:
      "Converting first: 43/10 + 25/10 = 68/10 = 6 8/10. Finish by simplifying the parts: 6 4/5. (Wholes-and-parts gives the same total - use it to check.)",
  },
  {
    n: 7, type: "short",
    question: "1 7/12 + 2 8/12 = ___",
    answer: "4 1/4",
    hints: [
      "Count the twelfths in the parts: 7 + 8. Is that more than one whole?",
      "Twelve twelfths rebuild a whole bar, and 3 twelfths are left over - trade the whole into the wholes.",
      "Wholes 3 plus the traded whole, then the leftover twelfths - simplify them by dividing by 3.",
    ],
    wrongFeedback:
      "15/12 is more than a whole: 12/12 trades in as 1, leaving 3/12 = 1/4. Total: 4 1/4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar adds 1 4/5 + 2 3/5 and gives his final answer as 3 7/5. Omar's amount is right, but his fraction part is bigger than 1 whole, so the answer is unfinished. Write the finished sum.",
    answer: "4 2/5", accept: ["The amount is right but the form is unfinished: the fraction part 7/5 is a whole (5/5) plus 2/5, so the whole must be traded into the whole-number part: 3 + 1 2/5 = 4 2/5.", "3 + 1 2/5 = 4 2/5"],
    hints: [
      "Look at Omar's fraction part: is 7/5 smaller than 1 whole, equal to it, or bigger?",
      "On the bar in fifths, 7 fifths cover 1 full bar and 2 fifths of another - re-bundle them.",
      "Add the re-bundled whole to Omar's 3 wholes and write the finished mixed number.",
    ],
    wrongFeedback:
      "A finished mixed number has a fraction part smaller than 1. 7/5 still holds a whole - trade it in before you finish.",
  },
  {
    n: 9, type: "short",
    question: "A hiker walks 2 5/8 km before lunch and 1 3/8 km after lunch. How far did she walk in all?",
    answer: "4 km", accept: ["3 8/8 = 4 km", "4"],
    hints: [
      "Total distance - which operation? Then wholes, then parts.",
      "The parts count 8 eighths on the line - a whole kilometre on their own.",
      "Add the parts' whole kilometre to the whole kilometres and write the total.",
    ],
    wrongFeedback:
      "5/8 + 3/8 = 8/8 = 1 whole km from the parts alone. Wholes 3 + 1 = 4 km.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Add 3 5/6 + 1 5/6. Give the sum in simplest form. (Wholes-and-parts and converting to improper fractions must agree - use the second way to check your first answer.)",
    answer: "5 2/3", accept: ["(a) Wholes 4; parts 5/6 + 5/6 = 10/6 = 1 4/6; total 5 4/6 = 5 2/3. (b) 3 5/6 = 23/6 and 1 5/6 = 11/6; 23/6 + 11/6 = 34/6 = 5 4/6 = 5 2/3. Both ways: 5 2/3.", "Both ways give 5 2/3"],
    hints: [
      "Start with (a): what do the parts add to, and does that hold a whole?",
      "For (b), unpack each mixed number into sixths (wholes x 6, plus the part), then count all the sixths and group them back.",
      "Both totals must land on the same mark of the line in sixths - simplify the fraction part (divide by 2) to finish.",
    ],
    wrongFeedback:
      "If your two answers differ, one count is wrong - that is exactly what the second strategy is for. Recount the sixths in (b): 23 + 11.",
  },
];

// Lesson G7U04 L4 - transcribed from curriculum/content/G7U04-L4-integer-clinic.md
import type { PracticeItem } from "../u04";
import type { G7U04LessonData } from "./index";

export const G7U04L4_GOAL =
  "I can handle the problem types that hide integer operations: find a missing start, missing addend, or missing change using inverse operations; compare two integer expressions; and find the (always positive) distance between two positions.";

export const G7U04L4_VOCAB = [
  { term: "Unknown", def: "the missing value in a problem, written as a box or a letter, that the calculation must find." },
  { term: "Inverse operation", def: "the operation that undoes another: adding 14 undoes subtracting 14. Used to work backwards from a result." },
  { term: "Difference", def: "the result of a subtraction, a - b — a signed number. When a problem asks for the distance between two positions, it wants the positive size of that difference, so a distance is never negative." },
  { term: "Net change", def: "the total combined change." },
];

export const G7U04L4_TEACHING: G7U04LessonData["teaching"] = {
  workedExample:
    "After a drop of 14 degrees, the temperature is -9°C. What was the temperature before the drop? Step 1: Write what happened: (start) - 14 = -9. The start is the unknown. Step 2: Work backwards on the line: the drop moved LEFT 14. Undo it - move RIGHT 14 from the result: -9 + 14 = 5. Step 3: Check by running it forwards: 5 - 14 = -9. The start was 5°C. Counters confirm the check: 5 positives take away 14 - add 14 zero pairs, remove 14 positives - 9 negatives remain: -9. Say it plainly: to undo a move, make the opposite move from the result.",
  selfExplanation: {
    prompt: "We add 14 to undo the drop of 14 because...",
    choices: [
      "Adding is the inverse of subtracting - it reverses the move on the number line",
      "Answers to backwards problems are always positive",
      "Because the drop of 14 is negative, so undoing it must be negative too",
    ],
    answer: "Adding is the inverse of subtracting - it reverses the move on the number line",
  },
  paired:
    "A balance fell to -$21 after a $35 withdrawal. What was the balance before? -> -21 + 35 = $14 (check: 14 - 35 = -21)",
  faded:
    "\"x + (-17) = -6. The + (-17) move dragged x DOWN by 17. Undo it: add ___ (the opposite of -17) to the result: x = -6 + 17 = ___. Check: 11 + (-17) = -6 ✓.\" -> +17; 11",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -12, max: 8,
      points: [{ value: 5, label: "start: ?", tone: "attention" }, { value: -9, label: "after the drop: −9" }],
      jumps: [{ from: 5, to: -9, label: "drop of 14", dashed: true }],
      caption: "The drop moved LEFT 14 to reach −9. Undo it — move RIGHT 14 from −9 — and the start was 5°C.",
    },
    paired: {
      kind: "numberLine", min: -25, max: 15,
      points: [{ value: 14, label: "before: $14", tone: "result" }, { value: -21, label: "after: −$21" }],
      jumps: [{ from: 14, to: -21, label: "withdrawal of $35", dashed: true }],
      caption: "Undo the withdrawal: −21 + 35 = $14 before.",
    },
  },
};

export const G7U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the missing addend: -15 + ___ = -4",
    answer: "11", accept: ["+11"],
    hints: [
      "The result is 11 units to the RIGHT of the start - was something positive or negative added?",
      "On the line, stand at -15 and find the jump that lands on -4.",
      "-15 + 11 = -4, so the missing addend is 11.",
    ],
    wrongFeedback:
      "Work backwards from the result: stand at -15 and ask which jump lands on -4. The landing point is 11 units to the right of the start, so a positive 11 was added: -15 + 11 = -4.",
  },
  {
    n: 2, type: "short",
    question: "Find the missing start: ___ - 18 = -30",
    answer: "-12",
    hints: [
      "Work backwards: undo \"minus 18\" by doing what to -30?",
      "Line: the unknown point moved left 18 to land on -30; step right 18 from -30 to find it.",
      "-30 + 18 = -12. Check: -12 - 18 = -30.",
    ],
    wrongFeedback:
      "You know the END and the move - so run the line backwards. Undo a drop of 18 by moving right 18 from the result. -30 + 18 = -12. Check forwards: -12 - 18 = -30. ✓",
  },
  {
    n: 3, type: "mc",
    question: "Which is greater: -23 + 16, or -30 + 19?",
    choices: ["-23 + 16", "-30 + 19", "They are equal", "They cannot be compared"], answer: "-23 + 16",
    hints: [
      "Calculate each one separately before judging - what is each value?",
      "First: 23 negatives, 16 positives -> 7 negatives remain. Second: 30 negatives, 19 positives -> 11 negatives remain. Place both on the line.",
      "-23 + 16 = -7 and -30 + 19 = -11; -7 is further right, so -23 + 16 is greater.",
    ],
    wrongFeedback:
      "-30 + 19 looks bigger because 30 is big - but its value is -11, which sits LEFT of -7 on the line. Calculate first, then compare.",
  },
  {
    n: 4, type: "short",
    question: "After rising 23 degrees from the overnight low, the temperature is now 4°C. What was the overnight low?",
    answer: "-19°C", accept: ["-19"],
    hints: [
      "The rise is known and the END is known; the start is the unknown - work backwards.",
      "Line: from 4, undo a rise of 23 by moving left 23.",
      "4 - 23 = -19°C. Check: -19 + 23 = 4.",
    ],
    wrongFeedback:
      "The start is the unknown here, so work backwards from the end. Undo a rise of 23 by moving left 23 from 4, so the overnight low was 4 - 23 = -19°C.",
  },
  {
    n: 5, type: "short",
    question: "What is the distance between -36 and -14 on the number line?",
    answer: "22", accept: ["22 units", "+22"],
    hints: [
      "Distance = higher minus lower. Which is higher here?",
      "Bracket the segment from -36 to -14 on the line and count the units.",
      "-14 - (-36) = -14 + 36 = 22 units.",
    ],
    wrongFeedback:
      "Count the gap in hops, not the signs: from -36 up to -14 is 22 hops along the line. As a subtraction that is higher minus lower, -14 - (-36) = -14 + 36, so the distance is 22.",
    visual: {
      kind: "numberLine", min: -40, max: -10, step: 5,
      points: [{ value: -36, label: "−36" }, { value: -14, label: "−14" }],
      bracket: { from: -36, to: -14, label: "distance: 22" },
      caption: "From −36 to −14 is 22 units — distance is never negative.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Calculate: -45 - (-28) + 10 = ___",
    choices: ["-83", "-7", "7", "-63"], answer: "-7",
    hints: [
      "Handle the subtraction first: what does -45 - (-28) become?",
      "-45 + 28: cancel 28 zero pairs, 17 negatives remain; then add 10 on the line.",
      "-45 + 28 = -17; -17 + 10 = -7.",
    ],
    wrongFeedback:
      "The tempting -63 subtracts 28 instead of rewriting the subtraction. First -45 - (-28) = -45 + 28 = -17, then add 10 on the line, so -45 - (-28) + 10 = -7.",
  },
  {
    n: 7, type: "short",
    question: "The water level in a tank changes by -12 cm on Monday, +7 cm on Tuesday, and -3 cm on Wednesday. What is the net change over the three days?",
    answer: "-8 cm", accept: ["-8"],
    hints: [
      "Net change means combine all three changes into one - write the chain.",
      "Positives: +7. Negatives: -12 + (-3) = -15. Combine the two groups on the line.",
      "-12 + 7 - 3 = -8 cm.",
    ],
    wrongFeedback:
      "Net change combines all three moves, signs included: positives total +7 and negatives total -12 + (-3) = -15. Combining the groups, -15 + 7 leaves 8 on the negative side, so the net change is -8 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"The distance between -6 and -20 is -14, because -20 + 6 = -14.\" Find Sara's mistake and write the correct distance.",
    answer: "14", accept: ["14 units", "+14"],
    hints: [
      "Can a distance - a count of units on the line - ever be negative? What did Sara actually calculate?",
      "Bracket the segment from -20 to -6 on the line and count the units inside it.",
      "From -20 to -6 is 14 units, so the distance is 14.",
    ],
    wrongFeedback:
      "A distance is a count of units between two points, and counts are never negative. -14 describes the direction of travel from -6 to -20, not the size of the gap. From -20 to -6 is 14 units, so the distance is 14.",
  },
  {
    n: 9, type: "short",
    question: "A diver is at -33 m. She rises some distance and is now at -12 m. How far did she rise?",
    answer: "21 m", accept: ["21"],
    hints: [
      "The start and end are known; the CHANGE is the unknown. Which subtraction finds a change: end minus start?",
      "On the line, bracket the segment from -33 up to -12 and count it.",
      "-12 - (-33) = -12 + 33 = 21 m.",
    ],
    wrongFeedback:
      "The change is end minus start, not the two positions added together. Count the gap in hops from -33 up to -12 - or write -12 - (-33) = -12 + 33 - so she rose 21 m.",
    visual: {
      kind: "numberLine", min: -35, max: -10, step: 5,
      points: [{ value: -33, label: "start: −33 m" }, { value: -12, label: "now: −12 m" }],
      bracket: { from: -33, to: -12, label: "rose 21 m" },
      caption: "She rose from −33 m to −12 m: 21 m.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - combined context, two accounts compared",
    question: "Account A starts at -$10, then has a deposit of $45 and a withdrawal of $28. Account B starts at $5, then has a withdrawal of $19 and a deposit of $12. Which account ends higher, and by how much?",
    answer: "Account A ends higher, by $9",
    accept: ["Account A, by $9", "A ends higher by $9", "Account A by $9", "Account A ends higher by $9"],
    hints: [
      "Finish each account separately first - write both chains before comparing anything.",
      "Line work: A: -10 -> 35 -> 7. B: 5 -> -14 -> -2. Now bracket the gap between the two end points.",
      "A: -10 + 45 - 28 = 7. B: 5 - 19 + 12 = -2. Difference: 7 - (-2) = 9, so Account A ends $9 higher.",
    ],
    wrongFeedback:
      "Finish each account before comparing anything: A runs -10 + 45 - 28 = 7, and B runs 5 - 19 + 12 = -2. The gap between 7 and -2 is 7 - (-2) = 9, so Account A ends higher, by $9.",
  },
];

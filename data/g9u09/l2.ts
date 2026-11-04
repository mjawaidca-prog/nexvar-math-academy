// Lesson G9U09 L2 - transcribed from curriculum/content/G9U09-probability-events.md
import type { PracticeItem } from "../u04";

export const G9U09L2_GOAL =
  "I can find the probability of a complement - P(A^c) = 1 - P(A) - recognize complementary events, and move between counting the 'not' region directly and computing it from the event.";

export const G9U09L2_VOCAB = [
  { term: "Complement (A^c)", def: "the event consisting of all outcomes in the sample space that are NOT in A. Read \"A-complement\" or \"not A.\"" },
  { term: "Complementary events", def: "a pair of events that are complements of each other: they cannot both occur, and one of them must occur (e.g. rolling a 4, and rolling a number other than 4)." },
  { term: "Sample space", def: "the set of all possible outcomes; the complement is always measured against it. A and A^c together rebuild it exactly." },
];

export const G9U09L2_TEACHING = {
  workedExample:
    "A bag holds 4 red, 3 blue and 5 green marbles (12 in total). One marble is drawn. Find P(not red). Method 1 (the rule): P(red) = 4/12, so P(not red) = 1 - 4/12 = 8/12 = 2/3. Method 2 (counting): \"not red\" = blue or green = 3 + 5 = 8 marbles, so P(not red) = 8/12 = 2/3. The two methods agree because every marble is either red or not red - the two events split the sample space with no overlap and nothing left over. That is why P(A) + P(A^c) = 1 for every event A. Say it plainly: when \"not\" is easier to count than the event itself - or the other way around - the complement rule lets you work whichever side is cheaper.",
  selfExplanation: {
    prompt: "Why does P(A) + P(A^c) always equal exactly 1?",
    choices: [
      "Every outcome is in A or in A^c, never both and never neither - the two probabilities partition the whole sample space",
      "Because complements are defined to make the sum 1 by rounding",
    ],
    answer: "Every outcome is in A or in A^c, never both and never neither - the two probabilities partition the whole sample space",
  },
  paired: "A spinner has 10 equal sections numbered 1 to 10. Find P(not landing on 7), by the rule and by counting. -> Rule: 1 - 1/10 = 9/10. Counting: 9 of the 10 sections are not 7 -> 9/10",
  faded:
    "\"The probability of rain tomorrow is 0.28. P(no rain) = 1 - ___ = ___.\" -> 1 - 0.28 = 0.72",
};

export const G9U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A die is rolled once. Find P(not rolling a 6).",
    answer: "5/6",
    hints: [
      "Which is cheaper here - counting the \"not\" faces or using the rule? Either works; set one up.",
      "P(rolling a 6) is a single face out of six.",
      "Subtract P(6) from 1 - or count the faces that are not 6 and place them over 6; check the two routes agree.",
    ],
  },
  {
    n: 2, type: "short",
    question: "If P(A) = 3/8, find P(A^c).",
    answer: "5/8",
    hints: [
      "A and A^c partition the sample space. Their probabilities sum to what?",
      "The whole sample space has probability 1 - in eighths, that is 8/8.",
      "Subtract A's share from the full 8/8.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "For any event A, which statement is always true?",
    choices: ["P(A) + P(A^c) = 1", "P(A) = P(A^c)", "A ∩ A^c contains exactly one outcome", "P(A^c) = 1 + P(A)"], answer: "P(A) + P(A^c) = 1",
    hints: [
      "Picture the split bar: two pieces, no overlap, nothing left over. Which option describes that picture?",
      "Option B would force every probability to be 1/2; option D gives values above 1.",
      "Keep the option that says the two shares exhaust the whole.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A bag holds 5 white, 2 black and 3 grey counters (10 in total). One counter is drawn. Find P(not black), computing it by counting AND by the complement rule.",
    answer: "4/5", accept: ["8/10 = 4/5", "8/10"],
    hints: [
      "The item demands both routes - plan them: what do you count directly, and what do you subtract?",
      "Direct: every counter that is not black. Rule: the black counters are the only ones excluded.",
      "Count the non-black counters over 10; separately subtract the black share from 1; simplify both and confirm they match.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A bus is on time on 85% of school days. Assuming a day is either on time or late, find the probability that the bus is late on a given day.",
    answer: "15%", accept: ["0.15", "3/20"],
    hints: [
      "\"On time\" and \"late\" exhaust the possibilities and cannot both happen - what is their relationship called?",
      "They are complementary events; their percents sum to 100%.",
      "Subtract the on-time percent from 100%.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A spinner has 8 equal sections numbered 1 to 8. Let A = even numbers. Find P(A^c) by counting the complement set, and check it with the rule.",
    answer: "1/2", accept: ["4/8 = 1/2", "4/8"],
    hints: [
      "Write out A^c as an actual set of sections - which sections are they?",
      "A = {2, 4, 6, 8}; the complement is everything on the spinner that A leaves behind.",
      "Count the complement set over 8 sections; then subtract A's probability from 1 and confirm the match.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "If P(A^c) = 0.72, then P(A) is:",
    choices: ["0.72", "1.72", "0.38", "0.28"], answer: "0.28",
    hints: [
      "The two probabilities sum to 1 - this is a subtraction from 1, in decimals.",
      "Option B exceeds 1, which no probability can do; option A just repeats the complement.",
      "Subtract the given complement probability from 1.00.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On one die roll, let A = less than 4 = {1, 2, 3} and B = even = {2, 4, 6}. Sam claims: \"B is the complement of A, because even is the opposite of 'less than 4' - so P(A) + P(B) = 1 proves it.\" Decide whether Sam is right, and explain using the actual sets.",
    answer: "Sam is wrong", accept: ["Sam is wrong. The complement of A is A^c = {4, 5, 6}, not B. B = {2, 4, 6} differs from A^c in both directions: 2 ∈ B but 2 ∈ A (so B overlaps A - complements never overlap their event), and 5 ∈ A^c but 5 ∉ B (so B leaves out an outcome the complement must contain). It is true that P(A) + P(B) = 3/6 + 3/6 = 1, but that is a coincidence of equal sizes. Complementary events must PARTITION the sample space - disjoint AND exhaustive - and A and B are neither: their intersection is {2} and their union {1, 2, 3, 4, 6} misses 5."],
    hints: [
      "Do not argue from the probabilities - argue from the sets. Write A^c out in braces and compare it with B, element by element.",
      "Look for two witnesses: an outcome in both A and B, and an outcome in A^c but not in B. Either one alone kills the claim.",
      "State the partition test - disjoint and covering everything - and check A and B against both halves of it.",
    ],
    wrongFeedback:
      "A complement is defined by the sample space, not by vocabulary. A^c is every outcome not in A, listed exactly. If your candidate shares even one outcome with A, or misses even one outcome outside A, it is not the complement.",
  },
  {
    n: 9, type: "short",
    question: "In a class of 26 students, 17 have a pet. A student is chosen at random. Find P(the student does not have a pet).",
    answer: "9/26",
    hints: [
      "\"Does not have\" is complement language. You can count the complement group directly - what do you subtract from what?",
      "The class splits into 17 with a pet and the rest without.",
      "Subtract the pet owners from the class total for the favourable count, place it over 26 - or subtract the pet probability from 1; confirm they agree.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A Venn diagram for two events A and B in a sample space of 36 equally likely outcomes shows: A only = 10, A ∩ B = 6, B only = 8, neither = 12. (a) Find P(A ∪ B). (b) Find P((A ∪ B)^c) in two different ways. (c) Explain why (A ∪ B)^c is exactly the \"neither\" region.",
    answer: "(a) 2/3 (b) 1/3", accept: ["(a) 24/36 = 2/3. (b) By counting: 12/36 = 1/3. By the rule: 1 - 2/3 = 1/3. (c) The complement of \"in A or in B\" is \"NOT in A or B,\" which means in neither event - precisely the region outside both circles.", "24/36; 12/36"],
    hints: [
      "Part (a) sums the inside regions. Part (b) wants the same answer reached by counting the outside and by subtracting from 1. What must be true for those to agree?",
      "Inside regions: 10 + 6 + 8. Outside region: given directly. The rule route needs part (a)'s answer first.",
      "Add the three inside counts over 36 for (a); for (b), write the outside count over 36, then subtract (a)'s value from 1 and compare; for (c), translate \"not (A or B)\" into plain words about the two circles.",
    ],
  },
];

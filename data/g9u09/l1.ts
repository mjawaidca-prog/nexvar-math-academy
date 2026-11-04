// Lesson G9U09 L1 - transcribed from curriculum/content/G9U09-probability-events.md
import type { PracticeItem } from "../u04";

export const G9U09L1_GOAL =
  "I can build the union and intersection of two events as sets of outcomes, read and complete a Venn diagram from region counts, and tell whether two events are mutually exclusive.";

export const G9U09L1_VOCAB = [
  { term: "Event", def: "a set of outcomes of an experiment, such as \"roll an even number\" = {2, 4, 6}." },
  { term: "Union (A ∪ B)", def: "the event \"A or B\": all outcomes that are in A, in B, or in both, each listed once." },
  { term: "Intersection (A ∩ B)", def: "the event \"A and B\": the outcomes that are in both A and B." },
  { term: "Mutually exclusive", def: "two events that cannot occur together on a single trial: their intersection is empty (A ∩ B = ∅)." },
];

export const G9U09L1_TEACHING = {
  workedExample:
    "One roll of a die. Let A = even = {2, 4, 6} and B = greater than 3 = {4, 5, 6}. Step 1: The intersection collects the outcomes in BOTH sets: A ∩ B = {4, 6}. Step 2: The union collects every outcome in either set - each one listed once, even if it appears in both: A ∪ B = {2, 4, 5, 6}. Step 3: Draw the Venn in words: A-only region {2} (1 outcome); overlap {4, 6} (2 outcomes); B-only region {5} (1 outcome); outside both circles {1, 3} (2 outcomes). Regions: 1 + 2 + 1 + 2 = 6 - the whole sample space, accounted for exactly once. Step 4: Probabilities are counts over the sample space: P(A ∩ B) = 2/6 = 1/3; P(A ∪ B) = 4/6 = 2/3. Say it plainly: \"∩\" is a filter that keeps only the overlap; \"∪\" is a merger that refuses to count anything twice.",
  selfExplanation: {
    prompt: "The outcome 4 belongs to both A and B. In the union A ∪ B, how many times is 4 listed, and why?",
    choices: [
      "Once - a union is a set, and a set lists each element once; belonging to two events does not create two outcomes",
      "Twice, once for each event",
    ],
    answer: "Once - a union is a set, and a set lists each element once; belonging to two events does not create two outcomes",
  },
  paired: "Same die. Let C = multiples of 3 = {3, 6} and D = less than 5 = {1, 2, 3, 4}. List C ∩ D and C ∪ D, and find P(C ∩ D). -> C ∩ D = {3}; C ∪ D = {1, 2, 3, 4, 6}; P(C ∩ D) = 1/6",
  faded:
    "\"E = {1, 2, 3} (less than 4) and F = {2, 4, 6} (even). E ∩ F = {___}, and E ∪ F = {___, ___, ___, ___, ___}.\" -> E ∩ F = {2}; E ∪ F = {1, 2, 3, 4, 6}",
};

export const G9U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One roll of a die. Let A = odd numbers and B = numbers less than 3. List A ∩ B and A ∪ B.",
    answer: "A ∩ B = {1}; A ∪ B = {1, 2, 3, 5}", accept: ["{1}; {1, 2, 3, 5}"],
    hints: [
      "Write both events as sets of faces before combining them - which faces does each event own?",
      "A owns the odd faces; B owns the faces below 3. The intersection keeps only faces owned by both.",
      "List A's faces and B's faces; for the intersection, keep the face(s) appearing in both lists; for the union, merge the lists and delete any repeat.",
    ],
  },
  {
    n: 2, type: "short",
    question: "On one die roll, let A = multiples of 2 and B = multiples of 3. Are A and B mutually exclusive? Justify your answer.",
    answer: "No", accept: ["No. A = {2, 4, 6} and B = {3, 6}; the outcome 6 belongs to both, so A ∩ B = {6} ≠ ∅ - the events can occur together on a single roll.", "No - 6 is in both A and B"],
    hints: [
      "Mutual exclusion is a claim about the intersection. What would the intersection have to look like for the claim to hold?",
      "List both sets and hunt for a shared face - check the largest multiple of 2 first.",
      "If any face appears in both lists, the intersection is not empty and the events are not mutually exclusive; name that face as your justification.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The union A ∪ B consists of the outcomes that are:",
    choices: ["in A only", "in B only", "in A, in B, or in both", "in both A and B"], answer: "in A, in B, or in both",
    hints: [
      "The symbol ∪ answers the question \"or\" - but \"or\" in mathematics is inclusive. What does that mean for an outcome in both events?",
      "Option D describes the intersection. Option C is the only one that includes the overlap AND the two solo regions.",
      "Choose the option whose region count covers A-only, B-only, and both.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A survey of 40 students: 18 take Art, 15 take Music, and 7 take both. How many students take neither Art nor Music?",
    answer: "14", accept: ["14 students"],
    hints: [
      "\"Neither\" is what remains after the union is counted. Build the union region by region - where do you start?",
      "Start at the overlap (7) and work outward: subtract it from each circle total to get the \"only\" regions.",
      "Add the three inside regions for the union, then subtract the union from the class total.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A set of 20 cards is numbered 1 to 20. Let A = multiples of 4 and B = multiples of 5. List A ∩ B and find P(A ∩ B) for one card drawn at random.",
    answer: "A ∩ B = {20}; P(A ∩ B) = 1/20", accept: ["{20}; 1/20"],
    hints: [
      "A number in the intersection must be a multiple of 4 AND a multiple of 5. What is the smallest such number, and does the deck reach a second one?",
      "Multiples of 4 up to 20: 4, 8, 12, 16, 20. Multiples of 5 up to 20: 5, 10, 15, 20.",
      "Keep the number(s) appearing in both lists for the intersection; the probability is that count over the 20 cards.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A Venn diagram for two events A and B in a sample space of 50 equally likely outcomes shows these region counts: A only = 12, A ∩ B = 8, B only = 15, neither = 15. Find n(A), n(B) and n(A ∪ B).",
    answer: "n(A) = 20; n(B) = 23; n(A ∪ B) = 35", accept: ["20; 23; 35"],
    hints: [
      "A circle's total is not one region - it is two. Which two regions make up circle A?",
      "Each circle = its \"only\" region plus the shared overlap. The union is every region inside either circle.",
      "Add the overlap to each \"only\" count for the circle totals; add all three inside regions for the union; check against 50 with the \"neither\" region.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Two events A and B are mutually exclusive exactly when:",
    choices: ["P(A) + P(B) = 1", "A ∩ B is the empty set", "A ∪ B is the whole sample space", "A and B are independent"], answer: "A ∩ B is the empty set",
    hints: [
      "Translate \"mutually exclusive\" into a statement about outcomes: what can never happen?",
      "The events can never occur together - no outcome belongs to both. Option A describes complementary events, a special case; option C can happen with overlap.",
      "Pick the option that says the overlap contains nothing.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On one die roll, let A = {2, 4, 6} (even) and B = {4, 5, 6} (greater than 3). Jayden writes: \"A ∪ B = {4, 6}, so the union has 2 outcomes.\" Find his error and give the correct union.",
    answer: "A ∪ B = {2, 4, 5, 6}", accept: ["Jayden listed the INTERSECTION, not the union. {4, 6} is A ∩ B - the outcomes in both. The union collects every outcome in A or B or both, each once: A ∪ B = {2, 4, 5, 6} - 4 outcomes.", "{2, 4, 5, 6}"],
    hints: [
      "Jayden's set is not wrong as a set - it is the answer to a different question. Which operation produces exactly {4, 6}?",
      "{4, 6} = the faces common to both events. The union must also include 2 (in A only) and 5 (in B only).",
      "Rebuild the union by merging both lists and deleting repeats; compare its size with Jayden's.",
    ],
    wrongFeedback:
      "∩ keeps only what is shared - it makes the set smaller or equal. ∪ merges - it makes the set bigger or equal. If your 'union' shrank, you computed the intersection.",
  },
  {
    n: 9, type: "short",
    question: "In a Grade 9 class of 28 students, 13 are in band, 10 are in drama, and 4 are in both. A student is chosen at random. Find P(the student is in band or drama).",
    answer: "19/28",
    hints: [
      "\"Or\" means union. Count the union from the regions - where do you start?",
      "Start at the overlap (4), spend it first, then the two \"only\" regions.",
      "Add the three inside regions for the favourable count and place it over the class size.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A spinner has 12 equal sections numbered 1 to 12. Let A = prime numbers and B = multiples of 3. (a) List A ∩ B and A ∪ B. (b) Find P(A ∪ B) by counting.",
    answer: "A ∩ B = {3}; A ∪ B = {2, 3, 5, 6, 7, 9, 11, 12}; P(A ∪ B) = 2/3", accept: ["{3}; {2, 3, 5, 6, 7, 9, 11, 12}; 8/12 = 2/3", "8/12"],
    hints: [
      "Build both sets with care: is 1 prime? Is 9 prime? The boundaries of the sets decide everything downstream.",
      "A owns the primes up to 12; B owns every third section. Their overlap is a single section.",
      "Merge the two lists, deleting the one repeat, count the merged list, and place the count over the 12 sections.",
    ],
  },
];

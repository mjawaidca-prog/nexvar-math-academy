// Lesson G9U09 L3 - transcribed from curriculum/content/G9U09-probability-events.md
import type { PracticeItem } from "../u04";
import type { G9U09LessonData } from "./index";

export const G9U09L3_GOAL =
  "I can compute P(A ∪ B) with the addition rule - adding the probabilities and, when the events overlap, subtracting the double-counted intersection - and I can decide which form of the rule a problem needs.";

export const G9U09L3_VOCAB = [
  { term: "Addition rule (mutually exclusive form)", def: "if A and B cannot occur together, P(A ∪ B) = P(A) + P(B)." },
  { term: "Addition rule (general form)", def: "for any two events, P(A ∪ B) = P(A) + P(B) - P(A ∩ B)." },
  { term: "Double-counted", def: "what happens to the overlap when P(A) and P(B) are added naively: outcomes in both events are counted twice, so one copy must be subtracted." },
];

export const G9U09L3_TEACHING: G9U09LessonData["teaching"] = {
  workedExample:
    "One die roll. Let A = roll a 1 and B = roll a 6. Step 1: Check the intersection: a single roll cannot show both 1 and 6, so A ∩ B = ∅ - the events are mutually exclusive. Step 2: Apply the short rule: P(A ∪ B) = P(A) + P(B) = 1/6 + 1/6 = 2/6 = 1/3. Step 3: Verify by counting: A ∪ B = {1, 6} - 2 faces out of 6. Say it plainly: when the overlap is empty, there is nothing to double-count, and adding is exact.",
  selfExplanation: {
    prompt: "In the mutually exclusive form, why is no subtraction term needed?",
    choices: [
      "Because P(A ∩ B) = 0 - the general rule's subtraction would remove nothing",
      "Because subtraction is only for fractions, not decimals",
      "Because the subtraction term is only needed when the probabilities are decimals",
    ],
    answer: "Because P(A ∩ B) = 0 - the general rule's subtraction would remove nothing",
  },
  paired: "One die roll: A = roll a 3, B = roll a 4. Find P(A ∪ B). -> The events are mutually exclusive (one roll, one face): P = 1/6 + 1/6 = 1/3. Counting check: {3, 4} = 2 faces",
  faded:
    "\"A bag holds 5 red, 3 blue and 2 green marbles. One marble is drawn; A = red and B = blue are mutually exclusive, since one marble has one colour. P(A ∪ B) = 5/10 + ___ = ___.\" -> 3/10; 8/10 = 4/5",
};

export const G9U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One die roll: A = roll a 2, B = roll a 5. Find P(A ∪ B).",
    answer: "1/3", accept: ["2/6 = 1/3", "2/6"],
    hints: [
      "First question for every \"or\" problem: can the two events happen on the same trial?",
      "One face per roll: A and B share no outcomes, so the intersection term is 0.",
      "Add the two single-face probabilities - or list the union and count it; confirm they agree.",
    ],
    wrongFeedback:
      "The two faces are different, so the events share no outcome (mutually exclusive) and the short rule applies: 1/6 + 1/6 = 1/3.",
  },
  {
    n: 2, type: "short",
    question: "One die roll: A = odd and B = greater than 4. Find P(A ∪ B) using the addition rule, and verify by listing the union.",
    answer: "2/3", accept: ["4/6 = 2/3", "4/6"],
    hints: [
      "Build the two sets first. Is there a shared face, and if so, which rule form applies?",
      "The face 5 is odd AND greater than 4 - it lives in the overlap.",
      "Add the two event probabilities, subtract the overlap probability, then list the merged set and count it as a check.",
    ],
    wrongFeedback:
      "A = {1, 3, 5}, B = {5, 6}: P(A ∪ B) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3 - subtract the shared face 5 once. Counting the union {1, 3, 5, 6} confirms 4 faces.",
  },
  {
    n: 3, type: "mc",
    question: "Events A and B have P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Then P(A ∪ B) is:",
    choices: ["0.9", "0.7", "0.2", "1.1"], answer: "0.7",
    hints: [
      "The problem hands you three numbers including an intersection - what does the presence of P(A ∩ B) tell you about the rule form?",
      "The events overlap (their intersection is not 0), so the general form applies.",
      "Add the two event probabilities and subtract the intersection probability.",
    ],
    wrongFeedback:
      "General rule: 0.5 + 0.4 - 0.2 = 0.7. The intersection is always subtracted once.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 5], "yStep": 1, "bars": [{"label": "Red", "value": 4}, {"label": "Blue", "value": 3}, {"label": "Green", "value": 3}], "axisLabels": {"y": "marbles"}, "caption": "The bag as bars: 4 red, 3 blue, 3 green — 10 marbles. One draw takes ONE marble with ONE colour, so red and blue share no outcomes: the intersection is empty and adding the two shares is exact. The green bar is in the bag but not in this event — leave it out of the sum."},
    n: 4, type: "short",
    question: "A bag holds 10 marbles: 4 red, 3 blue, 3 green. One marble is drawn. Find P(red or blue).",
    answer: "7/10",
    hints: [
      "One draw, one marble, one colour - what does that make the intersection?",
      "Empty: no marble is both red and blue, so the short rule applies exactly.",
      "Add the red share and the blue share of the bag.",
    ],
    wrongFeedback:
      "Red or blue = 4 + 3 = 7 of the 10 marbles: 7/10. One marble cannot be both colours, so no subtraction is needed.",
  },
  {
    n: 5, type: "short",
    question: "In a survey of 50 people, 28 drink tea, 24 drink coffee, and 11 drink both. A person is chosen at random. Find P(tea or coffee).",
    answer: "41/50",
    hints: [
      "The \"both\" count is given - that is your signal about which rule form to use. Convert the survey into regions or straight into the rule.",
      "Adding 28 and 24 counts the 11 twice.",
      "Add the two group sizes, subtract the overlap once, and place the result over the survey size.",
    ],
    wrongFeedback:
      "Tea or coffee = 28 + 24 - 11 = 41 people (the both-group subtracted once), so P = 41/50.",
  },
  {
    visual: {"kind": "circle", "sectors": [{"angle": 36, "label": "1"}, {"angle": 36, "label": "2"}, {"angle": 36, "label": "3"}, {"angle": 36, "label": "4"}, {"angle": 36, "label": "5"}, {"angle": 36, "label": "6"}, {"angle": 36, "label": "7"}, {"angle": 36, "label": "8"}, {"angle": 36, "label": "9"}, {"angle": 36, "label": "10"}], "caption": "The spinner: 10 equal sections, numbered 1 to 10. List A (multiples of 2) and B (multiples of 4) off the sections before computing — look at B's sections closely: every one of them already sits inside A, so the intersection IS B itself. Run the general rule with that intersection, then confirm by counting the union directly on the spinner."},
    n: 6, type: "short",
    question: "A spinner has 10 equal sections numbered 1 to 10. Let A = multiples of 2 and B = multiples of 4. Find P(A ∪ B) using the addition rule.",
    answer: "1/2", accept: ["5/10 = 1/2", "5/10"],
    hints: [
      "Look at the two sets before computing: what is special about B's elements relative to A's?",
      "B sits entirely inside A, so the intersection equals B itself.",
      "Run the general rule with the intersection probability equal to P(B), and confirm by counting the union directly.",
    ],
    wrongFeedback:
      "Apply the general rule and subtract the overlap once - the shared multiples were counted inside both events. The union probability works out to 1/2.",
  },
  {
    n: 7, type: "mc",
    question: "Two events are mutually exclusive, with P(A) = 0.35 and P(B) = 0.45. Then P(A ∪ B) is:",
    choices: ["0.1575", "0.45", "0.35", "0.80"], answer: "0.80",
    hints: [
      "The words \"mutually exclusive\" select the rule form before any arithmetic. Which operation does that form use?",
      "Addition - with an empty intersection there is nothing to subtract and nothing to multiply.",
      "Add the two given probabilities.",
    ],
    wrongFeedback:
      "Mutually exclusive, so there is nothing to subtract: 0.35 + 0.45 = 0.80.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "One die roll: A = prime = {2, 3, 5} and B = even = {2, 4, 6}. Lucas writes: \"P(A or B) = P(A) + P(B) = 3/6 + 3/6 = 1, so the event is certain.\" Find his error and give the correct probability.",
    answer: "5/6", accept: ["5/6", "5/6 - the overlap A ∩ B = {2} was counted twice in 3/6 + 3/6, so subtract it once: 5/6"],
    hints: [
      "Test Lucas's conclusion before his arithmetic: is there a face that makes \"A or B\" false? If yes, the answer 1 is impossible.",
      "The face 1 is neither prime nor even. Now find the overlap face that his addition counted twice.",
      "Apply the general rule - add both probabilities, subtract the probability of the shared face - and verify by listing the union.",
    ],
    wrongFeedback:
      "Before you add, ask the gate question: can these events happen together? If yes, the overlap has been counted twice and one copy must come back off. A probability of exactly 1 (or more) for a non-certain event is the smoke alarm for this error.",
  },
  {
    n: 9, type: "short",
    question: "A school has 120 Grade 9 students. 64 play a sport, 48 belong to a club, and 30 do both. A student is chosen at random. Find P(the student plays a sport or belongs to a club).",
    answer: "41/60", accept: ["82/120 = 41/60", "82/120"],
    hints: [
      "Convert the headcounts into the rule: which number plays the role of the intersection?",
      "The 30 \"both\" students are inside the 64 and inside the 48.",
      "Add the two group counts, subtract the overlap once, place over 120, and simplify.",
    ],
    wrongFeedback:
      "Sport or club = 64 + 48 - 30 = 82 students, so P = 82/120 = 41/60. The 30 in both are subtracted once.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Given P(A) = 5/12, P(B) = 1/2 and P(A ∩ B) = 1/6: (a) find P(A ∪ B); (b) find P(neither A nor B); (c) a classmate says A and B \"must be mutually exclusive, because P(A ∩ B) is small.\" Explain why that reasoning is wrong.",
    answer: "(a) 3/4 (b) 1/4 (c) Not mutually exclusive: mutual exclusion means P(A ∩ B) = 0 exactly; here P(A ∩ B) = 1/6, which is not 0, so the events do occur together", accept: ["(a) 5/12 + 6/12 - 2/12 = 9/12 = 3/4. (b) 1 - 3/4 = 1/4. (c) Mutual exclusion is not about size: it means the events can NEVER occur together, i.e. P(A ∩ B) = 0 exactly. Here P(A ∩ B) = 1/6 ≠ 0, so A and B do occur together - with probability 1/6."],
    hints: [
      "Three given probabilities, one rule: put everything over a common denominator first.",
      "Convert 1/2 and 1/6 to twelfths. Part (b) is a complement of part (a)'s event.",
      "For (a): add the two event probabilities and subtract the intersection, all in twelfths. For (c): state the definition of mutually exclusive in terms of P(A ∩ B), then compare 1/6 with the required value.",
    ],
    wrongFeedback:
      "P(A or B) = 5/12 + 6/12 - 2/12 = 9/12 = 3/4, and the complement is 1 - 3/4 = 1/4. For (c): P(A ∩ B) = 1/6, which is not 0, so A and B are not mutually exclusive - they share outcomes 4 and 8.",
  },
];

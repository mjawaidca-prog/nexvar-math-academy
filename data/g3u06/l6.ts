// Lesson G3U06 L6 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";

export const G3U06L6_GOAL =
  "I can explain why the same fraction (like 1/2) can name different AMOUNTS when the wholes are different sizes, and I can move one fraction between strips, groups and the number line.";

export const G3U06L6_VOCAB = [
  { term: "Representation", def: "a way of showing a fraction: a strip, a shape, a group of objects, or a point on the number line." },
  { term: "Different-sized wholes", def: "wholes that are not the same size, like a small muffin and a large muffin. The same fraction of each is a different amount." },
];

export const G3U06L6_TEACHING = {
  workedExample:
    "A small muffin is ONE whole. Cut it into 2 equal parts: each part is 1/2 of the small muffin. A large muffin is a DIFFERENT whole. Cut it into 2 equal parts: each part is 1/2 of the large muffin. Both parts are named 1/2 - but they are NOT the same amount. The large muffin's half is much more muffin. The lesson: a fraction name describes a share OF ITS WHOLE. Change the whole, and the same name describes a different amount. That is why L5's comparisons always insisted on the same whole.",
  selfExplanation: {
    prompt: "Why is 1/2 of the large muffin more than 1/2 of the small muffin?",
    choices: [
      "The fraction is a share of its whole - a share of a bigger whole is a bigger amount",
      "The large muffin has a bigger denominator",
    ],
    answer: "The fraction is a share of its whole - a share of a bigger whole is a bigger amount",
  },
  paired: "Cake S is small, Cake L is large. Is 1/4 of Cake L more or less than 1/4 of Cake S? -> More (a fourth of the larger whole is a larger amount)",
  faded:
    "\"1/3 of a big pie vs 1/3 of a small pie: the fraction names are ___, but the amounts are ___.\" -> the same; different",
};

export const G3U06L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A small loaf and a large loaf are each cut into 4 equal parts. Is 1/4 of the small loaf the same amount as 1/4 of the large loaf? Answer yes or no, and say why.",
    answer: "No. The wholes are different sizes, so a fourth of the larger whole is a larger amount - same fraction name, different amount", accept: ["No"],
    hints: [
      "Both parts are named 1/4. What ELSE could differ?",
      "The fraction is a share of a WHOLE. Are the two wholes the same size?",
      "A share of a bigger whole is a bigger amount - so the two fourths are not the same amount.",
    ],
    wrongFeedback:
      "The name 1/4 describes a share OF A WHOLE. Different whole, different amount.",
  },
  {
    n: 2, type: "mc",
    question: "Which is the biggest amount?",
    choices: ["1/4 of an apple", "1/4 of a grape", "1/4 of a watermelon", "All are the same, because all are 1/4"], answer: "1/4 of a watermelon",
    hints: [
      "All three are 1/4. What differs between the choices?",
      "The WHOLE: an apple, a grape, a watermelon. A fourth of which whole is most food?",
      "The biggest whole gives the biggest fourth.",
    ],
    wrongFeedback:
      "All three are a fourth OF A WHOLE - but the wholes differ hugely. A fourth of the biggest whole is the biggest amount. \"All are the same\" is the trap this lesson exists to catch.",
  },
  {
    n: 3, type: "short",
    question: "Strip A is 20 cm long and Strip B is 12 cm long. One fourth of Strip A is cut off, and one fourth of Strip B is cut off. Which cut-off piece is longer?",
    answer: "The piece from Strip A", accept: ["Strip A's piece", "Strip A"],
    visual: {
      kind: "numberLine",
      min: 0, max: 22, step: 2,
      points: [
        { value: 20, label: "Strip A — whole: 20 cm", tone: "a" },
        { value: 5, label: "1/4 of Strip A", tone: "a", labelSide: "below" },
        { value: 12, label: "Strip B — whole: 12 cm", tone: "b" },
        { value: 3, label: "1/4 of Strip B", tone: "b", labelSide: "below" },
      ],
      caption: "Both cut pieces are 1/4 — of different wholes. A fourth of the longer strip lands farther along the line: the same share of a longer whole is a longer piece.",
    },
    hints: [
      "Both cut pieces are 1/4. Compare the WHOLES: 20 cm vs 12 cm.",
      "A fourth takes the same share of each - of a longer strip, the share is longer.",
      "The piece from the 20 cm strip is longer.",
    ],
    wrongFeedback:
      "Both pieces are 1/4, but Strip A's whole is longer, so its fourth is longer.",
  },
  {
    n: 4, type: "short",
    question: "Class A has 8 students and Class B has 12 students. Is 1/2 of Class A the same number of students as 1/2 of Class B? Answer yes or no.",
    answer: "No", accept: ["Not the same", "No, 4 students is not the same as 6 students"],
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [8, 12],
      rowLabels: ["Class A — 8 students", "Class B — 12 students"],
      caption: "The two wholes are different sizes: 8 students and 12 students. Find half of each row — are the two halves the same number of students?",
    },
    hints: [
      "Find half of 8 students, then half of 12 students.",
      "The halves are 4 and 6 - are those the same number?",
      "Different wholes (8 vs 12) give different halves: not the same.",
    ],
    wrongFeedback:
      "Half of 8 students is 4 students; half of 12 students is 6 students. Same fraction, different wholes, different counts.",
  },
  {
    n: 5, type: "short",
    question: "A big pie and a small pie are each cut into 4 equal parts. Is one part of the big pie the same amount as one part of the small pie?",
    answer: "No. One part of the big pie is more pie", accept: ["No"],
    hints: [
      "Each part is 1/4. Of what?",
      "A fourth of the BIG pie vs a fourth of the SMALL pie - the wholes differ.",
      "The big pie's part holds more pie, even with the same fraction name.",
    ],
    wrongFeedback:
      "Each part is 1/4 - of different wholes. The big pie's fourth is a bigger amount.",
  },
  {
    n: 6, type: "mc",
    question: "Which picture description shows 3/5?",
    choices: [
      "A strip split into 5 equal parts with 3 parts shaded",
      "A strip split into 3 equal parts with 5 parts shaded",
      "A group of 3 counters with 3 counters circled",
      "A strip split into 8 equal parts with 3 shaded",
    ],
    answer: "A strip split into 5 equal parts with 3 parts shaded",
    hints: [
      "Ask the two clinic questions of each choice: whole split into 5 equal parts? 3 counted?",
      "Cross out any choice whose split is not 5, or whose count is not 3.",
      "Only one choice passes both checks.",
    ],
    wrongFeedback:
      "Check the two questions: whole split into 5? 3 counted? One choice is impossible (can't shade 5 of 3) and swaps the numbers; one has the wrong split; one muddles the whole.",
  },
  {
    n: 7, type: "short",
    question: "A group of 6 counters is one whole group. 4 counters are red. What fraction of the group is red, and is that fraction closer to 1/2 or to 1 on the number line?",
    answer: "4/6; closer to 1/2", accept: ["4/6, closer to 1/2", "4/6 - closer to one half"],
    visual: {
      kind: "fraction",
      bars: [{ label: "red part of 6 counters", parts: 6, shaded: 4 }],
      line: {
        max: 1,
        divisions: 6,
        points: [
          { at: { n: 1, d: 2 }, label: "1/2", labelSide: "below" },
          { at: { n: 4, d: 6 }, label: "?", tone: "attention" },
        ],
      },
      caption: "The group becomes a bar, and the bar becomes a point: the red part of the 6 counters sits on the sixths line. Halfway is the 3rd tick — judge the marked point against it and against 1.",
    },
    hints: [
      "First the name: the whole group is 6 counters; the red count is the numerator.",
      "Then the line: on a sixths line, where is halfway? The 3rd tick. Where does your fraction land?",
      "Your fraction is 1 tick past halfway and 2 ticks from 1 - decide which benchmark is closer.",
    ],
    wrongFeedback:
      "The whole group has 6, so the denominator is 6; 4 are red. On a sixths line, halfway is the 3rd tick - 4/6 is 1 step past halfway, 2 steps from 1.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli says: \"1/3 of the small cake is the same amount as 1/3 of the big cake, because both are 1/3.\" Why is Eli wrong?",
    choices: ["The wholes are different sizes — a third of the big cake is more", "Both are 1/3, so both amounts are the same", "A third of the big cake is less, because big wholes make smaller parts"], answer: "The wholes are different sizes — a third of the big cake is more",
    hints: [
      "Eli's claim rests on the name 1/3. What is each 1/3 a share OF?",
      "A small cake and a big cake - the wholes differ, so the shares differ in amount.",
      "His mistake: same name does not mean same amount when the wholes differ.",
    ],
    wrongFeedback:
      "A fraction names a share of its whole. Same share name + different whole = different amount.",
  },
  {
    n: 9, type: "short",
    question: "One garden bed is twice as long as another. Both are split into 2 equal parts for planting. Is one part of the long bed the same size as one part of the short bed?",
    answer: "No. One part of the long bed is bigger", accept: ["No"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 2, label: "long bed" },
        { preset: "rectangle", w: 6, h: 2, label: "short bed" },
      ],
      sharedScale: true,
      caption: "One bed is twice as long as the other — the shapes are drawn at their true sizes. Each bed is split into 2 equal parts: a half of the longer whole is the longer part.",
    },
    hints: [
      "Both parts are 1/2 - of beds of different lengths.",
      "A half of a longer whole is longer.",
      "The long bed's part is the bigger part.",
    ],
    wrongFeedback:
      "Both parts are 1/2, but of different-sized wholes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A small ribbon and a long ribbon are each split into 4 equal parts. (a) One part of the long ribbon vs one part of the small ribbon: which is longer? (b) What fraction name do BOTH parts have?",
    answer: "(a) One part of the long ribbon (b) Both are named 1/4", accept: ["The long ribbon's part; 1/4", "The long ribbon's part is longer; both are 1/4", "Long ribbon; 1/4", "The long ribbon's part is longer; 1/4", "Long ribbon, 1/4"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 2, label: "long ribbon" },
        { preset: "rectangle", w: 6, h: 2, label: "small ribbon" },
      ],
      sharedScale: true,
      caption: "Part (a): both ribbons are split into 4 equal parts — a fourth of the longer whole is the longer piece. Part (b): one part of ANY 4-part split carries the same unit-fraction name.",
    },
    hints: [
      "Part (a): same share (1/4) of a longer whole vs a shorter whole.",
      "Part (b): what name does one part of a 4-part split get, on ANY whole?",
      "(a) follows the whole sizes; (b) both parts share the unit-fraction name for a fourths split.",
    ],
    wrongFeedback:
      "Both parts must be right. The whole decides the amount; the split (4 equal parts) decides the name.",
  },
];

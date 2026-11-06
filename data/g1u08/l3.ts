// Lesson G1U08 L3 - transcribed from curriculum/content/G1U08-one-half.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U08L3_GOAL =
  "I can check that two halves are the same size - and fix a split that is not fair.";

export const G1U08L3_VOCAB = [
  { term: "Fair", def: "a split is fair when both halves are the same size." },
  { term: "Check", def: "count both groups, or match the pieces, to see if they are equal." },
  { term: "Same size", def: "neither half is bigger; the two halves match." },
];

const G1U08L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "groups",
    clusters: [
      {
        dots: [
          {
            tone: "a",
            count: 4,
          },
        ],
      },
      {
        dots: [
          {
            tone: "a",
            count: 4,
          },
        ],
      },
    ],
    caption: "The claim was: one-half of 8 is 3. But 3's partner group would hold 5, and 3 and 5 do not match. Move 1 counter: now 4 and 4 match. One-half of 8 is 4.",
  },
  paired: {
    kind: "array",
    layout: "groups",
    clusters: [
      {
        dots: [
          {
            tone: "a",
            count: 3,
          },
        ],
      },
      {
        dots: [
          {
            tone: "a",
            count: 3,
          },
        ],
      },
    ],
    caption: "3 and 3 match — the claim is right: one-half of 6 is 3.",
  },
};

export const G1U08L3_TEACHING = {
  workedExample:
    "Claim: \"One-half of 8 is 3.\" Check it. If one group is 3, the other group is 5 (3 + 5 = 8). Count both groups: 3 and 5. They do not match. The claim is wrong. Fix it: move 1 counter over. Now the groups are 4 and 4. One-half of 8 is 4. Say it plainly: to check a half, look at BOTH groups. They must be the same number.",
  selfExplanation: {
    prompt: "How do we check a one-half claim?",
    choices: [
      "Count both parts - they must match",
      "Pick the bigger part",
      "Count one part - that is enough",
    ],
    answer: "Count both parts - they must match",
  },
  paired: "Check the claim: \"One-half of 6 is 3.\" -> The claim is right (groups of 3 and 3 match; 3 + 3 = 6)",
  faded:
    "\"Groups of 2 and 4 make 6. They are not equal, so 4 is not one-___ of 6.\" -> half (one-half)",
  visuals: G1U08L3_VISUALS,
};

export const G1U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Groups of 4 and 4. Is 4 one-half of 8?",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Check both groups, not just one. Are they the same number?",
      "4 and 4 match, and together they make 8.",
      "Matching groups that make the whole are halves - Yes.",
    ],
    wrongFeedback: "Both groups are 4. When the groups match, each group is one-half.",
  },
  {
    n: 2, type: "short",
    question: "Groups of 5 and 3 make 8. Is 5 one-half of 8?",
    answer: "No", accept: ["no"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        {
          dots: [
            {
              tone: "a",
              count: 5,
            },
          ],
        },
        {
          dots: [
            {
              tone: "a",
              count: 3,
            },
          ],
        },
      ],
      caption: "The groups are 5 and 3. They do not match, so 5 is not one-half of 8.",
    },
    hints: [
      "The groups add to 8. Is that enough? What else must be true?",
      "Compare the groups: 5 and 3. Are they the same size?",
      "The groups do not match, so 5 is not one-half - No.",
    ],
    wrongFeedback: "Making the whole is only half the test. The groups must also match.",
  },
  {
    n: 3, type: "mc",
    question: "Which split of 10 is fair - both halves the same size?",
    choices: ["7 and 3", "5 and 5", "6 and 4"], answer: "5 and 5",
    hints: [
      "All three splits make 10. The fair one needs something more. What is it?",
      "Check each pair: which pair has two numbers that are the same?",
      "Only 5 and 5 match - that is the fair split.",
    ],
    wrongFeedback: "Fair means the same size, not just the same total.",
  },
  {
    n: 4, type: "short",
    question: "A pizza is cut so one piece is bigger than the other. Are the pieces halves?",
    answer: "No", accept: ["no"],
    visual: {
      kind: "circle",
      sectors: [
        {
          angle: 240,
          tone: "a",
        },
        {
          angle: 120,
        },
      ],
      caption: "The pieces are not the same size, so they are not halves — no matter which piece you pick.",
    },
    hints: [
      "Match the pieces in your mind: would they cover each other?",
      "One piece is bigger - the pieces do not match.",
      "Pieces that do not match are not halves - No.",
    ],
    wrongFeedback: "If one piece is bigger, the cut was not fair. Halves are always the same size.",
  },
  {
    n: 5, type: "short",
    question: "Ben shares 6 cookies into 3 and 3 for two friends. Is each share one-half of the cookies?",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Count both shares. Are they the same number?",
      "3 and 3 match, and they make all 6 cookies.",
      "Matching shares of the whole are halves - Yes.",
    ],
    wrongFeedback: "Each friend got 3, and 3 matches 3. That is a fair share - one-half each.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sue says one-half of 10 is 4. Her groups are 4 and 6. What is one-half of 10?",
    answer: "5",
    accept: ["Sue's groups do not match (4 ≠ 6), so 4 is not one-half. One-half of 10 is 5: groups of 5 and 5."],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        {
          dots: [
            {
              tone: "a",
              count: 4,
            },
          ],
        },
        {
          dots: [
            {
              tone: "a",
              count: 6,
            },
          ],
        },
      ],
      caption: "Sue's groups are 4 and 6 — they do not match. One-half of 10 is 5.",
    },
    hints: [
      "Check Sue's groups like we practiced: do 4 and 6 match?",
      "Halves must be the same size. Find two matching numbers that make 10.",
      "5 + 5 = 10, so one-half of 10 is 5.",
    ],
    wrongFeedback: "Sue stopped at \"adds to 10.\" The check has two parts: adds to the whole AND the groups match.",
  },
  {
    n: 7, type: "short",
    question: "A paper heart is folded. The two sides match exactly. Is each side one-half of the heart?",
    answer: "Yes", accept: ["yes"],
    hints: [
      "The check for shapes is matching. Do the two sides match?",
      "The sides land exactly on each other - they are the same size.",
      "Same-size pieces of two are halves - Yes.",
    ],
    wrongFeedback: "Matching is the check, and here it passes. Each side is one-half.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Make fair halves of 8 counters. How many counters are in one-half?",
    answer: "4",
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [
        {
          dots: [
            {
              tone: "a",
              count: 4,
            },
          ],
        },
        {
          dots: [
            {
              tone: "a",
              count: 4,
            },
          ],
        },
      ],
      caption: "Fair halves of 8 must match: 4 and 4.",
    },
    hints: [
      "Fair halves must match. Find two same numbers that make 8.",
      "Try 4 and 4: 4 + 4 = 8, and they match.",
      "One-half of 8 is 4.",
    ],
    wrongFeedback: "Check your split: the two groups must be the same number, and together they must make 8.",
  },
];

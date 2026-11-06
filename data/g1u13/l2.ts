// Lesson G1U13 L2 - transcribed from curriculum/content/G1U13-time-cycles.md
import type { PracticeItem } from "../u04";

export const G1U13L2_GOAL =
  "I can name the four seasons in order. I can tell one thing families do in each season.";

export const G1U13L2_VOCAB = [
  { term: "Season", def: "one part of the year. There are four: spring, summer, fall, winter." },
  { term: "Cycle", def: "something that happens again and again, in the same order." },
  { term: "Change", def: "how things look different. Leaves change colour in fall." },
];

export const G1U13L2_TEACHING = {
  workedExample:
    "One tree, four seasons. Step 1: In spring, the snow melts. New buds grow on the tree. Step 2: In summer, the tree is green and the days are hot. Step 3: In fall, the leaves turn red and drop to the ground. Step 4: In winter, the tree is bare and snow covers the ground. Say it plainly: the seasons go spring, summer, fall, winter - then spring again. Step 5: People watch the seasons too. In spring, many First Nations families boil maple sap to make maple syrup. In summer, many Métis families pick ripe berries. In fall, many First Nations families gather wild rice from the lakes. In winter, families fish through the ice.",
  selfExplanation: {
    prompt: "Why does spring come after winter?",
    choices: [
      "The snow melts and new plants grow.",
      "Winter is the last season ever.",
      "It snows again.",
    ],
    answer: "The snow melts and new plants grow.",
  },
  paired: "Put these cards in order, starting with spring: fall, spring, summer. -> spring, summer, fall",
  faded:
    "\"Spring, summer, ___, winter.\" -> fall",
};

export const G1U13L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What season comes after spring?",
    answer: "Summer", accept: ["summer"],
    hints: [
      "Say the seasons in order: spring, summer, fall, winter.",
      "Spring is first in the list.",
      "The season right after spring is the answer.",
    ],
    wrongFeedback:
      "The seasons go: spring, summer, fall, winter. Say the list and stop one step after spring.",
  },
  {
    n: 2, type: "short",
    question: "Snow is falling and it is very cold. What season is it?",
    answer: "Winter", accept: ["winter"],
    hints: [
      "Which season is the coldest, with snow on the ground?",
      "Spring melts, summer is hot, fall drops leaves. Only one season has snow and deep cold.",
      "Snow and cold mean the last season in the list.",
    ],
    wrongFeedback:
      "Only one season has snow and deep cold. It is the last season in the list.",
  },
  {
    n: 3, type: "mc",
    question: "Which season comes right before winter?",
    choices: ["Spring", "Summer", "Fall"], answer: "Fall",
    hints: [
      "Say the seasons in order and stop right before winter.",
      "The end of the list goes: ..., fall, winter.",
      "The season just before winter is the third one.",
    ],
    wrongFeedback:
      "Go around the season circle and stop just before winter. The season before winter is fall.",
  },
  {
    n: 4, type: "short",
    question: "The leaves turn red and fall off the trees. What season is it?",
    answer: "Fall", accept: ["fall", "autumn"],
    hints: [
      "When do leaves change colour and drop?",
      "New leaves grow in spring, and leaves are green in summer.",
      "Leaves turn red and fall in the season just before winter.",
    ],
    wrongFeedback:
      "Leaves grow new in spring and are green in summer. They turn red and drop in fall.",
  },
  {
    n: 5, type: "short",
    question: "In spring, sap runs in the maple trees. What do many First Nations families make from the sap?",
    answer: "Maple syrup", accept: ["maple syrup"],
    hints: [
      "Sap is the juice inside a maple tree. What sweet food is made by cooking it?",
      "Families boil the sap until it is thick and sweet.",
      "The sweet food made from maple sap is maple ___.",
    ],
    wrongFeedback:
      "The sap is boiled down until it is thick and sweet. That sweet food is maple syrup.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana says the seasons go: spring, fall, summer, winter. What is wrong?",
    choices: ["Fall and summer are swapped — summer comes after spring, and fall comes after summer", "Nothing is wrong", "Winter should be first"], answer: "Fall and summer are swapped — summer comes after spring, and fall comes after summer",
    hints: [
      "Say the right order: spring, summer, fall, winter.",
      "Ana put fall second. But the season after spring is hot summer.",
      "Summer and fall must trade spots in Ana's list.",
    ],
    wrongFeedback:
      "After spring comes hot summer - not fall. Fall is third, just before winter.",
  },
  {
    n: 7, type: "mc",
    question: "How do many Métis families use the summer?",
    choices: ["They pick ripe berries.", "They tap maple trees.", "They fish through the ice."], answer: "They pick ripe berries.",
    hints: [
      "When are berries ripe and ready to pick?",
      "Sap runs in spring, and ice is on the lakes in winter.",
      "Berries ripen in the hot season.",
    ],
    wrongFeedback:
      "Sap runs in spring, and ice covers the lakes in winter. Berries ripen in the hot summer.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which list names the four seasons in order, starting with spring?",
    choices: ["Spring, summer, fall, winter", "Spring, fall, summer, winter", "Spring, summer, winter, fall"], answer: "Spring, summer, fall, winter",
    hints: [
      "Picture the year going around like a circle.",
      "The order is: spring, summer, fall, winter.",
      "Start with spring and say all four in that order.",
    ],
    wrongFeedback:
      "Go around the season circle from spring: buds and melting snow, hot green days, red falling leaves, snow again.",
  },
];

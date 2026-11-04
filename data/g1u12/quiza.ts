// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U12-patterns-cycles.md (outcome AB-G1-1P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U12_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: bell, bell, drum, bell, bell, drum. What is the core?",
    answer: "Bell, bell, drum", accept: ["bell, bell, drum"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Pattern: A, A, B, A, A, ___. What comes next?",
    choices: ["A", "B", "C"], answer: "B",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Pattern: red, ___, red, blue, red, blue. What is missing?",
    answer: "Blue", accept: ["blue"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A shape pattern goes: star, moon, star, moon. Ana makes the same pattern with sounds. A star means clap. A moon means snap. What sounds does Ana make?",
    answer: "Clap, snap, clap, snap", accept: ["clap, snap, clap, snap"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which season comes after summer?",
    choices: ["Winter", "Fall", "Spring"], answer: "Fall",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern: hop, skip, skip, hop, skip, ___. Max says the next part is \"hop,\" because the core starts again. Why is Max wrong?",
    answer: "Max is wrong because the core is hop, skip, skip. In this round only hop, skip have come - the second skip comes next. The core does not start again until both skips are done. The next part is skip.", accept: ["The core is hop, skip, skip. The next part is skip", "the second skip comes next", "The next part is skip"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Day and night make a cycle. It is night now. What comes next, day or night?",
    answer: "Day", accept: ["day"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: sun, moon, moon, star, sun, moon, moon, star, sun, ___, ___. What two parts come next?",
    answer: "Moon, moon", accept: ["moon, moon"],
    hints: ["", "", ""],
  },
];

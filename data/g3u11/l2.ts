// Lesson G3U11 L2 - transcribed from curriculum/content/G3U11-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U11L2_GOAL =
  "I can tell whether a sequence is finite - it has a definite end and a last term - or infinite - it goes on forever - and I know the three dots (…) show that a sequence keeps going.";

export const G3U11L2_VOCAB = [
  { term: "Finite sequence", def: "a sequence that has a definite end. It has a last term you can point to, like a countdown: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0." },
  { term: "Infinite sequence", def: "a sequence that never ends. There is no last term, like the natural numbers: 1, 2, 3, 4, …" },
  { term: "Ellipsis (…)", def: "the three dots written at the end of a sequence to show it keeps going and has no last term." },
];

export const G3U11L2_TEACHING = {
  workedExample:
    "Look at the sequence 20, 18, 16, 14, 12, 10. Step 1: Read to the end of the list. The list stops at 10. Step 2: 10 is the LAST term - there is no term after it in this sequence. Step 3: A sequence with a definite end and a last term is a finite sequence. Say it plainly: finite means it ENDS. If you can point at the last term, the sequence is finite - a countdown is the classic example.",
  selfExplanation: {
    prompt: "Why is 5, 10, 15, 20, 25 a finite sequence?",
    choices: [
      "It stops at 25 - it has a last term",
      "Because it has only five terms",
    ],
    answer: "It stops at 25 - it has a last term",
  },
  paired: "Is 100, 90, 80, 70 finite or infinite? -> Finite - the list itself is complete as written: it ends at 70, its last term, and nothing in the sequence is being left out",
  faded:
    "\"A sequence with a definite end and a last term is called a ___ sequence.\" -> finite",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 8, max: 22, step: 2,
      points: [
        { value: 20, label: "20" },
        { value: 18, label: "18" },
        { value: 16, label: "16" },
        { value: 14, label: "14" },
        { value: 12, label: "12" },
        { value: 10, label: "10 — last term", tone: "result" },
      ],
      caption: "The line stops at 10. There is no landing after it — 10 is the last term, so this sequence is finite.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 68, max: 102, step: 10,
      points: [
        { value: 100, label: "100" },
        { value: 90, label: "90" },
        { value: 80, label: "80" },
        { value: 70, label: "70 — last term", tone: "result" },
      ],
      caption: "As written, the sequence ends at 70 — its last term. A sequence with a last term is finite.",
    } satisfies VisualSpec,
  },
};

export const G3U11L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is this sequence finite or infinite? 25, 20, 15, 10, 5",
    answer: "Finite", accept: ["finite"],
    hints: [
      "Does the list stop, or does it end with dots?",
      "The list ends at 5 - there is no \"…\" after it.",
      "A sequence that stops with a last term is called ___.",
    ],
    wrongFeedback:
      "The list stops at 5 - there are no dots. A sequence that stops has a last term, and that makes it finite.",
  },
  {
    n: 2, type: "short",
    question: "Write the last term of this finite sequence: 35, 30, 25, 20, 15.",
    answer: "15",
    hints: [
      "In a finite sequence, where do you look for the last term?",
      "Read to the very end of the list: 35, 30, 25, 20, … what is written last?",
      "The final number in the list is the last term.",
    ],
    wrongFeedback:
      "In a finite sequence the last term is the final number written. Read all the way to the end of the list.",
  },
  {
    n: 3, type: "mc",
    question: "Which sequence is infinite?",
    choices: ["60, 50, 40, 30", "11, 22, 33, 44", "2, 4, 6, 8, …", "9, 7, 5, 3, 1"], answer: "2, 4, 6, 8, …",
    hints: [
      "Look for the sequence with three dots at the end.",
      "Dots mean the sequence continues forever; the other three choices all stop at a final number.",
      "Only one choice ends with \"…\" instead of a last term.",
    ],
    wrongFeedback:
      "Only one choice ends with three dots instead of a last number. The other three all stop.",
  },
  {
    n: 4, type: "short",
    question: "An elevator passes floors in this order: 8, 7, 6, 5, 4, 3, 2, 1. Is this sequence finite or infinite?",
    answer: "Finite", accept: ["finite"],
    hints: [
      "Does the elevator ride end, or does it go on forever?",
      "The floors stop at 1 - the list has a definite end.",
      "A definite end means the sequence is ___.",
    ],
    wrongFeedback:
      "The floors stop at 1 - the ride ends. A definite end means finite.",
  },
  {
    n: 5, type: "short",
    question: "A rocket countdown goes 10, 9, 8, and keeps counting down to 0. Is the countdown finite or infinite?",
    answer: "Finite", accept: ["finite"],
    hints: [
      "The countdown goes \"to 0\" - what happens when it reaches 0?",
      "At 0 the countdown stops (blast off). A stopping sequence has a last term: 0.",
      "Because it ends at 0, the countdown is ___.",
    ],
    wrongFeedback:
      "The countdown ends at 0 (blast off). Ending at a definite last term makes it finite, even though it takes time to get there.",
  },
  {
    n: 6, type: "short",
    question: "What do the three dots mean in 15, 30, 45, 60, …?",
    answer: "The sequence keeps going - it has no last term (it never ends)",
    accept: ["The sequence keeps going - it has no last term", "It never ends", "It keeps going", "No last term"],
    hints: [
      "What job do the three dots do at the end of a sequence?",
      "The dots stand for terms that are not written - the pattern keeps making more of them.",
      "The dots mean the terms go on and on with no ___ term.",
    ],
    wrongFeedback:
      "The dots are not decoration. They stand for all the terms we did not write, going on forever.",
  },
  {
    n: 7, type: "mc",
    question: "A sequence has a definite end and a last term. It is:",
    choices: ["Infinite", "Finite", "Odd", "Even"], answer: "Finite",
    hints: [
      "Which word was defined as \"has a definite end\"?",
      "Even and odd describe numbers, not whole sequences. Infinite means never ending - the opposite of the description.",
      "\"Definite end and a last term\" matches the definition of ___.",
    ],
    wrongFeedback:
      "\"Definite end and a last term\" is the definition of finite. Odd and even describe single numbers, not sequences.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam writes 2, 4, 6, 8 and says, \"These are ALL the even numbers, and the sequence is finite because I stopped writing.\" Find Sam's mistake.",
    answer: "The even numbers themselves never end - after 8 comes 10, 12, 14, forever. Sam stopped writing, but the sequence does not stop; written properly it is 2, 4, 6, 8, … and it is infinite.",
    accept: ["The even numbers never end; Sam only stopped writing - the sequence is infinite", "infinite"],
    visual: {
      kind: "numberLine",
      min: 0, max: 16, step: 2,
      points: [
        { value: 2, label: "2" },
        { value: 4, label: "4" },
        { value: 6, label: "6" },
        { value: 8, label: "8" },
      ],
      jumps: [{ from: 8, to: 14, hops: 3, label: "keeps going …" }],
      caption: "Sam stopped WRITING at 8, but the even numbers do not stop: 10, 12, 14 keep coming. There is no last landing — the sequence is infinite, written 2, 4, 6, 8, …",
    },
    hints: [
      "Sam stopped WRITING. Did the even numbers themselves stop?",
      "After 8 comes 10, 12, 14 - the evens keep going whether Sam writes them or not; that is why we add \"…\"",
      "The sequence of all even numbers has no last term, so it is ___, no matter where a writer stops.",
    ],
    wrongFeedback:
      "Sam confused his pencil with the pattern. Ask: is there a biggest even number? There is not - so the sequence of even numbers has no last term.",
  },
  {
    n: 9, type: "short",
    question: "A board game track has exactly 24 spaces in a row, numbered 1 to 24. Is the track's number sequence finite or infinite?",
    answer: "Finite", accept: ["finite"],
    hints: [
      "The track has \"exactly 24 spaces\" - can there be a 25th term?",
      "The numbers run from 1 to 24 and then stop; 24 is the last term.",
      "A sequence with a last term is ___.",
    ],
    wrongFeedback:
      "\"Exactly 24\" means 24 is the last space and the last term. Nothing comes after it on the track.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sort and explain. (a) 12, 9, 6, 3  (b) 5, 10, 15, 20, …  For each sequence, say whether it is finite or infinite, and why.",
    answer: "(a) Finite - it has a last term, 3 (b) Infinite - the dots show it keeps going with no last term",
    accept: ["(a) finite (b) infinite", "Finite; infinite", "(a) Finite (b) Infinite"],
    hints: [
      "Judge each sequence separately: does it stop, or does it show dots?",
      "(a) ends at 3 with no dots. (b) ends with \"…\", which means more terms keep coming.",
      "(a) has a last term, so it is finite. (b) has no last term, so it is ___.",
    ],
    wrongFeedback:
      "Judge each one by its ending: (a) stops at a final number with no dots; (b) ends in dots, which means the terms keep coming.",
  },
];

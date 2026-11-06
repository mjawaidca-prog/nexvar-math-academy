// Lesson G3U10 L3 - transcribed from curriculum/content/G3U10-angles.md
import type { PracticeItem } from "../u04";

export const G3U10L3_GOAL =
  "I can compare two angles by superimposing - laying one on top of the other - and if the angles cannot be moved, I can compare each of them to the same third angle.";

export const G3U10L3_VOCAB = [
  { term: "Superimpose", def: "to place one angle exactly on top of another angle to compare them." },
  { term: "Tracing", def: "a copy of an angle, made on clear plastic or thin paper, that can be carried to another angle." },
  { term: "Greater angle", def: "the angle with the wider opening." },
  { term: "Indirect comparison", def: "comparing two angles by comparing each one to the same third angle, instead of to each other." },
];

export const G3U10L3_TEACHING = {
  workedExample:
    "Two angles are drawn on paper. Compare them by superimposing: Step 1: Place one angle on top of the other. Line up the two vertices exactly. Step 2: Line up one arm of each angle so they lie on top of each other. Step 3: Now look at the free arms. Angle B's free arm falls outside Angle A's free arm. Step 4: The angle whose free arm falls outside opens wider - Angle B is greater. (If the free arms match exactly, the angles are equal.) Say it plainly: vertices together, one arm together - then the free arms tell the story. Outside = greater; inside = less; matching = equal.",
  selfExplanation: {
    prompt: "Superimposing works because...",
    choices: [
      "It puts the two openings in the same place, so we can see which one opens wider",
      "It makes the arms longer",
    ],
    answer: "It puts the two openings in the same place, so we can see which one opens wider",
  },
  paired: "Two angles are superimposed. Angle P's free arm falls inside Angle Q's free arm. Which angle is greater? -> Angle Q",
  faded:
    "\"Line up the ___ and one ___. The angle whose free arm falls ___ is the greater angle\" -> vertices; arm; outside",
};

export const G3U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "To superimpose two angles, what do you line up first?",
    answer: "The two vertices, and then one arm of each angle", accept: ["The vertices, then one arm", "Vertices and one arm"],
    hints: [
      "Superimposing starts by putting the angles in the same place. Which point must match first?",
      "With the corner points together, one side of each angle is laid together next.",
      "Name the point first, then the side.",
    ],
    wrongFeedback:
      "Superimposing starts with the corner points: line up the two vertices first, then lay one arm of each angle together.",
  },
  {
    n: 2, type: "short",
    question: "Two angles are superimposed. Angle A's free arm falls inside Angle B's free arm. Which angle is greater?",
    answer: "Angle B", accept: ["B", "Angle B is greater"],
    hints: [
      "The free arms decide. What does falling inside tell you?",
      "Inside means a narrower opening; the other angle opens past it.",
      "The angle that opens wider - whose arm is outside - is greater. Name it.",
    ],
    wrongFeedback:
      "Falling inside means a narrower opening. B's arm falls outside A's, so B opens wider - Angle B is greater.",
  },
  {
    n: 3, type: "mc",
    question: "Two superimposed angles match exactly, arm for arm. The two angles are:",
    choices: ["Different sizes", "Equal", "Both right angles", "Impossible to compare"], answer: "Equal",
    hints: [
      "Matching arms means matching openings.",
      "C claims a special size that superimposing alone cannot tell.",
      "Same opening, same size - pick the word for that.",
    ],
    wrongFeedback:
      "When the arms match exactly, the openings match too. Equal openings are equal angles.",
  },
  {
    n: 4, type: "mc",
    question: "Two angles are drawn in two different books. They cannot be moved or cut out. How can you compare them?",
    choices: [
      "Trace one angle and lay the tracing on the other angle",
      "Compare the lengths of their arms",
      "Guess which one looks greater",
      "Count the arms of each angle",
    ], answer: "Trace one angle and lay the tracing on the other angle",
    hints: [
      "Direct superimposing is impossible here. What can travel between the two books?",
      "A copy of an angle on clear plastic can be carried and laid on each one.",
      "Describe the plan: make a copy, then test both angles against it.",
    ],
    wrongFeedback:
      "The angles cannot travel, so carry a copy: trace one angle and lay the tracing on the other. Arm lengths and guesses tell you nothing about openings.",
  },
  {
    n: 5, type: "short",
    question: "Angle X is greater than a traced angle. Angle Y is less than the same traced angle. Which angle is greater, X or Y?",
    answer: "Angle X", accept: ["X"],
    hints: [
      "Both angles were compared to the same third angle. Where does each one stand next to it?",
      "One is above the third angle, the other below it.",
      "The one above the shared third angle is greater - name it.",
    ],
    wrongFeedback:
      "Both were measured against the same third angle. X stands above it and Y below it, so X is greater than Y.",
  },
  {
    n: 6, type: "short",
    question: "A tracing of Angle P is laid on Angle Q. The tracing's free arm falls outside Q's free arm. Which angle is less?",
    answer: "Angle Q", accept: ["Q"],
    hints: [
      "The tracing carries P's opening. Its arm fell outside - whose opening is narrower?",
      "Outside arm = wider opening; the angle underneath opens less.",
      "Name the angle with the narrower opening.",
    ],
    wrongFeedback:
      "The tracing carries P's opening, and it fell outside Q. Outside means wider, so Q - the one underneath - is the less angle.",
  },
  {
    n: 7, type: "short",
    question: "Sara traces the corner angle of her book on clear plastic. She lays the tracing on the angle of a ramp. The ramp's angle is wider than the tracing. What does Sara know?",
    answer: "The ramp's angle is greater than her book's corner angle", accept: ["The ramp's angle is greater than the book's corner angle", "The ramp's angle is greater", "The ramp angle is greater than the book corner", "Greater than the book's corner angle"],
    hints: [
      "The tracing holds the book corner's opening fixed. What did the ramp do to it?",
      "Wider than the tracing means wider than the book's corner angle.",
      "State the comparison between the ramp and the book corner.",
    ],
    wrongFeedback:
      "The tracing freezes the book corner's opening. The ramp opened wider than that frozen opening, so the ramp's angle is greater than the book's corner angle.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"Angle A is greater than Angle B because A's arms are longer.\" When the angles are superimposed, B's free arm falls outside A's free arm. Find Tom's mistake and say which angle is greater.",
    answer: "Angle B is greater", accept: ["Angle B", "Arm length does not decide an angle - the opening does. Superimposing shows B's opening is wider, so Angle B is greater, even though its arms are shorter."],
    hints: [
      "What does superimposing compare - arm lengths or openings?",
      "The free arm that falls outside marks the wider opening. Whose arm is outside?",
      "Name the greater angle, and say why Tom's reason fails.",
    ],
    wrongFeedback:
      "Arms are just the sides. Lay the angles on top of each other - the OPENING decides, and the arm that falls outside marks the greater angle.",
  },
  {
    n: 9, type: "mc",
    question: "What is the best tool for comparing two angles that are far apart?",
    choices: ["A longer ruler", "A tracing of one of the angles", "A good guess", "Counting the arms"], answer: "A tracing of one of the angles",
    hints: [
      "The tool must carry one angle's opening to the other angle.",
      "A ruler measures lengths, and lengths are not what angles are compared by.",
      "Find the choice that copies an opening and travels.",
    ],
    wrongFeedback:
      "Distance is the problem, and a tracing solves it: it copies an opening and carries it to the far angle. A ruler carries lengths, not openings.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Angle M is less than a folded paper angle. Angle N is greater than the same folded paper angle. Which angle is greater, M or N? How do you know?",
    answer: "Angle N", accept: ["N", "Angle N. Both were compared to the same third angle: N is above it and M is below it, so N is greater than M."],
    hints: [
      "Line the three angles up by their standing next to the paper angle.",
      "One angle beat the third angle; the other lost to it.",
      "The one that beat the shared third angle is greater - name it and give the reason.",
    ],
    wrongFeedback:
      "Both angles were compared to the same third angle. N is greater than that angle and M is less than it, so N is greater than M.",
  },
];

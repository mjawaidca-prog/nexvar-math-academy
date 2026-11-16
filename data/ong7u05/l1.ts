// Lesson ONG7U05 L1 - ON G7 E1.2 "draw top, front, and side views, as
// well as perspective views, of objects and physical spaces, using
// appropriate scales." Thin upgrade on the G5/G6 view skills: the new
// content is how a view CHANGES with viewpoint (hiding, left-right
// reversal from behind, perspective corner views) plus scale.
// Diagram ruling: no 3-D renderer exists, so objects are given as
// numbered top views exactly as in G6 (each number = stack height;
// back row first, front row last), and every asked view quantity is
// fully determined by that grid. Disclosed limitation: perspective
// appearance beyond face-count and hiding (foreshortening, vanishing
// points) cannot be drawn or graded here, so no item depends on it.
import type { PracticeItem } from "../u04";
import type { ONG7U05LessonData } from "./index";

export const ONG7U05L1_GOAL =
  "I can explain and work out how the front, back and side views of an object change when the viewpoint changes, describe a perspective view, and use a scale to size a view drawing.";

export const ONG7U05L1_VOCAB = [
  { term: "Perspective view", def: "a view drawn from a corner position, showing several faces of an object at once - usually the front, one side and the top." },
  { term: "Viewpoint", def: "the place you stand to look at an object. Changing your viewpoint changes what you can see and what is hidden." },
  { term: "Hidden stack", def: "a stack you cannot see from a viewpoint because a taller stack in front of it blocks it, wholly or partly." },
  { term: "Scale", def: "the rule linking a drawing to the real object, like 1 cm on paper = 2 m in real life." },
];

export const ONG7U05L1_TEACHING: ONG7U05LessonData["teaching"] = {
  workedExample:
    "Object K has this numbered top view (each number = stack height; back row first, front row last). Back row: 3, 1. Front row: 1, 2. From the FRONT, the left column is max(3, 1) = 3 tall and the right column is max(1, 2) = 2 tall. Now walk around to the BACK. The heights do not change, but left and right swap places in your view: the column on YOUR left is now the object's right file, 2 tall, and the column on your right is the object's left file, 3 tall. Also notice hiding: from the front, the back-left stack of 3 stands behind a front-left stack of 1, so 3 - 1 = 2 of its cubes show above the front stack. A perspective view from a front corner would show the front, one side and the top all at once - that is what makes it look solid, unlike the flat front view.",
  selfExplanation: {
    prompt: "Why do the columns swap left-right when you view Object K from the back instead of the front?",
    choices: [
      "Because the object turns around by itself while you are walking, so it ends up facing the other way",
      "Because back views are always drawn backwards by mistake, and nobody has ever fixed the drawing rule",
      "Because you have walked to the opposite side, so the object's left side is now on your right",
    ],
    answer: "Because you have walked to the opposite side, so the object's left side is now on your right",
  },
  paired:
    "Object K: back row 3, 1; front row 1, 2. From the front, how many cubes of the back-right stack (height 1) can you see above the front-right stack (height 2)? -> None of it - the taller front stack (2) completely hides the shorter back stack (1) from the front.",
  faded:
    "A scale drawing uses 1 cm = 2 m. A real wall is 8 m tall, so in the drawing it is ___ cm tall. -> 4",
};

export const ONG7U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You stand at a corner of a cube building, slightly above it, and draw a perspective view. How many faces of the building can your drawing show at once?",
    choices: ["Only 1 face", "3 faces: the front, one side and the top", "All 6 faces"],
    answer: "3 faces: the front, one side and the top",
    hints: [
      "From a corner you are in front of one face and beside another, and slightly above.",
      "You can never see the back or the bottom from outside.",
      "Front, one side and top: 3 faces.",
    ],
    wrongFeedback:
      "A corner viewpoint shows the front, the side facing you and, from slightly above, the top - 3 faces. The back, the far side and the bottom stay hidden no matter where you stand outside the building.",
  },
  {
    n: 2, type: "short",
    question: "Object K has this numbered top view (each number = stack height; back row first, front row last). Back row: 3, 1. Front row: 1, 2. How many squares tall is the tallest column of Object K's front view?",
    answer: "3 squares", accept: ["3", "three squares", "three"],
    hints: [
      "Front-view columns are file maximums: left file max(3, 1), right file max(1, 2).",
      "Left column is 3, right column is 2.",
      "The tallest front-view column is 3 squares.",
    ],
    wrongFeedback:
      "Front-view column heights are max(3, 1) = 3 on the left and max(1, 2) = 2 on the right. The tallest is 3 squares.",
  },
  {
    n: 3, type: "short",
    question: "Object K: back row 3, 1; front row 1, 2 (back row first). You walk around and view Object K from the BACK. In your back view, how many squares tall is the column on YOUR left?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: [
      "From behind, your left lines up with the object's RIGHT file.",
      "The object's right file has heights 1 (back) and 2 (front); its view height is the maximum.",
      "Max(1, 2) = 2 squares on your left.",
    ],
    wrongFeedback:
      "Viewing from behind swaps left and right: your left column is the object's right file, whose height is max(1, 2) = 2 squares.",
  },
  {
    n: 4, type: "mc",
    question: "A short stack stands directly behind a taller stack, in the same file. From the front, what do you see of the short stack?",
    choices: [
      "All of it, drawn smaller",
      "Nothing - the taller stack in front hides it completely",
      "Only its bottom cube",
    ],
    answer: "Nothing - the taller stack in front hides it completely",
    hints: [
      "Views are flat: whatever is in front blocks what is directly behind it.",
      "The short stack is shorter, so none of it rises above the tall stack.",
      "It is completely hidden from the front.",
    ],
    wrongFeedback:
      "In a flat front view, a taller stack hides everything directly behind it up to its own height. The short stack never rises above it, so none of the short stack is visible from the front.",
  },
  {
    n: 5, type: "short",
    question: "A scale drawing of a community centre in Mississauga uses the scale 1 cm = 2 m. The real building is 10 m tall. How many centimetres tall is the building in the drawing?",
    answer: "5 cm", accept: ["5", "five cm", "five centimetres"],
    hints: [
      "Every 2 m of real height becomes 1 cm on paper.",
      "Divide the real height by 2.",
      "10 / 2 = 5 cm.",
    ],
    wrongFeedback:
      "With scale 1 cm = 2 m, drawing height = real height / 2 = 10 / 2 = 5 cm.",
  },
  {
    n: 6, type: "mc",
    question: "How is a perspective view of a house different from its front view?",
    choices: [
      "The perspective view also shows one side (and usually the top), so the house looks solid",
      "The perspective view is always drawn to a bigger scale",
      "The perspective view shows the inside of the house",
    ],
    answer: "The perspective view also shows one side (and usually the top), so the house looks solid",
    hints: [
      "A front view is flat: one face only.",
      "A perspective view is drawn from a corner, not straight on.",
      "From a corner you see extra faces - that is the difference.",
    ],
    wrongFeedback:
      "The front view shows one flat face. A perspective view is drawn from a corner viewpoint, so it shows the front plus one side and usually the top, which makes the object look three-dimensional. Scale is a separate choice, and no outside view shows the inside.",
  },
  {
    n: 7, type: "short",
    question: "Object K: back row 3, 1; front row 1, 2 (back row first). How many squares are in the side view of Object K taken from its right side?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: [
      "Side-view columns are the top view's rows, each as tall as that row's tallest stack.",
      "Back row tallest: max(3, 1) = 3. Front row tallest: max(1, 2) = 2.",
      "3 + 2 = 5 squares.",
    ],
    wrongFeedback:
      "From the side, each column's height is a row maximum: back row max(3, 1) = 3 and front row max(1, 2) = 2. The side view has 3 + 2 = 5 squares.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Object K: back row 3, 1; front row 1, 2 (back row first). True or false: viewed from the BACK, Object K's tallest column appears on your RIGHT side of the view.",
    choices: ["True", "False"],
    answer: "True",
    hints: [
      "The tallest stack (3) is in the object's left file.",
      "From behind, the object's left appears on your right.",
      "So the 3-tall column appears on your right: true.",
    ],
    wrongFeedback:
      "The 3-high stack is in the object's left file (max(3, 1) = 3). Walking to the back swaps left and right in your view, so that tallest column appears on your right. The statement is true.",
  },
  {
    n: 9, type: "short",
    question: "Object K: back row 3, 1; front row 1, 2 (back row first). From the front, the back-left stack of 3 has the front-left stack of 1 standing in front of it. How many cubes of the back-left stack can you see above the front-left stack?",
    answer: "2 cubes", accept: ["2", "two cubes", "two"],
    hints: [
      "The front stack hides the back stack up to the front stack's height.",
      "Back stack 3, hidden up to height 1.",
      "3 - 1 = 2 cubes show above.",
    ],
    wrongFeedback:
      "The front-left stack (height 1) hides the bottom cube of the back-left stack. The back stack is 3 tall, so 3 - 1 = 2 of its cubes show above the front stack.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Object K: back row 3, 1; front row 1, 2 (back row first). (a) How many cubes does Object K have in total? (b) How many squares are in its side view taken from its LEFT side?",
    answer: "(a) 7 cubes (b) 5 squares",
    accept: ["7; 5", "(a) 7 (b) 5", "7 cubes and 5 squares"],
    hints: [
      "(a) Add all four stack heights. (b) Side-view columns are row maximums, the same from either side.",
      "(a) 3 + 1 + 1 + 2. (b) Back row max is 3, front row max is 2.",
      "(a) 7 cubes. (b) 3 + 2 = 5 squares.",
    ],
    wrongFeedback:
      "Part (a): total cubes = 3 + 1 + 1 + 2 = 7. Part (b): a side view's columns are the row maximums - back row max(3, 1) = 3, front row max(1, 2) = 2 - so the left side view also has 3 + 2 = 5 squares (only the left-right order differs from the right side view).",
  },
];

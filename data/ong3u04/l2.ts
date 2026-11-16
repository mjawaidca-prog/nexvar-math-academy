// Lesson ONG3U04 L2 - ON G3 E2.3 "use non-standard units appropriately
// to estimate, measure, and compare capacity, and explain the effect
// that overfilling or underfilling, and gaps between units, have on
// accuracy." Effects graded: overfilled units carry more, so the count
// comes out too small; underfilled units carry less, so the count comes
// out too big; gaps leave empty space, so fewer units fit and the count
// comes out too small.
import type { PracticeItem } from "../u04";
import type { ONG3U04LessonData } from "./index";

export const ONG3U04L2_GOAL =
  "I can estimate, measure and compare capacity with non-standard units, and explain how overfilling, underfilling and gaps between units change the count.";

export const ONG3U04L2_VOCAB = [
  { term: "Capacity", def: "how much a container can hold." },
  { term: "Level unit", def: "a unit filled exactly to the top, not heaped above it and not partly empty. Fair measuring uses level units." },
  { term: "Overfill / underfill", def: "overfilling heaps a unit above the top so it carries too much; underfilling leaves a unit partly empty so it carries too little." },
  { term: "Gap", def: "empty space left between units, for example between round marbles packed in a box." },
];

export const ONG3U04L2_TEACHING: ONG3U04LessonData["teaching"] = {
  workedExample:
    "A jug in a Guelph classroom is measured with cups. Rule 1: use the SAME cup every time. Rule 2: fill the cup LEVEL each time - not heaped, not half empty. Filled carefully, the jug holds exactly 8 level cups. Now watch the errors. If each cup is heaped (overfilled), each cup carries MORE water, so fewer cups fill the jug - the count comes out too SMALL, maybe 6. If each cup is only half filled (underfilled), each cup carries LESS, so more cups are needed - the count comes out too BIG, maybe 15. Level units are what make the count true.",
  selfExplanation: {
    prompt: "Why does overfilling the cup make the count too small instead of too big?",
    choices: [
      "Heaped cups spill on the way to the jug, so some of the water is lost before it is poured in",
      "Heaped cups are heavier to lift, so people pour more slowly and use fewer of them",
      "Each heaped cup carries more water, so fewer cups are needed to fill the jug",
    ],
    answer: "Each heaped cup carries more water, so fewer cups are needed to fill the jug",
  },
  paired:
    "A bucket holds 10 level scoops of sand. Tara measures it with underfilled scoops and counts 14 scoops. Is her count too big or too small? -> Too big - each underfilled scoop carries less sand, so she needs more scoops than the true 10.",
  faded:
    "A box is packed with big round marbles to measure its capacity. The marbles leave gaps of empty space, so the marble count comes out ___ than the true fill. -> smaller (too small)",
};

export const ONG3U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the capacity of a container tell you?",
    choices: [
      "How much the container can hold",
      "How tall the container is",
      "How heavy the empty container is",
    ],
    answer: "How much the container can hold",
    hints: [
      "Think of filling a jug with water until it is full.",
      "Capacity is about the space inside the container.",
      "Capacity tells how much the container can hold.",
    ],
    wrongFeedback:
      "Capacity is the amount a container can hold when filled - like the water that fills a jug. Height and the weight of the empty container are different measurements.",
  },
  {
    n: 2, type: "short",
    question: "A bottle holds 6 level cups of water. A jug holds 10 level cups of water, using the same cup. How many more cups does the jug hold than the bottle?",
    answer: "4 cups", accept: ["4", "four cups", "four"],
    hints: [
      "Same unit (level cups), so compare the counts directly.",
      "Jug 10 cups, bottle 6 cups. Subtract.",
      "10 - 6 = 4 cups.",
    ],
    wrongFeedback:
      "Both were measured in the same level cups, so subtract the counts: 10 - 6 = 4. The jug holds 4 more cups than the bottle.",
  },
  {
    n: 3, type: "mc",
    question: "A fish tank is measured first in cups and then in buckets. Which unit gives the smaller count, and why?",
    choices: [
      "Buckets, because each bucket holds more, so fewer are needed",
      "Cups, because cups are smaller",
      "Both counts must be the same",
    ],
    answer: "Buckets, because each bucket holds more, so fewer are needed",
    hints: [
      "The tank does not change - only the unit changes.",
      "A bigger unit fills the tank in fewer goes.",
      "Bigger unit, smaller count: buckets.",
    ],
    wrongFeedback:
      "The tank's capacity stays the same. Each bucket carries much more than each cup, so it takes fewer buckets to fill the tank: the bucket count is smaller. Bigger unit, smaller count.",
  },
  {
    n: 4, type: "short",
    question: "Sam measures a pot with heaped, overfilled cups and counts 5 cups. With level cups, the pot really holds 8 cups. Did overfilling make Sam's count too big or too small?",
    answer: "Too small", accept: ["too small", "smaller"],
    hints: [
      "Each heaped cup carries more than a level cup.",
      "If each cup carries more, do you need more cups or fewer cups to fill the pot?",
      "Fewer cups needed, so the count 5 is too small.",
    ],
    wrongFeedback:
      "A heaped cup carries more water than a level cup, so fewer cups fill the pot. Sam's count of 5 is less than the true 8: overfilling made the count too small.",
  },
  {
    n: 5, type: "mc",
    question: "What happens to the count when you measure a container with underfilled units?",
    choices: [
      "The count comes out too big, because each unit carries less, so more units are needed",
      "The count comes out too small, because the container shrinks",
      "The count stays exactly right",
    ],
    answer: "The count comes out too big, because each unit carries less, so more units are needed",
    hints: [
      "An underfilled scoop carries less than a level scoop.",
      "Carrying less each time means more trips to fill the same container.",
      "More units needed means a count that is too big.",
    ],
    wrongFeedback:
      "Each underfilled unit carries less than a level unit, so you need extra units to fill the container. The count ends up bigger than the true level-unit count: it comes out too big.",
  },
  {
    n: 6, type: "short",
    question: "A box is filled with big round marbles to measure its capacity. The marbles leave gaps of empty space between them, so not all of the box's space is really filled. Will the marble count be bigger or smaller than a measure that fills all the space?",
    answer: "Smaller", accept: ["smaller", "too small"],
    hints: [
      "Gaps are space the marbles do not fill.",
      "Because of the gaps, do more marbles fit, or fewer?",
      "Fewer marbles fit in the box, so the count is smaller.",
    ],
    wrongFeedback:
      "The gaps waste space inside the box, so fewer marbles fit than if the space were completely filled. The marble count comes out smaller than a full-space measure - gaps make the measurement inaccurate.",
  },
  {
    n: 7, type: "mc",
    question: "Which unit is the most appropriate for measuring the capacity of a bathtub?",
    choices: ["A bucket", "A teaspoon", "A thimble"],
    answer: "A bucket",
    hints: [
      "A bathtub holds a very large amount of water.",
      "A good unit is big enough that the count stays sensible.",
      "Teaspoons and thimbles would take thousands of counts. A bucket fits the job.",
    ],
    wrongFeedback:
      "Choose a unit that suits the size of the container. A bathtub holds a huge amount, so a bucket gives a sensible count. A teaspoon or thimble would need thousands of units and the count would be useless.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false: if you measure the same jug twice - once with level cups and once with heaped, overfilled cups - you should get the same count both times.",
    choices: ["True", "False"],
    answer: "False",
    hints: [
      "Heaped cups carry more than level cups.",
      "Carrying more each time changes how many cups fill the jug.",
      "Different fills give different counts: false.",
    ],
    wrongFeedback:
      "Heaped cups carry more water than level cups, so fewer heaped cups fill the jug. The two counts will be different - the statement is false. Only level units give the true count.",
  },
  {
    n: 9, type: "short",
    question: "Pail X holds 9 level cups. Pail Y holds 14 level cups, using the same cup. How many more cups does pail Y hold than pail X?",
    answer: "5 cups", accept: ["5", "five cups", "five"],
    hints: [
      "Same unit, so compare the counts.",
      "14 cups against 9 cups. Subtract.",
      "14 - 9 = 5 cups.",
    ],
    wrongFeedback:
      "Both pails were measured in the same level cups, so subtract: 14 - 9 = 5. Pail Y holds 5 more cups than pail X.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Lee measures a jug with underfilled cups and counts 12 cups. With level cups the jug holds 9 cups. Is Lee's count too big or too small? (b) By how many cups is Lee's count off?",
    answer: "(a) Too big (b) 3 cups",
    accept: ["too big; 3 cups", "(a) Too big (b) 3", "Too big and 3 cups"],
    hints: [
      "(a) Underfilled cups carry less, so more of them are needed.",
      "(a) More cups than the true count means too big. (b) Compare 12 with 9.",
      "(a) Too big. (b) 12 - 9 = 3 cups.",
    ],
    wrongFeedback:
      "Part (a): each underfilled cup carries less than a level cup, so Lee needed extra cups - the count of 12 is too big. Part (b): 12 - 9 = 3, so the count is off by 3 cups.",
  },
];

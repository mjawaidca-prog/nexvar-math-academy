// Lesson G7U07 L4 - transcribed from curriculum/content/G7U07-L4-constructing-circles.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L4_GOAL =
  "I can construct a circle with a compass: the opening equals the radius.";

export const G7U07L4_VOCAB = [
  { term: "Compass", def: "the drawing tool with a sharp point and a pencil leg; the point stays fixed at the centre while the pencil leg swings around it." },
  { term: "Compass opening (setting)", def: "the distance between the compass point and the pencil tip. For drawing a circle, the opening is set to the RADIUS." },
  { term: "Construction", def: "a drawing made with compass and straightedge following exact steps, so lengths are built in, not eyeballed." },
  { term: "Concentric circles", def: "two or more circles that share the same centre but have different radii." },
];

export const G7U07L4_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "Construct a circle with radius 4 cm. Step 1: Mark the centre point O on the paper. Step 2: Set the compass opening to 4 cm: place the compass point at 0 on a ruler and open the pencil leg until the tip reaches the 4 cm mark. The opening IS the radius - every point the pencil draws will be exactly 4 cm from O. Step 3: Plant the compass point on O. Do not change the opening. Step 4: Swing the pencil leg in one full turn around O, keeping the point fixed and the opening unchanged. The pencil traces the circle of radius 4 cm. If the opening slips, the \"circle\" is wrong.",
  selfExplanation: {
    prompt: "The compass opening must be set to the radius because...",
    choices: [
      "Every point on the circle is exactly one radius away from the centre",
      "The radius is the longest part of a circle",
    ],
    answer: "Every point on the circle is exactly one radius away from the centre",
  },
  paired: "To construct a circle with radius 6 cm, what compass opening do you set? -> 6 cm",
  faded:
    "\"Construct radius 3 cm: 1) mark the centre; 2) set the opening to ___ cm; 3) plant the point on the centre; 4) ___.\" -> 3 cm; swing the pencil leg in one full turn without changing the opening",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 4 cm" },
      caption: "The compass opening IS this radius — every point the pencil draws sits exactly 4 cm from O.",
    },
  },
};

export const G7U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You will construct a circle with radius 5 cm. To what length do you set the compass opening?",
    answer: "5 cm", accept: ["5"],
    hints: [
      "The opening equals which part of the circle?",
      "The pencil must stay exactly one radius from the centre the whole way around.",
      "Opening = radius = 5 cm.",
    ],
    wrongFeedback:
      "The compass opening IS the radius: the pencil stays exactly one radius from the centre all the way around. For a radius of 5 cm, set the opening to 5 cm.",
  },
  {
    n: 2, type: "mc",
    question: "What is the FIRST step in constructing a circle with a given radius?",
    choices: [
      "Swing the compass in a full turn",
      "Mark the centre point",
      "Draw the diameter",
      "Measure the circumference of the finished circle",
    ],
    answer: "Mark the centre point",
    hints: [
      "Before anything can be drawn, what two preparations are needed?",
      "The circle needs a centre to turn around and an opening fixed at the radius - everything else comes after.",
      "Mark the centre and set the opening first - the second choice.",
    ],
    wrongFeedback:
      "Nothing can be drawn until there is a centre to turn around: mark the centre point first. Setting the opening, planting the point and swinging the turn all come after.",
  },
  {
    n: 3, type: "short",
    question: "You will construct a circle with diameter 8 cm. To what length do you set the compass opening?",
    answer: "4 cm", accept: ["4"],
    hints: [
      "The opening equals the radius - but you were given the diameter. What step comes first?",
      "Halve the diameter: 8 / 2 = 4.",
      "Opening = 4 cm.",
    ],
    wrongFeedback:
      "The opening equals the RADIUS, so halve the diameter first: 8 / 2 = 4 cm. An opening set to 8 cm would draw a circle of diameter 16 cm - the diameter-as-opening error.",
  },
  {
    n: 4, type: "mc",
    question: "You have set the compass opening and planted the point on the centre mark. What do you do NEXT?",
    choices: [
      "Lift the point and move it to a new centre",
      "Swing the pencil leg in one full turn, keeping the point fixed and the opening unchanged",
      "Change the opening to check the size",
      "Measure the circle with a ruler",
    ],
    answer: "Swing the pencil leg in one full turn, keeping the point fixed and the opening unchanged",
    hints: [
      "The setup is done - what action actually draws the circle?",
      "The point stays planted; the pencil leg travels once around it. Moving the point or changing the opening would break the circle.",
      "One full turn, point fixed, opening unchanged - the second choice.",
    ],
    wrongFeedback:
      "With the point planted and the opening set, the drawing move is one full swing of the pencil leg - point fixed, opening unchanged. Lifting or moving the point mid-turn breaks the circle.",
  },
  {
    n: 5, type: "short",
    question:
      "An artist constructs two concentric circles with the same centre: first radius 3 cm, then radius 6 cm. What is the diameter of the larger circle?",
    answer: "12 cm", accept: ["12"],
    hints: [
      "Concentric just means same centre - the larger circle is an ordinary circle with radius 6. What is its diameter?",
      "d = 2 x r.",
      "d = 2 x 6 = 12 cm. (The compass had to be RE-SET from 3 cm to 6 cm between the two circles.)",
    ],
    wrongFeedback:
      "Concentric circles are ordinary circles that share a centre: the larger one has radius 6 cm, so its diameter is 2 x 6 = 12 cm.",
  },
  {
    n: 6, type: "short",
    question:
      "A student constructs a circle that is supposed to have radius 7 cm. Afterwards, measuring straight across the circle through its centre gives 13 cm. What SHOULD that measurement have been?",
    answer: "14 cm",
    accept: ["14", "14 cm"],
    hints: [
      "What SHOULD the across-through-the-centre measurement be for r = 7?",
      "d = 2 x 7 = 14 cm. The measured 13 cm disagrees.",
      "Incorrect: expected 14 cm, got 13 cm; the opening was 13 / 2 = 6.5 cm, not 7 cm.",
    ],
    wrongFeedback:
      "The line straight across through the centre is the diameter, and the diameter is double the radius: 2 x 7 = 14 cm. A measurement of 13 cm means the circle was not drawn with a 7 cm radius - the opening was set, or slipped, short.",
  },
  {
    n: 7, type: "mc",
    question: "While you swing the compass, the sharp point must stay on:",
    choices: ["The circumference", "The centre mark", "A point on the diameter", "One end of the diameter"],
    answer: "The centre mark",
    hints: [
      "The pencil draws points that are all the same distance from WHAT fixed point?",
      "Every point on a circle is one radius from the centre - the point of the compass IS the centre during the turn.",
      "The centre mark - the second choice.",
    ],
    wrongFeedback:
      "Every point the pencil draws sits one radius from the compass point, so the point must stay on the centre mark for the whole turn. Anywhere else, the distances would vary and the curve would not be a circle.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya must construct a circle with diameter 10 cm. She sets her compass opening to 10 cm and draws the circle. Find Priya's mistake and state the diameter of the circle she actually drew.",
    answer:
      "Priya set the opening to the DIAMETER. The opening must equal the radius: 10 / 2 = 5 cm. With a 10 cm opening she drew a circle of radius 10 cm, whose diameter is 20 cm - double the size asked for.",
    accept: ["She used the diameter as the opening; her circle has diameter 20 cm", "20 cm"],
    hints: [
      "What length does the compass opening control - radius or diameter?",
      "The opening is the distance from centre to pencil: the radius. She needed r = 5 cm.",
      "Mistake: opening = diameter. Correct opening 5 cm; her circle has d = 2 x 10 = 20 cm.",
    ],
    wrongFeedback:
      "The compass opening is the distance from the centre to the pencil - that is the RADIUS. Given a diameter, halve it first, then set the opening. An opening set to the diameter builds a circle twice too big.",
  },
  {
    n: 9, type: "short",
    question:
      "Samira constructs a circle with radius 2.5 cm for a card design. (a) What compass opening does she use? (b) How long is the diameter of the circle she draws?",
    answer: "(a) 2.5 cm (b) 5 cm",
    accept: ["2.5 cm; 5 cm", "(a) 2.5 cm. (b) 5 cm"],
    hints: [
      "Part (a): the opening equals which measure, exactly as given?",
      "Opening = radius = 2.5 cm. Part (b): diameter = double the radius.",
      "(a) 2.5 cm; (b) 2 x 2.5 = 5 cm.",
    ],
    wrongFeedback:
      "(a) The opening equals the radius exactly as given: 2.5 cm. (b) The diameter is double the radius: 2 x 2.5 = 5 cm.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - full step sequence",
    question: "Which sequence correctly constructs a circle with radius 6 cm?",
    choices: [
      "1) Set the compass opening to 6 cm using a ruler. 2) Swing the compass in one full turn. 3) Mark the centre point where the point landed.",
      "1) Mark the centre point. 2) Set the compass opening to 6 cm using a ruler. 3) Plant the point on the centre. 4) Swing one full turn.",
      "1) Mark the centre point. 2) Set the compass opening to 12 cm using a ruler. 3) Plant the point on the centre. 4) Swing one full turn.",
      "1) Mark the centre point. 2) Set the compass opening to 3 cm using a ruler. 3) Plant the point on the centre. 4) Swing one full turn.",
    ],
    answer:
      "1) Mark the centre point. 2) Set the compass opening to 6 cm using a ruler. 3) Plant the point on the centre. 4) Swing one full turn.",
    hints: [
      "Check the opening in each sequence first: it must equal the radius, 6 cm - which options survive?",
      "The third option opens to 12 (the diameter - Priya's error); the fourth opens to 3 and centres the turn wrongly; the first draws before there is a centre or a set opening.",
      "Only the second has centre first, opening = radius = 6 cm, point planted, one steady turn.",
    ],
    wrongFeedback:
      "Check a sequence in order. The centre must be marked BEFORE anything is planted or swung, and the opening must equal the radius - 6 cm, not 12 (the diameter) and not 3 (half). Only one sequence has centre first, opening = radius, point planted, then one full turn.",
  },
];

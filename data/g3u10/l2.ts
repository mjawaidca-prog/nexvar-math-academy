// Lesson G3U10 L2 - transcribed from curriculum/content/G3U10-angles.md
import type { PracticeItem } from "../u04";

export const G3U10L2_GOAL =
  "I can name the parts of an angle - two arms that meet at a vertex - and I can describe an angle as a turn: one arm stays still while the other rotates around the vertex.";

export const G3U10L2_VOCAB = [
  { term: "Arm", def: "one of the two lines that form an angle. Arms can be line segments or rays." },
  { term: "Vertex", def: "the point where the two arms of an angle meet." },
  { term: "Rotation", def: "a turn around a point. An angle can be the amount of rotation of one arm around the vertex." },
  { term: "Hinge", def: "a joint that lets one part turn around a fixed point, like the hinge of a door. A hinge works like a vertex." },
];

export const G3U10L2_TEACHING = {
  workedExample:
    "Two sticks are joined at one end by a pin. Step 1: The two sticks are the arms of the angle. Step 2: The pin end - the one point where both arms meet - is the vertex. Step 3: The opening between the sticks is the angle itself. The vertex is just the meeting point; the arms are just the sides. The angle is the OPENING. Say it plainly: arms make the sides, the vertex is the corner point, and the angle is the opening between the arms.",
  selfExplanation: {
    prompt: "The vertex of an angle is...",
    choices: [
      "The point where the two arms meet",
      "The whole angle",
    ],
    answer: "The point where the two arms meet",
  },
  paired: "A gate hangs from a post. The gate turns on the post. Which part works like the vertex? -> The post (the fixed point the gate turns around)",
  faded:
    "\"Two arms meet at a ___. The opening between the arms is the ___\" -> vertex; angle",
};

export const G3U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the point where the two arms of an angle meet called?",
    answer: "The vertex", accept: ["Vertex", "vertex"],
    hints: [
      "Picture the two pinned sticks. What was the pin end named?",
      "It is the one point both arms share.",
      "Name the meeting point.",
    ],
    wrongFeedback:
      "The meeting point of the two arms is the vertex. The arms are the sides; the opening between them is the angle.",
  },
  {
    n: 2, type: "short",
    question: "What are the two lines that form an angle called?",
    answer: "Arms", accept: ["arms", "The arms"],
    hints: [
      "An angle has two sides and one meeting point. Which word names the sides?",
      "The sticks in the worked example played this part.",
      "Name the two lines.",
    ],
    wrongFeedback:
      "The two lines that form an angle are its arms. The point where they meet is the vertex - a different part.",
  },
  {
    n: 3, type: "mc",
    question: "A door turns on its hinge and opens wider and wider. What happens to the angle between the door and its frame?",
    choices: ["It gets smaller", "It stays the same", "It gets greater", "It disappears"], answer: "It gets greater",
    hints: [
      "As the door rotates, what happens to the opening?",
      "A turning arm that moves farther makes a wider opening.",
      "Pick the choice that matches a growing opening.",
    ],
    wrongFeedback:
      "As the door rotates on its hinge, the opening between door and frame grows. A wider opening is a greater angle.",
  },
  {
    n: 4, type: "short",
    question: "A dancer turns halfway around. A second dancer turns all the way around. Who made the greater turn?",
    answer: "The second dancer", accept: ["The dancer who turned all the way around", "The second dancer (a full turn is more turning than a half turn)"],
    hints: [
      "Turning is rotation about a point. Compare the two amounts of turn.",
      "Halfway around against all the way around.",
      "The dancer who rotated more made the greater turn - name who.",
    ],
    wrongFeedback:
      "More turning makes the greater turn. All the way around is a full turn - more than halfway around.",
  },
  {
    n: 5, type: "short",
    question: "One arm of an angle stays still. The other arm turns only a tiny bit. Is the angle small or great?",
    answer: "Small", accept: ["small", "A small angle"],
    hints: [
      "The angle grows with the turn. How big was this turn?",
      "A tiny turn leaves a narrow opening.",
      "Name the size of an angle made by a tiny turn.",
    ],
    wrongFeedback:
      "The angle grows with the turn. A tiny turn leaves only a narrow opening: a small angle.",
  },
  {
    n: 6, type: "short",
    question: "A book is being opened. Which part stays in one place and works like the vertex: the spine, or the free edge of the cover?",
    answer: "The spine", accept: ["Spine", "spine"],
    hints: [
      "The vertex is the fixed point everything turns around. Which part of the book does not travel?",
      "The cover swings; the spine holds the turn.",
      "Name the part that stays in one place.",
    ],
    wrongFeedback:
      "The vertex is the part that stays fixed while the rest turns. The book's spine holds still; the cover's free edge travels.",
  },
  {
    n: 7, type: "short",
    question: "A windmill blade points up. It turns until it points down. A second blade turns from pointing up until it points to the side. Which blade turned more?",
    answer: "The first blade", accept: ["The blade that points down", "The first blade (pointing down is a half turn)"],
    hints: [
      "Both blades start pointing up. Compare where each one stops.",
      "Down is halfway around; sideways is less far.",
      "The blade that rotated farther turned more - say which.",
    ],
    wrongFeedback:
      "Up to down is a half turn - halfway around. Up to the side is a quarter turn, so the first blade turned more.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay says: \"The vertex is the whole angle.\" Why is Jay wrong?",
    choices: ["The vertex is only the point where the two arms meet - the angle is the opening between the arms", "Jay is right - the vertex is the whole angle", "The vertex is the longer of the two arms"], answer: "The vertex is only the point where the two arms meet - the angle is the opening between the arms",
    hints: [
      "What is at the vertex - a point, or an opening?",
      "An angle needs two arms AND the opening between them.",
      "Say what the vertex is, and what the angle is instead.",
    ],
    wrongFeedback:
      "The vertex is one point - where the arms meet. The angle is the opening between the arms, not the point.",
  },
  {
    n: 9, type: "mc",
    question: "Which is the GREATER turn?",
    choices: ["A door opening a crack", "A merry-go-round turning all the way around once", "A book opening a little", "A key turning a tiny bit"], answer: "A merry-go-round turning all the way around once",
    hints: [
      "Greater turn means more rotation.",
      "A, C, and D are all small turns.",
      "Find the choice that turns the full way around.",
    ],
    wrongFeedback:
      "Compare the amounts of turn. A full turn all the way around is more rotation than a crack, a little opening, or a tiny key turn.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A gate makes an angle as it opens. The gate's hinge is the ___ of the angle, and the moving edge of the gate is an ___.",
    answer: "Vertex; arm", accept: ["vertex; arm", "Vertex, arm", "vertex and arm"],
    hints: [
      "The hinge is the fixed point the gate turns around. What is a fixed meeting point called?",
      "The moving edge is one of the two lines forming the angle.",
      "Fill in the two part names: the point first, then the line.",
    ],
    wrongFeedback:
      "The hinge is the fixed point the gate turns around - that point is the vertex. The moving edge is one of the two lines that form the angle: an arm.",
  },
];

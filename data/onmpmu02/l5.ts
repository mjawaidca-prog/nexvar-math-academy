// Lesson ONMPMU02 L5 - ON MPM2D A4.1 + A4.2: determine the zeros and the
// maximum or minimum value of a quadratic relation from its graph or its
// equation, and solve problems from realistic quadratic situations.
import type { PracticeItem } from "../u04";
import type { ONMPMU02LessonData } from "./index";

export const ONMPMU02L5_GOAL =
  "I can find the zeros and the maximum or minimum value of a quadratic relation from its equation, and I can use them to answer questions about real situations such as projectile height and maximum area or revenue.";

export const ONMPMU02L5_VOCAB = [
  { term: "Zeros in context", def: "in a height-versus-time model, the positive zero is when the object hits the ground; in an area model, the zeros are the widths where the area shrinks to nothing." },
  { term: "Vertex in context", def: "the vertex answers the optimization question: its x-value is WHEN or at WHAT INPUT the best value happens, and its y-value is that maximum or minimum value." },
  { term: "Time of maximum height", def: "for h = at^2 + bt + c with a < 0, the maximum height occurs at t = -b/(2a), midway between the zeros." },
];

export const ONMPMU02L5_TEACHING: ONMPMU02LessonData["teaching"] = {
  workedExample:
    "A ball thrown in Hamilton has height h = -5t^2 + 30t, with h in metres and t in seconds. Maximum height: the vertex is at t = -b/(2a) = -30/(2 x -5) = 3 s, and h(3) = -5(9) + 30(3) = -45 + 90 = 45 m. So the ball peaks at 45 m after 3 s. Hitting the ground: set h = 0: -5t^2 + 30t = -5t(t - 6) = 0, so t = 0 (the throw) or t = 6 - the ball lands after 6 s. Notice the peak time, 3 s, is exactly midway between the zeros 0 and 6 - the axis of symmetry at work. The method works because every question about the situation is a question about the parabola: 'highest' means vertex, 'hits the ground' means zero.",
  selfExplanation: {
    prompt: "Why is the time of maximum height exactly halfway between the two zeros of h = -5t^2 + 30t?",
    choices: [
      "Because the ball spends exactly half of its flight going up and half coming down, purely by coincidence",
      "The vertex lies on the axis of symmetry, which always sits midway between the zeros of the relation",
      "Because 30 divided by 2 is used in both calculations by accident",
    ],
    answer: "The vertex lies on the axis of symmetry, which always sits midway between the zeros of the relation",
  },
  paired:
    "A rocket has height h = -5t^2 + 40t metres. Vertex time: t = -40/(2 x -5) = 4 s. Maximum height: h(4) = -5(16) + 40(4) = -80 + 160 = 80 m -> peaks at 80 m after 4 s (and lands at t = 8 s)",
  faded:
    "A diver's height is h = -2t^2 + 12t metres. The maximum height occurs at t = ___ s and equals ___ m -> 3; 18",
};

export const ONMPMU02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ball has height h = -5t^2 + 20t metres after t seconds. What is its maximum height?",
    answer: "20 m", accept: ["20", "20 metres"],
    hints: [
      "The maximum is at the vertex: t = -b/(2a) = -20/(2 x -5).",
      "t = 2 s. Now evaluate h(2).",
      "h(2) = -5(4) + 20(2) = -20 + 40 = 20 m.",
    ],
    wrongFeedback:
      "The vertex is at t = 2 s, and h(2) = -5(2)^2 + 20(2) = -20 + 40 = 20 m. The maximum height is 20 m.",
  },
  {
    n: 2, type: "short",
    question: "A ball has height h = -5t^2 + 15t metres after t seconds. After how many seconds does it hit the ground (after being thrown)?",
    answer: "3 s", accept: ["3", "3 seconds", "t = 3"],
    hints: [
      "Hitting the ground means h = 0. Factor: -5t^2 + 15t = -5t(t - 3).",
      "The zeros are t = 0 and one other value.",
      "t = 3 s (t = 0 is the moment of the throw).",
    ],
    wrongFeedback:
      "Setting h = 0: -5t(t - 3) = 0 gives t = 0 or t = 3. The throw is at t = 0, so the ball hits the ground after 3 s.",
  },
  {
    n: 3, type: "mc",
    question: "A shop's daily profit is P = -2x^2 + 40x - 150 dollars, where x is the price of one item in dollars. What is the greatest possible daily profit?",
    choices: ["$50", "$200", "$10"],
    answer: "$50",
    hints: [
      "The greatest profit is the vertex's P-value. First find x = -b/(2a).",
      "x = -40/(2 x -2) = 10. Now evaluate P(10).",
      "P(10) = -2(100) + 40(10) - 150 = -200 + 400 - 150 = $50.",
    ],
    wrongFeedback:
      "The vertex is at x = $10, and P(10) = -200 + 400 - 150 = $50. ($10 is the best PRICE, not the profit; $200 ignores the -150 and the -2x^2 term.)",
  },
  {
    n: 4, type: "short",
    question: "A rectangular garden in Kingston uses 40 m of fencing for all four sides. If one side is x metres, the area is A = x(20 - x) square metres. What is the greatest possible area?",
    answer: "100", accept: ["100 m^2", "100 square metres", "100 sq m"],
    hints: [
      "A = -x^2 + 20x. The maximum is at the vertex, x = -b/(2a).",
      "x = -20/(2 x -1) = 10 m.",
      "A(10) = 10(20 - 10) = 100.",
    ],
    wrongFeedback:
      "The vertex of A = x(20 - x) is at x = 10 (a square garden), giving A = 10 x 10 = 100 square metres - the greatest possible area.",
  },
  {
    n: 5, type: "short",
    question: "A flare has height h = -5t^2 + 30t + 5 metres after t seconds. What is its height after 1 second?",
    answer: "30 m", accept: ["30", "30 metres"],
    hints: [
      "Substitute t = 1 into the equation.",
      "h(1) = -5(1) + 30(1) + 5.",
      "-5 + 30 + 5 = 30 m.",
    ],
    wrongFeedback:
      "Substituting t = 1: h = -5(1)^2 + 30(1) + 5 = -5 + 30 + 5 = 30 m.",
  },
  {
    n: 6, type: "mc",
    question: "A ball has height h = -5t^2 + 20t metres. During which time interval is the ball's height greater than 15 m?",
    choices: [
      "Between 1 s and 3 s",
      "Between 0 s and 1 s only",
      "Between 3 s and 4 s only",
    ],
    answer: "Between 1 s and 3 s",
    hints: [
      "Solve -5t^2 + 20t = 15: dividing by -5 gives t^2 - 4t + 3 = 0, which factors as (t - 1)(t - 3) = 0.",
      "The height equals 15 m at t = 1 and t = 3, and the parabola is above 15 between its crossings.",
      "The ball is above 15 m between 1 s and 3 s.",
    ],
    wrongFeedback:
      "h = 15 when -5t^2 + 20t - 15 = 0, i.e. t^2 - 4t + 3 = (t - 1)(t - 3) = 0, so at t = 1 and t = 3. The parabola rises through 15 m at t = 1 and falls back through it at t = 3, so the height is above 15 m between 1 s and 3 s.",
  },
  {
    n: 7, type: "short",
    question: "A delivery firm's daily cost is C = x^2 - 12x + 50 dollars, where x is the number of routes run. What is the minimum possible daily cost?",
    answer: "$14", accept: ["14", "14 dollars"],
    hints: [
      "Complete the square or use the vertex: x = -b/(2a) = 12/2 = 6.",
      "C(6) = 36 - 72 + 50.",
      "The minimum cost is $14, at 6 routes.",
    ],
    wrongFeedback:
      "The vertex is at x = 6 routes, and C(6) = 36 - 72 + 50 = $14. Since the parabola opens upward, that is the minimum cost.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ball has height h = -2t^2 + 20t metres after t seconds. (a) After how many seconds does it reach its maximum height? (b) What is the maximum height?",
    answer: "(a) 5 s (b) 50 m",
    accept: ["5 s; 50 m", "(a) 5 (b) 50", "5 seconds and 50 metres"],
    hints: [
      "(a) t = -b/(2a) = -20/(2 x -2). (b) Evaluate h at that time.",
      "(a) t = 5 s. (b) h(5) = -2(25) + 20(5).",
      "(a) 5 s. (b) -50 + 100 = 50 m.",
    ],
    wrongFeedback:
      "(a) The vertex is at t = -20/(2 x -2) = 5 s. (b) h(5) = -2(25) + 100 = 50 m. The maximum height is 50 m.",
  },
  {
    n: 9, type: "short",
    question: "A theatre's revenue is R = -x^2 + 50x dollars, where x is the ticket price in dollars. What ticket price gives the greatest revenue?",
    answer: "$25", accept: ["25", "25 dollars", "x = 25"],
    hints: [
      "The greatest revenue is at the vertex: x = -b/(2a).",
      "x = -50/(2 x -1).",
      "x = $25.",
    ],
    wrongFeedback:
      "The vertex of R = -x^2 + 50x is at x = -50/(2 x -1) = 25. A ticket price of $25 gives the greatest revenue.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ball has height h = -5t^2 + 50t metres after t seconds. (a) After how many seconds does it reach its maximum height? (b) What is the maximum height?",
    answer: "(a) 5 s (b) 125 m",
    accept: ["5 s; 125 m", "(a) 5 (b) 125", "5 seconds and 125 metres"],
    hints: [
      "(a) t = -b/(2a) = -50/(2 x -5). (b) Evaluate h at that time.",
      "(a) t = 5 s. (b) h(5) = -5(25) + 50(5).",
      "(a) 5 s. (b) -125 + 250 = 125 m.",
    ],
    wrongFeedback:
      "(a) The vertex is at t = -50/(2 x -5) = 5 s. (b) h(5) = -5(25) + 250 = 125 m. The maximum height is 125 m.",
  },
];

// Lesson G9U07 L3 - transcribed from curriculum/content/G9U07-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G9U07LessonData } from "./index";

export const G9U07L3_GOAL =
  "I can state the domain and range of a linear function using set-builder notation, and in a real-world context I can find the restrictions the situation imposes - including knowing when the domain is the integers (counted things) and when it is the real numbers (measured things).";

export const G9U07L3_VOCAB = [
  { term: "Domain", def: "the set of all allowed INPUT values of a function, written D." },
  { term: "Range", def: "the set of all OUTPUT values the function actually produces, written R." },
  { term: "Set-builder notation", def: "the G9U01 format for describing a set by a rule: {x | 0 ≤ x ≤ 8, x ∈ R} reads \"the set of all x such that x is between 0 and 8 (inclusive), with x a real number.\"" },
];

export const G9U07L3_TEACHING: G9U07LessonData["teaching"] = {
  workedExample:
    "A candle is 15 cm tall and burns down steadily at 1.5 cm per hour, so its height after t hours is h(t) = 15 - 1.5t. Step 1: The EQUATION would accept any t. The SITUATION does not: the candle exists from t = 0 until it is gone. Gone when h = 0: 0 = 15 - 1.5t -> t = 10. Step 2: Domain: D: {t | 0 ≤ t ≤ 10, t ∈ R} - time is measured, so every real value between the endpoints is allowed. Step 3: Range: outputs run from the starting height down to nothing: h(0) = 15, h(10) = 0 -> R: {h | 0 ≤ h ≤ 15, h ∈ R}. Say it plainly: the domain comes from the WORLD (when does the situation start and stop?); the range is then read off the function at the domain's endpoints - for a linear function, the extremes of the output happen at the extremes of the input.",
  selfExplanation: {
    prompt: "The equation h(t) = 15 - 1.5t gives h(20) = -15. The domain still stops at 10 because...",
    choices: [
      "negative heights are not part of this situation - the candle is gone",
      "the equation is wrong after t = 10",
      "The domain stops because the function changes rule after t = 10",
    ],
    answer: "negative heights are not part of this situation - the candle is gone",
  },
  paired: "A hiker walks a trail 18 km long at a steady pace, finishing in 6 hours. Distance covered after t hours is modelled linearly. State D and R. -> D: {t | 0 ≤ t ≤ 6, t ∈ R}; R: {d | 0 ≤ d ≤ 18, d ∈ R} (she starts at 0 km and the situation ends at the trail's end).",
  faded:
    "\"f(x) = 5x is used only for inputs from 0 to 4. D: {x | 0 ≤ x ≤ 4, x ∈ R}. Endpoints: f(0) = ___, f(4) = ___, so R: {y | ___ ≤ y ≤ ___, y ∈ R}\" -> 0; 20; 0; 20",
  visuals: {
      workedExample: {"kind": "numberLine", "min": 0, "max": 12, "step": 1, "bracket": {"from": 0, "to": 10, "label": "Domain: t from 0 to 10 hours"}, "points": [{"value": 0, "label": "t = 0: lit, h = 15 cm"}, {"value": 10, "label": "t = 10: gone, h = 0"}], "caption": "The candle's domain drawn as a bracket on the time line: from t = 0 (lit, height 15 cm) to t = 10 (gone, height 0). Every real instant between the endpoints is allowed — time is measured, so the domain takes ∈ R. The range is read off the same endpoints: heights from 15 down to 0, R: {h | 0 ≤ h ≤ 15, h ∈ R}. The equation alone would accept t = 20; the SITUATION does not."},
      paired: {"kind": "numberLine", "min": 0, "max": 8, "step": 1, "bracket": {"from": 0, "to": 6, "label": "Domain: t from 0 to 6 hours"}, "points": [{"value": 0, "label": "0 km"}, {"value": 6, "label": "18 km"}], "caption": "The hiker's domain as a bracket: t from 0 to 6 hours, every real value between (time is measured, ∈ R). The range rides on the same endpoints: distance from 0 km at the start to 18 km at the trail's end — R: {d | 0 ≤ d ≤ 18, d ∈ R}. For a linear function, the extremes of the output happen at the extremes of the input."},
  },
};

export const G9U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "State the domain and range of f(x) = 2x + 3 when there is NO context restricting it (a pure algebra function).",
    answer: "D: {x | x ∈ R}; R: {y | y ∈ R}", accept: ["D: {x | x in R}; R: {y | y in R}", "Domain: all real numbers; Range: all real numbers", "D: all reals; R: all reals"],
    hints: [
      "Is there any real number the rule refuses, or any output it can never reach?",
      "The rule multiplies and adds - defined for all reals; and as x runs over all reals, 2x + 3 covers all reals.",
      "D and R are both \"all real numbers,\" written in set-builder form.",
    ],
    wrongFeedback:
      "No context means no restriction: every real input works and every real output occurs: D: {x | x ∈ R}; R: {y | y ∈ R}.",
  },
  {
    n: 2, type: "mc",
    question: "Which set-builder statement describes \"all integers less than or equal to 1\"?",
    choices: ["{x | x ≤ 1, x ∈ R}", "{x | x ≤ 1, x ∈ Z}", "{x | x < 1, x ∈ Z}", "{x | x ≥ 1, x ∈ Z}"], answer: "{x | x ≤ 1, x ∈ Z}",
    hints: [
      "Two choices to check: the number SET (integers!) and the inequality (≤, not <; and which direction?).",
      "\"Integers\" forces ∈ Z, eliminating A. \"Less than or equal\" keeps 1 itself, eliminating C; D reverses the direction.",
      "B.",
    ],
    wrongFeedback:
      "Integers is Z, and 'less than or equal to' keeps the bar: {x | x ≤ 1, x ∈ Z}.",
  },
  {
    n: 3, type: "short",
    question: "A minibus holds at most 48 riders. State the domain of the rider-count function n (number of riders on a trip).",
    answer: "D: {n | 0 ≤ n ≤ 48, n ∈ Z}", accept: ["{n | 0 <= n <= 48, n in Z}", "{n | 0 ≤ n ≤ 48, n ∈ Z}"],
    hints: [
      "Counted or measured? That picks the set before you write anything.",
      "Riders are counted in whole numbers -> ∈ Z. Bounds: 0 (empty) to 48 (full), both possible.",
      "D: {n | 0 ≤ n ≤ 48, n ∈ Z}.",
    ],
    wrongFeedback:
      "Riders are counted, so n ∈ Z, and the count runs from 0 to the 48 cap: D: {n | 0 ≤ n ≤ 48, n ∈ Z}.",
  },
  {
    visual: {"kind": "numberLine", "min": 0, "max": 30, "step": 5, "bracket": {"from": 0, "to": 25, "label": "Domain: t from 0 to 25 min"}, "caption": "The drone's domain as a bracket: flight time from 0 to 25 minutes, continuous (∈ R) because time is measured. The range is NOT on this line — it lives on the altitude axis: 0 m to 120 m, also ∈ R. State both in set-builder notation: domain from the flight, range from the altitudes actually reached."},
    n: 4, type: "short",
    question: "A drone flight lasts at most 25 minutes, and during the flight its altitude ranges from 0 m (ground) to 120 m. For the altitude function (input: time in minutes; output: altitude in metres), state D and R.",
    answer: "D: {t | 0 ≤ t ≤ 25, t ∈ R}; R: {a | 0 ≤ a ≤ 120, a ∈ R}", accept: ["D: {t | 0 <= t <= 25, t in R}; R: {a | 0 <= a <= 120, a in R}", "{t | 0 ≤ t ≤ 25, t ∈ R}; {a | 0 ≤ a ≤ 120, a ∈ R}"],
    hints: [
      "Time and altitude are both MEASURED - which set?",
      "Both take ∈ R. Domain endpoints come from the flight (0 to 25 min); range endpoints from the altitudes actually reached (0 to 120 m).",
      "As stated.",
    ],
    wrongFeedback:
      "Time and altitude are both measured (continuous), so both sets use R: D: {t | 0 ≤ t ≤ 25, t ∈ R}; R: {a | 0 ≤ a ≤ 120, a ∈ R}.",
  },
  {
    n: 5, type: "short",
    question: "In a tournament, a player's score after n games is G(n) = 25n. The tournament has at most 12 games. State the domain, and find the maximum score.",
    answer: "D: {n | 0 ≤ n ≤ 12, n ∈ Z}; maximum score 300", accept: ["D: {n | 0 <= n <= 12, n in Z}; G(12) = 300", "{n | 0 ≤ n ≤ 12, n ∈ Z}; 300"],
    hints: [
      "Games are counted - set? Bounds?",
      "∈ Z, from 0 games to 12 games.",
      "G(12) = 25 x 12 = 300.",
    ],
    wrongFeedback:
      "Games are counted: D: {n | 0 ≤ n ≤ 12, n ∈ Z}. The maximum score is at n = 12: 25 x 12 = 300.",
  },
  {
    n: 6, type: "short",
    question: "An arithmetic sequence is defined by a(n) = 3n + 2, where n is the term number (1st term, 2nd term, ...). State the domain, and find the first term.",
    answer: "D: {n | n > 0, n ∈ N}; a(1) = 5", accept: ["D: {n | n >= 1, n in N}; a(1) = 5", "D: {n | n ≥ 1, n ∈ N}; first term 5"],
    hints: [
      "Term numbers are counted and START at 1 - there is no \"0th term\" here. Which set, and what lower bound?",
      "Natural numbers with n ≥ 1 (written n > 0).",
      "a(1) = 3 x 1 + 2 = 5.",
    ],
    wrongFeedback:
      "Term numbers start at 1 and are counted: D: {n | n > 0, n ∈ N}. The first term is a(1) = 3 + 2 = 5.",
  },
  {
    visual: {"kind": "numberLine", "min": 0, "max": 22, "step": 2, "bracket": {"from": 0, "to": 20, "label": "Domain: x from 0 to 20"}, "caption": "The given domain of f(x) = 100 − 5x, drawn as a bracket from 0 to 20. For a linear function the range is fenced by the endpoints: evaluate the function at BOTH ends of this bracket — the two outputs, smaller first, are your range in set-builder form."},
    n: 7, type: "short",
    question: "The function f(x) = 100 - 5x is used with domain D: {x | 0 ≤ x ≤ 20, x ∈ R}. Find its range.",
    answer: "R: {y | 0 ≤ y ≤ 100, y ∈ R}", accept: ["{y | 0 <= y <= 100, y in R}", "{y | 0 ≤ y ≤ 100, y ∈ R}"],
    hints: [
      "For a LINEAR function, extreme outputs happen at extreme inputs: evaluate both endpoints.",
      "f(0) = 100, f(20) = 100 - 100 = 0.",
      "Write the range from the smaller value to the larger: 0 ≤ y ≤ 100, y ∈ R.",
    ],
    wrongFeedback:
      "Evaluate the endpoints: f(0) = 100 and f(20) = 0, and the function falls steadily between them: R: {y | 0 ≤ y ≤ 100, y ∈ R}.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A pay function applies to shifts of AT MOST 6 hours. Leah writes its domain as D: {x | x ≥ 6, x ∈ R}. Find Leah's mistake and write the correct domain.",
    answer: "D: {x | 0 ≤ x ≤ 6, x ∈ R}", accept: ["Her inequality points the wrong way - x ≥ 6 means shifts of 6 hours OR LONGER, the opposite of the situation - and she dropped the lower bound. Correct: D: {x | 0 ≤ x ≤ 6, x ∈ R}.", "{x | 0 <= x <= 6, x in R}"],
    hints: [
      "Read her set aloud: \"all reals greater than or equal to 6.\" Does a 7-hour shift belong to the situation? Does a 2-hour shift?",
      "The situation allows 0 up to 6. Set-builder needs BOTH fences: 0 ≤ x ≤ 6.",
      "D: {x | 0 ≤ x ≤ 6, x ∈ R}.",
    ],
    wrongFeedback:
      "Read your set-builder aloud as a sentence and test the endpoints: does a 7-hour shift belong? Does a 1-hour shift? If the answers are backwards, so is your inequality.",
  },
  {
    visual: {"kind": "numberLine", "min": 0, "max": 26, "step": 2, "bracket": {"from": 0, "to": 24, "label": "Domain: t from 0 to 24 hours"}, "caption": "The pool's filling window as a bracket: 0 to 24 hours, continuous (∈ R — hours are measured). The range uses the same fence-post logic on the volume axis: 0 kL at the start to 90 kL when full. Domain endpoints come from the schedule; range endpoints from the volumes."},
    n: 9, type: "short",
    question: "A pool is filled over at most 24 hours; the water volume rises from 0 kL to 90 kL. For the volume function (input: hours; output: kilolitres), state D and R.",
    answer: "D: {t | 0 ≤ t ≤ 24, t ∈ R}; R: {v | 0 ≤ v ≤ 90, v ∈ R}", accept: ["D: {t | 0 <= t <= 24, t in R}; R: {v | 0 <= v <= 90, v in R}", "{t | 0 ≤ t ≤ 24, t ∈ R}; {v | 0 ≤ v ≤ 90, v ∈ R}"],
    hints: [
      "Hours and kilolitres: measured - set? Domain endpoints come from the filling schedule; range endpoints from the volumes.",
      "Both ∈ R; t from 0 to 24; v from 0 to 90.",
      "As stated.",
    ],
    wrongFeedback:
      "Time is measured (R) up to 24; volume rises from 0 to 90: D: {t | 0 ≤ t ≤ 24, t ∈ R}; R: {v | 0 ≤ v ≤ 90, v ∈ R}.",
  },
  {
    visual: {"kind": "numberLine", "min": 0, "max": 65, "step": 5, "bracket": {"from": 0, "to": 60, "label": "Domain: d from 0 to 60 km"}, "caption": "The delivery domain as a bracket: distance from 0 to 60 km, continuous (∈ R — kilometres are measured, not counted). The range is your computation: evaluate C(d) = 0.4d + 35 at BOTH ends of this bracket — C(0) and C(60) fence the range. Write both sets in set-builder notation."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A delivery service charges C(d) = 0.4d + 35 dollars for a delivery of d kilometres, and delivers only within 60 km. State the domain and the range in set-builder notation.",
    answer: "D: {d | 0 ≤ d ≤ 60, d ∈ R}; R: {y | 35 ≤ y ≤ 59, y ∈ R}", accept: ["D: {d | 0 <= d <= 60, d in R}; R: {y | 35 <= y <= 59, y in R}", "D: {d | 0 ≤ d ≤ 60, d ∈ R}; R: {c | 35 ≤ c ≤ 59, c ∈ R}"],
    hints: [
      "Domain first, from the world: how far can d go, and is distance counted or measured?",
      "d from 0 to 60, ∈ R. Range: evaluate the function at BOTH ends of that domain - the outputs at d = 0 and d = 60 fence the range.",
      "C(0) = 35, C(60) = 59 -> R: {y | 35 ≤ y ≤ 59, y ∈ R}.",
    ],
    wrongFeedback:
      "Distance is measured, so d runs over the reals from 0 to the 60 km limit. The range is fenced by the endpoints: C(0) = 35 and C(60) = 0.4 x 60 + 35 = 59, so R: {y | 35 ≤ y ≤ 59, y ∈ R}.",
  },
];

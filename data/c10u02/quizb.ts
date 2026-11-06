// Quiz C10U02 B - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Find the surface area of a rectangular prism measuring 9 cm by 7 cm by 3 cm.", answer: "222 cm2", accept: ["222 cm²"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Find the volume of a right cylinder with radius 3 cm and height 12 cm.", answer: "339.29 cm3", accept: ["339.29 cm³", "108π", "108pi"], hints: ["", "", ""] },
  { n: 3, type: "mc", question: "A right square pyramid has base edge 8 cm and slant height 5 cm. Its total surface area is:", choices: ["144 cm2", "80 cm2", "224 cm2", "104 cm2"], answer: "144 cm2", hints: ["", "", ""] },
  { n: 4, type: "short", question: "A conical cover (with its base circle) has radius 6 m and vertical height 8 m. Find its total surface area.", answer: "301.59 m2", accept: ["301.59 m²", "96π", "96pi"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Find the surface area of a sphere with radius 8 cm.", answer: "804.25 cm2", accept: ["804.25 cm²", "256π", "256pi"], hints: ["", "", ""] },
  { n: 6, type: "mc", question: "A right cylinder has volume 240π cm3. A right cone with the same base and the same height has volume:", choices: ["80π cm3 (≈ 251.33 cm3)", "240π cm3", "720π cm3", "120π cm3"], answer: "80π cm3 (≈ 251.33 cm3)", hints: ["", "", ""] },
  { n: 7, type: "short", question: "A grain bin is a cylinder with radius 5 ft and height 8 ft. Find its volume.", answer: "628.32 ft3", accept: ["628.32 ft³", "200π", "200pi"], hints: ["", "", ""] },
  { n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis", question: "Problem: \"Find the surface area of a closed right cylinder with radius 3 cm and height 10 cm.\" A student writes: SA = π(3²) + 2π(3)(10) = 9π + 60π = 69π ≈ 216.77 cm2. Find the student's mistake and write the correct surface area.", answer: "245.04 cm2 - the student counted only ONE circular end; a closed cylinder has two: the ends term is 2πr², not πr². Correct: SA = 18π + 60π = 78π ≈ 245.04 cm2", accept: ["The student counted only ONE circular end. A closed cylinder has two: the ends term is 2πr², not πr². Correct: SA = 18π + 60π = 78π ≈ 245.04 cm2."], hints: ["", "", ""] },
  { n: 9, type: "short", gate: true, gateLabel: "Gate - composite", question: "A tank is a right cylinder (radius 3 cm, height 8 cm, closed at the bottom) topped by a hemisphere of radius 3 cm. Find the total outside surface area.", answer: "235.62 cm2", accept: ["235.62 cm²", "75π", "75pi"], hints: ["", "", ""] },
  { n: 10, type: "short", question: "A closed right cylinder has surface area 48π cm2 (≈ 150.80 cm2) and radius 2 cm. Find its height.", answer: "10 cm", hints: ["", "", ""] },
];

// Quiz C10U02 A - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Find the surface area of a rectangular prism measuring 11 cm by 4 cm by 6 cm.", answer: "268 cm2", accept: ["268 cm²"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Find the volume of a right cylinder with radius 6 cm and height 9 cm.", answer: "1017.88 cm3", accept: ["1017.88 cm³", "324π", "324pi"], hints: ["", "", ""] },
  { n: 3, type: "mc", question: "A right square pyramid has base edge 6 cm and slant height 4 cm. Its total surface area is:", choices: ["84 cm2", "48 cm2", "132 cm2", "60 cm2"], answer: "84 cm2", hints: ["", "", ""] },
  { n: 4, type: "short", question: "A conical tent has a floor. Its radius is 5 m and its vertical height is 12 m. Find the total surface area of the tent (floor plus curved surface).", answer: "282.74 m2", accept: ["282.74 m²", "90π", "90pi"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Find the surface area of a sphere with radius 4 cm.", answer: "201.06 cm2", accept: ["201.06 cm²", "64π", "64pi"], hints: ["", "", ""] },
  { n: 6, type: "mc", question: "A right prism and a right pyramid have the same base and the same height. The prism's volume is 90 cm3. The pyramid's volume is:", choices: ["30 cm3", "90 cm3", "270 cm3", "45 cm3"], answer: "30 cm3", hints: ["", "", ""] },
  { n: 7, type: "short", question: "A cylindrical drum has radius 2 ft and height 3 ft. Find its volume.", answer: "37.70 ft3", accept: ["37.70 ft³", "12π", "12pi"], hints: ["", "", ""] },
  { n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis", question: "Problem: \"Find the surface area of a closed right cylinder with radius 5 cm and height 7 cm.\" A student writes: SA = π(5²) + 2π(5)(7) = 25π + 70π = 95π ≈ 298.45 cm2. Find the student's mistake and write the correct surface area.", answer: "376.99 cm2 - the student counted only ONE circular end; a closed cylinder has two: the ends term is 2πr², not πr². Correct: SA = 50π + 70π = 120π ≈ 376.99 cm2", accept: ["The student counted only ONE circular end. A closed cylinder has two: the ends term is 2πr², not πr². Correct: SA = 50π + 70π = 120π ≈ 376.99 cm2."], hints: ["", "", ""] },
  { n: 9, type: "short", gate: true, gateLabel: "Gate - composite", question: "A tower is a right prism with a square base 6 m by 6 m and height 10 m, topped by a right square pyramid whose base is the 6 m by 6 m top of the prism and whose slant height is 5 m. The prism stands on the ground. Find the total outside surface area of the tower (prism: bottom excluded - it is on the ground; pyramid: lateral faces only).", answer: "300 m2", accept: ["300 m²"], hints: ["", "", ""] },
  { n: 10, type: "short", question: "A right cone has volume 96π cm3 (≈ 301.59 cm3) and radius 6 cm. Find its vertical height.", answer: "8 cm", hints: ["", "", ""] },
];

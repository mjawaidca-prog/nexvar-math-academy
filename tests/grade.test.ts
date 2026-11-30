import { describe, expect, it } from "vitest";
import { isCorrect, type GradeItem } from "@/lib/grade";

const item = (answer: string, extra: Partial<GradeItem> = {}): GradeItem => ({
  question: "What is the answer?",
  answer,
  ...extra,
});

describe("isCorrect — exact and accepted forms", () => {
  it("accepts the canonical answer, trimmed and case-insensitively", () => {
    expect(isCorrect(item("7/9"), "7/9")).toBe(true);
    expect(isCorrect(item("7/9"), "  7/9  ")).toBe(true);
    expect(isCorrect(item("Halves"), "halves")).toBe(true);
    expect(isCorrect(item("twenty"), "Twenty")).toBe(true);
  });

  it("accepts the item's own accept[] variants", () => {
    const it9 = item("7/9", { accept: ["7/9 of a pizza"] });
    expect(isCorrect(it9, "7/9 of a pizza")).toBe(true);
    expect(isCorrect(it9, "7/9")).toBe(true);
  });

  it("rejects wrong and empty answers", () => {
    expect(isCorrect(item("7/9"), "8/9")).toBe(false);
    expect(isCorrect(item("7/9"), "")).toBe(false);
    expect(isCorrect(item("7/9"), "   ")).toBe(false);
    expect(isCorrect(item("42"), "43")).toBe(false);
  });

  it("treats spacing around operators and units as not content", () => {
    expect(isCorrect(item("73 mm"), "73mm")).toBe(true);
    expect(isCorrect(item("54/6=9"), "54 / 6 = 9")).toBe(true);
  });

  it("normalizes the unicode minus and trailing periods", () => {
    expect(isCorrect(item("-3"), "−3")).toBe(true); // U+2212
    expect(isCorrect(item("5"), "5.")).toBe(true);
  });
});

describe("isCorrect — numeric equivalence", () => {
  it("matches money and grouped numbers by value", () => {
    expect(isCorrect(item("$5.00"), "5")).toBe(true);
    expect(isCorrect(item("$5.00"), "$5")).toBe(true);
    expect(isCorrect(item("1,000"), "1000")).toBe(true);
    expect(isCorrect(item("0.25"), ".25")).toBe(true);
    expect(isCorrect(item("$5.00"), "6")).toBe(false);
  });

  it("accepts number words for numeral answers", () => {
    expect(isCorrect(item("7"), "seven")).toBe(true);
    expect(isCorrect(item("23"), "twenty three")).toBe(true);
    expect(isCorrect(item("29"), "twenty-nine")).toBe(true);
    expect(isCorrect(item("105"), "one hundred and five")).toBe(true);
    expect(isCorrect(item("1000"), "one thousand")).toBe(true);
    expect(isCorrect(item("7"), "eight")).toBe(false);
    expect(isCorrect(item("7"), "seven pens")).toBe(false);
  });
});

describe("isCorrect — fraction equivalence", () => {
  it("accepts equal fractions and decimal forms", () => {
    expect(isCorrect(item("1/2"), "2/4")).toBe(true);
    expect(isCorrect(item("1/2"), "0.5")).toBe(true);
    expect(isCorrect(item("3/2"), "1 1/2")).toBe(true);
    expect(isCorrect(item("3/2"), "9/6")).toBe(true);
    expect(isCorrect(item("1/2"), "1/3")).toBe(false);
  });

  it("does NOT accept an unsimplified equivalent when simplest form is the skill", () => {
    const simplest = item("1/2", { question: "Write 2/4 in simplest form." });
    expect(isCorrect(simplest, "2/4")).toBe(false);
    expect(isCorrect(simplest, "1/2")).toBe(true);
    const lowest = item("1/2", { question: "Reduce 2/4 to lowest terms." });
    expect(isCorrect(lowest, "2/4")).toBe(false);
  });

  it("does NOT cross forms when the question demands one form", () => {
    const asDecimal = item("0.5", { question: "Write 1/2 as a decimal." });
    expect(isCorrect(asDecimal, "1/2")).toBe(false);
    expect(isCorrect(asDecimal, "0.5")).toBe(true);
    const asFraction = item("1/2", { question: "Write 0.5 as a fraction." });
    expect(isCorrect(asFraction, "0.5")).toBe(false);
    expect(isCorrect(asFraction, "1/2")).toBe(true);
  });

  it("stays strict when the question demands a word answer", () => {
    const inWords = item("seven", { question: "Write 7 in words." });
    expect(isCorrect(inWords, "seven")).toBe(true);
    expect(isCorrect(inWords, "7")).toBe(false);
    // …and when the stem is about words, the number-words leniency is off
    const wordsStem = item("7", { question: "Write the number in words: 7" });
    expect(isCorrect(wordsStem, "seven")).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import {
  checkF1MuffinAnswer,
  F1_MUFFIN_FLIPPED_PROMPT,
} from "@/lib/f1-muffin-check";

describe("checkF1MuffinAnswer — 7 muffins shared equally among 8 kids", () => {
  it("accepts 7/8", () => {
    expect(checkF1MuffinAnswer("7/8")).toBe("correct");
    expect(checkF1MuffinAnswer(" 7 / 8 ")).toBe("correct");
    expect(checkF1MuffinAnswer("7/8 of a muffin")).toBe("correct");
  });

  it("accepts equivalent fractions (simplest form not demanded)", () => {
    expect(checkF1MuffinAnswer("14/16")).toBe("correct");
    expect(checkF1MuffinAnswer("21/24")).toBe("correct");
  });

  it("prompts on the flipped answer 8/7, including equivalents", () => {
    expect(checkF1MuffinAnswer("8/7")).toBe("flipped");
    expect(checkF1MuffinAnswer("16/14")).toBe("flipped");
    expect(F1_MUFFIN_FLIPPED_PROMPT).toBe(
      "Should each child get more or less than one muffin?"
    );
  });

  it("rejects wrong answers without revealing", () => {
    expect(checkF1MuffinAnswer("8/8")).toBe("wrong");
    expect(checkF1MuffinAnswer("7/7")).toBe("wrong");
    expect(checkF1MuffinAnswer("1/8")).toBe("wrong");
    expect(checkF1MuffinAnswer("15/16")).toBe("wrong");
    expect(checkF1MuffinAnswer("")).toBe("wrong");
    expect(checkF1MuffinAnswer("banana")).toBe("wrong");
  });
});

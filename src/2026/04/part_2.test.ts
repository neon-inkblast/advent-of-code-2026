import { describe, expect, test } from "vitest";
import { part2 } from "./part_2.js";

describe("day 04 - part 2", () => {
  test("solves the puzzle!", () => {
    const input = ["1", "2", "3"];
    const result = part2(input);
    expect(result).toBe("1");
  });
});

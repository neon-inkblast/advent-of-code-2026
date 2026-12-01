import { describe, expect, test } from "vitest";
import { part2 } from "./part_2.js";

describe("day 01 - part 2", () => {
  test("solves the puzzle!", () => {
    const input = [
      "57",
      "57",
      "55",
      "57",
      "76",
      "78",
      "57",
      "45",
      "43",
      "78",
      "43",
      "76",
      "43",
      "78",
      "57",
      "45",
      "57",
      "76",
      "43",
      "43",
      "76",
    ];
    const result = part2(input);
    expect(result).toBe(193050);
  });
});

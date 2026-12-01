import { describe, expect, test } from "vitest";
import { part1 } from "./part_1.js";

describe("day 01 - part 1", () => {
  test("calculates the right answer!", () => {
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
    const result = part1(input);
    expect(result).toBe(186276);
  });
});

import { describe, expect, test } from "vitest";
import { part2 } from "./part_2.js";

describe("day 02 - part 2", () => {
  test("solves the puzzle!", () => {
    const input = ["vrvbvg"];
    const result = part2(input);
    expect(result).toBe(33);
  });
  test("solves the puzzle!", () => {
    const input = ["groovyyoyo"];
    const result = part2(input);
    expect(result).toBe(55);
  });
  test("solves the puzzle!", () => {
    const input = ["roygbvroygbvroygbv"];
    const result = part2(input);
    expect(result).toBe(103);
  });
});

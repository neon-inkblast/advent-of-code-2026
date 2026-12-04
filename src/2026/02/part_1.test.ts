import { describe, expect, test } from "vitest";
import { part1 } from "./part_1.js";

describe("day 02 - part 1", () => {
  test("calculates the right answer!", () => {
    const input = ["obbvb"];
    const result = part1(input);
    expect(result).toBe(16);
  });
  test("calculates the right answer!", () => {
    const input = ["roygbv"];
    const result = part1(input);
    expect(result).toBe(11);
  });
  test("calculates the right answer!", () => {
    const input = ["vbgyor"];
    const result = part1(input);
    expect(result).toBe(30);
  });
  test("calculates the right answer!", () => {
    const input = ["vvvvvv"];
    const result = part1(input);
    expect(result).toBe(35);
  });
});

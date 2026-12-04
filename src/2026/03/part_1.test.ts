import { describe, expect, test } from "vitest";
import { part1 } from "./part_1.js";

describe("day 03 - part 1", () => {
  test("calculates the right answer!", () => {
    const input = ["#...#", ".....", ".....", ".....", "#...#"];
    const result = part1(input);
    expect(result).toBe(1);
  });

  test("calculates the right answer!", () => {
    const input = [".#..#", ".....", ".....", ".#..#", "....."];
    const result = part1(input);
    expect(result).toBe(1);
  });

  test("calculates the right answer!", () => {
    const input = [".....", ".....", ".##..", ".##..", "....."];
    const result = part1(input);
    expect(result).toBe(1);
  });

  test("calculates the right answer!", () => {
    const input = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];
    const result = part1(input);
    expect(result).toBe(1);
  });

  test("calculates the right answer!", () => {
    const input = ["#..#", ".##.", ".##.", "#..#"];
    const result = part1(input);
    expect(result).toBe(2);
  });

  test("calculates the right answer!", () => {
    const input = ["#...#", ".....", "..#.#", ".....", "#.#.#"];
    const result = part1(input);
    expect(result).toBe(2);
  });

  test("calculates the right answer!", () => {
    const input = ["#...#..", ".......", "..#...#", ".......", "#...#..", ".......", "..#...#"];
    const result = part1(input);
    expect(result).toBe(2);
  });

  test("calculates the right answer!", () => {
    const input = [".##..", ".##.#", ".....", "#.##.", "..##."];
    const result = part1(input);
    expect(result).toBe(2);
  });

  test("calculates the right answer!", () => {
    const input = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];
    const result = part1(input);
    expect(result).toBe(5);
  });

  test("calculates the right answer!", () => {
    const input = ["#####", "#####", "#####", "#####", "#####"];
    const result = part1(input);
    expect(result).toBe(30);
  });
});

import { describe, expect, test } from "vitest";
import { part2 } from "./part_2.js";

describe("day 03 - part 2", () => {
  test("solves the puzzle!", () => {
    const input = ["#...#", ".....", ".....", ".....", "#...#"];
    const result = part2(input);
    expect(result).toBe(1);
  });
  test("solves the puzzle!", () => {
    const input = [".#...", "....#", ".....", "#....", "...#."];
    const result = part2(input);
    expect(result).toBe(1);
  });
  test("solves the puzzle!", () => {
    const input = ["..#..", ".....", "#...#", ".....", "..#.."];
    const result = part2(input);
    expect(result).toBe(1);
  });
  test("solves the puzzle!", () => {
    const input = ["....#..", ".......", "#......", ".......", "......#", ".......", "..#...."];
    const result = part2(input);
    expect(result).toBe(1);
  });
  test("solves the puzzle!", () => {
    const input = ["#..#..#", ".......", ".......", "#..#..#", ".......", ".......", "#..#..#"];
    const result = part2(input);
    expect(result).toBe(6);
  });
  test("solves the puzzle!", () => {
    const input = ["..#....", "....#..", ".#....#", "...#...", "#....#.", "..#....", "....#.."];
    const result = part2(input);
    expect(result).toBe(6);
  });
  test("solves the puzzle!", () => {
    const input = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];
    const result = part2(input);
    expect(result).toBe(5);
  });
  test("solves the puzzle!", () => {
    const input = ["#######", "#######", "#######", "#######", "#######", "#######", "#######"];
    const result = part2(input);
    expect(result).toBe(196);
  });
});

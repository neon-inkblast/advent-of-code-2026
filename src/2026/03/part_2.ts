import path from "path";
import { fileURLToPath } from "url";
import { readInputFromFile } from "../../utils/io.js";
import { distanceBetween, isInGrid, manhDistBetween, Point } from "../../utils/point.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function part2(input?: string[]) {
  const lines = input ?? readInputFromFile(__dirname);
  const grid = lines.map((line) => line.split(""));
  const height = lines.length;
  const width = lines[0].length;
  const MARKER = "#";
  let squares = 0;
  const checkSquare = (x: number, y: number) => {
    let dist = 1;

    while (x + y + dist < width + height) {
      for (let i = 0; i < dist; i++) {
        const a = dist - i;
        const b = i;
        const p1: Point = [x + a, y + b];
        const p2: Point = [x + a - b, y + a + b];
        const p3: Point = [x - b, y + a];

        const square = [p1, p2, p3].every((p) => isInGrid(p, grid) && grid[p[1]][p[0]] === MARKER);

        if (square) {
          squares++;
        }
      }

      dist++;
    }
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (grid[y][x] === MARKER) {
        checkSquare(x, y);
      }
    }
  }

  return squares;
}

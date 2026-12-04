import path from "path";
import { fileURLToPath } from "url";
import { readInputFromFile } from "../../utils/io.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function part1(input?: string[]) {
  const lines = input ?? readInputFromFile(__dirname);
  lines.map((line) => line.slice);
  const height = lines.length;
  const width = lines[0].length;
  const MARKER = "#";
  let squares = 0;
  const checkSquare = (x: number, y: number) => {
    let yDist = y + 1;
    let xDist = x + 1;
    while (yDist < height && xDist < width) {
      const br = lines[yDist][xDist];
      const tr = lines[y][xDist];
      const bl = lines[yDist][x];

      const square = [br, tr, bl].every((x) => x === MARKER);
      if (square) {
        squares++;
      }
      yDist++;
      xDist++;
    }
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (lines[y][x] === MARKER) {
        checkSquare(x, y);
      }
    }
  }

  return squares;
}

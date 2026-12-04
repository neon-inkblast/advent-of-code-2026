import path from "path";
import { fileURLToPath } from "url";
import { readInputFromFile } from "../../utils/io.js";
import { sum } from "../../utils/array.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function part2(input?: string[]) {
  const colors = ["r", "o", "y", "g", "b", "v"];
  const idxMap: Record<string, number> = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  const insCountMap: Record<string, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };
  const lines = input ?? readInputFromFile(__dirname);
  const instructions = lines[0].split("");

  instructions.forEach((ins) => (insCountMap[ins] = insCountMap[ins] + 1));

  let color = "r";
  let steps = 6;
  let total = 0;

  while (steps > 0) {
    const insCount = insCountMap[color];
    if (insCount) {
      const add = steps + colors.length * (insCount - 1);
      total += add;
      steps = 6;
      insCountMap[color] = 0;
    } else {
      steps -= 1;
      color = colors[(idxMap[color] || 6) - 1];
    }
  }

  return total;
}

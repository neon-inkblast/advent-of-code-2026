import path from "path";
import { fileURLToPath } from "url";
import { readInputFromFile } from "../../utils/io.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function part1(input?: string[]) {
  const colors = ["r", "o", "y", "g", "b", "v"];

  const idxMap: Record<string, number> = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  const lines = input ?? readInputFromFile(__dirname);
  const instructions = lines[0].split("");
  const calcNext = (curr: number, next: number) => {
    const init = next - curr;
    return init > 0 ? init : init + 6;
  };
  return instructions.reduce(
    (acc, el) => {
      const next = idxMap[el];
      const curr = next;
      const nextStep = calcNext(acc.curr, next);
      const sum = acc.sum + nextStep;
      const newAcc = { curr, sum };
      return newAcc;
    },
    { curr: 0, sum: 0 },
  ).sum;
}

import path from "path";
import { fileURLToPath } from "url";
import { readInputFromFile } from "../../utils/io.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function part2(input?: string[]) {
  const lines = input ?? readInputFromFile(__dirname);
  const map = lines.reduce(
    (ac, el) => {
      ac[el] = (ac[el] ?? 0) + 1;
      return ac;
    },
    {} as Record<string, number>,
  );

  const list = Object.entries(map)
    .toSorted(([, av], [, bv]) => bv - av)
    .reverse();

  return list
    .slice(0, 3)
    .map(([k, v]) => +k)
    .reduce((a, b) => a * b);
}

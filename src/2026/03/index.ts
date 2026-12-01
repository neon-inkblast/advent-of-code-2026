import chalk from "chalk";
import { print } from "../../utils/console.js";
import { timeExec } from "../../utils/perf.js";
import { part1 } from "./part_1.js";
import { part2 } from "./part_2.js";

export function day_03() {
  const color = +"03" % 2 === 0 ? chalk.greenBright : chalk.redBright;
  print(color(`  Day 03 - Part 1: ${timeExec(part1)}`));
  print(color(`  Day 03 - Part 2: ${timeExec(part2)}`));
}

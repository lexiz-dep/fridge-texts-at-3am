// One line: the text a fridge would send its owner at 3am.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3am. you only open me when you're lonely and hungry \u2014 also, that yogurt expired on Tuesday and we both know you're eating it anyway.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);

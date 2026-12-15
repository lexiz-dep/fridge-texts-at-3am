// The Fridge Texts at 3AM: one dry, needy, observant line.
// Voice: lowercase texting register, one specific expired item,
// the owner caught in the 3am stare, and a fridge that keeps receipts.
import { mkdirSync, writeFileSync } from "node:fs";

const fridgeText =
  "3am again. you only open me when you're lonely and hungry — and yes, that yogurt expired Tuesday, and yes, you're eating it anyway.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", fridgeText + "\n", "utf8");
console.log(fridgeText);

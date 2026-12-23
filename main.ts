import { mkdirSync, writeFileSync } from "node:fs";

const opening =
  "Watered twice in three weeks, used nightly as the cat's ladder, still holding your star straight";
const payoff =
  " — and every gift under me this morning is for someone else; mine is the curb on the 26th.";
const line = opening + payoff;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

import * as fs from "node:fs";

const steps = [
  "1. Off the heat, pot on a damp towel; don't stir—char spreads smoke through clean rice.",
  "2. Spoon only the pale top layer into a bowl, stopping above the crust; leave dark bits behind.",
  "3. Cover with a damp towel 5 minutes to lift the smoky smell, then fluff with a fork.",
];

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", steps.join("\n") + "\n", "utf-8");

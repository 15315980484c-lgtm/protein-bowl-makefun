import { mkdirSync, writeFileSync } from "node:fs";

export const ENTRY =
  "Spicy Tuna Crunch Bowl (3 min): 145g tuna, 100g Greek yogurt, ½ cucumber, 1 tsp sriracha, ½ lemon squeezed (~42g protein); mix, pile on cucumber, eat—cool tang, crisp snap, heat.";

if (import.meta.url === `file://${process.argv[1]}`) {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  console.log(ENTRY);
}

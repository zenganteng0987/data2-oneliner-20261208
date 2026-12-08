import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I renamed all 4,000 variables to data2 so the next refactor is one find-and-replace, and it will break everything equally.";

const outputDirectory = "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, entry, "utf8");

/* eslint-disable no-console -- a command-line check that reports to the terminal */
// The public API names no Base UI types (#55): fail the build when a declaration file mentions Base UI
import { glob, readFile } from "node:fs/promises";

const files = await Array.fromAsync(glob("dist/**/*.d.ts"));

if (files.length === 0) {
  console.error("No declaration files found in dist/. Run the build first.");
  process.exit(1);
}

const offenders: string[] = [];

for (const file of files) {
  const content = await readFile(file, "utf8");
  if (content.includes("@base-ui")) {
    offenders.push(file);
  }
}

if (offenders.length > 0) {
  console.error("These declaration files mention @base-ui. Use the kit's own types instead:");
  for (const file of offenders) {
    console.error(`  ${file}`);
  }
  process.exit(1);
}

console.log(`Checked ${files.length} declaration files: none mention @base-ui.`);

import { guardedFiles, guardedPaths } from "./guarded.ts";
import type { Violation } from "./violation.ts";

export const RULE = "brand";

const AIKUORA_THEME = /^packages\/ui\/src\/themes\/aikuora\//;
const XOR = /xor/i;

/** Only Aikuora's theme may carry Xor's brand: no other file under `src/`, in its path or its text. */
export function run(root: string): Violation[] {
  const named = guardedPaths(root)
    .filter((path) => !AIKUORA_THEME.test(path) && XOR.test(path))
    .map((path) => ({ path, line: 0, rule: RULE, message: "its path names Xor" }));
  const mentioning = guardedFiles(root)
    .filter(({ path }) => !AIKUORA_THEME.test(path))
    .flatMap(({ path, text }) => judgeText(path, text));
  return [...named, ...mentioning];
}

export function judgeText(path: string, text: string): Violation[] {
  return text
    .split("\n")
    .flatMap((line, index) =>
      XOR.test(line)
        ? [{ path, line: index + 1, rule: RULE, message: `names Xor: ${line.trim().slice(0, 80)}` }]
        : [],
    );
}

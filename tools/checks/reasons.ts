import { isCode, readRepoFile, repoFiles } from "./sources.ts";
import type { Violation } from "./violation.ts";

export const RULE = "reasons";

/**
 * Comments that silence a devtool in any text file; each needs ` -- <reason>` after it. Built from
 * parts so this file does not contain what it searches for.
 */
const DEVTOOL_MARKERS = [
  "jscpd" + ":ignore-start",
  "#lizard" + " forgives",
  "betterleaks" + ":allow",
  "gitleaks" + ":allow",
];

/** Comments that silence the linter, the type checker or coverage in code; the same rule applies. */
const CODE_MARKERS = [
  "oxlint" + "-disable",
  "eslint" + "-disable",
  "@ts" + "-expect-error",
  "@ts" + "-ignore",
  "@ts" + "-nocheck",
  "v8" + " ignore",
  "c8" + " ignore",
  "istanbul" + " ignore",
];

/** Text files where a devtool's suppression comment can live. */
const TEXT_EXTENSIONS = [".css", ".md", ".mdx", ".yml", ".yaml", ".toml", ".json", ".sh", ".html"];

/** The checks' own tests, which plant suppressions without reasons on purpose. */
const OWN_TESTS = /^tools\/checks\/.*\.test\.ts$/;

const OSV_CONFIGURATION = "osv-scanner.toml";

export function run(root: string): Violation[] {
  return repoFiles(root)
    .filter((path) => !OWN_TESTS.test(path))
    .flatMap((path) => {
      if (path.split("/").pop() === OSV_CONFIGURATION) {
        return judgeOsvIgnores(path, readRepoFile(root, path));
      }
      const markers = markersOf(path);
      return markers.length === 0 ? [] : judgeMarkers(path, readRepoFile(root, path), markers);
    });
}

function markersOf(path: string): string[] {
  if (isCode(path)) {
    return [...DEVTOOL_MARKERS, ...CODE_MARKERS];
  }
  return TEXT_EXTENSIONS.some((extension) => path.endsWith(extension)) ? DEVTOOL_MARKERS : [];
}

/** Every marker on a line of `text` that has no ` -- <reason>` after it. */
export function judgeMarkers(path: string, text: string, markers: readonly string[]): Violation[] {
  return text.split("\n").flatMap((line, index) =>
    markers
      .filter((marker) => {
        const at = line.indexOf(marker);
        return at !== -1 && !hasReason(line.slice(at + marker.length));
      })
      .map((marker) => ({
        path,
        line: index + 1,
        rule: RULE,
        message: `\`${marker}\` without \` -- <reason>\``,
      })),
  );
}

function hasReason(rest: string): boolean {
  return /\s--\s+\S/.test(rest);
}

/** Every vulnerability osv-scanner is told to ignore names why, in a non-empty `reason`. */
export function judgeOsvIgnores(path: string, text: string): Violation[] {
  const lines = text.split("\n");
  const starts = lines.flatMap((line, index) =>
    line.trim() === "[[IgnoredVulns]]" ? [index] : [],
  );
  return starts.flatMap((start, position) => {
    const end = starts[position + 1] ?? lines.length;
    const entry = lines.slice(start + 1, end);
    const reasoned = entry.some((line) => /^\s*reason\s*=\s*"[^"\s][^"]*"/.test(line));
    return reasoned
      ? []
      : [
          {
            path,
            line: start + 1,
            rule: RULE,
            message: "an ignored vulnerability without its reason",
          },
        ];
  });
}

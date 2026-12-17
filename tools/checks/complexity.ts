import { runTool } from "./report.ts";
import { codeWithoutTests, repoFiles } from "./sources.ts";
import type { Violation } from "./violation.ts";

export const RULE = "complexity";

/** lizard comes through uv at this version, the one the standards pin. */
// renovate: datasource=pypi depName=lizard
const LIZARD = "lizard==1.26.1";
const MAX_COMPLEXITY = "10";

/** No function has a cyclomatic complexity over 10, measured by lizard on code without tests. */
export function run(root: string): Violation[] {
  const files = codeWithoutTests(repoFiles(root));
  if (files.length === 0) {
    return [];
  }
  const args = ["tool", "run", "--from", LIZARD, "lizard", "-C", MAX_COMPLEXITY, "-w", ...files];
  return runTool("uv", args, root, RULE);
}

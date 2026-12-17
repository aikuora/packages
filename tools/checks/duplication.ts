import { join } from "node:path";

import { runTool } from "./report.ts";
import { codeWithoutTests, repoFiles } from "./sources.ts";
import type { Violation } from "./violation.ts";

export const RULE = "duplication";

/**
 * No block of more than 50 tokens is duplicated in code without tests, as jscpd measures it with
 * the repository's `.jscpd.json`.
 */
export function run(root: string): Violation[] {
  const files = codeWithoutTests(repoFiles(root));
  if (files.length === 0) {
    return [];
  }
  const args = ["--config", join(root, ".jscpd.json"), "--reporters", "xcode", ...files];
  return runTool("jscpd", args, root, RULE);
}

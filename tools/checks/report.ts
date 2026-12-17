import { spawnSync } from "node:child_process";

import { CheckError, type Violation } from "./violation.ts";

/**
 * Lines such as `path:line: warning: message` or `path:line:column: warning: message`, the format
 * of compilers that editors understand. Paths under `root` become relative to it.
 */
export function warnings(report: string, rule: string, root: string): Violation[] {
  const prefix = root.endsWith("/") ? root : `${root}/`;
  return report.split("\n").flatMap((line) => {
    const match = /^(.+?):(\d+)(?::\d+)?: warning: (.+)$/.exec(line);
    if (match === null) {
      return [];
    }
    const [, path = "", number = "0", message = ""] = match;
    const relative = path.startsWith(prefix) ? path.slice(prefix.length) : path;
    return [{ path: relative, line: Number(number), rule, message: message.trim() }];
  });
}

/**
 * Runs a devtool in `root` and turns its warnings into violations. A tool that fails without
 * reporting any violation could not judge the repository, and that is never a pass.
 */
export function runTool(
  tool: string,
  args: readonly string[],
  root: string,
  rule: string,
): Violation[] {
  const result = spawnSync(tool, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.error !== undefined) {
    throw new CheckError(`${tool} cannot run: ${result.error.message}`);
  }
  const violations = warnings(result.stdout, rule, root);
  if (result.status !== 0 && violations.length === 0) {
    throw new CheckError(`${tool} failed: ${result.stderr.trim() || result.stdout.trim()}`);
  }
  return violations;
}

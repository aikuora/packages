import { describe, expect, it } from "vite-plus/test";

import { warnings } from "./report.ts";

describe("warnings", () => {
  it("turns a warning with a line into a violation, relative to the root", () => {
    const report = "/repo/packages/ui/src/a.ts:12: warning: decide has 11 CCN\n";
    expect(warnings(report, "complexity", "/repo")).toEqual([
      { path: "packages/ui/src/a.ts", line: 12, rule: "complexity", message: "decide has 11 CCN" },
    ]);
  });

  it("reads a warning with a column", () => {
    const report = "src/a.ts:3:7: warning: Found duplicated code\n";
    expect(warnings(report, "duplication", "/repo")).toEqual([
      { path: "src/a.ts", line: 3, rule: "duplication", message: "Found duplicated code" },
    ]);
  });

  it("ignores every other line", () => {
    expect(warnings("Detected 0 clones\n\n", "duplication", "/repo")).toEqual([]);
  });
});

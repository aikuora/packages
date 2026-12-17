import { describe, expect, it } from "vite-plus/test";

import { judgeMarkers, judgeOsvIgnores } from "./reasons.ts";

const LINT = "oxlint-disable-next-line";
const COPY = "jscpd:ignore-start";

describe("judgeMarkers", () => {
  it("reports a suppression without its reason, at its line", () => {
    const text = `const a = 1;\n// ${LINT} max-params\nfunction f() {}\n`;
    expect(judgeMarkers("src/a.ts", text, [LINT])).toEqual([
      {
        path: "src/a.ts",
        line: 2,
        rule: "reasons",
        message: `\`${LINT}\` without \` -- <reason>\``,
      },
    ]);
  });

  it("passes a suppression that names its reason after ` -- `", () => {
    const text = `// ${LINT} max-params -- the callback signature is the browser's\n`;
    expect(judgeMarkers("src/a.ts", text, [LINT])).toEqual([]);
  });

  it("refuses an empty reason", () => {
    expect(judgeMarkers("src/a.ts", `// ${LINT} max-params -- \n`, [LINT])).toHaveLength(1);
  });

  it("judges each marker of a line on its own", () => {
    const text = `/* ${COPY} -- two fixtures */ // ${LINT}\n`;
    expect(judgeMarkers("src/a.ts", text, [COPY, LINT]).map((v) => v.message)).toEqual([
      `\`${LINT}\` without \` -- <reason>\``,
    ]);
  });
});

describe("judgeOsvIgnores", () => {
  it("reports an ignored vulnerability without a reason", () => {
    const text =
      '[[IgnoredVulns]]\nid = "GHSA-1"\n\n[[IgnoredVulns]]\nid = "GHSA-2"\nreason = "unused"\n';
    expect(judgeOsvIgnores("osv-scanner.toml", text)).toEqual([
      {
        path: "osv-scanner.toml",
        line: 1,
        rule: "reasons",
        message: "an ignored vulnerability without its reason",
      },
    ]);
  });

  it("refuses an empty reason", () => {
    expect(judgeOsvIgnores("osv-scanner.toml", '[[IgnoredVulns]]\nreason = ""\n')).toHaveLength(1);
  });
});

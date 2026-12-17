import { describe, expect, it } from "vite-plus/test";

import { codeWithoutTests } from "./sources.ts";

describe("codeWithoutTests", () => {
  it("keeps code and leaves out tests and other files", () => {
    const paths = [
      "packages/ui/src/button/button.tsx",
      "packages/ui/src/button/button.test.tsx",
      "packages/ui/tests/apps/plain.ts",
      "packages/ui/src/theme/theme.css",
      "tools/checks/main.ts",
      "README.md",
    ];
    expect(codeWithoutTests(paths)).toEqual([
      "packages/ui/src/button/button.tsx",
      "tools/checks/main.ts",
    ]);
  });
});

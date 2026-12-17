import { afterEach, describe, expect, it } from "vite-plus/test";

import { expectAaContrast } from "../../testing/accessibility.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { Facts } from "./index.ts";

afterEach(unmountAll);

function effect() {
  return (
    <Facts.Root>
      <Facts.Item>
        <Facts.Label>Writes to</Facts.Label>
        <Facts.Value mono>/srv/notes/2026</Facts.Value>
      </Facts.Item>
      <Facts.Item>
        <Facts.Label>Runs as</Facts.Label>
        <Facts.Value>Notes service</Facts.Value>
      </Facts.Item>
    </Facts.Root>
  );
}

describe("Facts", () => {
  it("is a description list of items, each a label and its value", () => {
    const host = mount(effect());
    const list = find(host, "dl");
    expect(list.querySelectorAll("div > dt + dd")).toHaveLength(2);
    expect(find(host, "dt").textContent).toBe("Writes to");
    expect(find(host, "dd").textContent).toBe("/srv/notes/2026");
  });

  it("sets a mono value in the code font and any other in the interface font", () => {
    const host = mount(
      <Theme name="aikuora" mode="dark">
        {effect()}
      </Theme>,
    );
    const [mono, plain] = host.querySelectorAll("dd");
    expect(getComputedStyle(mono!).fontFamily).toContain("Fragment Mono");
    expect(getComputedStyle(plain!).fontFamily).toContain("Hanken Grotesk");
  });

  it("draws another element through render on every part", () => {
    const host = mount(
      <Facts.Root render={<section />}>
        <Facts.Item render={<article />}>
          <Facts.Label render={<h3 />}>Writes to</Facts.Label>
          <Facts.Value render={<p />}>/srv/notes</Facts.Value>
        </Facts.Item>
      </Facts.Root>,
    );
    expect(find(host, "section > article > h3 + p")).toBeTruthy();
  });

  it("keeps the browser's own margins off its parts", () => {
    const host = mount(effect());
    expect(getComputedStyle(find(host, "dd")).marginLeft).toBe("0px");
    expect(getComputedStyle(find(host, "dl")).marginTop).toBe("0px");
  });

  it.each(THEME_MODES)("has text at AA contrast in $label", ({ name, mode, label }) => {
    const host = mount(
      <Theme name={name} mode={mode}>
        {effect()}
      </Theme>,
    );
    expectAaContrast(host, label);
  });
});

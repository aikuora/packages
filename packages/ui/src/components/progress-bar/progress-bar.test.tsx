import { afterEach, describe, expect, it } from "vite-plus/test";

import { contrastRatio, groundOf, toRgba } from "../../testing/colors.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { ProgressBar } from "./index.ts";

afterEach(unmountAll);

const barOf = (host: HTMLElement) => find(host, "[role=progressbar] > div > div");

describe("ProgressBar", () => {
  it("is a progress bar named by its label, never a live region", () => {
    const host = mount(<ProgressBar.Root label="Uploading" value={0.42} />);
    const bar = find(host, "[role=progressbar]");
    expect(bar.getAttribute("aria-label")).toBe("Uploading");
    expect(bar.getAttribute("aria-valuenow")).toBe("42");
    expect(host.querySelector("[aria-live]")).toBeNull();
    // Base UI's own hidden "x", which steadies how a screen reader reads the bar, is all its text.
    expect(
      [...bar.children]
        .filter((child) => child.getAttribute("role") !== "presentation")
        .map((child) => child.textContent),
    ).toEqual([""]);
  });

  it("says its progress in the words it is given", () => {
    const host = mount(
      <ProgressBar.Root label="Uploading" value={0.42} valueText="42 of 100 files" />,
    );
    expect(find(host, "[role=progressbar]").getAttribute("aria-valuetext")).toBe("42 of 100 files");
  });

  it("fills its track as far as what went", () => {
    const host = mount(
      <div style={{ width: 400 }}>
        <ProgressBar.Root label="Uploading" value={0.25} />
      </div>,
    );
    const bar = barOf(host);
    expect(
      bar.getBoundingClientRect().width / bar.parentElement!.getBoundingClientRect().width,
    ).toBeCloseTo(0.25, 1);
  });

  it.each(THEME_MODES)("draws its bar at 3:1 on its track in $label", ({ name, mode, label }) => {
    const host = mount(
      <Theme name={name} mode={mode}>
        <ProgressBar.Root label="Uploading" value={0.5} />
      </Theme>,
    );
    const bar = barOf(host);
    const ratio = contrastRatio(
      toRgba(getComputedStyle(bar).backgroundColor),
      groundOf(bar.parentElement!),
    );
    expect(ratio, label).toBeGreaterThanOrEqual(3);
  });
});

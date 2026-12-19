import { afterEach, describe, expect, it } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";

import { expectAaContrast } from "../../testing/accessibility.ts";
import { contrastRatio, groundOf, toRgba } from "../../testing/colors.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { BarChart } from "./index.ts";

afterEach(unmountAll);

const VALUES = [12, 0, 30, 60];
const LABELS = ["Dec 15", "Dec 16", "Dec 17", "Dec 18"];

function Chart(props: { current?: boolean; max?: number }) {
  return (
    <BarChart.Root
      values={VALUES}
      labels={LABELS}
      unit="actions"
      label="Actions per day"
      {...props}
    />
  );
}

const bars = (host: HTMLElement) =>
  [...host.querySelectorAll<HTMLElement>("[data-bar]")].map((bar) => ({
    height: bar.getBoundingClientRect().height,
    fill: getComputedStyle(bar).backgroundColor,
  }));

describe("BarChart", () => {
  it("is a figure named by its label, its values read from a table a screen reader finds", () => {
    const host = mount(<Chart />);
    const figure = find(host, "figure");
    expect(figure.getAttribute("aria-label")).toBe("Actions per day");
    const rows = [...figure.querySelectorAll("table tr")].map((row) =>
      [...row.children].map((cell) => cell.textContent),
    );
    expect(rows).toEqual(LABELS.map((label, index) => [label, `${VALUES[index]} actions`]));
    expect(find(figure, "div[aria-hidden=true]")).toBeTruthy();
  });

  it("draws each bar as tall as its share of the largest, and one for nothing still shows", () => {
    const [first, empty, third, last] = bars(mount(<Chart />));
    expect(last!.height).toBe(56);
    expect(third!.height).toBe(28);
    expect(first!.height).toBeGreaterThan(empty!.height);
    expect(empty!.height).toBeGreaterThan(0);
  });

  it("scales to a shared max, so charts side by side compare", () => {
    const [, , , last] = bars(mount(<Chart max={120} />));
    expect(last!.height).toBe(28);
  });

  it("lights the last bar as the period going on, unless told not to", () => {
    const lit = bars(mount(<Chart />));
    expect(lit[3]!.fill).not.toBe(lit[2]!.fill);
    const still = bars(mount(<Chart current={false} />));
    expect(still[3]!.fill).toBe(still[2]!.fill);
  });

  it("says a bar's period and figure under the pointer", async () => {
    const host = mount(<Chart />);
    await userEvent.hover(host.querySelectorAll("[data-bar]")[2]!.parentElement!);
    await expect
      .poll(() => host.querySelector("figure > div[aria-hidden=true] + div")?.textContent)
      .toBe("Dec 17 30 actions");
  });

  it.each(THEME_MODES)("draws every bar with a value at 3:1 on its ground in $label", (each) => {
    const host = mount(
      <Theme name={each.name} mode={each.mode}>
        <Chart />
      </Theme>,
    );
    const drawn = [...host.querySelectorAll<HTMLElement>("[data-bar]")].filter(
      (_, index) => VALUES[index] !== 0,
    );
    for (const bar of drawn) {
      const ratio = contrastRatio(
        toRgba(getComputedStyle(bar).backgroundColor),
        groundOf(bar.parentElement!),
      );
      expect(ratio, each.label).toBeGreaterThanOrEqual(3);
    }
  });

  it.each(THEME_MODES)("has its tooltip's words at AA contrast in $label", async (each) => {
    const host = mount(
      <Theme name={each.name} mode={each.mode} className="pt-20">
        <Chart />
      </Theme>,
    );
    await userEvent.hover(host.querySelectorAll("[data-bar]")[0]!.parentElement!);
    await expect.poll(() => host.querySelector("figure > div + div")).not.toBeNull();
    expectAaContrast(find(host, "figure > div + div"), each.label);
  });
});

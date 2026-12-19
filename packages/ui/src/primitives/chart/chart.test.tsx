import { afterEach, describe, expect, it } from "vite-plus/test";

import { contrastRatio, toRgba } from "../../testing/colors.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find, tokenAt } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { namedCategories, ringParts, ringShare, spokeAt, valueAxis } from "./index.ts";

afterEach(unmountAll);

describe("the axes of a chart", () => {
  it("reach a round value past the highest, from zero, named at even steps", () => {
    const axis = valueAxis([3, 41, 17], 100);
    expect(axis.ticks).toEqual([0, 10, 20, 30, 40, 50]);
    expect(axis.at(0)).toBe(100);
    expect(axis.at(50)).toBe(0);
  });

  it("name only whole values when its values are never split", () => {
    expect(valueAxis([1, 2], 100).ticks).toEqual([0, 0.5, 1, 1.5, 2]);
    expect(valueAxis([1, 2], 100, { whole: true }).ticks).toEqual([0, 1, 2]);
    expect(valueAxis([1], 100, { whole: true }).ticks).toEqual([0, 1]);
  });

  it("name zero alone when every value is zero", () => {
    const axis = valueAxis([0, 0, 0], 100, { whole: true });
    expect(axis.ticks).toEqual([0]);
    expect(axis.at(0)).toBe(100);
  });

  it("name every category when they are few, and five with the marked one when they are many", () => {
    expect(namedCategories(5, 4)).toEqual([0, 1, 2, 3, 4]);
    expect(namedCategories(14, 12)).toEqual([0, 3, 7, 12, 13]);
    expect(namedCategories(14, 13)).toEqual([0, 3, 7, 10, 13]);
    expect(namedCategories(14, undefined)).toEqual([0, 3, 7, 10, 13]);
  });
});

describe("the geometry of round charts", () => {
  it("splits a ring by shares and draws none for a part of nothing", () => {
    const parts = ringParts([2, 0, 1], 50, 30, 2);
    expect(parts[0]).not.toBe("");
    expect(parts[1]).toBe("");
    expect(parts[2]).not.toBe("");
  });

  it("draws a share past one as the whole ring", () => {
    expect(ringShare(1.2, 50, 30)).toBe(ringShare(1, 50, 30));
    expect(ringShare(0, 50, 30)).not.toBe(ringShare(1, 50, 30));
  });

  it("starts the spokes upward and goes clockwise", () => {
    const [x0, y0] = spokeAt(0, 4, 10);
    const [x1, y1] = spokeAt(1, 4, 10);
    expect([Math.round(x0), Math.round(y0)]).toEqual([0, -10]);
    expect([Math.round(x1), Math.round(y1)]).toEqual([10, 0]);
  });
});

// The grounds a chart sits on: the page, a panel and a raised panel.
const GROUNDS = ["--ui-bg", "--ui-surface-1", "--ui-surface-2"] as const;
const MARKS = ["--ui-chart-1", "--ui-chart-2", "--ui-chart-3", "--ui-chart-4", "--ui-line-dim"];

describe("the colors of a chart's series", () => {
  it.each(THEME_MODES)(
    "stand at 3:1 or more on every ground in $label",
    ({ name, mode, label }) => {
      const theme = find(
        mount(<Theme name={name} mode={mode} data-testid="theme" />),
        "[data-testid=theme]",
      );
      const ratios = MARKS.flatMap((mark) =>
        GROUNDS.map((ground) => ({
          mark,
          ground,
          ratio: contrastRatio(toRgba(tokenAt(theme, mark)), toRgba(tokenAt(theme, ground))),
        })),
      );
      expect(
        ratios.filter(({ ratio }) => ratio < 3),
        label,
      ).toEqual([]);
    },
  );

  it.each(THEME_MODES)("are four apart from one another in $label", ({ name, mode }) => {
    const theme = find(
      mount(<Theme name={name} mode={mode} data-testid="theme" />),
      "[data-testid=theme]",
    );
    const colors = MARKS.slice(0, 4).map((mark) => toRgba(tokenAt(theme, mark)).join());
    expect(new Set(colors).size).toBe(4);
  });
});

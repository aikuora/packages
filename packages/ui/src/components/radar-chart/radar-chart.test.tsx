import { afterEach, describe, expect, it } from "vite-plus/test";

import { expectAaContrast } from "../../testing/accessibility.ts";
import {
  expectMarksAt3,
  expectSvgTextAa,
  measured,
  mountChart,
  tableRows,
} from "../../testing/charts.tsx";
import { unmountAll } from "../../testing/mount.tsx";
import { find, tokenAt } from "../../testing/read.ts";
import { sameColor } from "../../testing/states.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { RadarChart } from "./index.ts";

afterEach(unmountAll);

const AXES = ["Tools", "Agents", "Skills", "Views", "Connectors"] as const;

function Use() {
  return (
    <RadarChart.Root
      label="Use by kind"
      axes={AXES}
      series={[
        { key: "oct", label: "October", values: [30, 12, 20, 8, 15] },
        { key: "nov", label: "November", values: [40, 18, 22, 10, 25] },
      ]}
      unit="count"
    />
  );
}

describe("RadarChart", () => {
  it("is a figure named by its label, whose values a screen reader reads as a table", async () => {
    const host = mountChart(<Use />);
    await measured(host);
    const figure = find(host, "figure");
    expect(figure.getAttribute("aria-label")).toBe("Use by kind");
    expect(tableRows(figure)).toEqual([
      ["", ...AXES],
      ["October", "30", "12", "20", "8", "15"],
      ["November", "40", "18", "22", "10", "25"],
    ]);
  });

  it("draws a spoke and a name per axis, its guides, and a polygon per series after them", async () => {
    const host = mountChart(<Use />);
    await measured(host);
    expect([...host.querySelectorAll("svg text")].map((text) => text.textContent)).toEqual([
      ...AXES,
    ]);
    expect(host.querySelectorAll("line")).toHaveLength(5);
    const polygons = [...host.querySelectorAll("polygon")];
    const [october, november] = polygons.slice(-2);
    expect(sameColor(getComputedStyle(october!).stroke, tokenAt(october!, "--ui-chart-1"))).toBe(
      true,
    );
    expect(sameColor(getComputedStyle(november!).stroke, tokenAt(november!, "--ui-chart-2"))).toBe(
      true,
    );
    expect(polygons.length).toBeGreaterThan(2);
  });

  it.each(THEME_MODES)(
    "draws its series at 3:1 and its words at AA in $label",
    async ({ name, mode, label }) => {
      const host = mountChart(<Use />, { name, mode });
      await measured(host);
      const polygons = [...host.querySelectorAll("polygon")];
      for (const polygon of polygons.slice(-2)) {
        polygon.setAttribute("data-series", "");
      }
      expectMarksAt3(host, "polygon[data-series]", label, "stroke");
      expectSvgTextAa(host, label);
      expectAaContrast(find(host, "ul"), label);
    },
  );
});

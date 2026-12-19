import { useState } from "react";
import type { ReactElement } from "react";

import { Hidden } from "../../primitives/hidden/index.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { bar, chart } from "./bar-chart.variants.ts";

/** The height of a bar for no value, and the least a bar of any value takes, so it shows. */
const EMPTY_HEIGHT = 2;
const LEAST_HEIGHT = 3;

export type RootProps = Omit<PartProps<"figure">, "children"> & {
  /** One value per bar, in the order they are drawn, the oldest first. */
  values: readonly number[];
  /** What each bar is, as the person reads it, such as "Dec 18": one per value. */
  labels: readonly string[];
  /** What one unit is called, after a figure: "actions". */
  unit: string;
  /** The chart's name, which a screen reader says before its values. */
  label: string;
  /**
   * Lights the last bar, as the day that is going on.
   * @default true
   */
  current?: boolean;
  /** The value a full bar stands for, so several charts side by side compare; unset, the largest. */
  max?: number;
  /**
   * The height of a full bar, in pixels.
   * @default 56
   */
  height?: number;
};

function levelOf(value: number, last: boolean, current: boolean, pointed: boolean) {
  if (value === 0) {
    return "none";
  }
  if (last && current) {
    return "current";
  }
  return pointed ? "pointed" : "rest";
}

type ValuesProps = Pick<RootProps, "values" | "labels" | "unit">;

/** Every period and its figure, as a table a screen reader reads in the drawing's place. */
function Values({ values, labels, unit }: ValuesProps) {
  return (
    <Hidden render={<table />}>
      <tbody>
        {values.map((value, index) => (
          <tr key={index}>
            <th scope="row">{labels[index]}</th>
            <td>{`${value} ${unit}`}</td>
          </tr>
        ))}
      </tbody>
    </Hidden>
  );
}

/**
 * How much there was in each of a few periods, such as the actions of the last 14 days, as thin bars
 * from one baseline, the last lit. One series in the ink: several are drawn as one chart each,
 * side by side, never stacked in colors. Under the pointer a bar says its period and its figure; a
 * screen reader reads every value from a table in its place.
 */
export function Root({
  values,
  labels,
  unit,
  label,
  current = true,
  max,
  height = 56,
  ...rest
}: RootProps): ReactElement {
  const [pointed, setPointed] = useState<number | null>(null);
  const slots = chart();
  const top = Math.max(1, max ?? Math.max(0, ...values));
  const heightOf = (value: number) =>
    value <= 0
      ? EMPTY_HEIGHT
      : Math.max(LEAST_HEIGHT, Math.round((Math.min(value, top) / top) * height));
  return usePart("figure", slots.root(), rest, {
    "aria-label": label,
    children: (
      <>
        <div
          aria-hidden="true"
          className={slots.plot()}
          style={{ height }}
          onMouseLeave={() => setPointed(null)}
        >
          {values.map((value, index) => (
            <div key={index} className={slots.band()} onMouseEnter={() => setPointed(index)}>
              <div
                data-bar=""
                className={bar({
                  level: levelOf(value, index === values.length - 1, current, pointed === index),
                })}
                style={{ height: heightOf(value) }}
              />
            </div>
          ))}
        </div>
        {pointed === null ? null : (
          <div
            aria-hidden="true"
            className={slots.tip()}
            style={{ left: `${((pointed + 0.5) / values.length) * 100}%` }}
          >
            <span className={slots.tipLabel()}>{labels[pointed]}</span>{" "}
            <span className={slots.tipValue()}>{values[pointed]}</span> {unit}
          </div>
        )}
        <Values values={values} labels={labels} unit={unit} />
      </>
    ),
  });
}

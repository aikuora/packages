import { Meter as BaseMeter } from "@base-ui/react/meter";
import type { ReactElement } from "react";

import { cn } from "../../utils/cn.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { figure, head, indicator, label, root, track, value } from "./meter.variants.ts";

/** The share of the limit from which a meter is near it. */
const NEAR = 0.8;

export type RootProps = Omit<BaseMeter.Root.Props, "className"> & {
  className?: string;
  /**
   * The share of `max`, from 0 to 1, from which the meter is drawn as near its limit.
   * @default 0.8
   */
  near?: number;
};

/**
 * How much of a limit is used, such as the emails a company sent today of the ones it may send: a
 * `meter` with its `Label`, its `Value` in words and its `Track`. `value` and `max` say the amounts;
 * `aria-valuetext` says them the way the `Value` does, for a screen reader, which otherwise hears a
 * percentage.
 */
export function Root({
  near = NEAR,
  className,
  value: used,
  max = 100,
  ...rest
}: RootProps): ReactElement {
  const share = max <= 0 ? 1 : used / max;
  return (
    <BaseMeter.Root
      {...rest}
      value={used}
      max={max}
      data-near={share >= near ? "" : undefined}
      className={cn(root(), className)}
    />
  );
}

export type HeadProps = PartProps<"div">;

/** The line above the track: the `Label`, and the `Value` at its end. */
export function Head(props: HeadProps): ReactElement {
  return usePart("div", head(), props);
}

export type LabelProps = Omit<BaseMeter.Label.Props, "className"> & { className?: string };

/** What the meter measures, which names it for a screen reader. */
export function Label({ className, ...rest }: LabelProps): ReactElement {
  return <BaseMeter.Label {...rest} className={cn(label(), className)} />;
}

export type ValueProps = PartProps<"span">;

/**
 * The amounts in words, such as "164 of 300 emails", the used one in a `Figure`. A screen reader
 * hears them from the meter's `aria-valuetext`, so the words are hidden from it.
 */
export function Value(props: ValueProps): ReactElement {
  return usePart("span", value(), props, { "aria-hidden": true });
}

export type FigureProps = PartProps<"span">;

/** The amount used, in the ink, inside the `Value`. */
export function Figure(props: FigureProps): ReactElement {
  return usePart("span", figure(), props);
}

export type TrackProps = Omit<BaseMeter.Track.Props, "className" | "children"> & {
  className?: string;
};

/** The thin well with the bar of what is used. */
export function Track({ className, ...rest }: TrackProps): ReactElement {
  return (
    <BaseMeter.Track {...rest} className={cn(track(), className)}>
      <BaseMeter.Indicator className={indicator()} />
    </BaseMeter.Track>
  );
}

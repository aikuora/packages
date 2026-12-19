import { Progress } from "@base-ui/react/progress";
import type { ReactElement } from "react";

import { cn } from "../../utils/cn.ts";
import { progressBar } from "./progress-bar.variants.ts";

export interface RootProps {
  /** What is going, such as the name of the file going up, which names the bar. */
  label: string;
  /** How much of it went, from 0 to 1. */
  value: number;
  /** How that reads, such as "12 of 40 MB", which a screen reader says instead of a percentage. */
  valueText?: string | undefined;
  className?: string | undefined;
}

/**
 * How much of something went: a `progressbar`, a thin sunken track with a bar as long as what went,
 * since it is data, the one thing that moves where it sits. It draws no text: whoever places it
 * shows what it measures beside it. It is never a live region, so its progress is never announced:
 * whoever places it announces what ends.
 */
export function Root({ label, value, valueText, className }: RootProps): ReactElement {
  const slots = progressBar();
  return (
    <Progress.Root
      value={value * 100}
      aria-label={label}
      {...(valueText === undefined ? {} : { "aria-valuetext": valueText })}
      className={className}
    >
      <Progress.Track className={cn(slots.track())}>
        <Progress.Indicator className={slots.bar()} />
      </Progress.Track>
    </Progress.Root>
  );
}

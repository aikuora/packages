import { overlaySurface } from "../../primitives/overlay/index.ts";
import { tv } from "../../utils/cn.ts";

export const chart = tv({
  slots: {
    root: "ak:relative ak:m-0 ak:min-w-0 ak:font-ui",
    plot: "ak:flex ak:items-end ak:gap-[3px]",
    band: "ak:relative ak:flex ak:h-full ak:min-w-[3px] ak:flex-1 ak:items-end",
    tip: [
      ...overlaySurface,
      "ak:pointer-events-none ak:absolute ak:bottom-full ak:z-10 ak:mb-ui-2 ak:-translate-x-1/2",
      "ak:rounded-ui-sm ak:px-ui-2 ak:py-1 ak:text-meta ak:whitespace-nowrap",
    ],
    tipLabel: "ak:text-muted",
    tipValue: "ak:tabular-nums",
  },
});

/**
 * A bar: thin, its top rounded and its foot square on the baseline. A day with nothing is a line of
 * the rule; the others are the dim line, and the bar under the pointer a step stronger; the day
 * going on, the last, is the ink itself. In forced colors a bar keeps an edge, since its fill goes.
 */
export const bar = tv({
  base: [
    "ak:mx-auto ak:box-border ak:w-full ak:max-w-[14px] ak:rounded-t-[3px] ak:rounded-b-[1px]",
    "ak:transition-colors ak:duration-(--ui-duration-fast) ak:ease-ui ak:motion-reduce:transition-none",
    "ak:forced-colors:border ak:forced-colors:border-solid",
  ],
  variants: {
    level: {
      none: "ak:bg-rule",
      rest: "ak:bg-line-dim",
      pointed: "ak:bg-ink/70",
      current: "ak:bg-ink",
    },
  },
  defaultVariants: { level: "rest" },
});

import { tv } from "../../utils/cn.ts";

/**
 * A progress bar: a thin track sunk into the surface, with a bar of the first chart color as long
 * as what went, easing into each step only for whoever has not asked for less motion. In forced
 * colors the bar keeps an edge, since its fill goes.
 */
export const progressBar = tv({
  slots: {
    track: "ak:h-1 ak:overflow-hidden ak:rounded-full ak:bg-surface-3 ak:shadow-ui-well",
    bar: [
      "ak:box-border ak:h-full ak:bg-chart-1 ak:forced-colors:border ak:forced-colors:border-solid",
      "ak:transition-[width] ak:duration-(--ui-duration) ak:ease-ui ak:motion-reduce:transition-none",
    ],
  },
});

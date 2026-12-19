import { tv } from "../../utils/cn.ts";

/**
 * A meter: its label and, at the end of the same line, the share used, muted, in digits all as
 * wide; under them a thin track sunk into the surface, with a bar of the first chart color as long
 * as that share, since it is data. In forced colors the bar keeps an edge, since its fill goes.
 */
export const meter = tv({
  slots: {
    root: "ak:min-w-0 ak:font-ui",
    head: "ak:flex ak:items-baseline ak:justify-between ak:gap-ui-2 ak:text-body",
    label: "ak:min-w-0 ak:text-ink",
    share: "ak:shrink-0 ak:text-muted ak:tabular-nums",
    track: "ak:mt-ui-1 ak:h-1 ak:overflow-hidden ak:rounded-full ak:bg-surface-3 ak:shadow-ui-well",
    bar: "ak:box-border ak:h-full ak:bg-chart-1 ak:forced-colors:border ak:forced-colors:border-solid",
  },
});

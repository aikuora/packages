import { tv } from "../../utils/cn.ts";

export const root = tv({
  base: "ak:group/meter ak:flex ak:min-w-0 ak:flex-col ak:gap-ui-2 ak:font-ui",
});
export const head = tv({ base: "ak:flex ak:items-baseline ak:gap-ui-2" });
export const label = tv({
  base: "ak:min-w-0 ak:flex-1 ak:truncate ak:text-nav ak:text-ink",
});
export const value = tv({ base: "ak:shrink-0 ak:text-meta ak:text-muted ak:tabular-nums" });
export const figure = tv({ base: "ak:text-ink" });

/** The track: a thin well, sunk into the surface. */
export const track = tv({
  base: "ak:h-1.5 ak:overflow-hidden ak:rounded-full ak:bg-surface-3 ak:shadow-ui-well",
});

/**
 * How much is used: a bar of the dim line, which turns to the waiting ink once the meter is near its
 * limit, so nearing it shows before it is reached. In forced colors it keeps an edge, since its fill
 * goes.
 */
export const indicator = tv({
  base: [
    "ak:box-border ak:h-full ak:rounded-full ak:bg-line-dim",
    "ak:group-data-near/meter:bg-status-wait-ink",
    "ak:forced-colors:border ak:forced-colors:border-solid",
  ],
});

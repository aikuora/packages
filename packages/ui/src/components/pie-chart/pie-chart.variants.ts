import { tv } from "../../utils/cn.ts";

/** A pie: a circle 160 px across, its legend under it, both at the start of the line. */
export const pieChart = tv({
  slots: { root: "ak:items-start", holder: "ak:size-40", drawing: "ak:block" },
});

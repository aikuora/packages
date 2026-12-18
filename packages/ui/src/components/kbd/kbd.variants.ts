import { tv } from "../../utils/cn.ts";

/** A key to press: the code face on a small raised step. */
export const root = tv({
  base: [
    "ak:inline-flex ak:h-5 ak:min-w-5 ak:items-center ak:justify-center ak:rounded-[5px]",
    "ak:bg-surface-2 ak:px-1 ak:font-code ak:text-[11px] ak:leading-none ak:text-muted",
    "ak:shadow-ui-control ak:[font-variant-ligatures:none]",
  ],
});

/** Keys pressed together, side by side. */
export const group = tv({ base: "ak:inline-flex ak:items-center ak:gap-0.5 ak:font-code" });

import { focusRing } from "../../primitives/focus/index.ts";
import { tv } from "../../utils/cn.ts";

export const root = tv({ base: "ak:flex ak:flex-col ak:gap-ui-3 ak:font-ui" });

/** The tabs sit in one small group, as the mode control of a site does. */
export const list = tv({
  base: [
    "ak:box-border ak:inline-flex ak:self-start ak:gap-0.5 ak:rounded-ui-sm ak:bg-surface-2 ak:p-[3px]",
    "ak:shadow-ui-control",
  ],
});

/** A tab: muted until it is the one shown, which is lit by a press of the ink. */
export const tab = tv({
  base: [
    "ak:box-border ak:inline-flex ak:h-7 ak:items-center ak:justify-center ak:gap-ui-1 ak:px-ui-3",
    "ak:m-0 ak:rounded-[7px] ak:border-0 ak:bg-transparent ak:text-muted ak:font-ui ak:text-nav",
    "ak:font-(weight:--ui-weight-medium) ak:leading-none ak:whitespace-nowrap ak:cursor-pointer",
    "ak:select-none ak:transition-colors ak:duration-(--ui-duration-fast) ak:ease-ui",
    "ak:motion-reduce:transition-none",
    "ak:not-data-disabled:hover:text-ink ak:data-active:bg-press ak:data-active:text-ink",
    "ak:data-disabled:cursor-not-allowed ak:data-disabled:text-disabled",
    focusRing,
  ],
});

export const panel = tv({ base: ["ak:min-w-0 ak:rounded-ui-md", focusRing] });

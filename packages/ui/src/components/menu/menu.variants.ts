import { tv } from "../../utils/cn.ts";

/** The menu's box: the theme's overlay surface, lifted to the top step, never taller than the screen. */
export const popup = tv({
  base: [
    "ak:box-border ak:min-w-48 ak:max-h-(--available-height) ak:overflow-y-auto ak:overscroll-contain",
    "ak:rounded-ui-lg ak:bg-surface-overlay ak:p-ui-1 ak:shadow-ui-3 ak:backdrop-blur-(--ui-blur-overlay)",
    "ak:font-ui ak:text-ink ak:outline-none ak:origin-(--transform-origin)",
    "ak:transition-[opacity,scale] ak:duration-(--ui-duration-fast) ak:ease-ui ak:motion-reduce:transition-none",
    "ak:data-starting-style:scale-[0.98] ak:data-starting-style:opacity-0",
    "ak:data-ending-style:opacity-0",
  ],
});

/** An item: the highlighted one, by the keyboard or the pointer, lit by a press of the ink. */
export const item = tv({
  base: [
    "ak:flex ak:min-h-8 ak:cursor-pointer ak:items-center ak:gap-ui-2 ak:rounded-ui-sm ak:px-ui-3",
    "ak:py-ui-1 ak:text-nav ak:text-ink ak:outline-none ak:select-none",
    "ak:data-highlighted:bg-press ak:data-disabled:cursor-not-allowed ak:data-disabled:text-disabled",
  ],
});

/** The mark of the chosen item, at the end of its row. */
export const check = tv({ base: "ak:ml-auto ak:inline-flex ak:shrink-0 ak:pl-ui-3 ak:text-ink" });

export const groupLabel = tv({
  base: "ak:px-ui-3 ak:pt-ui-2 ak:pb-ui-1 ak:text-meta ak:font-(weight:--ui-weight-medium) ak:text-muted",
});
export const separator = tv({ base: "ak:mx-ui-2 ak:my-ui-1 ak:h-px ak:bg-rule" });

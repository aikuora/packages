import { tv } from "../../utils/cn.ts";

export const popup = tv({ base: "ak:max-h-[min(34rem,calc(100dvh-8rem))] ak:gap-0 ak:p-0" });

/** The search field: the dialog's own top row, the glyph before it, the line under it. */
export const field = tv({
  base: [
    "ak:flex ak:items-center ak:gap-ui-3 ak:border-b ak:border-rule ak:px-ui-4 ak:text-muted",
    "ak:focus-within:text-ink",
  ],
});
export const input = tv({
  base: [
    "ak:h-12 ak:w-full ak:min-w-0 ak:border-0 ak:bg-transparent ak:p-0 ak:font-ui ak:text-body",
    "ak:text-ink ak:outline-none ak:placeholder:text-muted",
  ],
});

export const list = tv({
  base: "ak:min-h-0 ak:flex-1 ak:overflow-y-auto ak:overscroll-contain ak:p-ui-2 ak:empty:hidden",
});
export const group = tv({ base: "ak:not-last:mb-ui-2" });
export const groupLabel = tv({
  base: "ak:px-ui-3 ak:pt-ui-2 ak:pb-ui-1 ak:text-meta ak:font-(weight:--ui-weight-medium) ak:text-muted",
});

/** A result: the highlighted one, by the keyboard or the pointer, lit by a press of the ink. */
export const item = tv({
  base: [
    "ak:flex ak:min-h-9 ak:cursor-pointer ak:items-center ak:gap-ui-3 ak:rounded-ui-sm ak:px-ui-3",
    "ak:py-ui-2 ak:text-nav ak:text-ink ak:outline-none ak:select-none ak:scroll-my-ui-2",
    "ak:data-highlighted:bg-press",
  ],
});
export const empty = tv({
  base: "ak:px-ui-5 ak:py-ui-6 ak:text-nav ak:text-muted ak:empty:hidden",
});

/** A key to press: the code face on a raised step. */
export const shortcut = tv({
  base: [
    "ak:inline-flex ak:h-5 ak:min-w-5 ak:items-center ak:justify-center ak:gap-0.5 ak:rounded-[5px]",
    "ak:bg-surface-2 ak:px-1 ak:font-code ak:text-[11px] ak:leading-none ak:text-muted",
    "ak:shadow-ui-control",
  ],
});
export const footer = tv({
  base: [
    "ak:flex ak:flex-wrap ak:items-center ak:gap-x-ui-4 ak:gap-y-ui-1 ak:border-t ak:border-rule",
    "ak:px-ui-4 ak:py-ui-2 ak:text-meta ak:text-muted",
  ],
});

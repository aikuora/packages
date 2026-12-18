import { tv } from "../../utils/cn.ts";

/** The page behind an open dialog: the theme's scrim, blurred, so the dialog is all that reads. */
export const backdrop = tv({
  base: [
    "ak:fixed ak:inset-0 ak:z-50 ak:bg-scrim ak:backdrop-blur-(--ui-blur-scrim)",
    "ak:transition-opacity ak:duration-(--ui-duration) ak:ease-ui ak:motion-reduce:transition-none",
    "ak:data-starting-style:opacity-0 ak:data-ending-style:opacity-0",
  ],
});

export const viewport = tv({
  base: "ak:fixed ak:inset-0 ak:z-50 ak:flex ak:justify-center ak:overflow-y-auto ak:px-ui-4",
  variants: {
    placement: {
      center: "ak:items-center ak:py-ui-6",
      top: "ak:items-start ak:pt-[min(14vh,8rem)] ak:pb-ui-6",
    },
  },
  defaultVariants: { placement: "center" },
});

/** The dialog: the theme's overlay surface, lifted to the top step. */
export const popup = tv({
  base: [
    "ak:relative ak:box-border ak:flex ak:w-full ak:flex-col ak:gap-ui-3 ak:rounded-ui-xl",
    "ak:bg-surface-overlay ak:shadow-ui-3 ak:backdrop-blur-(--ui-blur-overlay) ak:text-ink",
    "ak:font-ui ak:outline-none",
    "ak:transition-[opacity,scale] ak:duration-(--ui-duration) ak:ease-ui ak:motion-reduce:transition-none",
    "ak:data-starting-style:scale-[0.98] ak:data-starting-style:opacity-0",
    "ak:data-ending-style:scale-[0.98] ak:data-ending-style:opacity-0",
  ],
  variants: {
    size: {
      sm: "ak:max-w-sm ak:p-ui-5",
      md: "ak:max-w-lg ak:p-ui-5",
      lg: "ak:max-w-2xl ak:p-ui-2",
    },
  },
  defaultVariants: { size: "md" },
});

export const title = tv({
  base: "ak:m-0 ak:text-title ak:font-(weight:--ui-weight-medium) ak:text-ink",
});
export const description = tv({ base: "ak:m-0 ak:text-body ak:leading-[1.6] ak:text-muted" });
export const footer = tv({
  base: "ak:mt-ui-2 ak:flex ak:flex-wrap ak:items-center ak:justify-end ak:gap-ui-2",
});

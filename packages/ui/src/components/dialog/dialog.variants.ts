import { overlaySurface } from "../../primitives/overlay/index.ts";
import { scrim } from "../../primitives/scrim/index.ts";
import { tv } from "../../utils/cn.ts";

/** The page behind an open dialog: the theme's scrim, so the dialog is all that reads. */
export const backdrop = tv({ base: scrim });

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

/** The dialog: the overlay surface, its largest radius, shrinking a touch as it goes. */
export const popup = tv({
  base: [
    ...overlaySurface,
    "ak:relative ak:box-border ak:flex ak:w-full ak:flex-col ak:gap-ui-3 ak:rounded-ui-xl",
    "ak:duration-(--ui-duration) ak:data-ending-style:scale-[0.98]",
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

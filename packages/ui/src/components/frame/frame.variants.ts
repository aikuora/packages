import { tv } from "../../utils/cn.ts";

export const root = tv({
  base: "ak:box-border ak:flex ak:min-h-dvh ak:flex-col ak:bg-bg ak:text-ink ak:font-ui",
});
export const header = tv({
  base: "ak:box-border ak:flex ak:h-(--ui-nav-height) ak:items-center ak:gap-ui-3 ak:px-(--ui-gutter)",
});
export const logo = tv({ base: "ak:inline-flex ak:items-center ak:text-ink" });
export const content = tv({
  base: "ak:box-border ak:mx-auto ak:w-full ak:max-w-(--ui-page-width) ak:flex-1 ak:px-(--ui-gutter) ak:py-ui-7",
});

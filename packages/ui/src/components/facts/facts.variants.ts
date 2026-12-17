import { tv } from "../../utils/cn.ts";

export const root = tv({ base: "ak:m-0 ak:flex ak:flex-col ak:gap-ui-4 ak:font-ui" });
export const item = tv({ base: "ak:flex ak:flex-col ak:gap-ui-1" });
export const label = tv({ base: "ak:m-0 ak:text-meta ak:text-muted" });
export const value = tv({
  base: "ak:m-0 ak:text-body ak:text-ink ak:break-words",
  variants: { mono: { true: "ak:font-code" } },
});

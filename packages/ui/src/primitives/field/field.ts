import { tv } from "../../utils/cn.ts";
import { focusRing } from "../focus/index.ts";

/**
 * The look of a field, defined once: the theme's field edge and ground, a well's inset shadow, the
 * small radius, a height from the control scale, a stronger edge under the pointer, and the focus
 * ring. A text field draws it on its input; a part that holds its input beside a glyph draws it on
 * the holder, ringed while anything inside has focus (`within`); a button that opens a search draws
 * it on itself, so it reads as the field it opens.
 */
export const fieldSurface = tv({
  base: [
    "ak:box-border ak:m-0 ak:rounded-ui-sm ak:border ak:border-solid ak:border-field-edge",
    "ak:bg-field-bg ak:shadow-ui-well ak:font-ui ak:text-ink",
    "ak:transition-[border-color] ak:duration-(--ui-duration-fast) ak:ease-ui",
    "ak:motion-reduce:transition-none ak:hover:border-field-edge-hover",
  ],
  variants: {
    size: {
      sm: "ak:h-(--ui-control-sm) ak:text-nav",
      md: "ak:h-(--ui-control-md) ak:text-nav",
      lg: "ak:h-(--ui-control-lg) ak:text-body",
    },
    within: {
      false: focusRing,
      true: [
        "ak:outline-none ak:focus-within:outline-solid ak:focus-within:outline-(length:--ui-focus-width)",
        "ak:focus-within:outline-focus ak:focus-within:outline-offset-(--ui-focus-offset)",
      ],
    },
  },
  defaultVariants: { size: "md", within: false },
});

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactElement } from "react";
import type { VariantProps } from "tailwind-variants";

import { cn } from "../../utils/cn.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { button, icon } from "./button.variants.ts";
import { Spinner } from "./spinner.tsx";

export type RootProps = Omit<BaseButton.Props, "className"> &
  VariantProps<typeof button> & {
    className?: string;
    /** While true the button shows a spinner, ignores clicks and tells assistive technology it is busy. */
    loading?: boolean;
  };

/** A button. Its element changes through `render`; a link, for one, keeps the button's look. */
export function Root({
  variant,
  size,
  block,
  loading = false,
  disabled = false,
  focusableWhenDisabled = false,
  className,
  children,
  ...rest
}: RootProps): ReactElement {
  return (
    <BaseButton
      {...rest}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled || loading}
      aria-busy={loading || undefined}
      data-loading={loading ? "" : undefined}
      className={cn(button({ variant, size, block }), className)}
    >
      {loading ? <Spinner /> : null}
      {children}
    </BaseButton>
  );
}

export type IconProps = PartProps<"span">;

/** A mark beside the button's words, kept from shrinking. */
export function Icon(props: IconProps): ReactElement {
  return usePart("span", icon(), props, { "aria-hidden": true });
}

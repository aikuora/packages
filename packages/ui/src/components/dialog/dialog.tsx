import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactElement } from "react";
import type { VariantProps } from "tailwind-variants";

import { ThemeAround } from "../../theme/index.ts";
import { cn } from "../../utils/cn.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { backdrop, description, footer, popup, title, viewport } from "./dialog.variants.ts";

export type RootProps = BaseDialog.Root.Props;

/**
 * A dialog over the page. It is modal: while it is open the page behind it is inert, focus stays
 * inside it, and Escape or a press outside it closes it.
 */
export function Root(props: RootProps): ReactElement {
  return <BaseDialog.Root {...props} />;
}

export type TriggerProps = Omit<BaseDialog.Trigger.Props, "className"> & { className?: string };

/** What opens the dialog: unstyled, so `render` gives it the look of any button. */
export function Trigger({ className, ...rest }: TriggerProps): ReactElement {
  return <BaseDialog.Trigger {...rest} className={className} />;
}

export type PopupProps = Omit<BaseDialog.Popup.Props, "className"> &
  VariantProps<typeof popup> &
  VariantProps<typeof viewport> & {
    className?: string;
  };

/**
 * The dialog's box, drawn at the end of the document over the theme's scrim, in the theme, the mode
 * and the overrides of the part that opened it. `placement="top"` sets it high, for a dialog whose
 * height changes as it is used.
 */
export function Popup({ size, placement, className, ...rest }: PopupProps): ReactElement {
  return (
    <BaseDialog.Portal>
      <ThemeAround>
        <BaseDialog.Backdrop className={backdrop()} />
        <BaseDialog.Viewport className={viewport({ placement })}>
          <BaseDialog.Popup {...rest} className={cn(popup({ size }), className)} />
        </BaseDialog.Viewport>
      </ThemeAround>
    </BaseDialog.Portal>
  );
}

export type TitleProps = Omit<BaseDialog.Title.Props, "className"> & { className?: string };

/** The dialog's name, which a screen reader says as it opens. */
export function Title({ className, ...rest }: TitleProps): ReactElement {
  return <BaseDialog.Title {...rest} className={cn(title(), className)} />;
}

export type DescriptionProps = Omit<BaseDialog.Description.Props, "className"> & {
  className?: string;
};

/** What the dialog is for, said after its name. */
export function Description({ className, ...rest }: DescriptionProps): ReactElement {
  return <BaseDialog.Description {...rest} className={cn(description(), className)} />;
}

export type CloseProps = Omit<BaseDialog.Close.Props, "className"> & { className?: string };

/** What closes the dialog: unstyled, so `render` gives it the look of any button. */
export function Close({ className, ...rest }: CloseProps): ReactElement {
  return <BaseDialog.Close {...rest} className={className} />;
}

export type FooterProps = PartProps<"div">;

/** The row of the dialog's actions, at its end. */
export function Footer(props: FooterProps): ReactElement {
  return usePart("div", footer(), props);
}

import { Autocomplete } from "@base-ui/react/autocomplete";
import type { ReactElement, ReactNode } from "react";

import { cn } from "../../utils/cn.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { Dialog } from "../dialog/index.ts";
import type { DialogPopupProps, DialogRootProps, DialogTriggerProps } from "../dialog/index.ts";
import {
  empty,
  field,
  footer,
  group,
  groupLabel,
  input,
  item,
  list,
  popup,
  shortcut,
} from "./command.variants.ts";

export type RootProps = DialogRootProps;

/**
 * A command palette: a dialog with a search field over a list of results, filtered as the person
 * types. The arrow keys move through the results, Enter takes the highlighted one, Escape closes it
 * and focus goes back where it was.
 */
export function Root(props: RootProps): ReactElement {
  return <Dialog.Root {...props} />;
}

export type TriggerProps = DialogTriggerProps;

/** What opens the palette: unstyled, so `render` gives it the look of any button. */
export function Trigger(props: TriggerProps): ReactElement {
  return <Dialog.Trigger {...props} />;
}

export interface PopupProps {
  /** The palette's name, which a screen reader says as it opens. */
  label: string;
  /** What can be found: a flat list, or groups of `{ value, items }`. */
  items: readonly unknown[];
  /** The words an item is found by, when the items are objects. */
  itemToStringValue?: (item: unknown) => string;
  /** Where the focus goes as the palette closes: by default, back where it was before it opened. */
  finalFocus?: DialogPopupProps["finalFocus"];
  className?: string;
  children?: ReactNode;
}

/** The palette's box, high in the screen so its top stays put as the results change. */
export function Popup({
  label,
  items,
  itemToStringValue,
  finalFocus,
  className,
  children,
}: PopupProps): ReactElement {
  return (
    <Dialog.Popup
      size="lg"
      placement="top"
      aria-label={label}
      finalFocus={finalFocus}
      className={cn(popup(), className)}
    >
      <Autocomplete.Root
        open
        inline
        items={items}
        itemToStringValue={itemToStringValue}
        autoHighlight="always"
        keepHighlight
      >
        {children}
      </Autocomplete.Root>
    </Dialog.Popup>
  );
}

function SearchGlyph(): ReactElement {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="ak:size-4 ak:shrink-0 ak:fill-none ak:stroke-current ak:stroke-[1.5]"
    >
      <circle cx="7" cy="7" r="4.75" />
      <path d="m10.5 10.5 3.25 3.25" strokeLinecap="round" />
    </svg>
  );
}

export type InputProps = Omit<Autocomplete.Input.Props, "className"> & {
  className?: string;
  /** The field's name for a screen reader; the placeholder is not one. */
  "aria-label": string;
};

/** The search field, which has focus when the palette opens. */
export function Input({ className, ...rest }: InputProps): ReactElement {
  return (
    <div className={field()}>
      <SearchGlyph />
      <Autocomplete.Input {...rest} className={cn(input(), className)} />
    </div>
  );
}

export type ListProps = Omit<Autocomplete.List.Props, "className"> & { className?: string };

/** The results; given a function, it draws each item or group of what is left after filtering. */
export function List({ className, ...rest }: ListProps): ReactElement {
  return <Autocomplete.List {...rest} className={cn(list(), className)} />;
}

export type GroupProps = Omit<Autocomplete.Group.Props, "className"> & { className?: string };

/** A group of results, with its `items`. */
export function Group({ className, ...rest }: GroupProps): ReactElement {
  return <Autocomplete.Group {...rest} className={cn(group(), className)} />;
}

export type GroupLabelProps = Omit<Autocomplete.GroupLabel.Props, "className"> & {
  className?: string;
};

/** A group's name, above its results. */
export function GroupLabel({ className, ...rest }: GroupLabelProps): ReactElement {
  return <Autocomplete.GroupLabel {...rest} className={cn(groupLabel(), className)} />;
}

export type CollectionProps = Autocomplete.Collection.Props;

/** Inside a group, draws each of its items that is left after filtering. */
export function Collection(props: CollectionProps): ReactElement {
  return <Autocomplete.Collection {...props} />;
}

export type ItemProps = Omit<Autocomplete.Item.Props, "className"> & { className?: string };

/** A result. Its `onClick` runs on a click, and on Enter while it is highlighted. */
export function Item({ className, ...rest }: ItemProps): ReactElement {
  return <Autocomplete.Item {...rest} className={cn(item(), className)} />;
}

export type EmptyProps = Omit<Autocomplete.Empty.Props, "className"> & { className?: string };

/** What the palette says when nothing matches; announced to a screen reader as it appears. */
export function Empty({ className, ...rest }: EmptyProps): ReactElement {
  return <Autocomplete.Empty {...rest} className={cn(empty(), className)} />;
}

export type ShortcutProps = PartProps<"kbd">;

/** A key to press, such as the one that opens the palette or the one that takes a result. */
export function Shortcut(props: ShortcutProps): ReactElement {
  return usePart("kbd", shortcut(), props);
}

export type FooterProps = PartProps<"div">;

/** The palette's last row: the keys it answers to. */
export function Footer(props: FooterProps): ReactElement {
  return usePart("div", footer(), props);
}

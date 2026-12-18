import type { ReactElement, ReactNode } from "react";

import { Hidden } from "../../primitives/hidden/index.ts";
import { usePart } from "../../utils/part.ts";
import type { PartProps } from "../../utils/part.ts";
import { group, root } from "./kbd.variants.ts";

/** What a screen reader says for the keys whose caps show a symbol. */
const SPOKEN: Partial<Record<string, string>> = {
  "⌘": "Command",
  "⌥": "Option",
  "⇧": "Shift",
  "⌃": "Control",
  "↵": "Enter",
  "⏎": "Enter",
  "↑": "Up arrow",
  "↓": "Down arrow",
  "←": "Left arrow",
  "→": "Right arrow",
  "⌫": "Backspace",
  "⇥": "Tab",
  "⎋": "Escape",
  esc: "Escape",
};

export type RootProps = PartProps<"kbd"> & {
  /**
   * What a screen reader says for the key. A symbol the component knows, such as ⌘, ↵ or ↑, is
   * spoken by its name without it; set it for any other symbol.
   */
  label?: string;
};

/** The words a key is read as, when its cap shows something else; none when it reads as it shows. */
function spokenOf(children: ReactNode, label: string | undefined): string | undefined {
  return label ?? (typeof children === "string" ? SPOKEN[children] : undefined);
}

/**
 * One key, drawn as a cap: a `<kbd>`. A cap that shows a symbol is read by the key's name, so ↵ is
 * "Enter" and ⌘ is "Command".
 */
export function Root({ label, children, ...rest }: RootProps): ReactElement {
  const spoken = spokenOf(children, label);
  return usePart("kbd", root(), rest, {
    children:
      spoken === undefined ? (
        children
      ) : (
        <>
          <span aria-hidden="true">{children}</span>
          <Hidden>{spoken}</Hidden>
        </>
      ),
  });
}

export type GroupProps = PartProps<"kbd">;

/**
 * Keys pressed together, such as ⌘ K: a `<kbd>` holding a `Root` for each key, as HTML writes a
 * combination.
 */
export function Group(props: GroupProps): ReactElement {
  return usePart("kbd", group(), props);
}

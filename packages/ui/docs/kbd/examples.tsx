import { Kbd } from "@aikuora/ui";

export function Keys() {
  return (
    <p className="m-0 flex flex-wrap items-center gap-ui-3 text-nav text-muted">
      <span>
        <Kbd.Root>↵</Kbd.Root> to open
      </span>
      <span>
        <Kbd.Root>↑</Kbd.Root> <Kbd.Root>↓</Kbd.Root> to move
      </span>
      <span>
        <Kbd.Root>esc</Kbd.Root> to close
      </span>
    </p>
  );
}

export function Combination() {
  return (
    <p className="m-0 text-nav text-muted">
      Press{" "}
      <Kbd.Group>
        <Kbd.Root>⌘</Kbd.Root>
        <Kbd.Root>K</Kbd.Root>
      </Kbd.Group>{" "}
      to search.
    </p>
  );
}

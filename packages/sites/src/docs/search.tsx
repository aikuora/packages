import { Command } from "@aikuora/ui";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

import type { DocsSection } from "./sections.ts";

/** One result: a page, or a section of a page. */
interface Found {
  key: string;
  label: string;
  /** The page a section is on; none for a page itself. */
  page: string | null;
  href: string;
}

interface FoundGroup {
  value: string;
  items: Found[];
}

/** The search's index: each section of the site's pages, the pages first, their headings after. */
export function searchIndex(sections: readonly DocsSection[]): FoundGroup[] {
  return sections.map((section) => ({
    value: section.title,
    items: section.links.flatMap(({ label, href, headings = [] }) => [
      { key: href, label, page: null, href },
      ...headings.map((heading) => ({
        key: `${href}#${heading.id}`,
        label: heading.text,
        page: label,
        href: `${href}#${heading.id}`,
      })),
    ]),
  }));
}

const words = (found: unknown): string => {
  const { label, page } = found as Found;
  return page === null ? label : `${label} ${page}`;
};

const TRIGGER =
  "sk:box-border sk:inline-flex sk:h-[34px] sk:cursor-pointer sk:items-center sk:gap-ui-2 sk:rounded-ui-sm sk:border-0 sk:bg-surface-2 sk:px-[10px] sk:font-ui sk:text-nav sk:text-muted sk:shadow-ui-control sk:hover:bg-surface-3 sk:hover:text-ink sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus sk:md:w-44";

function SearchGlyph(): ReactElement {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="sk:size-4 sk:shrink-0 sk:fill-none sk:stroke-current sk:stroke-[1.5]"
    >
      <circle cx="7" cy="7" r="4.75" />
      <path d="m10.5 10.5 3.25 3.25" strokeLinecap="round" />
    </svg>
  );
}

/** ⌘K on a Mac, Ctrl K elsewhere: the first draw says ⌘, the browser's platform corrects it. */
function useShortcutLabel(): string {
  const [label, setLabel] = useState("⌘K");
  useEffect(() => {
    if (!/mac|iphone|ipad/i.test(navigator.platform)) {
      setLabel("Ctrl K");
    }
  }, []);
  return label;
}

/** ⌘K or Ctrl+K, anywhere in the page, opens the search, or closes it when it is open. */
function useShortcut(toggle: () => void): void {
  useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", listen);
    return () => document.removeEventListener("keydown", listen);
  }, [toggle]);
}

function Results({ take }: { take: (found: Found) => void }): ReactElement {
  return (
    <Command.List>
      {(group: FoundGroup) => (
        <Command.Group key={group.value} items={group.items}>
          <Command.GroupLabel>{group.value}</Command.GroupLabel>
          <Command.Collection>
            {(found: Found) => (
              <Command.Item key={found.key} value={found} onClick={() => take(found)}>
                <span className="sk:min-w-0 sk:truncate">{found.label}</span>
                {found.page === null ? null : (
                  <span className="sk:ml-auto sk:shrink-0 sk:text-meta sk:text-muted">
                    {found.page}
                  </span>
                )}
              </Command.Item>
            )}
          </Command.Collection>
        </Command.Group>
      )}
    </Command.List>
  );
}

/**
 * The site's search: a button in the header, and ⌘K or Ctrl+K anywhere, open a palette over the
 * pages and their headings, an index written when the site was built. Taking a result visits it.
 */
export function DocsSearch({ sections }: { sections: readonly DocsSection[] }): ReactElement {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const shortcut = useShortcutLabel();
  useShortcut(() => setOpen((now) => !now));
  const [index] = useState(() => searchIndex(sections));
  // A result taken moves the focus to where it leads: the section's heading, or the page's main.
  const landing = useRef<HTMLElement | null>(null);
  const take = (found: Found) => {
    const [to = found.href, hash] = found.href.split("#");
    void navigate({ to, hash }).then(() => {
      const target = document.getElementById(hash ?? "") ?? document.querySelector("main");
      if (target !== null && !target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      landing.current = target;
      setOpen(false);
    });
  };
  const finalFocus = () => {
    const target = landing.current;
    landing.current = null;
    return target ?? true;
  };
  return (
    <Command.Root open={open} onOpenChange={setOpen}>
      <Command.Trigger aria-keyshortcuts="Meta+K Control+K" className={TRIGGER}>
        <SearchGlyph />
        <span className="sk:max-md:sr-only">Search</span>
        <Command.Shortcut aria-hidden="true" className="sk:ml-auto sk:max-md:hidden">
          {shortcut}
        </Command.Shortcut>
      </Command.Trigger>
      <Command.Popup
        label="Search the documentation"
        items={index}
        itemToStringValue={words}
        finalFocus={finalFocus}
      >
        <Command.Input
          aria-label="Search the documentation"
          placeholder="Search pages and sections"
        />
        <Command.Empty>No page or section matches.</Command.Empty>
        <Results take={take} />
        <Command.Footer>
          <span>
            <Command.Shortcut>↑</Command.Shortcut> <Command.Shortcut>↓</Command.Shortcut> to move
          </span>
          <span>
            <Command.Shortcut>↵</Command.Shortcut> to open
          </span>
          <span>
            <Command.Shortcut>esc</Command.Shortcut> to close
          </span>
        </Command.Footer>
      </Command.Popup>
    </Command.Root>
  );
}

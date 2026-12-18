import { Button, Command } from "@aikuora/ui";
import { useState } from "react";

const CHANGES = [
  {
    value: "Waiting for approval",
    items: [
      { id: "notes", label: "Write /srv/notes/2026" },
      { id: "keys", label: "Rotate the signing key" },
    ],
  },
  {
    value: "Ran today",
    items: [
      { id: "backup", label: "Back up the notes" },
      { id: "index", label: "Rebuild the search index" },
    ],
  },
];

export function Palette() {
  const [open, setOpen] = useState(false);
  const [taken, setTaken] = useState("nothing yet");
  return (
    <div className="flex flex-col items-center gap-ui-3">
      <Command.Root open={open} onOpenChange={setOpen}>
        <Command.Trigger render={<Button.Root variant="secondary" />}>
          Find a change
        </Command.Trigger>
        <Command.Popup
          label="Find a change"
          items={CHANGES}
          itemToStringValue={(change) => (change as { label: string }).label}
        >
          <Command.Input aria-label="Find a change" placeholder="Find a change" />
          <Command.Empty>No change matches.</Command.Empty>
          <Command.List>
            {(group: (typeof CHANGES)[number]) => (
              <Command.Group key={group.value} items={group.items}>
                <Command.GroupLabel>{group.value}</Command.GroupLabel>
                <Command.Collection>
                  {(change: (typeof CHANGES)[number]["items"][number]) => (
                    <Command.Item
                      key={change.id}
                      value={change}
                      onClick={() => {
                        setTaken(change.label);
                        setOpen(false);
                      }}
                    >
                      {change.label}
                    </Command.Item>
                  )}
                </Command.Collection>
              </Command.Group>
            )}
          </Command.List>
          <Command.Footer>
            <span>
              <Command.Shortcut>↵</Command.Shortcut> to open
            </span>
            <span>
              <Command.Shortcut>esc</Command.Shortcut> to close
            </span>
          </Command.Footer>
        </Command.Popup>
      </Command.Root>
      <p className="m-0 text-meta text-muted">Opened: {taken}</p>
    </div>
  );
}

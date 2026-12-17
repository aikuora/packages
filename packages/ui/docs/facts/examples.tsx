import { Facts } from "@aikuora/ui";

export function Effect() {
  return (
    <Facts.Root>
      <Facts.Item>
        <Facts.Label>Writes to</Facts.Label>
        <Facts.Value mono>/srv/notes/2026</Facts.Value>
      </Facts.Item>
      <Facts.Item>
        <Facts.Label>Runs as</Facts.Label>
        <Facts.Value>Notes service</Facts.Value>
      </Facts.Item>
      <Facts.Item>
        <Facts.Label>Requested by</Facts.Label>
        <Facts.Value>Marta Ruiz, 14:02</Facts.Value>
      </Facts.Item>
    </Facts.Root>
  );
}

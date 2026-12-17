import { Button, Facts, Frame, Pill, Stack, Surface, Text } from "@aikuora/ui";

export function Approval() {
  return (
    <Frame.Root className="min-h-0 rounded-ui-md">
      <Frame.Header>
        <Frame.Logo>Notes</Frame.Logo>
      </Frame.Header>
      <Frame.Content render={<div />}>
        <Surface>
          <Stack>
            <Text size="title" tone="ink">
              Approve this change
            </Text>
            <Pill.Root status="waiting">Waiting for approval</Pill.Root>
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
            <div className="flex gap-ui-3">
              <Button.Root variant="primary">Approve</Button.Root>
              <Button.Root variant="ghost">Reject</Button.Root>
            </div>
          </Stack>
        </Surface>
      </Frame.Content>
    </Frame.Root>
  );
}

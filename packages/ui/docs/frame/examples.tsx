import { Button, Frame, Text } from "@aikuora/ui";

export function Page() {
  return (
    <Frame.Root className="min-h-0 rounded-ui-md">
      <Frame.Header>
        <Frame.Logo>Notes</Frame.Logo>
        <Button.Root variant="ghost" className="ml-auto">
          Sign out
        </Button.Root>
      </Frame.Header>
      <Frame.Content render={<div />}>
        <Text>The page's content, centered at the theme's page width.</Text>
      </Frame.Content>
    </Frame.Root>
  );
}

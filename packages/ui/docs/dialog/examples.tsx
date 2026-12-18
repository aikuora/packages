import { Button, Dialog } from "@aikuora/ui";

export function Confirm() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button.Root variant="secondary" />}>
        Reject the change
      </Dialog.Trigger>
      <Dialog.Popup size="sm">
        <Dialog.Title>Reject this change?</Dialog.Title>
        <Dialog.Description>
          The effect will not run, and Marta Ruiz will be told it was rejected.
        </Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close render={<Button.Root variant="ghost" />}>Keep it</Dialog.Close>
          <Dialog.Close render={<Button.Root variant="primary" />}>Reject</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

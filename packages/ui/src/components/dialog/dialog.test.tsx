import { afterEach, describe, expect, it } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";

import { expectAaContrast } from "../../testing/accessibility.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { Button } from "../button/index.ts";
import { Dialog } from "./index.ts";

afterEach(unmountAll);

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button.Root />}>Reject the change</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Title>Reject this change?</Dialog.Title>
        <Dialog.Description>The effect will not run.</Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close render={<Button.Root variant="ghost" />}>Keep it</Dialog.Close>
          <Button.Root variant="primary">Reject</Button.Root>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

const dialog = () => document.querySelector<HTMLElement>("[role=dialog]");

describe("Dialog", () => {
  it("opens from its trigger as a dialog named by its title and described, with the focus in it", async () => {
    const host = mount(<Example />);
    await userEvent.click(find(host, "button"));
    await expect.poll(dialog).not.toBeNull();
    const box = dialog()!;
    expect(document.getElementById(box.getAttribute("aria-labelledby")!)?.textContent).toBe(
      "Reject this change?",
    );
    expect(document.getElementById(box.getAttribute("aria-describedby")!)?.textContent).toBe(
      "The effect will not run.",
    );
    expect(box.contains(document.activeElement)).toBe(true);
  });

  it("closes on Escape and gives the focus back to its trigger", async () => {
    const host = mount(<Example />);
    const trigger = find(host, "button");
    await userEvent.click(trigger);
    await expect.poll(dialog).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(dialog).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it.each(THEME_MODES)(
    "draws in the theme around its trigger, with its words at AA: $label",
    async ({ name, mode, label }) => {
      const host = mount(
        <Theme name={name} mode={mode} tokens={{ "--ui-radius-xl": "3px" }}>
          <Example />
        </Theme>,
      );
      await userEvent.click(find(host, "button"));
      await expect.poll(dialog).not.toBeNull();
      const around = dialog()!.closest("[data-ui-theme]")!;
      expect([around.getAttribute("data-ui-theme"), around.getAttribute("data-ui-mode")]).toEqual([
        name,
        mode,
      ]);
      expect(getComputedStyle(dialog()!).borderTopLeftRadius).toBe("3px");
      expectAaContrast(dialog()!, `dialog in ${label}`);
    },
  );
});

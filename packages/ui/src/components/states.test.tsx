import { afterEach, describe, expect, it } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";

import { expectAaContrast, contrastWithLight } from "../testing/accessibility.ts";
import { mount, unmountAll } from "../testing/mount.tsx";
import { find } from "../testing/read.ts";
import { THEME_MODES } from "../testing/themes.ts";
import { Surface } from "../primitives/surface/index.ts";
import { Theme } from "../theme/index.ts";
import { Button } from "./button/index.ts";

afterEach(unmountAll);

const VARIANTS = ["primary", "secondary", "ghost"] as const;
const TONES = ["base", "raised", "overlay", "sunk"] as const;

// What the pressed state paints: the fill and ink of each variant's `active:` rule, set by hand
// because a test cannot hold a button pressed.
const PRESSED = {
  primary: { backgroundColor: "var(--ui-accent-press)" },
  secondary: { backgroundColor: "var(--ui-surface-press)" },
  ghost: { backgroundColor: "var(--ui-press)", color: "var(--ui-ink)" },
} as const;

const BUTTONS = THEME_MODES.flatMap((theme) => VARIANTS.map((variant) => ({ ...theme, variant })));

describe("the states a user sees text in", () => {
  it.each(BUTTONS)(
    "keeps a button's text at AA while the pointer is over it: $variant in $label",
    async ({ name, mode, variant, label }) => {
      const host = mount(
        <Theme name={name} mode={mode}>
          <Button.Root variant={variant}>Approve</Button.Root>
        </Theme>,
      );
      await userEvent.hover(find(host, "button"));
      expect(find(host, "button").matches(":hover")).toBe(true);
      expectAaContrast(host, `${variant} hovered in ${label}`);
    },
  );

  it.each(BUTTONS)(
    "keeps a button's text at AA while it is pressed: $variant in $label",
    ({ name, mode, variant, label }) => {
      const host = mount(
        <Theme name={name} mode={mode}>
          <Button.Root variant={variant} style={PRESSED[variant]}>
            Approve
          </Button.Root>
        </Theme>,
      );
      expectAaContrast(host, `${variant} pressed in ${label}`);
    },
  );

  it.each(THEME_MODES.flatMap((theme) => TONES.map((tone) => ({ ...theme, tone }))))(
    "keeps the text on a $tone surface at AA, its light included: $label",
    ({ name, mode, tone, label }) => {
      const host = mount(
        <Theme name={name} mode={mode}>
          <Surface tone={tone}>Approve</Surface>
        </Theme>,
      );
      const { ratio, required } = contrastWithLight(find(host, "div > div"));
      expect(ratio, `${tone} in ${label}`).toBeGreaterThanOrEqual(required);
    },
  );
});

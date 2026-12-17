import { afterEach, describe, expect, it } from "vite-plus/test";

import { expectAaContrast } from "../../testing/accessibility.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find } from "../../testing/read.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { Frame } from "./index.ts";

afterEach(unmountAll);

function page() {
  return (
    <Frame.Root>
      <Frame.Header>
        <Frame.Logo>
          <svg
            data-testid="logo"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            role="img"
            aria-label="Notes"
          >
            <rect width="24" height="24" fill="currentColor" />
          </svg>
        </Frame.Logo>
        Approve a change
      </Frame.Header>
      <Frame.Content>The notes service asks to write to /srv/notes.</Frame.Content>
    </Frame.Root>
  );
}

describe("Frame", () => {
  it("is a header with a logo slot above the main content", () => {
    const host = mount(page());
    expect(find(host, "header > div [data-testid=logo]")).toBeTruthy();
    expect(find(host, "main").textContent).toContain("asks to write");
  });

  it("draws whatever is placed in the logo slot, at its own size", () => {
    const logo = find(mount(page()), "[data-testid=logo]").getBoundingClientRect();
    expect([logo.width, logo.height]).toEqual([24, 24]);
  });

  it("draws the logo in the theme's ink", () => {
    const host = mount(
      <Theme name="aikuora" mode="light">
        {page()}
      </Theme>,
    );
    expect(getComputedStyle(find(host, "[data-testid=logo]")).color).toBe(
      getComputedStyle(find(host, "main")).color,
    );
  });

  it("draws another element through render on every part", () => {
    const host = mount(
      <Frame.Root render={<div data-testid="root" />}>
        <Frame.Header render={<nav />}>
          <Frame.Logo render={<a href="/" />}>Home</Frame.Logo>
        </Frame.Header>
        <Frame.Content render={<section />}>Body</Frame.Content>
      </Frame.Root>,
    );
    expect(find(host, "[data-testid=root] > nav > a[href='/']")).toBeTruthy();
    expect(find(host, "[data-testid=root] > section")).toBeTruthy();
  });

  it("centers its content at the theme's page width", () => {
    const host = mount(
      <Theme name="aikuora" mode="dark">
        {page()}
      </Theme>,
    );
    expect(find(host, "main").getBoundingClientRect().width).toBeLessThanOrEqual(720);
  });

  it.each(THEME_MODES)("has text at AA contrast in $label", ({ name, mode, label }) => {
    const host = mount(
      <Theme name={name} mode={mode}>
        {page()}
      </Theme>,
    );
    expectAaContrast(host, label);
  });
});

import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { afterEach, beforeEach, describe, expect, it } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";

import { mount } from "../testing/mount.tsx";
import { DocsLayout } from "./index.ts";

const SECTIONS = [
  {
    title: "Guides",
    links: [
      { label: "Start", href: "/" },
      { label: "Theming", href: "/theming/" },
    ],
  },
];

let unmount: (() => void) | undefined;

/** A phone's width, where the pages' list hides behind the menu button, and a laptop's. */
const NARROW = [390, 844] as const;
const WIDE = [1280, 800] as const;

beforeEach(async () => {
  localStorage.clear();
  await page.viewport(...WIDE);
});
afterEach(() => unmount?.());

async function drawAt(path: string): Promise<HTMLElement> {
  const root = createRootRoute({
    component: () => (
      <DocsLayout brand={{ name: "Docs", href: "/" }} sections={SECTIONS}>
        <Outlet />
      </DocsLayout>
    ),
  });
  const page = (name: string, to: string) =>
    createRoute({ getParentRoute: () => root, path: to, component: () => <h1>{name}</h1> });
  const router = createRouter({
    routeTree: root.addChildren([page("Start page", "/"), page("Theming page", "/theming/")]),
    history: createMemoryHistory({ initialEntries: [path] }),
    trailingSlash: "always",
  });
  await router.load();
  const mounted = mount(<RouterProvider router={router} />);
  unmount = mounted.unmount;
  return mounted.host;
}

describe("DocsLayout", () => {
  it("draws the page between the shell and a sidebar of every page, marking the current one", async () => {
    const host = await drawAt("/theming/");
    expect(host.querySelector("main h1")?.textContent).toBe("Theming page");
    const sidebar = host.querySelector("nav[aria-label='Documentation']") as HTMLElement;
    expect([...sidebar.querySelectorAll("a")].map((a) => a.textContent)).toEqual([
      "Start",
      "Theming",
    ]);
    expect(sidebar.querySelector("[aria-current='page']")?.textContent).toBe("Theming");
  });

  it("draws in Aikuora's theme, dark until the visitor chooses", async () => {
    const host = await drawAt("/");
    const theme = host.querySelector("[data-ui-theme]");
    expect(theme?.getAttribute("data-ui-theme")).toBe("aikuora");
    expect(theme?.getAttribute("data-ui-mode")).toBe("dark");
  });

  it("changes the mode of the whole page through the header's one control, and keeps the choice", async () => {
    const host = await drawAt("/");
    expect(host.querySelectorAll("header [role='radiogroup']")).toHaveLength(1);
    await userEvent.click(
      host.querySelector("header [role='radio'][aria-label='Light']") as HTMLElement,
    );
    expect(host.querySelector("[data-ui-theme]")?.getAttribute("data-ui-mode")).toBe("light");
    expect(localStorage.getItem("aikuora-docs-mode")).toBe("light");
    await userEvent.click(
      host.querySelector("nav[aria-label='Documentation'] a[href='/theming/']") as HTMLElement,
    );
    expect(host.querySelector("main h1")?.textContent).toBe("Theming page");
    expect(host.querySelector("[data-ui-theme]")?.getAttribute("data-ui-mode")).toBe("light");
  });

  it("draws in the mode a visitor chose on an earlier visit", async () => {
    localStorage.setItem("aikuora-docs-mode", "light");
    const host = await drawAt("/");
    await expect
      .poll(() => host.querySelector("[data-ui-theme]")?.getAttribute("data-ui-mode"))
      .toBe("light");
  });

  it("draws the pages' list as a sidebar on a wide screen, with no menu button", async () => {
    const host = await drawAt("/theming/");
    const sidebar = host.querySelector("nav[aria-label='Documentation']") as HTMLElement;
    expect(getComputedStyle(sidebar).display).not.toBe("none");
    const button = host.querySelector("header button[aria-label='Menu']") as HTMLElement;
    expect(getComputedStyle(button).display).toBe("none");
  });

  it("hides the pages' list on a narrow screen behind the header's menu button, which opens and closes it", async () => {
    await page.viewport(...NARROW);
    const host = await drawAt("/theming/");
    const sidebar = host.querySelector("nav[aria-label='Documentation']") as HTMLElement;
    const button = host.querySelector("header button[aria-label='Menu']") as HTMLElement;
    expect(getComputedStyle(sidebar).display).toBe("none");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe(sidebar.id);
    button.focus();
    await userEvent.keyboard("{Enter}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(getComputedStyle(sidebar).display).not.toBe("none");
    await expect.poll(() => document.activeElement?.textContent).toBe("Theming");
    await userEvent.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("closes the menu when the visitor follows a link in it", async () => {
    await page.viewport(...NARROW);
    const host = await drawAt("/");
    const button = host.querySelector("header button[aria-label='Menu']") as HTMLElement;
    await userEvent.click(button);
    await userEvent.click(
      host.querySelector("nav[aria-label='Documentation'] a[href='/theming/']") as HTMLElement,
    );
    expect(host.querySelector("main h1")?.textContent).toBe("Theming page");
    await expect.poll(() => button.getAttribute("aria-expanded")).toBe("false");
  });
});

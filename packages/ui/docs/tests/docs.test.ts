import { join } from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import type { Browser, Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vite-plus/test";

import { BASE, serve } from "./serve.ts";
import type { Served } from "./serve.ts";

const SITE = join(import.meta.dirname, "..", "dist", "client");
const PAGES = ["", "theming", "button", "surface", "facts", "pill", "frame", "showcase"];
const MODES = ["light", "dark"] as const;
const THEMES = ["Neutral", "Aikuora"] as const;

let served: Served;
let browser: Browser;

beforeAll(async () => {
  served = await serve(SITE);
  browser = await chromium.launch();
});

afterAll(async () => {
  await browser.close();
  await served.close();
});

async function open(
  path: string,
  viewport = { width: 1280, height: 800 },
): Promise<{ page: Page; problems: string[] }> {
  const page = await (await browser.newContext({ viewport })).newPage();
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`error: ${error.message}`));
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("requestfailed", (request) => problems.push(`failed: ${request.url()}`));
  page.on("response", (response) => {
    if (response.status() >= 400) {
      problems.push(`${response.status()}: ${response.url()}`);
    }
  });
  await page.goto(`${served.origin}${BASE}${path}`, { waitUntil: "networkidle" });
  // A color a scan reads must have arrived, so none is read in the middle of a transition.
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; }" });
  return { page, problems };
}

async function setMode(page: Page, mode: (typeof MODES)[number]): Promise<void> {
  await page
    .getByRole("radiogroup", { name: "Mode" })
    .getByRole("radio", { name: mode === "dark" ? "Dark" : "Light", exact: true })
    .click();
  await expect
    .poll(() => page.locator("[data-ui-mode]").first().getAttribute("data-ui-mode"))
    .toBe(mode);
}

describe("the built documentation, served under /ui/", () => {
  it.each(PAGES)("loads /ui/%s with every asset, and nothing outside /ui/", async (slug) => {
    const { page, problems } = await open(slug === "" ? "" : `${slug}/`);
    expect(await page.locator("h1").count()).toBe(1);
    expect(problems).toEqual([]);
    expect(served.outside).toEqual([]);
    await page.close();
  });

  it("links every page from the navigation of every page", async () => {
    const { page } = await open("");
    const hrefs = await page
      .locator("nav[aria-label='Documentation'] a")
      .evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
      );
    expect(hrefs).toEqual(PAGES.map((slug) => `${BASE}${slug === "" ? "" : `${slug}/`}`));
    await page.close();
  });
});

describe("the pages on a phone", () => {
  it.each(PAGES)(
    "draws /ui/%s within the screen's width, its wide blocks scrolling inside",
    async (slug) => {
      const { page } = await open(slug === "" ? "" : `${slug}/`, { width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
      const blocks = await page
        .locator("pre, [role='region']")
        .evaluateAll((nodes) =>
          nodes
            .filter((node) => node.scrollWidth > node.clientWidth)
            .map((node) => [getComputedStyle(node).overflowX, node.getAttribute("tabindex")]),
        );
      expect(blocks.length).toBeGreaterThan(0);
      expect(new Set(blocks.map((block) => block.join(" ")))).toEqual(new Set(["auto 0"]));
      await page.close();
    },
  );
});

describe("the header's mode control", () => {
  it("sets the mode of the shell, the page and every example at once, and keeps it between pages", async () => {
    const { page } = await open("button/");
    for (const mode of MODES) {
      await setMode(page, mode);
      const modes = await page
        .locator("[data-ui-mode]")
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-ui-mode")));
      expect(new Set(modes)).toEqual(new Set([mode]));
      await page.getByRole("link", { name: "Pill" }).click();
      await expect.poll(() => page.locator("h1").textContent()).toBe("Pill");
      expect(await page.locator("[data-ui-mode]").first().getAttribute("data-ui-mode")).toBe(mode);
      await page.goBack();
    }
    await page.close();
  });
});

describe("an example's own controls", () => {
  it("draw it in the theme chosen and with the accent chosen, live, apart from the site's mode", async () => {
    const { page } = await open("button/");
    const example = page.locator("figure").first();
    const live = example.locator("> [data-ui-theme]");
    await example.locator("select").first().selectOption({ label: "Neutral" });
    await expect.poll(() => live.getAttribute("data-ui-theme")).toBe("neutral");
    await example.locator("select").nth(1).selectOption({ label: "Cobalt blue" });
    await expect
      .poll(() => live.evaluate((node) => node.style.getPropertyValue("--ui-accent")))
      .toBe("oklch(0.56 0.20 262)");
    expect(
      await page
        .locator("figure")
        .nth(1)
        .locator("> [data-ui-theme]")
        .getAttribute("data-ui-theme"),
    ).toBe("aikuora");
    await page.close();
  });
});

describe("the accessibility scan, over every example", () => {
  it.each(PAGES)("finds no violation on /ui/%s in both themes and both modes", async (slug) => {
    const { page } = await open(slug === "" ? "" : `${slug}/`);
    const examples = page.locator("figure");
    const violations: string[] = [];
    for (const mode of MODES) {
      await setMode(page, mode);
      for (const theme of THEMES) {
        for (let index = 0; index < (await examples.count()); index += 1) {
          await examples.nth(index).locator("select").first().selectOption({ label: theme });
          const result = await new AxeBuilder({ page })
            .include(`figure:nth-of-type(${index + 1}) > [data-ui-theme]`)
            .analyze();
          violations.push(
            ...result.violations.flatMap((rule) =>
              rule.nodes.map(
                (node) => `${slug} #${index} ${theme}, ${mode}: ${rule.id} ${node.target}`,
              ),
            ),
          );
        }
      }
    }
    expect(violations).toEqual([]);
    await page.close();
  });
});

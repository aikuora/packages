import { toRgba } from "./colors.ts";

/** What a custom property computes to at `element`. */
export function tokenAt(element: Element, name: string): string {
  return getComputedStyle(element).getPropertyValue(name).trim();
}

/** The color a custom property computes to at `element`, as red, green, blue and alpha. */
export function colorTokenAt(element: Element, name: string) {
  return toRgba(tokenAt(element, name));
}

/** The one element matching `selector` in `host`; the test fails if there is none. */
export function find(host: Element, selector: string): HTMLElement {
  const found = host.querySelector<HTMLElement>(selector);
  if (found === null) {
    throw new Error(`nothing matches ${selector}`);
  }
  return found;
}

import { isTest, readRepoFile, repoFiles } from "./sources.ts";
import type { Violation } from "./violation.ts";

export const RULE = "drawing";

/** A site's code: it arranges `@aikuora/ui`'s components and draws none of its own. */
const SITE_SOURCE = /^packages\/sites\/src\/.*\.tsx?$/;

/** The elements a control is drawn with; a site takes each from `@aikuora/ui` instead. */
const CONTROL_ELEMENT = /<(button|input|select|textarea|svg|kbd|dialog)\b/;

/** A utility class of the sites' prefix: `sk:`, its variants, then the utility. */
const UTILITY = /\bsk:[^\s"'`{}]+/g;

/** The variants that answer a control's state: a class under one styles a control. */
const STATE_VARIANT =
  /^(hover|focus|focus-visible|focus-within|active|disabled|enabled|checked|placeholder|group-.+|peer-.+|aria-.+|data-(highlighted|active|popup-open|checked|disabled|selected|pressed))$/;

/**
 * The utilities that paint: fill, edge, shadow, radius, ring, type and motion. The page's own ground,
 * `bg-bg`, is the one fill a layout may lay under a region.
 */
const PAINT =
  /^-?(bg-(?!bg$).+|shadow(-.+)?|rounded(-.+)?|border(-.+)?|outline(-.+)?|ring(-.+)?|text-.+|font-.+|tracking-.+|leading-.+|underline|no-underline|decoration-.+|cursor-.+|fill-.+|stroke-.+|transition(-.+)?|duration-.+|ease-.+|opacity-.+|animate-.+)$/;

/** `sk:md:hover:bg-x` as its variants and its utility, the colons inside brackets kept. */
export function partsOf(token: string): { variants: string[]; utility: string } {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < token.length; index += 1) {
    const char = token[index];
    depth += char === "[" || char === "(" ? 1 : char === "]" || char === ")" ? -1 : 0;
    if (char === ":" && depth === 0) {
      parts.push(token.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(token.slice(start));
  const [, ...rest] = parts;
  return { variants: rest.slice(0, -1), utility: rest.at(-1) ?? "" };
}

/** Why `token` styles a control, or null when it only lays out. */
function drawsWith(token: string): string | null {
  const { variants, utility } = partsOf(token);
  const state = variants.find((variant) => STATE_VARIANT.test(variant));
  if (state !== undefined) {
    return `a class answers a control's state (${token})`;
  }
  return PAINT.test(utility) ? `a class paints (${token})` : null;
}

export function judgeText(path: string, text: string): Violation[] {
  return text.split("\n").flatMap((line, index) => {
    const at = { path, line: index + 1, rule: RULE };
    const element = CONTROL_ELEMENT.exec(line);
    const found = element === null ? [] : [{ ...at, message: `draws a <${element[1]}> itself` }];
    const classes = [...line.matchAll(UTILITY)].flatMap(([token]) => {
      const why = drawsWith(token);
      return why === null ? [] : [{ ...at, message: why }];
    });
    return [...found, ...classes];
  });
}

/**
 * A site draws no control: every button, field, menu, key, glyph or other piece with a look of its
 * own comes from `@aikuora/ui`. In a site's code, outside its tests, the check rejects an element a
 * control is drawn with and a class that paints or answers a control's state; what is left is layout.
 */
export function run(root: string): Violation[] {
  return repoFiles(root)
    .filter((path) => SITE_SOURCE.test(path) && !isTest(path))
    .flatMap((path) => judgeText(path, readRepoFile(root, path)));
}

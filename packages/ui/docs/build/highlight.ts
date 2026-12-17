import { codeToHast, codeToHtml } from "shiki";

/**
 * Shiki's themes with the highest contrast, one per mode: the page's mode chooses between the two
 * through the `--shiki-light` and `--shiki-dark` properties each token carries.
 */
const THEMES = { light: "github-light-high-contrast", dark: "github-dark-high-contrast" };

/** Source code as highlighted HTML, drawn at build time so the page ships no highlighter. */
export function highlight(code: string, lang: string): Promise<string> {
  return codeToHtml(code, { lang, themes: THEMES, defaultColor: false });
}

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: { className?: string[] };
  children?: HastNode[];
}

const LANGUAGE = /^language-(.+)$/;

function codeOf(pre: HastNode): { lang: string; text: string } | null {
  const code = pre.children?.find((child) => child.tagName === "code");
  const lang = code?.properties?.className?.map((name) => LANGUAGE.exec(name)?.[1]).find(Boolean);
  const text = code?.children?.map((child) => child.value ?? "").join("");
  return lang === undefined || text === undefined ? null : { lang, text: text.replace(/\n$/, "") };
}

async function visit(node: HastNode): Promise<void> {
  for (const child of node.children ?? []) {
    const code = child.tagName === "pre" ? codeOf(child) : null;
    if (code === null) {
      await visit(child);
    } else {
      const hast = await codeToHast(code.text, {
        lang: code.lang,
        themes: THEMES,
        defaultColor: false,
      });
      Object.assign(child, hast.children[0]);
    }
  }
}

/** A rehype plugin: turns each fenced code block of a page into its highlighted `pre`. */
export function rehypeHighlight(): (tree: HastNode) => Promise<void> {
  return visit;
}

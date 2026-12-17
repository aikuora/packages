import type { ReactElement, ReactNode } from "react";

/**
 * The shell's glyphs, as System v2 draws them: a 16-unit grid, a 1.5 stroke in the text's color,
 * hidden from assistive technology, since the control around each one carries its name.
 */
function Glyph({ children }: { children: ReactNode }): ReactElement {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function MoonGlyph(): ReactElement {
  return (
    <Glyph>
      <path d="M13 9.6A5.25 5.25 0 0 1 6.4 3a5.25 5.25 0 1 0 6.6 6.6Z" />
    </Glyph>
  );
}

export function SunGlyph(): ReactElement {
  return (
    <Glyph>
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65l1.05-1.05" />
    </Glyph>
  );
}

export function MenuGlyph(): ReactElement {
  return (
    <Glyph>
      <path d="M2.5 5.5h11M2.5 10.5h11" />
    </Glyph>
  );
}

export function CloseGlyph(): ReactElement {
  return (
    <Glyph>
      <path d="M4 4l8 8M12 4l-8 8" />
    </Glyph>
  );
}

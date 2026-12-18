import type { ReactElement, ReactNode } from "react";

import { cn } from "../../utils/cn.ts";

/**
 * The glyphs the components draw, as System v2 draws them: a 16-unit grid, a 1.5 stroke in the
 * text's color, hidden from assistive technology, since the control around each one carries its name.
 */
function Glyph({
  className,
  stroke = 1.5,
  children,
}: {
  className?: string | undefined;
  stroke?: number;
  children: ReactNode;
}): ReactElement {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("ak:size-4 ak:shrink-0", className)}
    >
      {children}
    </svg>
  );
}

interface GlyphProps {
  className?: string | undefined;
}

export function SearchGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <circle cx="7" cy="7" r="4.75" />
      <path d="m10.5 10.5 3.25 3.25" />
    </Glyph>
  );
}

export function MoonGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <path d="M13 9.6A5.25 5.25 0 0 1 6.4 3a5.25 5.25 0 1 0 6.6 6.6Z" />
    </Glyph>
  );
}

export function SunGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65l1.05-1.05" />
    </Glyph>
  );
}

export function MenuGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <path d="M2.5 5.5h11M2.5 10.5h11" />
    </Glyph>
  );
}

export function CloseGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </Glyph>
  );
}

export function ChevronDownGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <path d="M4 6l4 4 4-4" />
    </Glyph>
  );
}

/** A ring around an exclamation, for what was refused or went wrong. */
export function AlertGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={className}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 4.75v3.75M8 11.25v.01" />
    </Glyph>
  );
}

/** The tick of a chosen item; a touch heavier, since it is drawn smaller. */
export function CheckGlyph({ className }: GlyphProps): ReactElement {
  return (
    <Glyph className={cn("ak:size-3.5", className)} stroke={1.75}>
      <path d="M3.5 8.5l3 3 6-7" />
    </Glyph>
  );
}

/** A turning ring, for a part that waits; still when the person asks for less motion. */
export function SpinnerGlyph({ className }: GlyphProps): ReactElement {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "ak:size-(--ui-space-4) ak:animate-spin ak:motion-reduce:animate-none",
        className,
      )}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="28 10"
      />
    </svg>
  );
}

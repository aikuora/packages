import type { ThemeMode } from "@aikuora/ui";
import { useRef } from "react";
import type { KeyboardEvent, ReactElement } from "react";

import { MoonGlyph, SunGlyph } from "./glyphs.tsx";

export interface ModeControlProps {
  mode: ThemeMode;
  onModeChange: (mode: ThemeMode) => void;
}

const MODES = [
  { mode: "dark", label: "Dark", Glyph: MoonGlyph },
  { mode: "light", label: "Light", Glyph: SunGlyph },
] as const;

/** The arrow keys move the choice, as in any group of radio buttons. */
const STEPS: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

const GROUP =
  "sk:box-border sk:inline-flex sk:h-[34px] sk:gap-0.5 sk:rounded-ui-sm sk:bg-surface-2 sk:p-[3px] sk:shadow-ui-control";
const OPTION =
  "sk:inline-flex sk:w-7 sk:cursor-pointer sk:items-center sk:justify-center sk:rounded-[7px] sk:border-0 sk:bg-transparent sk:p-0 sk:text-muted sk:transition-colors sk:duration-(--ui-duration-fast) sk:hover:text-ink sk:aria-checked:bg-press sk:aria-checked:text-ink sk:focus-visible:outline-2 sk:focus-visible:outline-offset-2 sk:focus-visible:outline-focus";

/**
 * The one control of the site's mode, as System v2 draws it: a moon and a sun in one small group,
 * the chosen one lit. It is a group of two radio buttons, reached with Tab and moved with the arrows.
 */
export function ModeControl({ mode, onModeChange }: ModeControlProps): ReactElement {
  const group = useRef<HTMLDivElement>(null);
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = STEPS[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const index = MODES.findIndex((item) => item.mode === mode);
    const next = (index + step + MODES.length) % MODES.length;
    onModeChange(MODES[next]?.mode ?? mode);
    group.current?.querySelectorAll<HTMLElement>("[role='radio']")[next]?.focus();
  };
  return (
    <div ref={group} role="radiogroup" aria-label="Mode" className={GROUP} onKeyDown={move}>
      {MODES.map(({ mode: item, label, Glyph }) => (
        <button
          key={item}
          type="button"
          role="radio"
          aria-checked={mode === item}
          aria-label={label}
          title={`${label} mode`}
          tabIndex={mode === item ? 0 : -1}
          className={OPTION}
          onClick={() => onModeChange(item)}
        >
          <Glyph />
        </button>
      ))}
    </div>
  );
}

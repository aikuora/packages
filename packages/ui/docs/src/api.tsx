import type { ReactElement, ReactNode } from "react";
import api from "virtual:ui-api";

type ApiRow = NonNullable<(typeof api)[string]>[number];

/**
 * Each prop is a row of the column's width: its name, its type and its default side by side, and
 * what it does under them, as wide as the row, so a long description never squeezes the type. On a
 * phone the row stacks: the name, then its type and default after their names, then what it does.
 */
const ROW_WITH_DEFAULT =
  "grid grid-cols-[12.5rem_minmax(0,1fr)_6rem] gap-x-ui-4 gap-y-ui-2 border-b border-rule px-ui-4 py-ui-3 max-sm:grid-cols-1 max-sm:px-ui-3 max-sm:py-ui-4";
const ROW_WITHOUT_DEFAULT =
  "grid grid-cols-[12.5rem_minmax(0,1fr)] gap-x-ui-4 gap-y-ui-2 border-b border-rule px-ui-4 py-ui-3 max-sm:grid-cols-1 max-sm:px-ui-3 max-sm:py-ui-4";
const HEAD = "p-0 text-left text-meta font-normal text-muted";
const CELL = "min-w-0 p-0 text-left align-top";
/** A row's description: under its name, type and default, the whole row wide. */
const DESCRIBES = "col-span-full text-nav leading-[1.6] text-muted";
const NAMED =
  "max-sm:flex max-sm:items-baseline max-sm:gap-ui-3 max-sm:before:w-14 max-sm:before:shrink-0 max-sm:before:font-ui max-sm:before:text-meta max-sm:before:text-muted";
const CODE = "font-code text-meta [font-variant-ligatures:none]";

/** What a cell shows when the types say nothing there. */
const NONE = (
  <span className="text-muted">
    <span aria-hidden="true">—</span>
    <span className="sr-only">None</span>
  </span>
);

/** Splits a type at the `|` between its members, outside any brackets. */
function members(type: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < type.length; index += 1) {
    const char = type[index];
    const arrow = char === ">" && type[index - 1] === "=";
    depth += "<({[".includes(char ?? "") ? 1 : ">)}]".includes(char ?? "") && !arrow ? -1 : 0;
    if (depth === 0 && type.startsWith(" | ", index)) {
      out.push(type.slice(start, index));
      start = index + 3;
    }
  }
  return [...out, type.slice(start)];
}

/** A type as a builder reads it: a long union one member to a line, and any line free to wrap. */
function TypeOf({ type }: { type: string }): ReactElement {
  const parts = type.length > 36 ? members(type) : [type];
  return (
    <code className={`${CODE} block min-w-0 text-ink [overflow-wrap:anywhere]`}>
      {parts.map((part, index) => (
        <span key={part} className="block">
          {index > 0 ? <span className="text-muted">| </span> : null}
          {part}
        </span>
      ))}
    </code>
  );
}

/** A line of a description, with what its comment writes between backticks drawn as code. */
function Inline({ text }: { text: string }): ReactNode {
  return text.split("`").map((piece, index) =>
    index % 2 === 1 ? (
      <code key={index} className="inline">
        {piece}
      </code>
    ) : (
      piece
    ),
  );
}

/** A description: its prose, and the list it holds, if any, as a list. */
function Prose({ text }: { text: string }): ReactNode {
  if (text === "") {
    return NONE;
  }
  const lines = text.split("\n");
  const items = lines.filter((line) => line.startsWith("- "));
  const lead = lines.filter((line) => !line.startsWith("- ")).join(" ");
  return (
    <>
      <Inline text={lead} />
      {items.length === 0 ? null : (
        <ul className="m-0 mt-ui-1 grid list-disc gap-ui-1 pl-ui-4 marker:text-subtle">
          {items.map((item) => (
            <li key={item}>
              <Inline text={item.slice(2)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Row({ row, withDefault }: { row: ApiRow; withDefault: boolean }): ReactElement {
  return (
    <tr className={withDefault ? ROW_WITH_DEFAULT : ROW_WITHOUT_DEFAULT}>
      <th scope="row" className={`${CELL} ${CODE} font-normal text-ink [overflow-wrap:anywhere]`}>
        {row.name}
        {row.optional ? null : (
          <span className="mt-ui-1 block font-ui text-meta text-muted">Required</span>
        )}
      </th>
      <td className={`${CELL} ${NAMED} max-sm:before:content-['Type']`}>
        <TypeOf type={row.type} />
      </td>
      {withDefault ? (
        <td
          className={`${CELL} ${NAMED} max-sm:before:content-['Default'] ${row.defaultValue === null ? "max-sm:hidden" : ""}`}
        >
          {row.defaultValue === null ? (
            NONE
          ) : (
            <code className={`${CODE} text-ink`}>{row.defaultValue}</code>
          )}
        </td>
      ) : null}
      <td className={`${CELL} ${DESCRIBES} ${row.description === "" ? "hidden" : ""}`}>
        <Prose text={row.description} />
      </td>
    </tr>
  );
}

/**
 * The table's heads over the name, the type and the default; the description's is read, not drawn,
 * since every description sits under its own row.
 */
function Heads({ withDefault }: { withDefault: boolean }): ReactElement {
  const names = withDefault ? ["Prop", "Type", "Default"] : ["Prop", "Type"];
  return (
    <thead className="block max-sm:hidden">
      <tr
        className={`${withDefault ? ROW_WITH_DEFAULT : ROW_WITHOUT_DEFAULT} pt-ui-3 pb-ui-2 [&]:gap-y-0`}
      >
        {names.map((name) => (
          <th key={name} scope="col" className={HEAD}>
            {name}
          </th>
        ))}
        <th scope="col" className="sr-only">
          Description
        </th>
      </tr>
    </thead>
  );
}

/** The rows of each part, in the order the types list them. */
function byPart(rows: readonly ApiRow[]): [string | null, ApiRow[]][] {
  const parts = new Map<string | null, ApiRow[]>();
  for (const row of rows) {
    parts.set(row.part, [...(parts.get(row.part) ?? []), row]);
  }
  return [...parts];
}

/**
 * The table of what a component takes, read from its types when the documentation was built: for
 * each part, each prop with its type, its default when a tag says it, and what its comment says.
 */
export function Api({ of }: { of: string }): ReactElement {
  const rows = api[of];
  if (rows === undefined) {
    throw new Error(`@aikuora/ui exports no component named ${of}`);
  }
  const withDefault = rows.some((row) => row.defaultValue !== null);
  return (
    <div className="my-ui-5 overflow-hidden rounded-ui-lg bg-surface-1 shadow-ui-1">
      <table className="block w-full border-collapse text-nav [&_tbody:last-child_tr:last-child]:border-b-0">
        <caption className="sr-only">{`Props of ${of}`}</caption>
        <Heads withDefault={withDefault} />
        {byPart(rows).map(([part, partRows]) => (
          <tbody key={part ?? of} className="block">
            {part === null ? null : (
              <tr className="block border-b border-rule px-ui-4 pt-ui-5 pb-ui-2 max-sm:px-ui-3">
                <th
                  scope="colgroup"
                  colSpan={withDefault ? 4 : 3}
                  className="block p-0 text-left font-normal"
                >
                  <code className="inline -ml-1">{`${of}.${part}`}</code>
                </th>
              </tr>
            )}
            {partRows.map((row) => (
              <Row key={row.name} row={row} withDefault={withDefault} />
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

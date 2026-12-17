import type { ReactElement } from "react";
import api from "virtual:ui-api";

const CELL = "border-b border-rule px-ui-3 py-ui-2 text-left align-top";

/** The table of what a component takes, read from its types when the documentation was built. */
export function Api({ of }: { of: string }): ReactElement {
  const rows = api[of];
  if (rows === undefined) {
    throw new Error(`@aikuora/ui exports no component named ${of}`);
  }
  const withParts = rows.some((row) => row.part !== null);
  return (
    <div className="my-ui-5 overflow-x-auto">
      <table className="w-full border-collapse text-nav">
        <caption className="sr-only">{`Props of ${of}`}</caption>
        <thead>
          <tr>
            {withParts ? <th className={CELL}>Part</th> : null}
            <th className={CELL}>Prop</th>
            <th className={CELL}>Type</th>
            <th className={CELL}>Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.part}.${row.name}`}>
              {withParts ? <td className={CELL}>{row.part}</td> : null}
              <th scope="row" className={`${CELL} font-code font-normal`}>
                {row.name}
              </th>
              <td className={`${CELL} font-code text-muted`}>{row.type}</td>
              <td className={CELL}>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

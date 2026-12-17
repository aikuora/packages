import { API, SignatureKind } from "typescript/unstable/sync";
import type { Checker, Symbol as TsSymbol, Type } from "typescript/unstable/sync";

/** One property of a component's props, as the compiler reads it. */
export interface ApiRow {
  /** The part of a component made of parts (`Root`, `Item`), or null for a component of one piece. */
  part: string | null;
  name: string;
  type: string;
  optional: boolean;
  description: string;
}

const OPTIONAL = 1 << 24;
const FRAMEWORK_FILES = ["/@types/react/", "/typescript/lib/"];
const SKIPPED = new Set(["key", "ref"]);

/**
 * A property is the component's own when it, or the type it comes from, is declared outside React's
 * types and the language's library; the many attributes a DOM element takes are not listed. A
 * property with no declaration comes from a variant, which only the component declares.
 */
function isOwn(property: TsSymbol, optional: boolean): boolean {
  const files = property.declarations.map((declaration) => declaration.path);
  const framework =
    files.length > 0 && files.every((f) => FRAMEWORK_FILES.some((m) => f.includes(m)));
  return !optional || !framework;
}

function rowsOfProps(checker: Checker, props: Type, part: string | null): ApiRow[] {
  return checker
    .getPropertiesOfType(props)
    .filter((property) => !SKIPPED.has(property.name))
    .flatMap((property) => {
      const optional = (property.flags & OPTIONAL) !== 0;
      const type = checker.getTypeOfSymbol(property);
      if (type === undefined || !isOwn(property, optional)) {
        return [];
      }
      const shown = checker.getNonNullableType(type) ?? type;
      return [
        {
          part,
          name: property.name,
          type: checker.typeToString(shown),
          optional,
          description: checker.getDocumentationCommentOfSymbol(property).trim(),
        },
      ];
    });
}

/** The rows of what a function component takes as props: its first parameter. */
function rowsOfComponent(checker: Checker, component: Type, part: string | null): ApiRow[] | null {
  const [signature] = checker.getSignaturesOfType(component, SignatureKind.Call);
  const [parameter] = signature?.getParameters() ?? [];
  const props = parameter === undefined ? undefined : checker.getTypeOfSymbol(parameter);
  return props === undefined ? null : rowsOfProps(checker, props, part);
}

/** The rows of a component, or of each of its parts when it is made of parts. */
function rowsOf(checker: Checker, symbol: TsSymbol): ApiRow[] {
  const type = checker.getTypeOfSymbol(symbol);
  if (type === undefined) {
    return [];
  }
  const whole = rowsOfComponent(checker, type, null);
  if (whole !== null) {
    return whole;
  }
  return checker.getPropertiesOfType(type).flatMap((part) => {
    const partType = checker.getTypeOfSymbol(part);
    return (partType && rowsOfComponent(checker, partType, part.name)) ?? [];
  });
}

/**
 * Reads, with TypeScript 7's programmatic API, the props of the exports of `entry` (a module of the
 * project `config` that re-exports `@aikuora/ui`, as a builder's editor would see them).
 */
export function readApi(config: string, entry: string): Record<string, ApiRow[]> {
  const api = new API({ cwd: process.cwd() });
  try {
    const project = api.updateSnapshot({ openProject: config }).getProject(config);
    const file = project?.program.getSourceFile(entry);
    const module = file === undefined ? undefined : project?.checker.getSymbolAtLocation(file);
    if (project === undefined || module === undefined) {
      throw new Error(`the project ${config} does not hold ${entry}`);
    }
    const { checker } = project;
    return Object.fromEntries(
      checker
        .getExportsOfModule(module)
        .map((exported) => [exported.name, rowsOf(checker, exported)]),
    );
  } finally {
    api.close();
  }
}

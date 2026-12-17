// The module boundaries of every package, checked by dependency-cruiser over each package's src/.
// A rule here fails the `boundaries` task with the rule's name and the import that broke it.
const COMPONENTS = "^packages/ui/src/components/";

/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: "no-circular",
      comment: "A cycle makes two modules one; split what both need into a third.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "knows-nothing-about-xor",
      comment: "A package of this repository never imports a package of Xor's repository.",
      severity: "error",
      from: { path: "^packages/[^/]+/src/" },
      to: { path: "@aikuora/xor" },
    },
    {
      name: "component-through-its-index",
      comment: "A component reaches another only through that component's index.ts.",
      severity: "error",
      from: { path: `${COMPONENTS}([^/]+)/` },
      to: {
        path: `${COMPONENTS}[^/]+/`,
        pathNot: [`${COMPONENTS}$1/`, `${COMPONENTS}[^/]+/index\\.ts$`],
      },
    },
    {
      name: "ships-no-devtool",
      comment: "Code a package ships imports only its dependencies and peer dependencies.",
      severity: "error",
      from: {
        path: "^packages/[^/]+/src/",
        pathNot: ["\\.test\\.tsx?$", "^packages/[^/]+/src/testing/"],
      },
      // A peer dependency is also a dev dependency, so the package can be tested against it.
      to: { dependencyTypes: ["npm-dev"], dependencyTypesNot: ["npm-peer", "npm"] },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "types", "default"],
    },
  },
};

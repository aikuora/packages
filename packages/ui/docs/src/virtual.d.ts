declare module "virtual:ui-api" {
  import type { ApiRow } from "docs-build/api.ts";

  const api: Record<string, ApiRow[]>;
  export default api;
}

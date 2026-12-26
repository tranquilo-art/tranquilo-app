import type { Plugin } from "vite";

const ID = "virtual:cloudgear-api";
const RESOLVED = `\0${ID}`;

export default function cloudgearApi(strategy: string | undefined): Plugin {
  return {
    name: "cloudgear-api",
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load: (id) =>
      id === RESOLVED
        ? strategy === "cloudgear"
          ? 'export { cdnClient } from "@cloudgear/cdn/client";'
          : "export const cdnClient = undefined;"
        : undefined,
  };
}

import { describe, expect, it } from "vitest";
import cloudgearApi from "../vite-plugins/cloudgear-api.mts";

const load = (strategy?: string) => {
  const plugin = cloudgearApi(strategy);
  const resolveId = plugin.resolveId as unknown as (id: string) => string;
  const read = plugin.load as unknown as (id: string) => string;
  return read(resolveId("virtual:cloudgear-api"));
};

describe("the cloudgear API module", () => {
  it("is the browser client alone in a cloudgear build", () => {
    expect(load("cloudgear")).toBe(
      'export { cdnClient } from "@cloudgear/cdn/client";',
    );
  });

  it.each(["manual", undefined])("is empty when set to %s", (strategy) => {
    expect(load(strategy)).toBe("export const cdnClient = undefined;");
  });
});

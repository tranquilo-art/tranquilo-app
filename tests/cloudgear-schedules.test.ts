import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const setup = readFileSync("setup.ts", "utf8");
const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  crons: { path: string; schedule: string }[];
};

function setupSchedules() {
  const pattern = /\{ cron: cron`([^`]+)`, query: (\{[^}]*\}) \}/g;
  return [...setup.matchAll(pattern)].map(([, cron, query]) => ({
    cron,
    query: Function(`return (${query})`)() as Record<string, string>,
  }));
}

describe("setup.ts schedules", () => {
  it("mirror the crons in vercel.json", () => {
    const expected = vercel.crons.map(({ path, schedule }) => ({
      cron: schedule,
      query: Object.fromEntries(
        new URL(path, "https://x.invalid").searchParams,
      ),
    }));
    expect(setupSchedules()).toEqual(expected);
  });
});

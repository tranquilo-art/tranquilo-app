// Recognises the project's own tooling by the x-tranquilo-bypass header the
// firewall already lets past Bot Protection. Used only to label budget
// counters: a request carrying it is still charged and can still be refused.
import { createHash, timingSafeEqual } from "node:crypto";

interface RequestWithHeaders {
  headers?: Record<string, string | string[] | undefined>;
}

function digest(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export function carriesBypassToken(req: RequestWithHeaders): boolean {
  const token = process.env.FIREWALL_BYPASS_TOKEN;
  if (!token) return false;
  const header = req.headers?.["x-tranquilo-bypass"];
  if (typeof header !== "string") return false;
  // Hashing equalises lengths so timingSafeEqual never throws.
  return timingSafeEqual(digest(header), digest(token));
}

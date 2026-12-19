import type { VercelRequest, VercelResponse } from "@vercel/node";

type RouteModule = {
  default: (req: VercelRequest, res: VercelResponse) => unknown;
};

interface Route {
  load: () => Promise<RouteModule>;
  query?: (req: VercelRequest) => Record<string, string>;
}

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function pageSlug(prefix: string, ...params: string[]): Route["query"] {
  return (req) => {
    const value = params
      .map((name) => firstValue(req.query[name]))
      .find(Boolean);
    return { slug: `${prefix}${value ?? ""}` };
  };
}

const storylinePage: Route = {
  load: () => import("../api/v/[slug].ts"),
  query: pageSlug("s-", "id", "slug"),
};

const volunteerRedirect: Route = {
  load: async () => ({
    default: (_req, res) => res.redirect(307, "/pages/get-involved.html"),
  }),
};

const accountArea = (area: string): Route => ({
  load: () => import("../api/account.ts"),
  query: () => ({ area }),
});

const routes = new Map<string, Route>(
  Object.entries({
    "GET /api/auth": accountArea("auth"),
    "POST /api/auth": accountArea("auth"),
    "GET /api/boards": accountArea("boards"),
    "POST /api/boards": accountArea("boards"),
    "GET /api/items": { load: () => import("../api/items.ts") },
    "GET /v1/items": {
      load: () => import("../api/items.ts"),
      query: () => ({ audience: "keyed" }),
    },
    "POST /api/submit-collection": {
      load: () => import("../api/submit-collection.ts"),
    },
    "POST /api/subscribe": { load: () => import("../api/subscribe.ts") },
    "POST /api/track": { load: () => import("../api/track.ts") },
    "POST /api/webhooks/resend": { load: () => import("../api/webhooks/resend.ts") },
    "POST /api/webhooks/patreon": {
      load: () => import("../api/webhooks/patreon.ts"),
    },
    "GET /sitemap.xml": { load: () => import("../api/sitemap.ts") },
    "GET /v/{slug}": { load: () => import("../api/v/[slug].ts") },
    "GET /s/{id}": storylinePage,
    "GET /s/{slug}": storylinePage,
    "GET /discover": {
      load: () => import("../api/v/[slug].ts"),
      query: () => ({ slug: "discover" }),
    },
    "GET /category/{slug}": {
      load: () => import("../api/v/[slug].ts"),
      query: pageSlug("category-", "slug", "id"),
    },
    "GET /shelf/{id}": {
      load: () => import("../api/v/[slug].ts"),
      query: pageSlug("shelf-", "id", "slug"),
    },
    "GET /img/{source}/{id}/{tier}": {
      load: () => import("../api/img/[source]/[id]/[tier].ts"),
    },
    "GET /og/{slug}.png": { load: () => import("../api/og/[slug].ts") },
    "GET /pages/volunteer": volunteerRedirect,
    "GET /pages/volunteer.html": volunteerRedirect,
  } satisfies Record<string, Route>),
);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const method = req.method === "HEAD" ? "GET" : req.method;
  const path = firstValue(req.query.path);
  const route = routes.get(`${method} ${path}`);

  if (!route) return res.status(404).json({ error: "Not found" });

  try {
    const mod = await route.load();
    if (route.query) Object.assign(req.query, route.query(req));
    return await mod.default(req, res);
  } catch (error) {
    console.error("router handler failed", error);
    return res.status(500).json({ error: "Internal error" });
  }
}

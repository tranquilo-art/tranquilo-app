import { $api } from "../../setup.ts";

type Api = Awaited<ReturnType<typeof $api>>;

let api: Promise<Api> | undefined;

export async function callApi(
  pathWithQuery: string,
  init?: RequestInit,
): Promise<Response> {
  api ??= $api();
  const client = await api;
  const url = new URL(pathWithQuery, "https://placeholder.invalid");
  return client.fetch(
    client.resolver.urlFor({
      path: url.pathname,
      query: Object.fromEntries(url.searchParams),
    }),
    init,
  );
}

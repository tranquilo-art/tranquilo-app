import type { CloudgearApi as Api } from "virtual:cloudgear-api";

let api: Promise<Api> | undefined;

const startCloudgear = async (): Promise<Api> => {
  const { cdnClient } = await import("virtual:cloudgear-api");
  if (!cdnClient) throw new Error("this build has no cloudgear API");
  return cdnClient();
};

export function warmApi(): void {
  if (import.meta.env.PROVISIONING_STRATEGY !== "cloudgear") return;
  api ??= startCloudgear();
  const started = api;
  started.catch(() => {
    if (api === started) api = undefined;
  });
}

export async function callApi(
  pathWithQuery: string,
  init?: RequestInit,
): Promise<Response> {
  if (import.meta.env.PROVISIONING_STRATEGY !== "cloudgear") {
    return fetch(pathWithQuery, init);
  }
  api ??= startCloudgear();
  const pending = api;
  let client: Api;
  try {
    client = await pending;
  } catch (error) {
    if (api === pending) api = undefined;
    throw error;
  }
  return client.fetch(pathWithQuery, init);
}

import type { cdnClient } from "@cloudgear/cdn/client";
import type { CloudgearApi } from "virtual:cloudgear-api";

export const matchesTheRealClient: (
  client: typeof cdnClient,
) => () => CloudgearApi = (client) => client;

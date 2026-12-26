import type { cdnClient } from "@cloudgear/cdn/client";
import type { CloudgearApi } from "virtual:cloudgear-api";

type Real = ReturnType<typeof cdnClient>;

export const matchesTheRealApi: (api: Real) => CloudgearApi = (api) => api;

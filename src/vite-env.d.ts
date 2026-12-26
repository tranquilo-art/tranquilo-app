/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly PROVISIONING_STRATEGY?: "manual" | "cloudgear";
}

declare module "virtual:cloudgear-api" {
  export interface CloudgearApi {
    fetch(path: string, init?: RequestInit): Promise<Response>;
  }
  export const cdnClient: (() => CloudgearApi) | undefined;
}

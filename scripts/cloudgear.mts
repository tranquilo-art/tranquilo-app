// Runs the cloudgear CLI with the environment this deployment needs.
//
//   bun --env-file=.env.cloudgear scripts/cloudgear.mts plan
//   bun --env-file=.env.cloudgear scripts/cloudgear.mts state-bootstrap
//   bun --env-file=.env.cloudgear scripts/cloudgear.mts site-deploy

import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { attachApiOrigin, SITE_API_PATTERNS } from "./attachedOrigins.mts";

export const REQUIRED_VARS = [
  "ENV_DOMAIN",
  "ENV_ZONE",
  "AWS_ACCOUNT_ID",
  "AWS_PROFILE",
  "AWS_REGION",
  "ENV_SSM_PATH",
  "GANDI_TOKEN",
] as const;

export interface CloudgearEnv {
  domain: string;
  zone: string;
  accountId: string;
  profile: string;
  region: string;
  stateBucket: string;
  stateUrl: string;
}

function value(env: Record<string, string | undefined>, name: string): string {
  return env[name]?.trim() ?? "";
}

export function resolveCloudgearEnv(
  env: Record<string, string | undefined>,
): CloudgearEnv {
  const missing = REQUIRED_VARS.filter((name) => !env[name]?.trim());
  if (missing.length > 0) {
    throw new Error(
      `Missing ${missing.join(", ")}; copy .env.cloudgear.example to .env.cloudgear and fill it in`,
    );
  }
  const accountId = value(env, "AWS_ACCOUNT_ID");
  if (!/^\d{12}$/.test(accountId)) {
    throw new Error("AWS_ACCOUNT_ID must be the 12-digit AWS account id");
  }
  const region = value(env, "AWS_REGION");
  const stateBucket =
    value(env, "CLOUDGEAR_STATE_BUCKET") || `cloudgear-state-${accountId}`;
  return {
    domain: value(env, "ENV_DOMAIN"),
    zone: value(env, "ENV_ZONE"),
    accountId,
    profile: value(env, "AWS_PROFILE"),
    region,
    stateBucket,
    stateUrl: `s3://${stateBucket}/tranquilo-app/?region=${region}`,
  };
}

function aws(cfg: CloudgearEnv, args: string[], allowFailure = false): string {
  const result = spawnSync(
    "aws",
    ["--profile", cfg.profile, "--region", cfg.region, ...args],
    { encoding: "utf8" },
  );
  if (result.status !== 0 && !allowFailure) {
    throw new Error(`aws ${args.join(" ")} failed: ${result.stderr.trim()}`);
  }
  return result.status === 0 ? result.stdout.trim() : "";
}

export function assertAccount(cfg: CloudgearEnv): void {
  const actual = aws(cfg, [
    "sts",
    "get-caller-identity",
    "--query",
    "Account",
    "--output",
    "text",
  ]);
  if (actual !== cfg.accountId) {
    throw new Error(
      `Profile ${cfg.profile} is account ${actual}, not AWS_ACCOUNT_ID ${cfg.accountId}`,
    );
  }
}

export function bootstrapState(cfg: CloudgearEnv): void {
  const bucket = cfg.stateBucket;
  const exists = spawnSync(
    "aws",
    [
      "--profile",
      cfg.profile,
      "--region",
      cfg.region,
      "s3api",
      "head-bucket",
      "--bucket",
      bucket,
    ],
    { encoding: "utf8" },
  );
  if (exists.status === 0) {
    console.log(`State bucket ${bucket} already exists`);
    return;
  }
  const location =
    cfg.region === "us-east-1"
      ? []
      : ["--create-bucket-configuration", `LocationConstraint=${cfg.region}`];
  aws(cfg, ["s3api", "create-bucket", "--bucket", bucket, ...location]);
  aws(cfg, [
    "s3api",
    "put-bucket-versioning",
    "--bucket",
    bucket,
    "--versioning-configuration",
    "Status=Enabled",
  ]);
  aws(cfg, [
    "s3api",
    "put-bucket-encryption",
    "--bucket",
    bucket,
    "--server-side-encryption-configuration",
    JSON.stringify({
      Rules: [
        { ApplyServerSideEncryptionByDefault: { SSEAlgorithm: "AES256" } },
      ],
    }),
  ]);
  aws(cfg, [
    "s3api",
    "put-public-access-block",
    "--bucket",
    bucket,
    "--public-access-block-configuration",
    "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true",
  ]);
  console.log(`Created state bucket ${bucket} (${cfg.stateUrl})`);
}

export function deploySite(cfg: CloudgearEnv): void {
  const target = `s3://web.${cfg.domain}`;
  const immutable = "public, max-age=31536000, immutable";
  aws(cfg, [
    "s3",
    "sync",
    "dist/assets",
    `${target}/assets/`,
    "--cache-control",
    immutable,
  ]);
  aws(cfg, [
    "s3",
    "sync",
    "dist",
    `${target}/`,
    "--exclude",
    "assets/*",
    "--delete",
    "--cache-control",
    "no-cache",
  ]);
  aws(cfg, [
    "s3",
    "sync",
    "dist/assets",
    `${target}/assets/`,
    "--delete",
    "--cache-control",
    immutable,
  ]);
  console.log(`Uploaded dist/ to ${target}`);
}

function main(argv: string[]): number {
  const [command] = argv;
  if (!command) {
    console.error(
      "usage: cloudgear.mts <state-bootstrap | site-deploy | cloudgear args…>",
    );
    return 2;
  }
  let cfg: CloudgearEnv;
  try {
    cfg = resolveCloudgearEnv(process.env);
    if (command !== "generate") assertAccount(cfg);
    if (command === "state-bootstrap") {
      bootstrapState(cfg);
      return 0;
    }
    if (command === "site-deploy") {
      deploySite(cfg);
      return (
        spawnSync(
          "bunx",
          [
            "--no-install",
            "cloudgear",
            "invalidate",
            "--domain",
            `web.${cfg.domain}`,
          ],
          {
            stdio: "inherit",
            env: { ...process.env, CLOUDGEAR_STATE: cfg.stateUrl },
          },
        ).status ?? 1
      );
    }
  } catch (error) {
    console.error((error as Error).message);
    return 1;
  }
  const child = spawnSync("bunx", ["--no-install", "cloudgear", ...argv], {
    stdio: "inherit",
    env: { ...process.env, CLOUDGEAR_STATE: cfg.stateUrl },
  });
  if (command === "generate" && child.status === 0) {
    try {
      const flag = argv.indexOf("--config");
      const file = flag >= 0 ? argv[flag + 1] : "cloudgear.prototxt";
      writeFileSync(
        file,
        attachApiOrigin(readFileSync(file, "utf8"), SITE_API_PATTERNS),
      );
    } catch (error) {
      console.error((error as Error).message);
      return 1;
    }
  }
  return child.status ?? 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.exit(main(process.argv.slice(2)));
}

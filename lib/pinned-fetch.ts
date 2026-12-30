// A GET that connects only to the addresses given, without redirects.

import { request as httpRequest, type IncomingMessage } from "node:http";
import { request as httpsRequest } from "node:https";
import type { LookupFunction } from "node:net";
import { PassThrough, pipeline, Readable } from "node:stream";
import {
  createBrotliDecompress,
  createGunzip,
  createInflate,
  createInflateRaw,
} from "node:zlib";

export interface PinnedAddress {
  address: string;
  family: number;
}

interface PinnedInit {
  addresses: PinnedAddress[];
  headers: Record<string, string>;
  signal: AbortSignal;
}

const DECODERS = {
  br: createBrotliDecompress,
  gzip: createGunzip,
};
const NO_BODY_STATUSES = new Set([204, 205, 304]);

function pinnedLookup(addresses: PinnedAddress[]): LookupFunction {
  return (_host, options, callback) => {
    if (options.all) callback(null, addresses);
    else callback(null, addresses[0].address, addresses[0].family);
  };
}

// The stream reports errors to whoever reads the body.
const settled = () => {};

// "deflate" arrives with or without the zlib header.
function inflateEither(source: Readable): Readable {
  const body = new PassThrough();
  source.once("data", (first: Buffer) => {
    source.pause();
    source.unshift(first);
    const zlib = (first[0] & 0x0f) === 8 ? createInflate : createInflateRaw;
    pipeline(source, zlib(), body, settled);
  });
  source.once("end", () => {
    if (!source.readableDidRead) body.end();
  });
  source.once("error", (err) => body.destroy(err));
  return body;
}

function decode(incoming: Readable, encoding: string | undefined): Readable {
  if (encoding === "deflate") return inflateEither(incoming);
  const body = new PassThrough();
  if (encoding && Object.hasOwn(DECODERS, encoding)) {
    const decoder = DECODERS[encoding as keyof typeof DECODERS]();
    return pipeline(incoming, decoder, body, settled);
  }
  return pipeline(incoming, body, settled);
}

function toResponse(incoming: IncomingMessage): Response {
  const headers = new Headers();
  for (let i = 0; i < incoming.rawHeaders.length; i += 2)
    headers.append(incoming.rawHeaders[i], incoming.rawHeaders[i + 1]);
  const status = incoming.statusCode ?? 502;
  if (NO_BODY_STATUSES.has(status)) {
    incoming.resume();
    return new Response(null, { status, headers });
  }
  const encoding = headers.get("content-encoding")?.trim().toLowerCase();
  const body = decode(incoming, encoding);
  return new Response(Readable.toWeb(body) as ReadableStream, {
    status,
    headers,
  });
}

export function pinnedFetch(
  url: string,
  { addresses, headers, signal }: PinnedInit,
): Promise<Response> {
  const target = new URL(url);
  const request = target.protocol === "http:" ? httpRequest : httpsRequest;
  return new Promise((resolve, reject) => {
    const req = request(
      target,
      {
        // A pooled socket could predate this address check.
        agent: false,
        headers: { "Accept-Encoding": "identity", ...headers },
        lookup: pinnedLookup(addresses),
        signal,
      },
      (incoming) => {
        try {
          resolve(toResponse(incoming));
        } catch (err) {
          incoming.destroy();
          reject(err);
        }
      },
    );
    req.on("error", reject);
    req.end();
  });
}

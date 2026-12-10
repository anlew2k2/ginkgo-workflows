// Static HTTP handler for the publishable tree: GET/HEAD of listed files only, no directory listing.
import type { IncomingMessage, ServerResponse } from "node:http";
import { join } from "node:path";
import { readBytes } from "../io/fs-tree.ts";
import { contentType, listPublishable } from "./publish.ts";

export type SiteHandler = (request: IncomingMessage, response: ServerResponse) => void;

export function createSiteHandler(root: string, log: (message: string) => void = () => {}): SiteHandler {
  return (request, response) => {
    serve(root, request, response).catch((error: unknown) => {
      log(`error serving ${request.url ?? ""}: ${error instanceof Error ? error.message : String(error)}`);
      if (!response.headersSent) sendText(response, 500, "internal error\n");
      else response.destroy();
    });
  };
}

async function serve(root: string, request: IncomingMessage, response: ServerResponse): Promise<void> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    sendText(response, 405, "method not allowed\n");
    return;
  }
  const path = requestPath(request.url ?? "/");
  // Listing on every request keeps the dev server in step with edits; the tree is small.
  const tree = await listPublishable(root);
  if (path === undefined || !tree.files.includes(path)) {
    sendText(response, 404, "not found\n");
    return;
  }
  const body = await readBytes(join(root, path));
  response.writeHead(200, {
    "Content-Type": contentType(path),
    "Content-Length": String(body.byteLength),
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(request.method === "HEAD" ? undefined : body);
}

/** Decoded path without the leading `/`, or undefined when it cannot name a published file. */
function requestPath(url: string): string | undefined {
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(url, "http://localhost").pathname);
  } catch {
    return undefined;
  }
  const path = pathname.replace(/^\/+/, "");
  return path === "" || path.includes("\0") ? undefined : path;
}

function sendText(response: ServerResponse, status: number, text: string): void {
  response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8", "Content-Length": String(Buffer.byteLength(text)) });
  response.end(text);
}

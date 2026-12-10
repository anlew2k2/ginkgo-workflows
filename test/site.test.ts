import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { buildSite } from "../scripts/lib/app/site-build.ts";
import { createSiteHandler } from "../scripts/lib/app/site-server.ts";
import { DEMO, makeFixture, type Fixture } from "./helpers/fixture.ts";

const servers: Server[] = [];

afterEach(async () => {
  for (const server of servers.splice(0)) await new Promise((resolve) => server.close(resolve));
});

async function start(fixture: Fixture): Promise<string> {
  const server = createServer(createSiteHandler(fixture.root));
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return `http://127.0.0.1:${port}`;
}

async function fixtureWithTooling(): Promise<Fixture> {
  const fixture = await makeFixture();
  await fixture.write("README.md", "# Repo\n");
  await fixture.write("scripts/check.ts", "export {};\n");
  return fixture;
}

describe("pnpm serve", () => {
  it("serves the registry, the lock and version files with text content types", async () => {
    const fixture = await fixtureWithTooling();
    const base = await start(fixture);
    const registry = await fetch(`${base}/index.yaml`);
    expect(registry.status).toBe(200);
    expect(registry.headers.get("content-type")).toBe("text/yaml; charset=utf-8");
    expect(await registry.text()).toContain("slug: demo");
    const lock = await fetch(`${base}/versions.lock`);
    expect(lock.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    const readme = await fetch(`${base}/${DEMO}/README.md`);
    expect(readme.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(await readme.text()).toBe(await readFile(join(fixture.root, DEMO, "README.md"), "utf8"));
  });

  it("answers HEAD without a body", async () => {
    const base = await start(await fixtureWithTooling());
    const response = await fetch(`${base}/index.yaml`, { method: "HEAD" });
    expect(response.status).toBe(200);
    expect(Number(response.headers.get("content-length"))).toBeGreaterThan(0);
    expect(await response.text()).toBe("");
  });

  it("does not list folders or serve files outside the publishable tree", async () => {
    const base = await start(await fixtureWithTooling());
    for (const path of [
      "/",
      `/${DEMO}/`,
      `/${DEMO}`,
      "/demo/",
      "/README.md",
      "/scripts/check.ts",
      "/package.json",
      `/${DEMO}/../../scripts/check.ts`,
      "/%2e%2e/etc/passwd",
      "/%E0%A4%A",
    ]) {
      const response = await fetch(`${base}${path}`);
      expect({ path, status: response.status }).toEqual({ path, status: 404 });
    }
  });

  it("rejects other methods", async () => {
    const base = await start(await fixtureWithTooling());
    const response = await fetch(`${base}/index.yaml`, { method: "POST" });
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
  });

  it("does not follow symlinks inside a version", async () => {
    const fixture = await fixtureWithTooling();
    await fixture.link(`${DEMO}/secret.md`, "../../README.md");
    const base = await start(fixture);
    expect((await fetch(`${base}/${DEMO}/secret.md`)).status).toBe(404);
  });
});

describe("pnpm build:site", () => {
  it("copies exactly the publishable tree", async () => {
    const fixture = await fixtureWithTooling();
    const out = join(fixture.root, "_site");
    const result = await buildSite(fixture.root, out);
    expect(result.problems).toEqual([]);
    const listed = (await readdir(out, { recursive: true, withFileTypes: true }))
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name).slice(out.length + 1))
      .toSorted();
    expect(listed).toEqual(result.files);
    expect(listed).toContain("index.yaml");
    expect(listed).toContain("versions.lock");
    expect(listed).toContain(`${DEMO}/index.yaml`);
    expect(listed).not.toContain("README.md");
    expect(listed.some((path) => path.startsWith("scripts/"))).toBe(false);
  });

  it("fails when the registry is invalid", async () => {
    const fixture = await fixtureWithTooling();
    await fixture.write("index.yaml", "nope: 1\n");
    const result = await buildSite(fixture.root, join(fixture.root, "_site"));
    expect(result.problems.length).toBeGreaterThan(0);
  });
});

// `pnpm serve` — serve the publishable tree like GitHub Pages. PORT (default 4300), HOST (default 127.0.0.1).
import { createServer } from "node:http";
import { repoRoot } from "./lib/app/cli.ts";
import { createSiteHandler } from "./lib/app/site-server.ts";

const root = repoRoot(process.argv.slice(2));
const port = Number(process.env.PORT ?? "4300");
const host = process.env.HOST ?? "127.0.0.1";
if (!Number.isInteger(port) || port < 0 || port > 65_535) {
  console.error(`invalid PORT: ${process.env.PORT ?? ""}`);
  process.exit(1);
}
const server = createServer(createSiteHandler(root, (message) => console.error(message)));
server.listen(port, host, () => {
  console.log(`serving ${root} at http://${host}:${port}`);
});
const stop = (): void => {
  server.close(() => process.exit(0));
};
process.once("SIGINT", stop);
process.once("SIGTERM", stop);

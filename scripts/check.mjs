// Content check for ginkgo-workflows: registry, version structure, lock and hashes.
// Usage: node scripts/check.mjs [--base <git-ref>]   check; with --base, versions.lock must extend the lock at <ref>
//        node scripts/check.mjs --lock               append lock lines for versions not locked yet, then check
// Structure rules follow the server's API 3.0 decoder (ginkgo-server docs/protocol.md §1); they apply to the
// versions the registry points at. Every version folder, current or not, must match its lock line.
// shared/ holds the canonical shared actions (shared/shared.yaml): a current version's copy must equal its source.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { parse } from "yaml";

const ROOT = new URL("..", import.meta.url).pathname;
const SLUG = /^[a-z][a-z0-9-]{0,31}$/;
const VERSION = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const STAGE_ID = /^[a-z][a-z0-9-]{0,31}$/;
const STEP_ID = /^[a-z][a-z0-9-]{0,47}$/;
const LOCK_LINE = /^([a-z][a-z0-9-]{0,31})\/(v\d+\.\d+\.\d+) (sha256:[0-9a-f]{64})$/;
const STEP_TYPES = ["plan", "task", "synthesis"];
const MAX_BYTES = 1024 * 1024;
const SECRETS = [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/, /\bgh[pousr]_[A-Za-z0-9]{36,}/, /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}/, /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/];
const NOT_WORKFLOWS = new Set([".git", ".github", "node_modules", "scripts", "shared"]);
const SHARED = join(ROOT, "shared");

const problems = [];
const report = (where, message) => problems.push(`${where}: ${message}`);

const sharedIndexPath = join(SHARED, "shared.yaml");
if (!existsSync(sharedIndexPath)) report("shared", "shared/shared.yaml is missing");
const sharedIndex = (existsSync(sharedIndexPath) && parse(readFileSync(sharedIndexPath, "utf8"))) || {};
const sharedActions = (sharedIndex.actions ?? []).map(String);
const sharedFrom = sharedIndex.applies_from ?? {};
/** Numeric [major, minor, patch] of a valid version, for semantic comparison. */
const versionParts = (version) => (VERSION.exec(String(version)) ?? []).slice(1).map(Number);
const olderThan = (a, b) => {
  const [x, y] = [versionParts(a), versionParts(b)];
  const i = x.findIndex((part, n) => part !== y[n]);
  return i >= 0 && x[i] < y[i];
};

function onlyKeys(value, allowed, where) {
  for (const key of Object.keys(value)) if (!allowed.includes(key)) report(where, `unknown key \`${key}\``);
}

/** Every file of a version folder, relative and sorted by path bytes; symlinks and non-content files reported. */
function versionFiles(dir, where) {
  const files = [];
  const walk = (current) => {
    for (const name of readdirSync(current)) {
      if (name === ".DS_Store") continue;
      const path = join(current, name);
      const info = lstatSync(path);
      if (info.isSymbolicLink()) report(where, `symlink ${relative(dir, path)}`);
      else if (info.isDirectory()) walk(path);
      else files.push(relative(dir, path));
    }
  };
  walk(dir);
  return files.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
}

/** sha256 over `<path>\n<byte length>\n<content>\n` per file, sorted by path (protocol.md §1). */
function versionHash(dir, files) {
  const digest = createHash("sha256");
  for (const file of files) {
    const content = readFileSync(join(dir, file));
    digest.update(`${file}\n${content.byteLength}\n`);
    digest.update(content);
    digest.update("\n");
  }
  return `sha256:${digest.digest("hex")}`;
}

function checkStage(stage, where, catalogue, referenced) {
  onlyKeys(stage, ["id", "instruction", "steps"], where);
  if (!STAGE_ID.test(String(stage.id))) report(where, `bad stage id \`${stage.id}\``);
  referenced.add(String(stage.instruction));
  const steps = Array.isArray(stage.steps) ? stage.steps : [];
  const ids = new Set(steps.map((step) => String(step.id)));
  const synthesis = steps.filter((step) => step.type === "synthesis");
  if (synthesis.length !== 1) report(where, "needs exactly one synthesis step");
  if (steps.filter((step) => step.type === "plan").length > 1) report(where, "has more than one plan step");
  const reserved = new RegExp(`^(lock|${synthesis[0]?.id ?? "-"}-\\d+)$`);
  for (const step of steps) {
    const at = `${where}.${step.id}`;
    onlyKeys(step, ["id", "type", "instruction", "depends_on", "actions", "session"], at);
    if (!STEP_ID.test(String(step.id)) || reserved.test(String(step.id))) report(at, "bad or reserved step id");
    if (!STEP_TYPES.includes(step.type)) report(at, `bad type \`${step.type}\``);
    if (step.session !== undefined && !["continue", "fresh"].includes(step.session)) report(at, `bad session \`${step.session}\` (continue or fresh)`);
    if (step.type === "synthesis" && (step.actions ?? []).includes("review-protocol") && step.session !== "fresh") report(at, "a review synthesis (review-protocol) needs `session: fresh`");
    referenced.add(String(step.instruction));
    for (const action of step.actions ?? []) catalogue.add(String(action));
    const deps = step.depends_on ?? [];
    if (deps.length > 0 && step.type !== "task") report(at, `a ${step.type} step cannot have depends_on`);
    for (const dep of deps) {
      const target = steps.find((other) => other.id === dep);
      if (!target || target.type === "synthesis") report(at, `depends_on \`${dep}\` is not a plan or task of this stage`);
    }
  }
  if (ids.size !== steps.length) report(where, "duplicate step ids");
  const visiting = new Set();
  const done = new Set();
  const visit = (id) => {
    if (done.has(id)) return;
    if (visiting.has(id)) return report(where, `dependency cycle through \`${id}\``);
    visiting.add(id);
    for (const dep of steps.find((step) => step.id === id)?.depends_on ?? []) visit(dep);
    visiting.delete(id);
    done.add(id);
  };
  for (const id of ids) visit(id);
}

function checkStructure(slug, version, dir, files) {
  const where = `${slug}/${version}`;
  const index = parse(readFileSync(join(dir, "index.yaml"), "utf8"));
  onlyKeys(index, ["actions", "stages"], where);
  const catalogue = new Set((index.actions ?? []).map(String));
  const referenced = new Set(["README.md", "index.yaml"]);
  const stages = Array.isArray(index.stages) ? index.stages : [];
  if (stages.length === 0) report(where, "has no stages");
  if (new Set(stages.map((stage) => stage.id)).size !== stages.length) report(where, "duplicate stage ids");
  for (const stage of stages) checkStage(stage, `${where}:${stage.id}`, catalogue, referenced);
  for (const action of catalogue) referenced.add(`actions/${action}.md`);
  for (const path of referenced) if (!files.includes(path)) report(where, `missing file ${path}`);
  for (const file of files) if (!referenced.has(file)) report(where, `unreferenced file ${file}`);
  // A version older than its workflow's `applies_from` predates shared/, so a rollback to it stays valid.
  for (const id of slug in sharedFrom && olderThan(version, sharedFrom[slug]) ? [] : sharedActions) {
    const file = `actions/${id}.md`;
    const source = join(SHARED, `${id}.md`);
    if (files.includes(file) && existsSync(source) && !readFileSync(join(dir, file)).equals(readFileSync(source))) report(where, `${file} differs from shared/${id}.md`);
  }
  const readme = readFileSync(join(dir, "README.md"), "utf8").split("\n").filter((line) => line.trim() && !line.startsWith("#"));
  if (readme.length === 0) report(where, "README.md has no description paragraph");
}

function checkText(where, dir, files) {
  for (const file of files) {
    const at = `${where}/${file}`;
    if (!/\.(md|yaml)$/.test(file)) report(at, "only .md and .yaml files belong in a version");
    const bytes = readFileSync(join(dir, file));
    if (bytes.byteLength > MAX_BYTES) report(at, "is larger than 1 MiB");
    const text = bytes.toString("utf8");
    if (text.trim() === "") report(at, "is empty");
    if (text.includes("{{")) report(at, "contains a `{{` placeholder");
    if (SECRETS.some((pattern) => pattern.test(text))) report(at, "looks like it contains a secret");
  }
}

function readLock(text, where) {
  const lock = new Map();
  for (const [n, line] of text.split("\n").entries()) {
    if (line.trim() === "" || line.startsWith("#")) continue;
    const match = LOCK_LINE.exec(line);
    if (!match) report(where, `line ${n + 1} is malformed`);
    else lock.set(`${match[1]}/${match[2]}`, match[3]);
  }
  return lock;
}

const args = process.argv.slice(2);
const base = args.includes("--base") ? args[args.indexOf("--base") + 1] : process.env.CHECK_BASE || "";
const lockPath = join(ROOT, "versions.lock");
let lock = readLock(readFileSync(lockPath, "utf8"), "versions.lock");

const versions = [];
for (const slug of readdirSync(ROOT).filter((name) => lstatSync(join(ROOT, name)).isDirectory() && !NOT_WORKFLOWS.has(name))) {
  if (!SLUG.test(slug)) report(slug, "is not a valid workflow slug");
  for (const version of readdirSync(join(ROOT, slug)).filter((name) => name !== ".DS_Store")) {
    if (!VERSION.test(version)) report(`${slug}/${version}`, "is not a valid version folder");
    else versions.push({ slug, version, dir: join(ROOT, slug, version) });
  }
}

if (args.includes("--lock")) {
  for (const { slug, version, dir } of versions) {
    if (lock.has(`${slug}/${version}`)) continue;
    const line = `${slug}/${version} ${versionHash(dir, versionFiles(dir, `${slug}/${version}`))}`;
    appendFileSync(lockPath, `${line}\n`);
    console.log(`locked ${line}`);
  }
  lock = readLock(readFileSync(lockPath, "utf8"), "versions.lock");
}

const sharedFiles = existsSync(SHARED) ? versionFiles(SHARED, "shared") : [];
checkText("shared", SHARED, sharedFiles);
onlyKeys(sharedIndex, ["actions", "applies_from"], "shared/shared.yaml");
for (const [slug, version] of Object.entries(sharedFrom)) if (!VERSION.test(String(version))) report("shared/shared.yaml", `applies_from.${slug} \`${version}\` is not a version`);
for (const id of sharedActions) if (!sharedFiles.includes(`${id}.md`)) report("shared/shared.yaml", `lists \`${id}\` but shared/${id}.md is missing`);
for (const file of sharedFiles) if (file !== "shared.yaml" && !sharedActions.includes(file.replace(/\.md$/, ""))) report("shared", `${file} is not listed in shared.yaml`);

const registry = parse(readFileSync(join(ROOT, "index.yaml"), "utf8"));
onlyKeys(registry, ["workflows"], "index.yaml");
const current = new Set();
for (const entry of registry.workflows ?? []) {
  onlyKeys(entry, ["slug", "current"], "index.yaml");
  const key = `${entry.slug}/${entry.current}`;
  if (!versions.some((v) => `${v.slug}/${v.version}` === key)) report("index.yaml", `${key} does not exist`);
  current.add(key);
}

for (const { slug, version, dir } of versions) {
  const key = `${slug}/${version}`;
  const files = versionFiles(dir, key);
  checkText(key, dir, files);
  if (current.has(key)) checkStructure(slug, version, dir, files);
  const hash = versionHash(dir, files);
  if (!lock.has(key)) report(key, "is not in versions.lock; run `node scripts/check.mjs --lock` once the version is final");
  else if (lock.get(key) !== hash) report(key, `content hash ${hash} differs from versions.lock; released versions never change`);
}
for (const key of lock.keys()) if (!versions.some((v) => `${v.slug}/${v.version}` === key)) report("versions.lock", `${key} has no folder`);

if (base) {
  const earlier = readLock(execFileSync("git", ["show", `${base}:versions.lock`], { cwd: ROOT, encoding: "utf8" }), `versions.lock@${base}`);
  for (const [key, hash] of earlier) if (lock.get(key) !== hash) report("versions.lock", `${key} changed or disappeared since ${base}`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`check failed: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`check passed: ${versions.length} version(s), ${current.size} current`);

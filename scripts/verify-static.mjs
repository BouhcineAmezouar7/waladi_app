import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";

const root = process.cwd();
const failures = [];

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function readJson(path) {
  return JSON.parse(readFileSync(join(root, path), "utf8"));
}

function mergeMessages(locale) {
  return {
    ...readJson(`messages/${locale}.json`),
    ...readJson(`messages/${locale}.additions.json`),
  };
}

function valueShapes(value, prefix = "") {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) =>
      valueShapes(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [[prefix, Array.isArray(value) ? "array" : typeof value]];
}

const english = new Map(valueShapes(mergeMessages("en")));
const arabic = new Map(valueShapes(mergeMessages("ar")));
for (const [key, shape] of english) {
  if (!arabic.has(key)) failures.push(`Arabic message is missing: ${key}`);
  else if (arabic.get(key) !== shape) {
    failures.push(`Message shape differs for ${key}: en=${shape}, ar=${arabic.get(key)}`);
  }
}
for (const key of arabic.keys()) {
  if (!english.has(key)) failures.push(`English message is missing: ${key}`);
}

const sourceFiles = walk(join(root, "src")).filter((path) =>
  [".ts", ".tsx", ".css"].includes(extname(path)),
);
for (const file of sourceFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/["'`]\/(images|logo)\/[^"'`$]+\.(?:avif|gif|jpe?g|png|svg|webp)["'`]/g)) {
    const asset = match[0].slice(1, -1);
    if (!existsSync(join(root, "public", asset))) {
      failures.push(`Missing asset ${asset} referenced by ${relative(root, file)}`);
    }
  }
}

const assets = walk(join(root, "public"));
const hashes = new Map();
for (const asset of assets) {
  const hash = createHash("sha256").update(readFileSync(asset)).digest("hex");
  const matches = hashes.get(hash) ?? [];
  matches.push(relative(root, asset).split(sep).join("/"));
  hashes.set(hash, matches);
}
for (const matches of hashes.values()) {
  if (matches.length > 1) failures.push(`Byte-identical assets: ${matches.join(", ")}`);
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Static verification passed: ${english.size} localized messages and ${assets.length} assets checked.`);
}

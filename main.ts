import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const inputDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(inputDir, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(source);
} catch {
  fail("POST.json could not be read");
}

if (raw.length > 16384) fail("POST.json is larger than 16384 bytes");

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POST.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POST.json must be a JSON object");
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== "string") fail("POST.json url must be a string");
if (url.length === 0 || url.length > 2048) fail("POST.json url has a bad length");
if (/\s/.test(url)) fail("POST.json url must not contain whitespace");
if (url.includes("@") || url.includes("\\")) fail("POST.json url is malformed");

// An X post address: https://x.com/<handle>/status/<digits>, the same on
// twitter.com, an optional www. or mobile. prefix, or /i/web/status/<digits>.
// A query string or fragment after the id is read past, but no extra path
// segment may follow the id, and the id is digits only (1 to 25 of them).
const pattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,25})([?#]\S*)?$/;
const webPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/(\d{1,25})([?#]\S*)?$/;
const match = pattern.exec(url);
if (!match && !webPattern.test(url)) {
  fail("POST.json url is not an X post address");
}
if (match && match[3].toLowerCase() === "i") {
  fail("POST.json url handle must not be the reserved segment i");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));

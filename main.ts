// Boost X Daily 20261214 — entry staging script.
//
// The make.fun harness runs this file with Node.js (22 or newer, which
// strips TypeScript types natively) and expects the entry's POSTS.json
// to appear in the output directory. This script does exactly that:
//
//   1. Locates POSTS.json — in MAKEFUN_BOT_DIR when that environment
//      variable is set, otherwise next to this file.
//   2. Copies it into MAKEFUN_OUTPUT_DIR when set, otherwise /output,
//      creating the output directory first if it does not exist.
//   3. Reads the staged copy back and sanity-checks its shape: a JSON
//      object whose "posts" field is an array of 1–4 non-empty strings
//      (the quote-post URLs for this entry).
//   4. Prints two fixed status lines and exits 0.
//
// Output is deterministic by design: no timestamps, no random values,
// no absolute paths in the log lines, so repeated runs produce
// byte-identical console output and an identical staged file.
//
// Only the Node.js standard library is used; there are no dependencies
// to install.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Directory containing this script, used as the default source folder.
const scriptDir: string = dirname(fileURLToPath(import.meta.url));

// Source folder: harness-provided override, else this file's folder.
const sourceDir: string = process.env.MAKEFUN_BOT_DIR ?? scriptDir;

// Destination folder: harness-provided override, else /output.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(sourceDir, "POSTS.json");
const stagedPath: string = join(outputDir, "POSTS.json");

// Make sure the destination exists before copying into it. recursive
// mode makes this a no-op when the directory is already there.
mkdirSync(outputDir, { recursive: true });

// Stage the file exactly as authored — a byte-for-byte copy, so the
// harness sees precisely the URLs committed to the repository.
copyFileSync(sourcePath, stagedPath);

// Read the staged copy back (not the source) so validation covers the
// artifact that will actually be consumed downstream.
const raw: string = readFileSync(stagedPath, "utf8");
const parsed: unknown = JSON.parse(raw);

// Narrow the unknown JSON value to the expected shape. Anything else
// is a authoring error and should fail loudly rather than stage a
// malformed entry.
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error('POSTS.json must be a JSON object with a "posts" field');
}

const posts: unknown = (parsed as { posts: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json "posts" must be an array of 1 to 4 URLs');
}

for (const post of posts) {
  if (typeof post !== "string" || post.trim().length === 0) {
    throw new Error('Every entry in POSTS.json "posts" must be a non-empty string');
  }
}

// Every staged entry must be an X (or legacy Twitter) status URL:
// https://x.com/<handle>/status/<digits>, with an optional www. or
// mobile. subdomain and an optional trailing slash. Catching a
// malformed or mistyped URL here fails the run loudly instead of
// staging an entry the harness would reject downstream.
const statusUrlPattern: RegExp =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/\d+\/?$/;

for (const post of posts) {
  if (!statusUrlPattern.test(post as string)) {
    throw new Error(
      `POSTS.json entry is not an X status URL (https://x.com/<handle>/status/<digits>): ${post}`,
    );
  }
}

// Two deterministic status lines: what was staged, and that it checked
// out. The count reflects the validated array length.
console.log(`Boost X Daily 20261214: staged POSTS.json with ${posts.length} post URL(s).`);
console.log("Validation passed: posts is an array of 1-4 X status URLs.");

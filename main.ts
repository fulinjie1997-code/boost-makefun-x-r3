// Boost make.fun on X — round 3 entry point.
// Validates POSTS.json: 1-4 public X post URLs, each unique.
// Usage: node main.ts   (Node.js 22.18+)
import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error(`expected 1-4 posts, got ${data.posts?.length}`);
}
const seen = new Set<string>();
for (const p of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) {
    throw new Error(`bad post url: ${p}`);
  }
  if (seen.has(p)) throw new Error(`duplicate post url: ${p}`);
  seen.add(p);
}
console.log(`posts: ${data.posts.length}`);
for (const p of data.posts) console.log(p);

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const post = JSON.parse(readFileSync("POST.json", "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post.url)) {
  throw new Error("POST.json must name the public X quote-post URL");
}
mkdirSync("/output", { recursive: true });
copyFileSync("POST.json", "/output/POST.json");
// Deterministic: POST.json is copied byte-for-byte, so both sandbox runs match.
console.log(`Entered GoBull quote post: ${post.url}`);

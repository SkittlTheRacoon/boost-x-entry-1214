// Day four of the make.fun Boost X bounty, entered 14 December 2026.
// Posts arrive one an hour; after each one the entry is resubmitted
// with the longer list. This program checks POSTS.json before that.

import { readFileSync } from "node:fs";

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const TARGET = 4;

function readPosts(): string[] {
  const path = new URL("./POSTS.json", import.meta.url);
  const data = JSON.parse(readFileSync(path, "utf8")) as { posts?: unknown };
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json needs a posts array");
  }
  return data.posts.map((value) => String(value));
}

function validate(posts: string[]): string {
  if (posts.length === 0 || posts.length > TARGET) {
    throw new Error(`want 1 to ${TARGET} posts, got ${posts.length}`);
  }
  const ids = new Set<string>();
  let author = "";
  for (const post of posts) {
    const parts = POST_URL.exec(post);
    if (!parts) throw new Error(`bad post address: ${post}`);
    author = author || parts[1];
    if (parts[1] !== author) throw new Error("mixed authors in list");
    if (ids.has(parts[2])) throw new Error(`repeated post ${parts[2]}`);
    ids.add(parts[2]);
  }
  return author;
}

const posts = readPosts();
const author = validate(posts);
console.log(`day four: ${posts.length}/${TARGET} posts by @${author}`);
posts.forEach((post, index) => console.log(`${index + 1}. ${post}`));
console.log(
  posts.length === TARGET
    ? "complete set of four; ready for the final submission"
    : `waiting on ${TARGET - posts.length} more hourly post(s)`,
);

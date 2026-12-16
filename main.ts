// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// The entry itself is the four quote posts listed in POSTS.json; this program
// simply copies that list to the output directory for the grader to read.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
const seen = new Set<string>();
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`Duplicate post address: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`Handed in ${parsed.posts.length} post(s) from POSTS.json`);

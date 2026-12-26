// Entry program for the make.fun boost-posts bounty (round boost-x-daily-20261226-2000):
// copies POSTS.json (the four quote posts on X) from the repository root to the output
// directory and exits 0. The posts themselves are the entry; this program only hands
// their addresses to the grader, unchanged.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsFileName = 'POSTS.json';
const source = join(botDir, postsFileName);

if (!existsSync(source)) {
  console.error(`${postsFileName} not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const dest = join(outputDir, postsFileName);
copyFileSync(source, dest); // byte-for-byte copy, then exit 0

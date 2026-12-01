// npm run publish "content/posts/My Post.md" [blog | short-stories | none]
// npm run publish "content/my-page.md"       [slash | none]
//
// Publishes a post (or locks in a page) by writing its front matter:
//   title:     kept if set, otherwise the filename ("My Post")
//   permalink: kept if set, otherwise the slugified title (/my-post/)
//   date:      now, in this computer's timezone
//   updated:   same as date
//   tags:      kept if set, otherwise taken from the 2nd arg (or prompted interactively)
// Any existing front matter (e.g. from Obsidian) is preserved.
// Refuses if the file already has a `date:` (it's already published; use `npm run update`).
// The feed and lists pick the post up on the next `npm run build`.
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import {
  allContentFiles,
  fail,
  getField,
  nowStamp,
  readDoc,
  resolveContentFile,
  setField,
  slugify,
  writeDoc,
  yamlString,
  CONTENT_DIR,
} from "./frontmatter.js";

async function promptForTag(isPost) {
  if (!stdin.isTTY) return null;
  const rl = createInterface({ input: stdin, output: stdout });
  try {
    if (isPost) {
      const answer = (await rl.question("Tag? [1] blog (default), [2] short-stories, [3] none (or type a tag): ")).trim();
      if (!answer || answer === "1" || answer === "blog") return "blog";
      if (answer === "2" || answer === "short-stories") return "short-stories";
      if (answer === "3" || answer === "none") return null;
      return answer;
    } else {
      const answer = (await rl.question("Slash page (adds /title heading)? [Y/n]: ")).trim().toLowerCase();
      if (!answer || answer === "y" || answer === "yes") return "slash";
      return null;
    }
  } finally {
    rl.close();
  }
}

const file = resolveContentFile(process.argv[2]);
const tagArg = process.argv[3];
const doc = readDoc(file);
const name = path.relative(CONTENT_DIR, file);

const published = getField(doc, "date");
if (published) fail(`${name} is already published (date: ${published}). Use  npm run update  to mark it edited.`);

const isPost = name.startsWith(`posts${path.sep}`);
const title = getField(doc, "title") || path.basename(file).replace(/\.(md|liquid)$/, "");
const permalink = getField(doc, "permalink") || `/${slugify(title)}/`;
if (permalink === "//") fail(`Can't make a URL from the title "${title}". Add a permalink: to ${name}.`);

const taken = allContentFiles().find(
  (other) => other !== file && getField(readDoc(other), "permalink") === permalink,
);
if (taken) fail(`${permalink} is already used by ${path.relative(CONTENT_DIR, taken)}. Change the title or add a different permalink: to ${name}.`);

const stamp = nowStamp();
if (!getField(doc, "title")) setField(doc, "title", yamlString(title));
if (!getField(doc, "permalink")) setField(doc, "permalink", permalink, "title");
setField(doc, "date", stamp, "permalink");
setField(doc, "updated", stamp, "date");

const existingTags = getField(doc, "tags");
let finalTag = existingTags;
if (tagArg && tagArg !== "none") {
  setField(doc, "tags", yamlString(tagArg), "updated");
  finalTag = tagArg;
} else if (existingTags === undefined && tagArg !== "none") {
  const chosen = await promptForTag(isPost);
  if (chosen) {
    setField(doc, "tags", yamlString(chosen), "updated");
    finalTag = chosen;
  }
}

writeDoc(file, doc);

console.log(`✓ Published ${name}`);
console.log(`  title:     ${title}`);
console.log(`  permalink: ${permalink}`);
console.log(`  date:      ${stamp}`);
if (finalTag !== undefined) console.log(`  tags:      ${finalTag || "(existing YAML list)"}`);
if (isPost && finalTag === undefined) {
  console.log("  ! No tags: it will be on /all/ and in the feed, but not on /blog/ or /short-stories/.");
}
if (!isPost) console.log("  (Pages are always built; this just locks in the title, URL and dates.)");
console.log("  Run  npm run build  to update the site and feed.");

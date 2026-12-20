#!/usr/bin/env node
// Mirror vendored skills from skills/<name>/ into agent-native discovery folders.
//
// Usage (from anywhere):
//   node _tools/sync-skills.mjs                 # link (junction/symlink) into .agents/skills and .claude/skills at the factory root
//   node _tools/sync-skills.mjs --copy          # copy files instead of linking (needed where links are unavailable)
//   node _tools/sync-skills.mjs --force         # replace an existing non-link target folder
//   node _tools/sync-skills.mjs --at <dir>      # place agent folders in another root (e.g. parent repo when the factory is in a subfolder)
//   node _tools/sync-skills.mjs --target <rel>  # add a custom relative target root (repeatable)
//
// Only directories under skills/ that contain a SKILL.md are mirrored.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const args = process.argv.slice(2);

let copy = false;
let force = false;
let at = root;
const targets = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--copy") copy = true;
  else if (a === "--force") force = true;
  else if (a === "--at") at = path.resolve(args[++i] ?? ".");
  else if (a === "--target") targets.push(args[++i]);
  else if (a === "--help" || a === "-h") {
    console.log("node _tools/sync-skills.mjs [--copy] [--force] [--at <dir>] [--target <rel>]...");
    process.exit(0);
  } else {
    console.error(`Unknown argument: ${a}`);
    process.exit(2);
  }
}
if (!targets.length) targets.push(".agents/skills", ".claude/skills");

const skillsDir = path.join(root, "skills");
if (!fs.existsSync(skillsDir)) {
  console.error(`No skills/ folder at ${skillsDir}`);
  process.exit(1);
}

const skills = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(skillsDir, e.name, "SKILL.md")))
  .map((e) => e.name)
  .sort();

if (!skills.length) {
  console.error("No skill folders with SKILL.md found under skills/");
  process.exit(1);
}

const isLink = (p) => {
  try {
    return fs.lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
};

let linked = 0;
let copied = 0;
let skipped = 0;

for (const rel of targets) {
  const destRoot = path.resolve(at, rel);
  fs.mkdirSync(destRoot, { recursive: true });
  for (const name of skills) {
    const src = path.join(skillsDir, name);
    const dest = path.join(destRoot, name);

    if (fs.existsSync(dest) || isLink(dest)) {
      if (isLink(dest)) {
        fs.rmSync(dest, { force: true });
      } else if (copy) {
        fs.rmSync(dest, { recursive: true, force: true });
      } else if (force) {
        fs.rmSync(dest, { recursive: true, force: true });
      } else {
        console.warn(`skip ${path.relative(at, dest)} (already a real folder; use --force or --copy to replace)`);
        skipped++;
        continue;
      }
    }

    if (copy) {
      fs.cpSync(src, dest, { recursive: true });
      copied++;
    } else {
      try {
        fs.symlinkSync(src, dest, process.platform === "win32" ? "junction" : "dir");
        linked++;
      } catch (err) {
        console.warn(`link failed for ${name} (${err.code ?? err.message}); copying instead`);
        fs.cpSync(src, dest, { recursive: true });
        copied++;
      }
    }
  }
  console.log(`synced ${skills.length} skill(s) -> ${path.relative(at, destRoot) || "."}`);
}

console.log(`done: ${linked} linked, ${copied} copied, ${skipped} skipped (${skills.length} source skill(s))`);

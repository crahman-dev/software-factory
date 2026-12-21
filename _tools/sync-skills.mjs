#!/usr/bin/env node
// Mirror vendored skills from skills/<name>/ and subagents from agents/*.md
// into agent-native discovery folders.
//
// Usage (from anywhere):
//   node _tools/sync-skills.mjs                 # link skills into .agents/skills + .claude/skills; copy agents into .opencode/agents, .claude/agents, .codex/
//   node _tools/sync-skills.mjs --copy          # copy skill files instead of linking (needed where links are unavailable)
//   node _tools/sync-skills.mjs --force         # replace an existing non-link skill folder
//   node _tools/sync-skills.mjs --at <dir>      # place agent folders in another root (e.g. parent repo when the factory is in a subfolder)
//   node _tools/sync-skills.mjs --target <rel>  # add a custom relative target root for skills (repeatable)
//
// Only directories under skills/ that contain a SKILL.md are mirrored.
// Agents are always copied (small files, platform-specific frontmatter).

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

// ── agents/*.md -> platform subagent mirrors ─────────────────────────────────

function parseAgentFile(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    meta[kv[1]] = kv[2].replace(/\s+#.*$/, "").trim().replace(/^(['"])(.*)\1$/, "$2");
  }
  return { meta, body: m[2].trim() + "\n" };
}

function tomlMultiline(value) {
  const s = String(value);
  return s.includes("'''") ? JSON.stringify(s) : `'''\n${s}${s.endsWith("\n") ? "" : "\n"}'''`;
}

function syncAgents(atRoot) {
  const agentsDir = path.join(root, "agents");
  if (!fs.existsSync(agentsDir)) return;

  const files = fs
    .readdirSync(agentsDir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(".md") && e.name.toLowerCase() !== "readme.md")
    .map((e) => e.name)
    .sort();

  const agents = [];
  for (const file of files) {
    const parsed = parseAgentFile(path.join(agentsDir, file));
    if (!parsed || !parsed.meta.description) {
      console.warn(`skip agents/${file}: needs frontmatter with name and description`);
      continue;
    }
    const model = parsed.meta.model && parsed.meta.model !== "inherit" ? parsed.meta.model : "";
    agents.push({
      name: parsed.meta.name || path.basename(file, ".md"),
      description: parsed.meta.description,
      readOnly: (parsed.meta.access || "").toLowerCase() === "read-only",
      model,
      body: parsed.body.trimEnd(),
    });
  }
  if (!agents.length) return;

  const opencodeDir = path.join(atRoot, ".opencode/agents");
  const claudeDir = path.join(atRoot, ".claude/agents");
  const codexDir = path.join(atRoot, ".codex/agents");
  for (const dir of [opencodeDir, claudeDir, codexDir]) {
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
  }

  for (const a of agents) {
    const oc = [
      "---",
      `description: ${JSON.stringify(a.description)}`,
      "mode: subagent",
      ...(a.model ? [`model: ${a.model}`] : []),
      ...(a.readOnly ? ["tools:", "  write: false", "  edit: false", "  bash: false"] : []),
      "---",
      "",
      a.body,
      "",
    ].join("\n");
    fs.writeFileSync(path.join(opencodeDir, `${a.name}.md`), oc);

    const cc = [
      "---",
      `name: ${a.name}`,
      `description: ${JSON.stringify(a.description)}`,
      ...(a.readOnly ? ["tools: Read, Grep, Glob"] : []),
      ...(a.model ? [`model: ${a.model}`] : []),
      "---",
      "",
      a.body,
      "",
    ].join("\n");
    fs.writeFileSync(path.join(claudeDir, `${a.name}.md`), cc);

    const cx = [
      `name = ${JSON.stringify(a.name)}`,
      `description = ${JSON.stringify(a.description)}`,
      ...(a.model ? [`model = ${JSON.stringify(a.model)}`] : []),
      `developer_instructions = ${tomlMultiline(a.body)}`,
      "",
    ].join("\n");
    fs.writeFileSync(path.join(codexDir, `${a.name}.toml`), cx);
  }

  // Point .codex/config.toml at each role file once (idempotent).
  const codexConfigPath = path.join(atRoot, ".codex/config.toml");
  const existing = fs.existsSync(codexConfigPath) ? fs.readFileSync(codexConfigPath, "utf8") : "";
  let config = existing;
  for (const a of agents) {
    const header = `[agents.${a.name}]`;
    const escaped = header.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`^${escaped}\\s*$`, "m").test(config)) continue;
    const block = `${header}\nconfig_file = ${JSON.stringify(`.codex/agents/${a.name}.toml`)}\n`;
    config = config.trim() ? config.trimEnd() + "\n\n" + block : block;
  }
  if (config !== existing) fs.writeFileSync(codexConfigPath, config);

  console.log(
    `synced ${agents.length} agent(s) -> .opencode/agents, .claude/agents, .codex/agents (+ .codex/config.toml)`,
  );
}

syncAgents(at);

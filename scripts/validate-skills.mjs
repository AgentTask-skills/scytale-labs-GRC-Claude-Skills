#!/usr/bin/env node
// Zero-dependency validator for skills/*/SKILL.md files.
// Checks: frontmatter parses, name matches dir, description length + "Use when" prefix,
// and every relative markdown link resolves to an existing file in the skill directory.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const skillsDir = join(root, 'skills');

const RED = '\x1b[31m', GREEN = '\x1b[32m', YELLOW = '\x1b[33m', DIM = '\x1b[2m', RESET = '\x1b[0m';

function parseFrontmatter(src) {
  if (!src.startsWith('---\n')) return { error: 'missing frontmatter fence' };
  const end = src.indexOf('\n---\n', 4);
  if (end === -1) return { error: 'unterminated frontmatter' };
  const block = src.slice(4, end);
  const data = {};
  for (const line of block.split('\n')) {
    if (!line.trim()) continue;
    const m = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!m) return { error: `bad frontmatter line: ${line}` };
    data[m[1]] = m[2].trim();
  }
  return { data, body: src.slice(end + 5) };
}

function extractRelativeLinks(md) {
  const out = [];
  const re = /\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(md))) {
    const target = m[1];
    if (target.startsWith('http') || target.startsWith('#') || target.startsWith('mailto:')) continue;
    out.push(target.split('#')[0]);
  }
  return out;
}

let failed = 0;
let total = 0;

const entries = readdirSync(skillsDir).filter(e => statSync(join(skillsDir, e)).isDirectory()).sort();

for (const slug of entries) {
  total++;
  const skillPath = join(skillsDir, slug);
  const skillMdPath = join(skillPath, 'SKILL.md');
  const errors = [];

  if (!existsSync(skillMdPath)) {
    errors.push('missing SKILL.md');
  } else {
    const src = readFileSync(skillMdPath, 'utf8');
    const parsed = parseFrontmatter(src);
    if (parsed.error) {
      errors.push(`frontmatter: ${parsed.error}`);
    } else {
      const { data, body } = parsed;
      if (!data.name) errors.push('frontmatter missing `name`');
      else if (data.name !== slug) errors.push(`frontmatter name "${data.name}" != directory "${slug}"`);
      if (!data.description) errors.push('frontmatter missing `description`');
      else {
        if (data.description.length < 80) errors.push(`description too short (${data.description.length} < 80)`);
        if (!/^use when/i.test(data.description)) errors.push('description must start with "Use when"');
      }
      for (const link of extractRelativeLinks(body)) {
        const abs = resolve(skillPath, link);
        if (!existsSync(abs)) errors.push(`broken link: ${link}`);
      }
    }
  }

  if (errors.length) {
    failed++;
    console.log(`${RED}✗${RESET} ${slug}`);
    for (const e of errors) console.log(`  ${RED}·${RESET} ${e}`);
  } else {
    console.log(`${GREEN}✓${RESET} ${slug} ${DIM}(SKILL.md ok)${RESET}`);
  }
}

console.log();
if (failed) {
  console.log(`${RED}${failed}/${total} skills failed validation${RESET}`);
  process.exit(1);
} else {
  console.log(`${GREEN}${total}/${total} skills validated${RESET}`);
}

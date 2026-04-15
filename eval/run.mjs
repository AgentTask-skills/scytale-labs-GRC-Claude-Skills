#!/usr/bin/env node
// Stub eval runner. v0.1.0 prints the case set and exits.
// v0.2.0 will invoke Claude and score activations + answer content.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const casesPath = join(__dirname, 'cases.jsonl');
const lines = readFileSync(casesPath, 'utf8').split('\n').filter(l => l.trim());
const cases = lines.map(l => JSON.parse(l));

const bySkill = {};
for (const c of cases) {
  bySkill[c.expected_skill] = (bySkill[c.expected_skill] || 0) + 1;
}

console.log(`loaded ${cases.length} cases across ${Object.keys(bySkill).length} skills`);
for (const [skill, count] of Object.entries(bySkill).sort()) {
  console.log(`  ${skill}: ${count}`);
}
console.log();
console.log('Benchmark execution arrives in v0.2.0. Until then, use this as a smoke-test checklist.');

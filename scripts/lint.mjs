// Sprawdza składnię każdego pliku .mjs projektu (node --check); bez dodatkowych pakietów.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'context', 'test-results', 'playwright-report', '.autopilot-local']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

let failed = 0;
const files = walk(ROOT);
for (const file of files) {
  const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (r.status !== 0) {
    failed++;
    console.error(`${path.relative(ROOT, file)}:\n${r.stderr}`);
  }
}
console.log(`lint: sprawdzono ${files.length} plików .mjs, błędów: ${failed}`);
process.exit(failed ? 1 : 0);

// Uruchomienie lokalne: sprawdza wymagania, uruchamia stronę z public/ na PORT i HOST.
// Aplikacja nie ma usług lokalnych, bazy ani plików z dostępami, więc nic poza serwerem nie startuje.
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from './static-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REQUIRED_NODE = 24; // mise.toml: node 24.24.0

const major = Number(process.versions.node.split('.')[0]);
if (major < REQUIRED_NODE) {
  console.error(`Potrzebny Node.js ${REQUIRED_NODE} albo nowszy, jest ${process.versions.node}.`);
  console.error('Zainstaluj go bez roota poleceniem: mise install');
  process.exit(1);
}

const host = process.env.HOST || '127.0.0.1';
const port = process.env.PORT === undefined || process.env.PORT === '' ? 4173 : Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error(`PORT musi być liczbą od 1 do 65535, jest „${process.env.PORT}”.`);
  process.exit(1);
}

// Linux: kto słucha na porcie (pid i jego folder), żeby podać gotowe polecenie zwolnienia.
function holderOf(p) {
  try {
    const hex = p.toString(16).toUpperCase().padStart(4, '0');
    const inodes = new Set();
    for (const f of ['/proc/net/tcp', '/proc/net/tcp6']) {
      if (!fs.existsSync(f)) continue;
      for (const line of fs.readFileSync(f, 'utf8').split('\n').slice(1)) {
        const c = line.trim().split(/\s+/);
        if (c[3] === '0A' && c[1] && c[1].endsWith(':' + hex)) inodes.add(c[9]);
      }
    }
    for (const pid of fs.readdirSync('/proc').filter((n) => /^\d+$/.test(n))) {
      try {
        for (const fd of fs.readdirSync(`/proc/${pid}/fd`)) {
          const link = fs.readlinkSync(`/proc/${pid}/fd/${fd}`);
          const m = /^socket:\[(\d+)\]$/.exec(link);
          if (m && inodes.has(m[1])) {
            let cwd = '';
            try { cwd = fs.readlinkSync(`/proc/${pid}/cwd`); } catch { /* brak praw */ }
            return { pid, cwd };
          }
        }
      } catch { /* proces zniknął albo nie nasz */ }
    }
  } catch { /* brak /proc */ }
  return null;
}

function isFree(p) {
  return new Promise((resolve) => {
    const probe = net.createServer();
    probe.once('error', () => resolve(false));
    probe.listen(p, '127.0.0.1', () => probe.close(() => resolve(true)));
  });
}

async function explainBusy() {
  let next = port + 1;
  while (next < port + 50 && !(await isFree(next))) next++;
  const holder = holderOf(port);
  console.error(`Port ${port} jest zajęty${holder ? ` przez proces ${holder.pid}${holder.cwd ? ` (folder ${holder.cwd})` : ''}` : ''}.`);
  if (holder && holder.cwd && path.resolve(holder.cwd) !== ROOT) {
    console.error('To inny projekt albo inna kopia tego projektu.');
  }
  if (holder) console.error(`Zwolnij port: kill ${holder.pid}`);
  console.error(`Albo uruchom na wolnym porcie: PORT=${next} npm start`);
}

const server = createServer(path.join(ROOT, 'public'));
server.on('error', async (err) => {
  if (err.code === 'EADDRINUSE') {
    await explainBusy();
  } else {
    console.error(`Serwer nie ruszył: ${err.message}`);
  }
  process.exit(1);
});
server.listen(port, host, () => {
  console.log(`Dziennik biegów: http://${host}:${port}/`);
});
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)));

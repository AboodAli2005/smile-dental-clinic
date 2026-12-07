import fs from 'node:fs';
import path from 'node:path';
import { getSql, ensureSchema } from '../lib/db.js';

function loadEnvLocal() {
  const envPath = path.resolve('.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvLocal();
  const sql = getSql();
  await ensureSchema(sql);
  const rows = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN ('appointments', 'doctor_notifications')
    ORDER BY table_name
  `;
  console.log('Initialized Neon Postgres tables:', rows.map((r) => r.table_name).join(', '));
}

main().catch((err) => {
  console.error('Database initialization failed:', err.message);
  process.exit(1);
});

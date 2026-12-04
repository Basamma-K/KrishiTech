import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const dbFile = path.join(here, '..', 'data', 'store.json');
let db;
export async function initStore() {
  await fs.mkdir(path.dirname(dbFile), { recursive: true });
  try { db = JSON.parse(await fs.readFile(dbFile, 'utf8')); }
  catch { db = { users: [], orders: [], rentals: [] }; await save(); }
}
export async function save() { await fs.writeFile(dbFile, JSON.stringify(db, null, 2)); }
export function store() { return db; }

import fs from 'fs/promises';
import path from 'path';

const dbPath = path.resolve('src/data/db.json');

export async function readDb() {
  const raw = await fs.readFile(dbPath, 'utf8');
  return JSON.parse(raw);
}

export async function writeDb(data) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

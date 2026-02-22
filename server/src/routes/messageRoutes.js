import express from 'express';
import { nanoid } from 'nanoid';
import { readDb, writeDb } from '../services/dbService.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.get('/', requireAuth, async (req, res) => {
  const db = await readDb();
  res.json(db.messages.filter((m) => m.to === req.user.id || m.from === req.user.id));
});
router.post('/', requireAuth, async (req, res) => {
  const db = await readDb();
  const msg = { id: nanoid(), createdAt: new Date().toISOString(), read: false, ...req.body, from: req.user.id };
  db.messages.push(msg);
  await writeDb(db);
  res.status(201).json(msg);
});
export default router;

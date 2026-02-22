import express from 'express';
import { nanoid } from 'nanoid';
import { readDb, writeDb } from '../services/dbService.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const db = await readDb();
  const { type, sort = 'rating' } = req.query;
  let data = type ? db.listings.filter((l) => l.type === type) : db.listings;
  if (sort === 'price') data = data.sort((a, b) => a.price - b.price);
  if (sort === 'rating') data = data.sort((a, b) => b.rating - a.rating);
  res.json(data);
});

router.post('/', requireAuth, async (req, res) => {
  const db = await readDb();
  const listing = { id: nanoid(), ...req.body, ownerId: req.user.id };
  db.listings.push(listing);
  await writeDb(db);
  res.status(201).json(listing);
});

export default router;

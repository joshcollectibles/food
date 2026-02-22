import express from 'express';
import { nanoid } from 'nanoid';
import { requireAuth } from '../middleware/auth.js';
import { readDb, writeDb } from '../services/dbService.js';
import { sendBookingEmail } from '../services/mailService.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const db = await readDb();
  res.json(db.bookings.filter((b) => b.userId === req.user.id || b.providerId === req.user.id));
});

router.post('/', requireAuth, async (req, res) => {
  const db = await readDb();
  const booking = { id: nanoid(), status: 'pending', ...req.body, userId: req.user.id };
  db.bookings.push(booking);
  await writeDb(db);
  await sendBookingEmail({ to: req.user.email, subject: 'Booking created', text: `Booking ${booking.id}` });
  res.status(201).json(booking);
});

router.patch('/:id', requireAuth, async (req, res) => {
  const db = await readDb();
  const booking = db.bookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ message: 'Not found' });
  Object.assign(booking, req.body);
  await writeDb(db);
  res.json(booking);
});

export default router;

import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.get('/provider', requireAuth, async (_req, res) => {
  res.json({ earningsWeek: 1980, bookings: 24, profileViews: 820, rating: 4.9, chart: [240, 360, 300, 500, 620] });
});
router.get('/user', requireAuth, async (_req, res) => {
  res.json({ upcomingBookings: 3, favorites: 14, rewardsPoints: 640, notifications: 8 });
});
export default router;

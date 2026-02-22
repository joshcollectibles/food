import express from 'express';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';
import { readDb, writeDb } from '../services/dbService.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../services/tokenService.js';

const router = express.Router();

router.post('/signup', async (req, res) => {
  const { email, password, name, role = 'customer' } = req.body;
  const db = await readDb();
  if (db.users.some((u) => u.email === email)) return res.status(400).json({ message: 'Email exists' });
  const user = { id: nanoid(), email, name, role, password: await bcrypt.hash(password, 10) };
  db.users.push(user);
  await writeDb(db);
  res.json({ user: { id: user.id, email, name, role } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const db = await readDb();
  const user = db.users.find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid credentials' });
  const payload = { id: user.id, role: user.role, email: user.email };
  res.json({ accessToken: signAccessToken(payload), refreshToken: signRefreshToken(payload), user: payload });
});

router.post('/refresh', async (req, res) => {
  try {
    const payload = verifyRefreshToken(req.body.refreshToken);
    res.json({ accessToken: signAccessToken({ id: payload.id, role: payload.role, email: payload.email }) });
  } catch {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});

export default router;

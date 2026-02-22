import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.JWT_SECRET || 'local_access_secret';
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'local_refresh_secret';

export const signAccessToken = (payload) => jwt.sign(payload, ACCESS_SECRET, { expiresIn: '20m' });
export const signRefreshToken = (payload) => jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' });
export const verifyAccessToken = (token) => jwt.verify(token, ACCESS_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token, REFRESH_SECRET);

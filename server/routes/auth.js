import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many attempts' },
  standardHeaders: true,
  legacyHeaders: false,
});

const session = ({ _id, name, isAdmin }) => ({
  token: jwt.sign({ id: _id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { id: _id, name, isAdmin },
});

router.post('/register', authLimiter, async (req, res) => {
  const { name, email, password } = req.body;
  if (typeof password !== 'string' || password.length < 8)
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

router.post('/login', authLimiter, async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(req.body.password), user.password)))
    return res.status(401).json({ error: 'Wrong email or password' });
  res.json(session(user));
});

export default router;

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { store, save } from '../store.js';
const router = Router();
const secret = () => process.env.JWT_SECRET || 'dev-secret-change-me';
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || '') || (password || '').length < 8)
    return res.status(400).json({ message: 'Enter your name, a valid email and a password of at least 8 characters.' });
  if (store().users.some(u => u.email === email.toLowerCase()))
    return res.status(409).json({ message: 'An account with this email already exists.' });
  const user = { id: crypto.randomUUID(), name: name.trim(), email: email.toLowerCase(), password: await bcrypt.hash(password, 10) };
  store().users.push(user); await save();
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, secret(), { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
});
router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = store().users.find(u => u.email === (email || '').toLowerCase());
  if (!user || !(await bcrypt.compare(password || '', user.password)))
    return res.status(401).json({ message: 'Incorrect email or password.' });
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, secret(), { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});
export default router;

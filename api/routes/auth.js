// api/routes/auth.js
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signToken, setAuthCookie, clearAuthCookie } from '../_lib/auth.js';
import { connectDB } from '../_lib/db.js';

const router = Router();

router.post('/register', async (req, res) => {
  await connectDB();
  try {
    const { email, password, displayName } = req.body;
    if (!email || !password || !displayName) {
      return res.status(400).json({ error: 'Faltan campos' });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email ya registrado' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, displayName });
    const token = signToken(user._id.toString());
    setAuthCookie(res, token);
    return res.status(201).json({
      user: { id: user._id, email: user.email, displayName: user.displayName, role: user.role },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error en registro' });
  }
});

router.post('/login', async (req, res) => {
  await connectDB();
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });
    const token = signToken(user._id.toString());
    setAuthCookie(res, token);
    return res.json({ user: { id: user._id, email: user.email, displayName: user.displayName, role: user.role } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error en login' });
  }
});

router.post('/logout', async (_req, res) => {
  clearAuthCookie(res);
  return res.json({ ok: true });
});

router.get('/me', async (req, res) => {
  await connectDB();
  try {
    const token = req.cookies?.hk_token;
    if (!token) return res.status(200).json({ user: null });
    const jwt = await import('jsonwebtoken');
    const payload = jwt.default.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select('email displayName role progress.obtainedKeys');
    if (!user) return res.status(200).json({ user: null });
    return res.json({ user: { id: user._id, email: user.email, displayName: user.displayName, role: user.role } });
  } catch (err) {
    return res.status(200).json({ user: null });
  }
});

export default router;

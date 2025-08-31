// api/routes/progress.js
import { Router } from 'express';
import { connectDB } from '../_lib/db.js';
import { requireAuth } from '../_lib/auth.js';
import User from '../models/User.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  await connectDB();
  const user = await User.findById(req.userId).select('progress.obtainedKeys').lean();
  return res.json({ obtained: user?.progress?.obtainedKeys || [] });
});

router.post('/toggle', requireAuth, async (req, res) => {
  await connectDB();
  const { key, obtained } = req.body;
  if (!key || typeof obtained !== 'boolean') {
    return res.status(400).json({ error: 'Parámetros inválidos' });
  }
  const user = await User.findById(req.userId);
  const set = new Set(user.progress.obtainedKeys || []);
  if (obtained) set.add(key);
  else set.delete(key);
  user.progress.obtainedKeys = Array.from(set);
  await user.save();
  return res.json({ obtained: user.progress.obtainedKeys });
});

export default router;

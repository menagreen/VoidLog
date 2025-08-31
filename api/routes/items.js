// api/routes/items.js
import { Router } from 'express';
import Item from '../models/Item.js';
import { connectDB } from '../_lib/db.js';
import { requireAuth } from '../_lib/auth.js';
import itemsSeed from '../_data/items.seed.json' assert { type: 'json' };

const router = Router();

async function seedIfEmpty() {
  const count = await Item.estimatedDocumentCount();
  if (count === 0) {
    await Item.insertMany(itemsSeed);
  }
}

router.get('/', requireAuth, async (_req, res) => {
  await connectDB();
  await seedIfEmpty();
  const items = await Item.find({}).sort({ category: 1, name: 1 }).lean();
  return res.json({ items });
});

router.get('/:key', requireAuth, async (req, res) => {
  await connectDB();
  const item = await Item.findOne({ key: req.params.key }).lean();
  if (!item) return res.status(404).json({ error: 'No encontrado' });
  return res.json({ item });
});

router.post('/bulk', async (req, res) => {
  await connectDB();
  try {
    const auth = req.headers['x-seed-key'];
    if (!auth || auth !== process.env.SEED_KEY) return res.status(403).json({ error: 'Prohibido' });
    const payload = req.body;
    if (!Array.isArray(payload)) return res.status(400).json({ error: 'Body debe ser array' });
    const docs = payload.map((x) => ({
      key: x.key,
      name: x.name,
      category: x.category,
      area: x.area || '',
      description: x.description || '',
      guide: x.guide || { requirements: [], steps: [], tips: [], external: [] },
      dlc: x.dlc || '',
    }));
    const ops = docs.map((d) => ({ updateOne: { filter: { key: d.key }, update: { $set: d }, upsert: true } }));
    const result = await Item.bulkWrite(ops);
    return res.json({ ok: true, result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error importando' });
  }
});

export default router;

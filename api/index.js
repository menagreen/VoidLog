// api/index.js
import express from 'express';
import cookieParser from 'cookie-parser';
import serverless from 'serverless-http';
import authRoutes from './routes/auth.js';
import itemsRoutes from './routes/items.js';
import progressRoutes from './routes/progress.js';

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/items', itemsRoutes);
app.use('/api/progress', progressRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

export default serverless(app);

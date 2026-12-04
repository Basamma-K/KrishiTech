import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './src/routes/auth.js';
import dataRoutes from './src/routes/data.js';
import assistantRoutes from './src/routes/assistant.js';
import { initStore } from './src/store.js';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '8mb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true, name: 'KrishiTech API' }));
app.use('/api/auth', authRoutes);
app.use('/api', dataRoutes);
app.use('/api/assistant', assistantRoutes);

const port = process.env.PORT || 5000;
await initStore();
app.listen(port, () => console.log(`KrishiTech API running at http://localhost:${port}`));

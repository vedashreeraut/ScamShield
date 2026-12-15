import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import reportRoutes from './routes/reports.js';

const app = express();
app.use(cors(), express.json({ limit: '10kb' }));
app.use((req, res, next) => {
  req.body ??= {};
  next();
});
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ error: 'Email already registered' });
  if (['ValidationError', 'CastError'].includes(err.name))
    return res.status(400).json({ error: err.message });
  if (err.status < 500) return res.status(err.status).json({ error: 'Invalid request' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

export default app;

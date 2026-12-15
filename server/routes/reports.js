import { Router } from 'express';
import Report, { STATUSES } from '../models/Report.js';
import { auth, admin } from '../middleware/auth.js';
import { normalize, escapeRegex } from '../utils.js';

const router = Router();
router.use(auth);

router.get('/', async (req, res) => {
  const q = normalize(req.query.q);
  const filter = q
    ? { value: new RegExp(escapeRegex(q)), status: { $ne: 'rejected' } }
    : {};
  res.json(await Report.find(filter).sort('-createdAt').limit(50).populate('author', 'name'));
});

router.get('/stats', async (req, res) => {
  const rows = await Report.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  res.json(Object.fromEntries(rows.map((r) => [r._id, r.count])));
});

router.post('/', auth, async (req, res) => {
  const { type, description } = req.body;
  const value = normalize(req.body.value);
  if (await Report.exists({ value, author: req.user._id }))
    return res.status(409).json({ error: 'You already reported this' });
  res.status(201).json(await Report.create({ type, value, description, author: req.user._id }));
});

router.post('/:id/confirm', auth, async (req, res) => {
  const report = await Report.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { confirmations: req.user._id } },
    { new: true },
  );
  report ? res.json(report) : res.status(404).json({ error: 'Report not found' });
});

router.patch('/:id/status', auth, admin, async (req, res) => {
  if (!STATUSES.includes(req.body.status))
    return res.status(400).json({ error: 'Invalid status' });
  const report = await Report.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true },
  );
  report ? res.json(report) : res.status(404).json({ error: 'Report not found' });
});

export default router;

import express from 'express';
import Rating from '../models/Rating.js';

const router = express.Router();

// POST /api/ratings
router.post('/', async (req, res) => {
  try {
    const { mediaId, stars } = req.body;
    if (!mediaId || typeof stars === 'undefined') return res.status(400).json({ error: 'Missing fields' });
    const r = new Rating({ mediaId, stars });
    await r.save();
    res.json({ message: 'Rating saved', rating: r });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/ratings/avg/:mediaId
router.get('/avg/:mediaId', async (req, res) => {
  const list = await Rating.find({ mediaId: req.params.mediaId });
  if (!list.length) return res.json({ avg: 0 });
  const avg = list.reduce((s, r) => s + r.stars, 0) / list.length;
  res.json({ avg });
});

export default router;

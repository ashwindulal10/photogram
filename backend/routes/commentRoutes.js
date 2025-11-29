import express from 'express';
import Comment from '../models/Comment.js';

const router = express.Router();

// POST /api/comments
router.post('/', async (req, res) => {
  try {
    const { mediaId, text } = req.body;
    if (!mediaId || !text) return res.status(400).json({ error: 'Missing fields' });
    const c = new Comment({ mediaId, text });
    await c.save();
    res.json({ message: 'Comment added', comment: c });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/comments/:mediaId
router.get('/:mediaId', async (req, res) => {
  const list = await Comment.find({ mediaId: req.params.mediaId }).sort({ createdAt: -1 });
  res.json(list);
});

export default router;

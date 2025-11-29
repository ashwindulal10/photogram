import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema({
  mediaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  text: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Comment', CommentSchema);

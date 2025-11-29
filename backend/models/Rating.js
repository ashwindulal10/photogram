import mongoose from 'mongoose';

const RatingSchema = new mongoose.Schema({
  mediaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  stars: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Rating', RatingSchema);

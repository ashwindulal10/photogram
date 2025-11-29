import mongoose from 'mongoose';

const MediaSchema = new mongoose.Schema({
  title: { type: String, default: 'Untitled' },
  caption: { type: String, default: '' },
  filename: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Media', MediaSchema);

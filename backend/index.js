import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import mediaRoutes from './routes/mediaRoutes.js';
import commentRoutes from './routes/commentRoutes.js';
import ratingRoutes from './routes/ratingRoutes.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// static uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// API routes
app.use('/api/media', mediaRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/ratings', ratingRoutes);

// health
app.get('/', (req, res) => res.send('PhotoGram backend running'));

// DB
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/photogram';
mongoose.connect(MONGO)
  .then(()=>console.log('MongoDB connected'))
  .catch(err=>console.log('Mongo error:', err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log(`Server listening on ${PORT}`));

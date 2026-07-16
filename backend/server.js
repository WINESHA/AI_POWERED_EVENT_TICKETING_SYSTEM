import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/aiRoutes.js';
import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import Event from './models/Event.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ DB Error: ', err));

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/ai', aiRoutes);

// DELETE only for events here
app.delete('/api/events/:id', async (req, res) => {
  try { await Event.findByIdAndDelete(req.params.id); res.status(200).json({ message: "Deleted" }); }
  catch (error) { res.status(500).json({ error: "Failed" }); }
});

app.listen(5001, () => console.log(`🚀 Server running on port 5001`));
import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: false },
  price: { type: Number, required: true },
  totalSeats: { type: Number, default:100 },
  availableSeats: { type: Number, default:100 },
  location: { type: String, required: false }
});

export default mongoose.model('Event', eventSchema);
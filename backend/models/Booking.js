import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: { type: String, required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  ticketsCount: { type: Number, required: true, min: 1 },
  totalPrice: { type: Number, required: true },
  qrCodeData: { type: String }, // We will store the generated QR string here later
  isScanned: { type: Boolean, default: false } // For the scanner at the door!
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
import express from 'express';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    // Backend expects these specific keys
    const { userId, eventId, ticketsCount } = req.body; 

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const newBooking = new Booking({ 
      user: userId, 
      event: eventId, 
      ticketsCount 
    });

    await newBooking.save();
    await Event.findByIdAndUpdate(eventId, { $inc: { availableSeats: -ticketsCount } });

    res.status(201).json({ message: 'Booked successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Booking failed', error: error.message });
  }
});

export default router;
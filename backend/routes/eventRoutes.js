// backend/routes/eventRoutes.js
import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// Your routes here...
router.get('/', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add this route to your eventRoutes.js
router.post('/', async (req, res) => {
  try {
      const newEvent = new Event(req.body);
      await newEvent.save();
      res.status(201).json(newEvent);
  } catch (err) {
      res.status(500).json({ message: err.message });
  }
});

// DELETE ROUTE - THIS IS LIKELY MISSING
router.delete('/:id', async (req, res) => {
  try {
      const deletedEvent = await Event.findByIdAndDelete(req.params.id);
      if (!deletedEvent) return res.status(404).json({ message: "Event not found" });
      res.json({ message: "Event deleted successfully" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

export default router;


import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Explore() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ 
    title: '', price: '', description: '', date: '', totalSeats: 100, availableSeats: 100 
  });

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/events');
      setEvents(res.data);
    } catch (err) { console.error("Error fetching events:", err); }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      const eventData = { ...newEvent, availableSeats: parseInt(newEvent.totalSeats) };
      await axios.post('http://localhost:5001/api/events', eventData);
      alert("Event created!");
      setShowForm(false);
      setNewEvent({ title: '', price: '', description: '', date: '', totalSeats: '', availableSeats: '' });
      fetchEvents();
    } catch (error) { alert("Failed to create event."); }
  };

  const deleteEvent = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await axios.delete(`http://localhost:5001/api/events/${id}`);
        setEvents(events.filter(event => event._id !== id));
        alert("Event deleted successfully!");
      } catch (err) {
        console.error("Error deleting event:", err);
        alert("Failed to delete the event.");
      }
    }
  };

  const handleBookTicket = async (eventId) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert("You must be logged in to book a ticket!");
      return;
    }
    try {
      // Must match the keys in bookingRoutes.js exactly
      await axios.post('http://localhost:5001/api/bookings', { 
        userId: userId, 
        eventId: eventId, 
        ticketsCount: 1 
      });
      alert(`Booked successfully!`);
      fetchEvents(); 
    } catch (error) { 
      const msg = error.response?.data?.message || "Booking failed.";
      alert(msg);
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#0b1120', minHeight: '100vh', color: '#fff' }}>
      <h1>Explore Events</h1>
      
      <button onClick={() => setShowForm(!showForm)} style={{ padding: '10px 20px', marginBottom: '20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        {showForm ? "Close Form" : "+ Create New Event"}
      </button>

      {showForm && (
        <form onSubmit={handleCreateEvent} style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#1e293b', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input placeholder="Title" value={newEvent.title} onChange={(e) => setNewEvent({...newEvent, title: e.target.value})} required style={{ padding: '8px' }} />
          <input type="number" placeholder="Price" value={newEvent.price} onChange={(e) => setNewEvent({...newEvent, price: e.target.value})} required style={{ padding: '8px' }} />
          <input placeholder="Description" value={newEvent.description} onChange={(e) => setNewEvent({...newEvent, description: e.target.value})} style={{ padding: '8px' }} />
          <input type="date" value={newEvent.date} onChange={(e) => setNewEvent({...newEvent, date: e.target.value})} style={{ padding: '8px' }} />
          <input type="number" placeholder="Total Seats" value={newEvent.totalSeats} onChange={(e) => setNewEvent({...newEvent, totalSeats: e.target.value})} required style={{ padding: '8px' }} />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Submit Event</button>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
        {events.map((event) => (
          <div key={event._id} style={{ backgroundColor: '#17102b', padding: '20px', borderRadius: '12px', border: '1px solid #4c1d95', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <p>Date: {event.date ? new Date(event.date).toLocaleDateString() : "TBD"}</p>
            <p style={{ color: '#22c55e' }}>Price: ₹{event.price}</p>
            <p>Seats: {event.availableSeats}</p>
            
            <button onClick={() => handleBookTicket(event._id)} style={{ padding: '10px', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
              Book Ticket
            </button>
            
            {/* Added Delete Button Here */}
            <button onClick={() => deleteEvent(event._id)} style={{ padding: '10px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
              Delete Event
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
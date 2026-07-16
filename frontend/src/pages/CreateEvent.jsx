import React, { useState } from 'react';

export default function CreateEvent() {
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', location: '', price: '', totalSeats: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Creating...');

    try {
      const response = await fetch('http://localhost:5001/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('✅ Event created successfully!');
        setFormData({ title: '', description: '', date: '', location: '', price: '', totalSeats: '' });
      } else {
        setStatus('❌ Failed to create event.');
      }
    } catch (error) {
      setStatus('❌ Server error.');
    }
  };

  // Shared styling for inputs
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '6px', border: '1px solid #4c1d95', backgroundColor: '#17102b', color: 'white' };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '600px', margin: '0 auto', backgroundColor: '#0b1120', minHeight: '100vh', color: '#e2e8f0', fontFamily: 'sans-serif' }}>
      
      <h1 style={{ color: '#8b5cf6', marginBottom: '20px' }}>Create New Event</h1>
      
      <form onSubmit={handleSubmit} style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '12px', border: '1px solid #334155' }}>
        
        <label>Event Title</label>
        <input style={inputStyle} name="title" value={formData.title} onChange={handleChange} required />

        <label>Description</label>
        <textarea style={{...inputStyle, height: '100px'}} name="description" value={formData.description} onChange={handleChange} required />

        <label>Date (e.g., 25/7/2026)</label>
        <input style={inputStyle} name="date" value={formData.date} onChange={handleChange} required />

        <label>Venue / Location</label>
        <input style={inputStyle} name="location" value={formData.location} onChange={handleChange} required />

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1 }}>
            <label>Price (₹)</label>
            <input style={inputStyle} type="number" name="price" value={formData.price} onChange={handleChange} required />
          </div>
          <div style={{ flex: 1 }}>
            <label>Total Seats</label>
            <input style={inputStyle} type="number" name="totalSeats" value={formData.totalSeats} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
          Publish Event
        </button>

        {status && <p style={{ marginTop: '15px', textAlign: 'center', fontWeight: 'bold', color: status.includes('✅') ? '#22c55e' : '#ef4444' }}>{status}</p>}
      </form>
    </div>
  );
}
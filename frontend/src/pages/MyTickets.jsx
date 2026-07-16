import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => { fetchTickets(); }, []);

  const fetchTickets = async () => {
    const userId = localStorage.getItem('userId');
    try {
      const res = await axios.get(`http://localhost:5001/api/bookings/user/${userId}`);
      setTickets(res.data);
    } catch (err) { console.error(err); }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm("Cancel this ticket?")) {
      try {
        await axios.delete(`http://localhost:5001/api/bookings/${bookingId}`);
        alert("Ticket cancelled!");
        fetchTickets(); // Refresh the list
      } catch (err) { alert("Failed to cancel."); }
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#0b1120', minHeight: '100vh', color: '#fff' }}>
      <h1>My Tickets</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
        {tickets.map((ticket) => (
          <div key={ticket._id} style={{ backgroundColor: '#17102b', padding: '20px', borderRadius: '12px', border: '1px solid #4c1d95' }}>
            <h3>{ticket.event?.title}</h3>
            <p>Status: {ticket.status === 'used' ? 'SCANNED' : 'VALID'}</p>
            <QRCodeSVG value={`http://10.154.145.85:5173/scanner/${ticket._id}`} size={100} />
            <button onClick={() => handleCancel(ticket._id)} style={{ marginTop: '10px', width: '100%', backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '10px', borderRadius: '8px' }}>
              Cancel Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
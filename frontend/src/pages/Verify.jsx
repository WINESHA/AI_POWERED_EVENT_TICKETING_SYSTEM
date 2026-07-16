import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function Verify() {
  const { bookingId } = useParams(); // Gets the ID from the URL
  const [status, setStatus] = useState('Verifying...');

  useEffect(() => {
    // Automatically call the scan API when the page loads
    axios.post('http://localhost:5001/api/bookings/scan', { bookingId })
      .then(res => setStatus('✅ ' + res.data.message))
      .catch(err => setStatus('❌ ' + (err.response?.data?.message || 'Invalid Ticket')));
  }, [bookingId]);

  return (
    <div style={{ textAlign: 'center', padding: '50px', fontSize: '2rem' }}>
      <h1>Ticket Verification</h1>
      <div style={{ padding: '20px', borderRadius: '10px', background: '#1e293b', color: 'white' }}>
        {status}
      </div>
    </div>
  );
}
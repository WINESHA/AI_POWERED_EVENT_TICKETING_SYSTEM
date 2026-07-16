import React from 'react';

export default function ScarcityBanner({ availableSeats }) {
  // Scarcity Trigger condition (Seats left are 100 or less, but above 0)
  if (availableSeats <= 0 || availableSeats > 100) return null;

  return (
    <div style={{
      padding: '12px',
      textAlign: 'center',
      fontWeight: 'bold',
      borderRadius: '6px',
      marginBottom: '15px',
      transition: 'all 0.3s ease'
    }}>
      ⚠️ High Demand: Only {availableSeats} tickets left at this current price tier! Fill details to reserve yours.
    </div>
  );
}
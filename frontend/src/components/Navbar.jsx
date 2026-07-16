import React from 'react';

export default function Navbar() {
  return (
    <nav style={{ 
      display: 'flex', 
      alignItems: 'center', 
      padding: '15px 30px', 
      backgroundColor: '#0b1120', 
      borderBottom: '1px solid #1e293b' 
    }}>
      {/* Brand Logo */}
      <div style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2rem', marginRight: '40px' }}>
        🎟️ SmartEvent <span style={{ color: '#8b5cf6' }}>AI</span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '25px', flexGrow: 1 }}>
        <a href="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Home</a>
        <a href="/dashboard" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Dashboard</a>
        <a href="/explore" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Explore</a>
        <a href="/my-tickets" style={{ color: '#cbd5e1', textDecoration: 'none' }}>My Tickets</a>
        <a href="/scanner" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Scanner</a>
        
        {/* THIS IS THE NEW BUTTON */}
        <a href="/create-event" style={{ 
          color: '#8b5cf6', 
          textDecoration: 'none', 
          fontWeight: 'bold',
          border: '1px solid #8b5cf6',
          padding: '4px 10px',
          borderRadius: '6px'
        }}>
          ➕ Create Event
        </a>
      </div>

      <button style={{ 
        backgroundColor: '#6366f1', 
        color: 'white', 
        border: 'none', 
        padding: '8px 20px', 
        borderRadius: '20px', 
        fontWeight: 'bold' 
      }}>
        Portal Login
      </button>
    </nav>
  );
}
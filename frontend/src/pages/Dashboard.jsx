import React, { useState } from 'react';

export default function Dashboard() {
  // 1. Event Data State
  const [eventData] = useState({
    title: "Unilogic drive",
    description: "In this drive the 1st round is aptitude where students should use pen and paper to work out and logics and the programming should be in C language.",
    date: "15/7/2026",
    location: "Founder hall",
    price: 10,
    totalSeats: 200,
    availableSeats: 199
  });

  // 2. AI UI States
  const [aiStrategy, setAiStrategy] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // 3. The Function that calls your fixed Node.js Backend
  const handleGenerateAI = async () => {
    setIsLoading(true);
    setError("");
    setAiStrategy("");

    try {
      const response = await fetch('http://localhost:5001/api/ai/insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      const data = await response.json();

      if (data.insight || data.strategy) {
        setAiStrategy(data.insight || data.strategy);
      } else {
        setError("AI returned an unexpected format.");
      }
    } catch (err) {
      console.error("Frontend Fetch Error:", err);
      setError("Failed to connect to AI engine. Check your backend terminal.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dashboard-container" style={{ padding: '30px', maxWidth: '800px', margin: '0 auto', backgroundColor: '#0b1120', color: '#e2e8f0', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* --- EVENT DETAILS SECTION --- */}
      <h1 style={{ color: '#8b5cf6', marginBottom: '20px' }}>{eventData.title}</h1>
      <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '20px' }}>
        {eventData.description}
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px', fontWeight: '500' }}>
        <div>📅 {eventData.date}</div>
        <div>📍 {eventData.location}</div>
        <div style={{ color: '#22c55e' }}>💲 ${eventData.price}</div>
        <div style={{ color: '#c084fc' }}>👥 {eventData.availableSeats} / {eventData.totalSeats} Seats Left</div>
      </div>

      {/* --- GEMINI INSIGHT BOX --- */}
      <div style={{ 
        border: '1px solid #4c1d95', 
        backgroundColor: '#17102b', 
        padding: '20px', 
        borderRadius: '8px', 
        marginBottom: '20px' 
      }}>
        <h3 style={{ color: '#c084fc', marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          ✨ Gemini Insight
        </h3>
        
        <div style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
          {isLoading ? (
            <p>Analyzing market data...</p>
          ) : error ? (
            <p style={{ color: '#ef4444' }}>{error}</p>
          ) : aiStrategy ? (
            <p>{aiStrategy}</p>
          ) : (
            <p style={{ opacity: 0.5 }}>Click the button below to generate a pricing strategy.</p>
          )}
        </div>
      </div>

      {/* --- GENERATE BUTTON --- */}
      <button 
        onClick={handleGenerateAI} 
        disabled={isLoading}
        style={{ 
          width: '100%', 
          padding: '14px', 
          backgroundColor: '#1e293b', 
          border: '1px solid #4c1d95', 
          color: 'white', 
          borderRadius: '8px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.2s ease'
        }}
      >
        {isLoading ? "Generating Strategy..." : "✨ Generate AI Strategy"}
      </button>

    </div>
  );
}

const triggerPricePivot = async () => {
    // Simple fetch call to update the price in your DB
    await fetch('http://localhost:5001/api/events/update-price', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPrice: 25 })
    });
    alert("Pricing pivoted to $25. FOMO enabled!");
  };
  
  // Add this button to your Dashboard
  <button onClick={triggerPricePivot} style={{ backgroundColor: '#e11d48', padding: '10px', color: 'white' }}>
    🚀 Execute Price Pivot to ₹25
  </button>